
import axios from 'axios'
import React, { useState } from 'react'


const AddPet = () => {

    const [input, changeInput] = useState({
        BookingID: "",
        PetName: "",
        OwnerName: "",
        PetType: "",
        Breed: "",
        Age: "",
        Weight: "",
        VaccinationStatus: "",
        OwnerPhone: "",
        OwnerEmail: "",
        CheckInDate: "",
        CheckOutDate: "",
        KennelNumber: ""
    })

    const inputHandler = (event) => {
        changeInput({ ...input, [event.target.name]: event.target.value })
    }

    const readValue = () => {

        axios.post("http://localhost:3000/add-booking", input)
            .then((response) => {
                console.log(response.data)
                alert("Booking Added Successfully")

                changeInput({
                    BookingID: "",
                    PetName: "",
                    OwnerName: "",
                    PetType: "",
                    Breed: "",
                    Age: "",
                    Weight: "",
                    VaccinationStatus: "",
                    OwnerPhone: "",
                    OwnerEmail: "",
                    CheckInDate: "",
                    CheckOutDate: "",
                    KennelNumber: ""
                })
            })
            .catch((error) => {
                console.log(error)
                alert("Error while adding booking")
            })
    }

    return (
        <div>



            <div className="container mt-4">
                <div className="row">
                    <div className="col-12">

                        <h2 className="text-center mb-4">
                            <b>ADD PET BOOKING</b>
                        </h2>

                        <div className="row g-3">

                            <div className="col-md-6">
                                <label className="form-label">Booking ID</label>
                                <input type="text" className="form-control" name="BookingID" value={input.BookingID} onChange={inputHandler} />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">Pet Name</label>
                                <input type="text" className="form-control" name="PetName" value={input.PetName} onChange={inputHandler} />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">Owner Name</label>
                                <input type="text" className="form-control" name="OwnerName" value={input.OwnerName} onChange={inputHandler} />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">Pet Type</label>
                                <input type="text" className="form-control" name="PetType" value={input.PetType} onChange={inputHandler} />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">Breed</label>
                                <input type="text" className="form-control" name="Breed" value={input.Breed} onChange={inputHandler} />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">Age</label>
                                <input type="text" className="form-control" name="Age" value={input.Age} onChange={inputHandler} />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">Weight (kg)</label>
                                <input type="text" className="form-control" name="Weight" value={input.Weight} onChange={inputHandler} />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">Vaccination Status</label>
                                <input type="text" className="form-control" name="VaccinationStatus" value={input.VaccinationStatus} onChange={inputHandler} />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">Owner Phone</label>
                                <input type="text" className="form-control" name="OwnerPhone" value={input.OwnerPhone} onChange={inputHandler} />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">Owner Email</label>
                                <input type="email" className="form-control" name="OwnerEmail" value={input.OwnerEmail} onChange={inputHandler} />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">Check-In Date</label>
                                <input type="date" className="form-control" name="CheckInDate" value={input.CheckInDate} onChange={inputHandler} />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">Check-Out Date</label>
                                <input type="date" className="form-control" name="CheckOutDate" value={input.CheckOutDate} onChange={inputHandler} />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">Kennel Number</label>
                                <input type="text" className="form-control" name="KennelNumber" value={input.KennelNumber} onChange={inputHandler} />
                            </div>

                            <div className="col-12">
                                <button className="btn btn-success" onClick={readValue}>
                                    Submit
                                </button>
                            </div>

                        </div>

                    </div>
                </div>
            </div>

        </div>
    )
}

export default AddPet