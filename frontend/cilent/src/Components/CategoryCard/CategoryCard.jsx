import Card from 'react-bootstrap/Card';


function CategoryCard({imageSrc,categoryName}) {
  return (
    <Card className="text-white" style={{width:'250px',height:'200px'}}>
      <Card.Img src={imageSrc} alt="Card image"  height={'200px'}/>
      <Card.ImgOverlay style={{background:'rgba(0,0,0,0.7)',display:'flex',alignItems:'center',justifyContent:'center'}}>
        <Card.Title style={{fontSize:"35px"}}>{categoryName}</Card.Title>
      </Card.ImgOverlay>
    </Card>
  );
}

export default CategoryCard;