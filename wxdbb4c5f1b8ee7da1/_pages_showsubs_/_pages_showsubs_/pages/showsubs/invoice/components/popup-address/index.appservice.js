$gwx14_XC_54=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_54 || [];
function gz$gwx14_XC_54_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_54_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_54_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_54_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'showAddressAdd'])
Z([3,'onAddressDel'])
Z([3,'showAddressEdit'])
Z([3,'bindAddress'])
Z([[7],[3,'defaultAddress']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_54_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_54_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_54=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_54=true;
var x=['./pages/showsubs/invoice/components/popup-address/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_54_1()
var o0O=_mz(z,'address-select',['bind:addressAdd',0,'bind:addressDel',1,'bind:addressEdit',1,'bind:submit',2,'selected',3],[],e,s,gg)
_(r,o0O)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_54";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_54();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/invoice/components/popup-address/index.wxml'] = [$gwx14_XC_54, './pages/showsubs/invoice/components/popup-address/index.wxml'];else __wxAppCode__['pages/showsubs/invoice/components/popup-address/index.wxml'] = $gwx14_XC_54( './pages/showsubs/invoice/components/popup-address/index.wxml' );
	;__wxRoute = "pages/showsubs/invoice/components/popup-address/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/invoice/components/popup-address/index.js";define("pages/showsubs/invoice/components/popup-address/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e,t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},r=require("../../../../../scripts/show/user"),n=(e=r)&&e.__esModule?e:{default:e},s=getApp(),i=require("../../../../../scripts/store");s.MovieComponent({properties:{showPopup:{type:Boolean}},data:{defaultAddress:null},pageLifetimes:{},methods:{popupVisible:function(){this.triggerEvent("on-visible")},getDefaultAddress:function(e){var t=this,r=(0,n.default)(s.$user)||{};return new Promise((function(n,i){s.request().get("/myshow/ajax/tx/V2/address/getAddressById?recipientAddressId="+e).host("showApi").query({sellChannel:7,wxOpenId:r.openId,token:r.token,userType:r.type}).end().then((function(e){return e.body})).then((function(e){var t=e.code,r=e.data;if(200===t&&r)r.recipientName.length>10&&(r.recipientName=r.recipientName.slice(0,10)+"..."),n(r);else if(1407===t||1414===t)throw new Error(msg)})).catch((function(e){t.toast(e)}))}))},showAddressAdd:function(){i.get("_address_edit_info")&&i.set("_address_edit_info",null),wx.navigateTo({url:"/pages/showsubs/general-info/address"})},showAddressEdit:function(e){var r=this,n=e.detail;return function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,r){return function n(s,i){try{var d=t[s](i),o=d.value}catch(e){return void r(e)}if(!d.done)return Promise.resolve(o).then((function(e){n("next",e)}),(function(e){n("throw",e)}));e(o)}("next")}))}}(regeneratorRuntime.mark((function e(){var s;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,r.getDefaultAddress(n.recipientAddressId);case 2:s=e.sent,i.set("_address_edit_info",t({},s,{regionText:s.provinceName+" "+s.cityName})),wx.navigateTo({url:"/pages/showsubs/general-info/address"});case 5:case"end":return e.stop()}}),e,r)})))()},onAddressDel:function(e){var t=this.data.defaultAddress,r=e.detail;t&&r.recipientAddressId===t.recipientAddressId&&this.setData({defaultAddress:null})},bindAddress:function(e){this.setData({defaultAddress:e.detail}),this.triggerEvent("on-selectAddr",e.detail),this.popupVisible()}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/showsubs/invoice/components/popup-address/index.js'});require("pages/showsubs/invoice/components/popup-address/index.js");