import React, { useState, useEffect, createContext, useContext } from "react";
import axios from "axios";
import {
  useAddress,
  useContract,
  useMetamask,
  useDisconnect,
  useSigner,
} from "@thirdweb-dev/react";
import { ethers } from "ethers";
import Web3Modal from "web3modal";

import { nftsIPFSABI, nftsIPFSAddress } from "./constant";

const StateContext = createContext();

const fetchContract = (signerOrProvider) => {
  return new ethers.Contract(nftsIPFSAddress, nftsIPFSABI, signerOrProvider);
};

const connectingWithSmartContract = async () => {
  try {
    const web3modal = new Web3Modal();
    const connection = await web3modal.connect();
    const provider = new ethers.providers.Web3Provider(connection);
    const signer = provider.getSigner();
    const contract = fetchContract(signer);

    return contract;
  } catch (error) {
    console.log(error);
  }
};

export const StateContextProvider = ({ children }) => {
  const address = useAddress();
  const connect = useMetamask();

  const disconnect = useDisconnect();
  const signer = useSigner();
  const [userBlance, setUserBlance] = useState();
  const [loading, setLoading] = useState(false);
  const [contract, setContract] = useState(null);

  const fetchData = async () => {
    try {
      const balance = await signer?.getBalance();

      const userBlance = address
        ? ethers.utils.formatEther(balance?.toString())
        : "";

      const contract = await connectingWithSmartContract();

      setUserBlance(userBlance);
      setContract(contract);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, [signer, address]);

  const uploadImage = async (imageInfo) => {
    const { title, description, email, category, image, token } = imageInfo;

    try {
      const listingPrice = await contract.listingPrice();

      const createNFTs = await contract.uploadIPFS(
        address,
        title,
        description,
        email,
        category,
        image,
        { value: listingPrice.toString() }
      );

      const response = await axios({
        method: "POST",
        url: `http://localhost:4000/api/v1/nft/create`,
        headers: {
          Authorization: `Bearer ${token}`,
        },
        data: {
          title: title,
          description: description,
          cartegory: category,
          image: image,
          address: address,
          email: email,
        },
      });

      console.log(response);
      console.info("contract call success", createNFTs);

      setLoading(false);
      window.location.reload();
    } catch (error) {
      console.log(error);
    }
  };

  const getUploadedImages = async () => {
    const images = await contract.getAllNFTs();
    const totalUpload = await contract.imagesCount();
    const listingPrice = await contract.listingPrice();

    const allImages = images.map((images, i) => ({
      owner: images.creator,
      title: images.title,
      description: images.description,
      email: images.email,
      category: images.category,
      fundraised: images.fundraised,
      image: images.image,
      imageID: images.id.toNumber(),
      createdAt: images.timestamp.toNumber(),
      listedAmount: ethers.utils.formatEther(listingPrice.toString()),
      totalUpload: totalUpload.toNumber(),
    }));

    return allImages;
  };

  const singleImage = async (id) => {
    try {
      const data = await contract.getImage(id);

      const image = {
        title: data[0],
        description: data[1],
        email: data[2],
        category: data[3],
        fundraised: ethers.utils.formatEther(data[4].toString()),
        creator: data[5],
        imageURL: data[6],
        createdAt: data[7].toNumber(),
        imageId: data[8].toNumber(),
      };

      return image;
    } catch (error) {
      console.log(error);
    }
  };

  const donateFund = async ({ amount, Id }) => {
    try {
      const transaction = await contract.donateToImage(Id, {
        value: amount.toString(),
      });

      console.log(transaction);
      window.location.reload();
    } catch (error) {
      console.log(error);
    }
  };

  const getAllNftsAPI = async () => {
    // const response = await axios({
    //   method: "GET",
    //   url: `/api/v1/NFTs`,
    // });
  };

  const getSingleNftsAPI = async (id) => {
    const response = await axios({
      method: "GET",
      url: `/api/v1/NFTs/${id}`,
    });
    console.log(response);
  };

  return (
    <StateContext.Provider
      value={{
        address,
        contract,
        connect,
        disconnect,
        userBlance,
        setLoading,
        loading,
        uploadImage,
        getUploadedImages,
        donateFund,
        singleImage,
        getAllNftsAPI,
        getSingleNftsAPI,
      }}
    >
      {children}
    </StateContext.Provider>
  );
};

export const useStateContext = () => useContext(StateContext);
