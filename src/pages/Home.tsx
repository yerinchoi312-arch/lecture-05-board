import { useEffect, useState } from "react";
import { Link } from "react-router";
import styled from "styled-components";

export type Post = {
    userId: number;
    id: number;
    title: string;
    body: string;
};

type ApiResponse = Post[];

export const Container = styled.div`
    padding:24px;
    box-sizing: border-box;
`;
const Title = styled.h1`
    margin-bottom: 20px;
    text-align: center;
    font-size: 32px;
    text-shadow: #ddd 2px 2px 10px;
`;
const List = styled.ul`
    list-style: none;
    padding: 0;
`;
const ListItem = styled.li`
    padding: 16px;
    border-bottom: 1px solid #ddd;
    
    a{
        text-decoration: none;
        color: #333;
        font-size: 16px;
        font-weight: 700;
    }
`;

function Home() {
    // 1. state 를 무엇을 잡아서 해야하는가?
    // -> loading, list

    const [loading, setLoading] = useState(true);
    const [list, setList] = useState<Post[]>([]);

    // 2. fetch 작업에 대한 코드 작성
    // 글 목록 받아오는  API : https://jsonplaceholder.typicode.com/posts

    // fetch -> javascript 기본 함수. (import 불필요). 비동기 함수.
    // 비동기 함수-> const a = fetch() 로 하는게 아니라
    //             fetch().then(함수).then(함수).then(함수)  -> 메소드 체인

    // 초기 렌더링 때, 일단 실행이 되지않고 렌더링이 끝난 후 실행
    // 이 안에 기록한 것은 state의 변경 때 발생되는 리렌더링과 별개로 동작
    // 다시 실행되는 조건은 [] (의존성) 안에 잇는 것이 변경 되었을 때만
    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/posts")
            .then((response) => response.json()) // 응답이 string -> 객체나 배열 형태로 변환

            // 화살표 함수( 매개변수: 타입): 반환타입 => {]
            // data => {}
            // data: ApiResponse => {}
            .then((data: ApiResponse) => {
                setList(data);
                setLoading(false);
            });
    }, []);

    // 3. typescript 이기 때문에 받아오는 데이터에 대해 확인하여 타입을 작성 해서 입혀줌
    // 4. 화면을 출력해줘야함

    //loading이 true라면, if 안에있는 return이 실행되며 컴포넌트가 종료
    if (loading) {
        return <Container>Loading...</Container>;
    }
    // loading이 false라면 if를 지나쳐서 아래에 있는 return이 실행되며 컴포넌트가 종료

    return (
        <>
            <Container>
                <Title>게시판</Title>
                <List>
                    {list.map((item,index) => {
                        return (
                            <ListItem key={index}>
                                {/*
                                우리가 원하는 주소 : /detail/ㅁㅁㅁ
                                연결 연산자로 표현 : "/detail/" + item.id
                                                                string + number = string
                                백틱을 이용한 템플릿 리터럴 : `/detail/${item.id}`
                                */}
                                <Link to={"/detail/"+item.id}>{item.title}</Link>
                            </ListItem>
                        )
                    })}
                </List>
            </Container>
        </>
    );
}

export default Home;
