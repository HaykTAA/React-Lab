export const UploadCode = `
    import React from 'react';
import ImageUploadingModule from 'react-images-uploading';
const ImageUploading = ImageUploadingModule.default || ImageUploadingModule;

export default function FileUploading() {
    const [images, setImages] = React.useState([]);
    const maxNumber = 69;

    const onChange = (imageList, addUpdateIndex) => {
        // data for submit
        console.log(imageList, addUpdateIndex);
        setImages(imageList);
    };

    return (
        <div className='flex gap-2' >
            <ImageUploading
                multiple
                value={images}
                onChange={onChange}
                maxNumber={maxNumber}
                dataURLKey="data_url"
            >
                {({
                      imageList,
                      onImageUpload,
                      onImageRemoveAll,
                      onImageUpdate,
                      onImageRemove,
                      isDragging,
                      dragProps,
                  }) => (
                    // write your building UI
                    <div className='flex gap-3'>
                         <div className="flex gap-2  flex-col ">
                            <button
                                style={isDragging ? { color: 'red' } : undefined}
                                onClick={onImageUpload}
                                {...dragProps}
                                className='border border-black  rounded-lg'
                            >
                                Click or Drop here
                            </button>
                            &nbsp;
                            <button
                                onClick={onImageRemoveAll}
                                className='border border-black  rounded-lg'
                            >
                                Remove all images
                            </button>
                         </div>
                        {imageList.map((image, index) => (
                            <div key={index} className="">
                                <img src={image['data_url']} alt="" width="100" />
                                <div className=" flex gap-2">
                                    <button onClick={() => onImageUpdate(index)}>Update</button>
                                    <button onClick={() => onImageRemove(index)}>Remove</button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </ImageUploading>

        </div>
    );
}

`