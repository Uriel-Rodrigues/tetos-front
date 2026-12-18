import { Button, Menu as AntMenu, Drawer } from "antd";
import { BiBuildings, BiHome, BiSolidUser, BiWrench } from "react-icons/bi"
import { AiOutlineSolution} from "react-icons/ai";
import {
  HomeOutlined,
  LogoutOutlined,
  ApartmentOutlined,
  BookOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
} from '@ant-design/icons'
import { NavLink } from "react-router";
import { useState } from "react";

const Menu = () => {

    const [mostrarMenu, setMostrarMenu] = useState(false)


    const items = [
        {key: "1", icon: <HomeOutlined />, label: <NavLink end to="/painel">Home</NavLink>},
        {key: "2", icon: <ApartmentOutlined />, label: <NavLink end to="/painel/niveis">Niveis</NavLink>},
        {key: "3", icon: <BiHome />, label: <NavLink end to="/painel/imoveis-tipo">Imóveis Tipo</NavLink>},
        {key: "4", icon: <AiOutlineSolution />, label: <NavLink end to="/painel/locatarios">Locatários</NavLink>},
        {key: "5", icon: <BiSolidUser />, label: <NavLink end to="/painel/usuarios">Usuários</NavLink>},
        {key: "6", icon: <BiBuildings />, label: <NavLink end to="/painel/imoveis">Imóveis</NavLink>},
        {key: "7", icon: <BiWrench />, label: <NavLink end to="/painel/HistoricoManutencao">historico de manutenção</NavLink>},
        {key: "8", icon: <BookOutlined />, label: <NavLink end to="/painel/HistoricoImovel">historico do imovel</NavLink>}
    ]


    return (
        <header className="lg:w-55 lg:h-screen lg:bg-blue-500 p-4">
            <Button
                type="primary"
                onClick={() => setMostrarMenu(true)}
               
                className="mb-5 lg:hidden!"
            >
                {mostrarMenu ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            </Button>

            <Drawer
            open={mostrarMenu}
            placement="left"
            onClose={() => setMostrarMenu(false)}
            title={<span className="text-white text-2xl ml-5">Tetos Menu</span>}
            className="bg-blue-500! lg:hidden!"
            >
                <div className="flex flex-col gap-5">
                    <div>
                        <HomeOutlined className="mr-5 text-2xl"/>
                        <NavLink end to="/painel" onClick={() => setMostrarMenu(false)} className="text-white! text-xl">Home</NavLink>
                    </div>
                    <div>
                        <ApartmentOutlined className="mr-5 text-2xl"/>
                        <NavLink end to="/painel/niveis" onClick={() => setMostrarMenu(false)} className="text-white! text-xl">Niveis</NavLink>
                    </div>

                    <div className="flex">
                        <BiHome className="mr-5 text-2xl"/>
                        <NavLink end to="/painel/imoveis-tipo" onClick={() => setMostrarMenu(false)} className="text-white! text-xl">Imóveis Tipo</NavLink>
                    </div>

                    <div className="flex">
                        <AiOutlineSolution className="mr-5 text-2xl"/>
                        <NavLink end to="/painel/locatarios" onClick={() => setMostrarMenu(false)} className="text-white! text-xl">Locatários</NavLink>
                    </div>

                    <div className="flex">
                        <BiSolidUser className="mr-5 text-2xl"/>
                        <NavLink end to="/painel/usuarios" onClick={() => setMostrarMenu(false)} className="text-white! text-xl">Usuários</NavLink>
                    </div>

                    <div className="flex">
                        <BiBuildings className="mr-5 text-2xl"/>
                        <NavLink end to="/painel/imoveis" onClick={() => setMostrarMenu(false)} className="text-white! text-xl">Imóveis</NavLink>
                    </div>

                    <div className="flex">
                        <BiWrench className="mr-5 text-2xl"/>
                        <NavLink end to="/painel/HistoricoManutencao" onClick={() => setMostrarMenu(false)} className="text-white! text-xl">Historico de manutenção</NavLink>
                    </div>

                    <div>
                        <BookOutlined className="mr-5 text-2xl"/>
                        <NavLink end to="/painel/HistoricoImovel" onClick={() => setMostrarMenu(false)} className="text-white! text-xl">Historico do imovel</NavLink>
                    </div>
                    <div>
                        <LogoutOutlined className="mr-5 text-2xl"/>
                        <NavLink end to="/" onClick={() => setMostrarMenu(false)} className="text-white! text-xl">Sair</NavLink>
                    </div>
                </div>

            </Drawer>

            <div className="mb-5 hidden lg:block">
                <img src="/tetos.png" alt="logo" className="h-full w-45" />
            </div>

            <nav className="flex flex-col *:leading-10 *:font-bold *:text-white! *:hover:bg-white/25! *:rounded *:duration-200 *:pl-4 *:[&.active]:bg-white! *:[&.active]:text-blue-500! *:hidden *:lg:block">
                <NavLink end to="/painel">Home</NavLink>
                <NavLink end to="/painel/niveis">Niveis</NavLink>
                <NavLink end to="/painel/imoveis-tipo">Imóveis Tipo</NavLink>
                <NavLink end to="/painel/locatarios">Locatários</NavLink>
                <NavLink end to="/painel/usuarios">Usuários</NavLink>
                <NavLink end to="/painel/imoveis">Imóveis</NavLink>
                <NavLink end to="/painel/HistoricoManutencao">historico de manutenção</NavLink>
                <NavLink end to="/painel/HistoricoImovel">historico do imovel</NavLink>
                <NavLink end to="/">sair</NavLink>
            </nav>

        </header> 
    );
}
 
export default Menu;


{/* <AntMenu 

    defaultSelectedKeys={['1']}
    mode="inline"
    inlineCollapsed={mostrarMenu}
    items={items}
    theme="dark"
    className= "rounded lg:hidden!"
>
    <div className="mb-5">
        <img src="/tetos.png" alt="logo" className="h-full w-45" />
    </div>

</AntMenu> */}