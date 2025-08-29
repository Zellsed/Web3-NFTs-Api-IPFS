import React, { useState, useEffect } from "react";
import Image from "next/image";
import axios from "axios";
import {
  Card,
  Upload,
  Button,
  Profile,
  Header,
  Footer,
  Notification,
  Logo,
  Filter,
  Form,
} from "../components";
import { useStateContext } from "../Context/NFTs";
import images from "../components/Image/client";

const Home = () => {
  const {
    address,
    disconnect,
    contract,
    connect,
    userBlance,
    uploadImage,
    getUploadedImages,
    setLoading,
    loading,
    getAllNftsAPI,
  } = useStateContext();

  const [openProfile, setOpenProfile] = useState(false);
  const [closeForm, setCloseForm] = useState(true);
  const [file, setFile] = useState(null);
  const [display, setDisplay] = useState(null);
  const [notification, setNotification] = useState("");
  const [allImages, setAllImages] = useState([]);
  const [activeSelect, setActiveSelect] = useState("Old Images");
  const [imagesCopy, setImagesCopy] = useState([]);
  const [token, setToken] = useState(null);

  const oldImages = [];

  const fetchImages = async () => {
    const images = await getUploadedImages();
    setAllImages(images);

    const apiImsges = await getAllNftsAPI();
  };

  useEffect(() => {
    if (contract) fetchImages();
    if (typeof window !== "undefined") {
      const storedToken = localStorage.getItem("NFT Api Token");
      setToken(storedToken);
    }
  }, [address, contract, token]);

  if (allImages.length == 0) {
    console.log("loading");
  } else {
    allImages.map((el) => oldImages.push(el));
  }

  const [category, setCategory] = useState("");
  const [imageInfo, setImageInfo] = useState({
    title: "",
    description: "",
    email: "",
    category: "",
    image: "",
  });

  const handleFormFieldChange = (fieldName, e) => {
    setImageInfo({ ...imageInfo, [fieldName]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setCloseForm(false);
    setLoading(true);

    if (file) {
      try {
        const formData = new FormData();
        formData.append("file", file);

        const response = await axios({
          method: "POST",
          url: "https://api.pinata.cloud/pinning/pinFileToIPFS",
          data: formData,
          headers: {
            pinata_api_key: `b91f54589e529e2358ac`,
            pinata_secret_api_key: `e8950359e484ae0df166ceb7ec4838ce942099908166078082d4e9b72af89193`,
            "Content-Type": "multipart/form-data",
          },
        });
        const image = `https://gateway.pinata.cloud/ipfs/${response.data.IpfsHash}`;

        await uploadImage({
          ...imageInfo,
          image: image,
          category: category,
          token,
        });
        setFile(null);
      } catch (error) {
        console.log(error);
      }
    }

    setFile(null);
  };

  const retriveFile = (e) => {
    const data = e.target.files[0];

    const reader = new window.FileReader();
    reader.readAsArrayBuffer(data);
    reader.onloadend = () => setFile(e.target.files[0]);

    e.preventDefault();
  };

  const onImageChange = (event) => {
    if (event.target.files && event.target.files[0]) {
      setDisplay(URL.createObjectURL(event.target.files[0]));
    }
  };

  return (
    <div className="home">
      <Header notification={notification} setNotification={setNotification} />
      <div className="header">
        <h1>Create 1000 NFTs for Free</h1>
      </div>

      <div className="upload">
        <Upload
          onImageChange={onImageChange}
          display={display}
          address={address}
          retriveFile={retriveFile}
        />

        <div className="upload-info">
          <h1>Welcome to NFTs IPFS Upload</h1>
          <p>
            Our products help you securely distribute any type of media at
            scale-freeing you from restrictive platforms, middleme, and
            algorithms that limit your creative agency.
          </p>

          <div className="avatar">
            <Button
              address={address}
              disconnect={disconnect}
              connect={connect}
              file={file}
            />

            {address && (
              <p>
                <Image
                  className="avatar_img"
                  src={images.client1}
                  width={40}
                  height={40}
                  onClick={() => setOpenProfile(true)}
                />
              </p>
            )}
          </div>
        </div>
      </div>
      <h1 className="subheading">All NFTs of Marketplace</h1>

      {allImages.length == 0 ? (
        <Logo />
      ) : allImages == undefined ? (
        <h1>No Images</h1>
      ) : (
        <>
          <Filter
            setImagesCopy={setImagesCopy}
            imagesCopy={imagesCopy}
            setAllImages={setAllImages}
            allImages={allImages}
            oldImages={oldImages}
            activeSelect={activeSelect}
            setActiveSelect={setActiveSelect}
          />
          <div className="card">
            {allImages.map((image, i) => (
              <Card
                key={i + 1}
                index={i}
                image={image}
                setNotification={setNotification}
              />
            ))}
          </div>
        </>
      )}

      <Footer />

      {notification != "" && (
        <Notification
          notification={notification}
          setNotification={setNotification}
        />
      )}

      {openProfile && (
        <div className="profile">
          <Profile
            setOpenProfile={setOpenProfile}
            userBlance={userBlance}
            address={address}
          />
        </div>
      )}

      {loading && (
        <div className="loader">
          <Logo />
        </div>
      )}

      {file && closeForm && (
        <div className="form">
          <div className="form_inner">
            <Form
              setFile={setFile}
              setDisplay={setDisplay}
              handleFormFieldChange={handleFormFieldChange}
              handleSubmit={handleSubmit}
              setCategory={setCategory}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
