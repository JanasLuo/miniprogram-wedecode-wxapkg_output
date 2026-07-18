$gwx63_XC_75=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_75 || [];
function gz$gwx63_XC_75_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_75_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_75_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_75_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'opt']],[3,'periodBuy']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_75_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_75_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_75=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_75=true;
var x=['./packages/goods-core/@y/gc/components/sku/extra-components/period-buy/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_75_1()
var hMP=_v()
_(r,hMP)
if(_oz(z,0,e,s,gg)){hMP.wxVkey=1
}
hMP.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_75";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_75();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/period-buy/index.wxml'] = [$gwx63_XC_75, './packages/goods-core/@y/gc/components/sku/extra-components/period-buy/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/period-buy/index.wxml'] = $gwx63_XC_75( './packages/goods-core/@y/gc/components/sku/extra-components/period-buy/index.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/sku/extra-components/period-buy/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/sku/extra-components/period-buy/index.js";define("packages/goods-core/@y/gc/components/sku/extra-components/period-buy/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("k0sZ",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,{k0sZ:function(e,i,t){t.r(i);var s=t("eDYq"),r={props:{opt:Object},data:()=>({deliverTimeId:"",skuExtraList:[]}),watch:{opt:{handler(){this.setInitData()},immediate:!0}},methods:{setInitData(){var{deliveryTimeList:e=[],period:i=0}=this.opt.periodBuy||{};this.skuExtraList=e.map(e=>({id:e,name:s.a[i][e]})),this.setPluginsData()},getValidteMessage(){return this.opt.periodBuy&&""===this.deliverTimeId?{periodBuy:"请选择配送方式"}:{}},setPluginsData(){var e;if(null!=(e=this.opt)&&e.periodBuy){var i=""!==this.deliverTimeId?{deliverTimeId:this.deliverTimeId}:null,t=[{text:"周期购"},...(this.opt.tags||[])];this.$emit("change",{name:"periodBuy",priority:30,pluginsResult:{periodBuy:i},invalidMessage:this.getValidteMessage(),view:{tags:t,hideStock:!0,stepperTitle:"每期配送数量"}})}},onSelect(e){var i=this.deliverTimeId===e?"":e;this.deliverTimeId=i,this.setPluginsData()}},ud:!0},a=t("9ZMt");i.default=a.default.component(r)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/sku/extra-components/period-buy/index.js'});require("packages/goods-core/@y/gc/components/sku/extra-components/period-buy/index.js");