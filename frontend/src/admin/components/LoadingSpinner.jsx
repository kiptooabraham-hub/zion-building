import { ClipLoader } from "react-spinners";

export default function LoadingSpinner(){

    return(

        <div className="flex justify-center py-20">

            <ClipLoader
                size={45}
            />

        </div>

    );

}