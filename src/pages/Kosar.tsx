import { useEffect, useState } from "react";
import type { Pizza } from "../types/Pizza";
import { Button, Table } from "react-bootstrap";
import apiClient from "../api/apiClient";
import { toast } from "react-toastify";
import { FaRegTrashAlt } from "react-icons/fa";

const Kosar = () => {
  const [sum, setSum] = useState<number>(0);
  const [cart, setCart] = useState<Array<number>>(
    JSON.parse(localStorage.getItem("kosar") ?? "[]")
  );
  const [pizzak, setPizzak] = useState<Array<Pizza>>([]);
  const [refresh, setRefresh] = useState<boolean>(true);

  useEffect(() => {
    setCart(JSON.parse(localStorage.getItem("kosar") ?? "[]"));
  }, [refresh]);

  useEffect(() => {
    apiClient
      .get("/pizzak")
      .then((response) => setPizzak(response.data))
      .catch(() => toast.error("A pizzák betöltése sikertelen volt"));
  }, []);

  useEffect(() => {
    if (sum === 0) {
      cart.forEach((item) => {
        const p = pizzak.find((p) => p.id == Number(item));
        if (p) {
          setSum((prev) => prev + p?.ar);
        }
      });
    }
  }, [cart, pizzak]);

  const removeItem = (index: number) => {
    setCart(cart.filter((v, i) => i != index));
  };

  useEffect(() => {
    localStorage.setItem("kosar", JSON.stringify(cart));
  }, [cart]);

  const clearCart = () => {
    localStorage.removeItem("kosar");
    setRefresh((prev) => !prev);
  };
  return (
    <>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Pizza neve</th>
            <th>ára</th>
            <th>Törlés</th>
          </tr>
        </thead>
        <tbody>
          {cart.map((id, index) => {
            const pizza = pizzak.find((p) => p.id === id);

            return (
              <tr>
                <td>{pizza?.nev}</td>
                <td>{pizza?.ar}</td>
                <td>
                  <Button
                    onClick={() => {
                      removeItem(index);
                    }}
                    variant="danger"
                  >
                    <FaRegTrashAlt />
                  </Button>
                </td>
              </tr>
            );
          })}
        </tbody>
        <tfoot>
          <tr>
            <td>Összeg: </td>
            <td>{sum} Ft</td>
            <td>
              <Button onClick={clearCart}>
                <FaRegTrashAlt />
              </Button>
            </td>
          </tr>
        </tfoot>
      </Table>
    </>
  );
};
export default Kosar;
