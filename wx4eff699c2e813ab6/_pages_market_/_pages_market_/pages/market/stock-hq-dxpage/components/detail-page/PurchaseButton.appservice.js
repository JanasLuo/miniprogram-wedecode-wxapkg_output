$gwx7_XC_55=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_55 || [];
function gz$gwx7_XC_55_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_55_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_55_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_55_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_55_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_55_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_55=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_55=true;
var x=['./pages/market/stock-hq-dxpage/components/detail-page/PurchaseButton.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_55_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_55";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_55();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/market/stock-hq-dxpage/components/detail-page/PurchaseButton.wxml'] = [$gwx7_XC_55, './pages/market/stock-hq-dxpage/components/detail-page/PurchaseButton.wxml'];else __wxAppCode__['pages/market/stock-hq-dxpage/components/detail-page/PurchaseButton.wxml'] = $gwx7_XC_55( './pages/market/stock-hq-dxpage/components/detail-page/PurchaseButton.wxml' );
	;__wxRoute = "pages/market/stock-hq-dxpage/components/detail-page/PurchaseButton";__wxRouteBegin = true;__wxAppCurrentFile__="pages/market/stock-hq-dxpage/components/detail-page/PurchaseButton.js";define("pages/market/stock-hq-dxpage/components/detail-page/PurchaseButton.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/market/stock-hq-dxpage/components/detail-page/PurchaseButton"],{"2f44":function(e,t,a){var i=a("a6b8");a.n(i).a},7501:function(e,t,a){a.r(t);var i=a("fc40"),s={name:"PurchaseButton",inject:["hqBridge"],props:{type:{type:String,default:"0"},userInfo:{type:Object,default:function(){}},model:{type:Object,require:!1,default:function(){}}},data:function(){return{title:"立即申购"}},computed:{isMp:function(){return"mp"===this.hqBridge.ENV}},methods:{buyClick:function(){var e=this;if("0"===this.type?this.hqBridge.report("hq.xingurili.hs_detail_yijiandaxin_stock"):"1"===this.type&&this.hqBridge.report("hq.xingurili.hs_detail_yijiandaxin_bond"),"wzq"!==this.hqBridge.ENV)if("app"!==this.hqBridge.ENV)if("mp"!==this.hqBridge.ENV){var t=this.userInfo.userstate;t!==i.a.HASACCOUNT&&t!==i.a.HASBUNDLE?(this.$toast("您还没有开通股票账户，请先开通后再申购"),setTimeout((function(){e.hqBridge.routeTo({path:"/wj_trade/apply/index",query:{purchase_type:2,stat_data:"Ihv24p00ry019"}})}),1e3)):this.hqBridge.routeTo({path:"/wj_trade/newstock/index",query:{purchase_type:2,stat_data:"Ihv24p00ry019"}})}else this.hqBridge.busEmit("mp-purchase");else this.hqBridge.busEmit("purchase-click",this.model);else this.hqBridge.busEmit("wzq-purchase")}}},n=(a("2f44"),a("2877")),o=Object(n.a)(s,(function(){this.$createElement;this._self._c}),[],!1,null,"4114f83a",null);t.default=o.exports},a6b8:function(e,t,a){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/market/stock-hq-dxpage/components/detail-page/PurchaseButton-create-component",{"/pages/market/stock-hq-dxpage/components/detail-page/PurchaseButton-create-component":function(e,t,a){a("543d").createComponent(a("7501"))}},[["/pages/market/stock-hq-dxpage/components/detail-page/PurchaseButton-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/market/stock-hq-dxpage/components/detail-page/PurchaseButton.js'});require("pages/market/stock-hq-dxpage/components/detail-page/PurchaseButton.js");