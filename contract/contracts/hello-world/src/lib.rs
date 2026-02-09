#![no_std]
use soroban_sdk::{contract, contractimpl, symbol_short, vec, Env, Symbol, Vec};

#[contract]
pub struct CertificateContract;

#[contractimpl]
impl CertificateContract {
    // Sertifikayı zincire kaydeder
    pub fn store_cert(env: Env, user: Symbol, message: Symbol) {
        env.storage().persistent().set(&user, &message);
    }

    // Sertifikayı sorgular
    pub fn get_cert(env: Env, user: Symbol) -> Symbol {
        env.storage()
            .persistent()
            .get(&user)
            .unwrap_or(symbol_short!("None"))
    }
}