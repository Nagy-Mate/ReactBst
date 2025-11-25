import { useEffect, useState } from "react";
import type { Pizza } from "../types/Pizza";
import { Table } from "react-bootstrap";
import apiClient from "../api/apiClient";
import { toast } from "react-toastify";

const Kosar = () => {
  const [sum, setSum] = useState<number>(0);
  const [cart, setCart] = useState<Array<number>>(
    JSON.parse(localStorage.getItem("kosar") ?? "[]")
  );
  const [pizzak, setPizzak] = useState<Array<Pizza>>([]);

  useEffect(() => {
    setCart(JSON.parse(localStorage.getItem("kosar") ?? "[]"));
  }, []);

  useEffect(() => {
    apiClient
      .get("/pizzak")
      .then((response) => setPizzak(response.data))
      .catch(() => toast.error("A pizzák betöltése sikertelen volt"));
  }, []);

  return (
    <>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Pizza neve</th>
            <th>ára</th>
            <th>mennyiség</th>
            <th>összeg</th>
          </tr>
        </thead>
        <tbody>
          {cart.map((id) => {
            const pizza = pizzak.find((p) => p.id === id);
            if (pizza?.ar) {
              setSum(sum + pizza?.ar);
            }
            return (
              <tr>
                <td>{pizza?.nev}</td>
                <td>{pizza?.ar}</td>
              </tr>
            );
          })}
        </tbody>
        <tfoot>
          <td></td>
          <td>{sum} Ft</td>
        </tfoot>
      </Table>
    </>
  );
};
export default Kosar;
