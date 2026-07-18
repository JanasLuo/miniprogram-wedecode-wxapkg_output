$gwx48_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx48_XC_26 || [];
function gz$gwx48_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx48_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx48_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onFingerLongPress'])
Z([3,'onClickPop'])
Z([3,'widthFix'])
Z([[2,'==='],[[6],[[7],[3,'popupData']],[3,'singlePictureSupportPress']],[1,'support']])
Z([[6],[[7],[3,'popupData']],[3,'singlePictureUrl']])
Z([3,'width: 620rpx; height: auto'])
})(__WXML_GLOBAL__.ops_cached.$gwx48_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx48_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx48_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx48_XC_26=true;
var x=['./waimai-bargain-sub1/async-market-components/shequn-activity/wxgroup-popup/components/singlePic-popup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx48_XC_26_1()
var x3J=_n('view')
_rz(z,x3J,'bind:longpress',0,e,s,gg)
var o4J=_mz(z,'image',['bind:tap',1,'mode',1,'showMenuByLongpress',2,'src',3,'style',4],[],e,s,gg)
_(x3J,o4J)
_(r,x3J)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx48_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx48_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-bargain-sub1/async-market-components/shequn-activity/wxgroup-popup/components/singlePic-popup/index.wxml'] = [$gwx48_XC_26, './waimai-bargain-sub1/async-market-components/shequn-activity/wxgroup-popup/components/singlePic-popup/index.wxml'];else __wxAppCode__['waimai-bargain-sub1/async-market-components/shequn-activity/wxgroup-popup/components/singlePic-popup/index.wxml'] = $gwx48_XC_26( './waimai-bargain-sub1/async-market-components/shequn-activity/wxgroup-popup/components/singlePic-popup/index.wxml' );
	;__wxRoute = "waimai-bargain-sub1/async-market-components/shequn-activity/wxgroup-popup/components/singlePic-popup/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-bargain-sub1/async-market-components/shequn-activity/wxgroup-popup/components/singlePic-popup/index.js";define("waimai-bargain-sub1/async-market-components/shequn-activity/wxgroup-popup/components/singlePic-popup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../utils/commonResourceModal.js"),t=require("../../../../../adapter/base/baseComponent/index.js"),a=require("../../utils/constants.js");(0,t.baseComponent)({properties:{popupData:{type:Object,value:null},cid:{type:String,value:""},lxData:{type:Object,value:null}},methods:{onFingerLongPress:function(){var t=this.properties,i=t.popupData,o=t.lxData,s=t.cid,p=i.singlePictureSupportPress,r=i.showStyleType,n=i.chatDim;"support"===p&&(this.$base.lxmc("b_waimai_gtes4be0_mc",s,{chat_form:a.popupType[r],chat_dim:n}),(0,e.commonResourceModalMc)(o))},onClickPop:function(){var e="pinhaofan-joinChatGroup-V2"===this.properties.lxData.activity_id?"b_waimai_fgbl6zf7_mc":"b_waimai_sy68d063_mc";this.triggerEvent("jump",{bid:e})}}});
},{isPage:false,isComponent:true,currentFile:'waimai-bargain-sub1/async-market-components/shequn-activity/wxgroup-popup/components/singlePic-popup/index.js'});require("waimai-bargain-sub1/async-market-components/shequn-activity/wxgroup-popup/components/singlePic-popup/index.js");