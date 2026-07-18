$gwx23_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_4 || [];
function gz$gwx23_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'bottomContent']],[[7],[3,'bottomData']]])
Z([a,[3,'bottom-tab '],[[2,'?:'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'bottomData']],[3,'tipTypeCode']],[1,22]],[[2,'=='],[[6],[[7],[3,'bottomData']],[3,'tipTypeCode']],[1,1]]],[1,'rest'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'isIphoneX']],[1,'isIphoneX'],[1,'']]])
Z([[7],[3,'place']])
Z([[7],[3,'startPrice']])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_4=true;
var x=['./pages/mendian_taro/components/bottomTab/bottomTab.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_4_1()
var e2=_v()
_(r,e2)
if(_oz(z,0,e,s,gg)){e2.wxVkey=1
var b3=_n('view')
_rz(z,b3,'class',1,e,s,gg)
var o4=_v()
_(b3,o4)
if(_oz(z,2,e,s,gg)){o4.wxVkey=1
}
var x5=_v()
_(b3,x5)
if(_oz(z,3,e,s,gg)){x5.wxVkey=1
}
o4.wxXCkey=1
x5.wxXCkey=1
_(e2,b3)
}
e2.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/components/bottomTab/bottomTab.wxml'] = [$gwx23_XC_4, './pages/mendian_taro/components/bottomTab/bottomTab.wxml'];else __wxAppCode__['pages/mendian_taro/components/bottomTab/bottomTab.wxml'] = $gwx23_XC_4( './pages/mendian_taro/components/bottomTab/bottomTab.wxml' );
	;__wxRoute = "pages/mendian_taro/components/bottomTab/bottomTab";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/components/bottomTab/bottomTab.js";define("pages/mendian_taro/components/bottomTab/bottomTab.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../utils/locationHelper"),e=require("../../model/basedata"),o=require("../../../../bases/component"),i=require("../../utils/util");new o.JDComponent({properties:{bottomData:{type:Object,value:{},observer:function(t,e,o){this.setData({place:!1,startPrice:!1,bottomContent:""});var r={isShow:!1};if(t){var a=void 0;if(t.errorCode)return this.setData({isShowBottom:!1}),void this.triggerEvent("showevent",r);var n=t.totalPrice?t.totalPrice:0,s=t.initialDeliveryPrice?t.initialDeliveryPrice:0;if(1==t.tipTypeCode)a="当前位置超出门店配送范围",this.setData({bottomContent:a,place:!0});else if(22==t.tipTypeCode)a="门店休息中",this.setData({bottomContent:a});else if(!n&&s)a="当前门店起送价"+t.initialDeliveryPrice+"元",this.setData({bottomContent:a});else if(n&&parseFloat(n)<parseFloat(s)){var d=(0,i.minus)(s,n);a="当前门店已购买"+t.totalPrice+"元，差",this.setData({bottomContent:a,startPrice:!0,buyCur:d})}a&&(r.isShow=!0)}this.triggerEvent("showevent",r)}}},data:{isIphoneX:!1,bottomContent:"",place:!1,startPrice:!1,buyCur:0},methods:{goMergeOrder:function(t){var e=t.currentTarget.dataset.promotionid;this.$goto("/pages/mendian_taro/pages/mergeOrder/mergeOrder?promotionId="+e+"&promotionType=1","navigateTo")},changePlace:function(){this.openSelectAddress()},openSelectAddress:function(){var e=this;(0,t.showAddressSelectPage)().then(function(t){if(t&&t.hasOwnProperty("provinceId")){var o=t.detailAddress,i=t.fourAddress,r=void 0===i?"":i,a=t.lng,n=void 0===a?0:a,s=t.lat,d=void 0===s?0:s,c=t.provinceId,l=void 0===c?0:c,v=t.cityId,p=void 0===v?0:v,h=t.countyId,u=void 0===h?0:h,g=t.townId,m=void 0===g?0:g;e.triggerEvent("changeplace",{orderLng:n,orderLat:d,locationId:l+"-"+p+"-"+u+"-"+m,addressText:o||r})}})}},attached:function(){(0,e.getGlobalData)().systemInfo.notch&&this.setData({isIphoneX:!0})}});
},{isPage:false,isComponent:true,currentFile:'pages/mendian_taro/components/bottomTab/bottomTab.js'});require("pages/mendian_taro/components/bottomTab/bottomTab.js");