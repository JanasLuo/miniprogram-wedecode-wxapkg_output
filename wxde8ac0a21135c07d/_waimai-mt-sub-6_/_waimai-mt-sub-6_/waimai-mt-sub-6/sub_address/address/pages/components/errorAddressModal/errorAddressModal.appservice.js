$gwx71_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx71_XC_32 || [];
function gz$gwx71_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx71_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx71_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx71_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'modal-container-img'])
Z([3,'https://p1.meituan.net/travelcube/9d5700d70e103a509ef30f42faa3203612021.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx71_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx71_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx71_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx71_XC_32=true;
var x=['./waimai-mt-sub-6/sub_address/address/pages/components/errorAddressModal/errorAddressModal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx71_XC_32_1()
var x7M=_mz(z,'image',['class',0,'src',1],[],e,s,gg)
_(r,x7M)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx71_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx71_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-6/sub_address/address/pages/components/errorAddressModal/errorAddressModal.wxml'] = [$gwx71_XC_32, './waimai-mt-sub-6/sub_address/address/pages/components/errorAddressModal/errorAddressModal.wxml'];else __wxAppCode__['waimai-mt-sub-6/sub_address/address/pages/components/errorAddressModal/errorAddressModal.wxml'] = $gwx71_XC_32( './waimai-mt-sub-6/sub_address/address/pages/components/errorAddressModal/errorAddressModal.wxml' );
	;__wxRoute = "waimai-mt-sub-6/sub_address/address/pages/components/errorAddressModal/errorAddressModal";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt-sub-6/sub_address/address/pages/components/errorAddressModal/errorAddressModal.js";define("waimai-mt-sub-6/sub_address/address/pages/components/errorAddressModal/errorAddressModal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../store/store.js"),r=require("../../utils/api.js"),n=require("../../utils/util.js"),i=require("../../utils/lxCore.js");function a(e,t,r,n,i,a,o){try{var s=e[a](o),l=s.value}catch(e){return void r(e)}s.done?t(l):Promise.resolve(l).then(n,i)}require("../../../../../../npm/regenerator-runtime/runtime.js");var o=require("../../../../../../waimai-mt/mt-app-adaptor.js"),s=o.Component,l=o.wx,d=0;s({properties:{modalData:{type:Object,value:{}},from:{type:String,value:""}},data:{address:"",newAddress:"",title:""},attached:function(){var e=this.properties.modalData||{},t=(0,n.getExtraAddressDetail)(e.extra),r=t&&t.modifyHint||"";r=this._renderHighLightComponent(r),this.setData({address:e.address_name,newAddress:t&&t.poiInfo&&t.poiInfo.name||"",title:r})},methods:{onModalCloseClick:function(){var o,s=this;return(o=e().mark((function a(){var o,u,c,h,p;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return(o=(0,n.getPageCidAndBid)(s.properties.from))&&(u=s.properties.modalData||{},c=(0,n.getExtraAddressDetail)(u.extra),h="".concat(u.address_name||"null",";").concat(u.house_number||"null"),p=c.poiInfo||{},"".concat(p.name||"null",";").concat(u.house_number||"null"),i.lxCore.moduleClick(o.closeBid,{abnormal_type:c.abnormalType||null,modify_address_comparing:{original:h}},o.cid)),e.prev=2,e.next=5,(0,r.setAddressInfo)({addressId:s.properties.modalData.address_view_id,store:t.store});case 5:e.sent,s.triggerEvent("Cancel"),s.setData({address:"",newAddress:"",title:""}),d=0,e.next=16;break;case 11:e.prev=11,e.t0=e.catch(2),console.log(e.t0),l.showToast({icon:"none",title:"网络异常，请再试一次"}),1===d?(s.triggerEvent("Cancel",{fail:!0}),s.setData({address:"",newAddress:"",title:""}),d=0):d=1;case 16:case"end":return e.stop()}}),a,null,[[2,11]])})),function(){var e=this,t=arguments;return new Promise((function(r,n){var i=o.apply(e,t);function s(e){a(i,r,n,s,l,"next",e)}function l(e){a(i,r,n,s,l,"throw",e)}s(void 0)}))})()},onModalEditClick:function(){var e=(0,n.getPageCidAndBid)(this.properties.from);if(e){var t=this.properties.modalData||{},r=(0,n.getExtraAddressDetail)(t.extra),a="".concat(t.address_name||"null",";").concat(t.house_number||"null"),o=r.poiInfo||{},s="".concat(o.name||"null",";").concat(t.house_number||"null");i.lxCore.moduleClick(e.confirmBid,{abnormal_type:r.abnormalType||"null",modify_address_comparing:{original:a,recommend:s}},e.cid)}this.triggerEvent("Confirm"),this.setData({address:"",newAddress:"",title:""}),d=0},highlightLetterExtra:function(e){if(!e)return[];var t=[];return e.split("<highlight>").forEach((function(e,r){-1===e.indexOf("</highlight>")?t.push({highlight:!1,text:e}):e.split("</highlight>").forEach((function(e,r){0===r?t.push({highlight:!0,text:e}):t.push({highlight:!1,text:e})}))})),t},_renderHighLightComponent:function(e){for(var t="",r=this.highlightLetterExtra(e),n=0;n<r.length;n++)r[n].highlight?t+='<span style="font-weight: bold;color: #FF7700;">'.concat(r[n].text,"</span>"):t+="<span>".concat(r[n].text,"</span>");return t}}});
},{isPage:false,isComponent:true,currentFile:'waimai-mt-sub-6/sub_address/address/pages/components/errorAddressModal/errorAddressModal.js'});require("waimai-mt-sub-6/sub_address/address/pages/components/errorAddressModal/errorAddressModal.js");