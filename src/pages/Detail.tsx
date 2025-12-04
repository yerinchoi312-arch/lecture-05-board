import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { Container, type Post } from "./Home.tsx";
import styled from "styled-components";

const BackButton = styled(Link)`
    text-decoration: none;
    color: #333;
    margin-bottom: 20px;
    display: inline-block;
    border: 1px solid;
    padding: 2px 10px;
    border-radius: 5px;
    
    &:hover {
        color: #0077ff;
    }
`;

const Title = styled.h2`
    margin-bottom: 16px;
`;

const Body = styled.p`
    line-height: 1.5;
    color: #555
`;

function Detail() {
    //1.state, 2.fetch, 3 typescript 데이터 확인해서 타입작성, 4 화면출력

    const [loading, setLoading] = useState(true);

    //1. state의 타입을 Post로 지정하는 순간, 4개의 프로퍼티를 갖는 객체만 저장 가능
    //그렇기 때문에 초기값도 4개의 프로퍼티를 만족해야 해짐 -> 타입을 만족시켜 주면 됨
    //2. state 타입을 Post | null로 두가지가 가능하도록 만드는 방법
    const [post,setPost] = useState<Post | null>(null);

    //react-router가 App에서 라우팅 처리를 할 때 주소를 확인하여
    //우리가 'detail/aaa'라고 들어올 때의 'aaa'를
    //:id로 하겠다고 했기 때문에
    //useParams()를 통해 꺼내쓸 수 있음

    const {id}= useParams();

    //https://jsonplaceholder.typicode.com/posts/${id}

    useEffect(()=>{
        fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
            .then(response => response.json())
            .then((data:Post)=>{
                setPost(data);
                setLoading(false);
            });
    },[]);

    if (loading) {
        return <Container>Loading...</Container>;
    }
    if (!post) {
        return <Container>Not Found</Container>;
    }

    return (
        <>
            <Container>
                <BackButton to={'/'}>&larr; 목록으로</BackButton>
                <Title>{post.title}</Title>
                <Body>{post.body}</Body>
            </Container>
        </>
    )
}

export default Detail;
