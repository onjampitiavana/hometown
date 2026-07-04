type Books={
    image?:string,
    title?:string,
    description?:string,
    page?:number,
    className?:string
}
const BookCard:React.FC<Books> =({image,title, description, page,className})=> {
    return ( 
        <div className=" mt-8 ml-8 mr-10 px-20 py-50 md:ml-40 md:p-65 md:mr-40 md:mt-15  bg-gray-800 shadow-2xl shadow-amber-600 ">
          <div className={className}>
              <img src={image} alt="lost"/>
            <h2>{title}</h2>
            <p>{description}</p>
            <p>{page}</p>
          </div>

        </div>
     );
}

export default BookCard;