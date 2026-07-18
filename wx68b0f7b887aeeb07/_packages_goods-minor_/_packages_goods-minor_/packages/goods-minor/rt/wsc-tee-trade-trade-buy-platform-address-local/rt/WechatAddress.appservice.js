$gwx64_XC_161=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx64_XC_161 || [];
function gz$gwx64_XC_161_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_XC_161_1)return __WXML_GLOBAL__.ops_cached.$gwx64_XC_161_1
__WXML_GLOBAL__.ops_cached.$gwx64_XC_161_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[6],[[7],[3,'cloudData']],[3,'displayConfig']],[3,'isShowWechatAddress']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_XC_161_1);return __WXML_GLOBAL__.ops_cached.$gwx64_XC_161_1
}
__WXML_GLOBAL__.ops_set.$gwx64_XC_161=z;
__WXML_GLOBAL__.ops_init.$gwx64_XC_161=true;
var x=['./packages/goods-minor/rt/wsc-tee-trade-trade-buy-platform-address-local/rt/WechatAddress.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx64_XC_161_1()
var oNDB=_v()
_(r,oNDB)
if(_oz(z,0,e,s,gg)){oNDB.wxVkey=1
}
oNDB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx64_XC_161";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx64_XC_161();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/wsc-tee-trade-trade-buy-platform-address-local/rt/WechatAddress.wxml'] = [$gwx64_XC_161, './packages/goods-minor/rt/wsc-tee-trade-trade-buy-platform-address-local/rt/WechatAddress.wxml'];else __wxAppCode__['packages/goods-minor/rt/wsc-tee-trade-trade-buy-platform-address-local/rt/WechatAddress.wxml'] = $gwx64_XC_161( './packages/goods-minor/rt/wsc-tee-trade-trade-buy-platform-address-local/rt/WechatAddress.wxml' );
	;__wxRoute = "packages/goods-minor/rt/wsc-tee-trade-trade-buy-platform-address-local/rt/WechatAddress";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-minor/rt/wsc-tee-trade-trade-buy-platform-address-local/rt/WechatAddress.js";define("packages/goods-minor/rt/wsc-tee-trade-trade-buy-platform-address-local/rt/WechatAddress.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("bL7q",Object.assign({},require("~/v.js").modules,{"4GQ0":function(t,e,n){n.d(e,"a",function(){return o});var c=n("iKL5"),r=n("Uol7");function o(t){var e=getApp();return new Promise(function(n,o){e.carmen({api:"youzan.logistics.geo/1.0.0/get",data:{city:t.city,address:"".concat(t.province).concat(t.city).concat(t.county).concat(t.addressDetail)},config:r.a,method:"GET",success:function(t){var e=t.lat,r=t.lng,o=t.formattedAddress,a=Object(c.a)(r,e);n({lat:a.lat,lon:a.lng,formattedAddress:o})},fail:o})})}},"4kmb":function(t,e,n){n.r(e),n.d(e,"ADDRESS_TYPE",function(){return c}),n.d(e,"ADDRESS_SOURCE",function(){return r}),n.d(e,"ADDRESS_POI_TYPE",function(){return o});var c={INPUT:1,POI:2},r={YOUZAN:1,WECHAT:2},o={QQ:1,BAIDU:2,AMAP:3}},"7lfQ":function(t,e,n){n.d(e,"a",function(){return r});var c=n("9ZMt");e.b=function(t){return new Promise(function(e,n){c.default.$native.getSetting({success:function(r){r.authSetting[t]?e():c.default.$native.authorize({scope:t,success:e,fail:n})},fail:n})})};var r=function(t){return new Promise(function(e,n){c.default.$native.getSetting({success:function(n){n.authSetting[t]?e(!0):e(!1)},fail:n})})}},Uol7:function(t,e,n){n.d(e,"a",function(){return c});var c={skipKdtId:!0,skipShopInfo:!0}},bL7q:function(t,e,n){n.r(e);var c=n("xXNE"),r=n("YeA1"),o={name:"wechat-address",props:{isCell:{type:Boolean,default:!0}},data:()=>({cloudData:{displayConfig:{showWechatAddress:!0}},url:"https://img01.yzcdn.cn/public_files/2020/05/24/c76f5e98253c7ea13db16112bbfcf953.png"}),created(){Object(r.b)(this,["cloudData"])},methods:{onClick(){Object(c.a)().then(t=>{this.$emit("save",t)}).catch(t=>{})}},ud:!0},a=n("9ZMt");e.default=a.default.component(o)},iKL5:function(t,e,n){n.d(e,"a",function(){return c});var c=function(t,e){var n=3e3*Math.PI/180,c=t,r=e,o=Math.sqrt(c*c+r*r)+2e-5*Math.sin(r*n),a=Math.atan2(r,c)+3e-6*Math.cos(c*n);return{lng:t=o*Math.cos(a)+.0065,lat:e=o*Math.sin(a)+.006}}},xXNE:function(t,e,n){n.d(e,"a",function(){return u});var c=n("mK0O"),r=n("7lfQ"),o=n("4kmb"),a=n("4GQ0");function i(t,e){var n=Object.keys(t);if(Object.getOwnPropertySymbols){var c=Object.getOwnPropertySymbols(t);e&&(c=c.filter(function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable})),n.push.apply(n,c)}return n}function s(t){for(var e=1;e<arguments.length;e++){var n=null!=arguments[e]?arguments[e]:{};e%2?i(Object(n),!0).forEach(function(e){Object(c.a)(t,e,n[e])}):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(n)):i(Object(n)).forEach(function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(n,e))})}return t}function u(){return new Promise(function(t,e){Object(r.b)("scope.address").then(function(){wx.chooseAddress({success:function(e){var n={addressDetail:String.prototype.trim.call(e.detailInfo||""),areaCode:e.nationalCode,city:e.cityName,county:e.countyName,postalCode:e.postalCode,province:e.provinceName,tel:e.telNumber,userName:e.userName,source:o.ADDRESS_SOURCE.WECHAT};Object(a.a)(n).then(function(e){t(s(s({},n),e))}).catch(function(){t(n)})},fail:function(t){"chooseAddress:cancel"!==t.errMsg&&"chooseAddress:fail cancel"!==t.errMsg&&e(t)}})}).catch(e)})}}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-minor/rt/wsc-tee-trade-trade-buy-platform-address-local/rt/WechatAddress.js'});require("packages/goods-minor/rt/wsc-tee-trade-trade-buy-platform-address-local/rt/WechatAddress.js");