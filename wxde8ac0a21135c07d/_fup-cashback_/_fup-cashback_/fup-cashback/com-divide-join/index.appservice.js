$gwx87_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_3 || [];
function gz$gwx87_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([3,'onClose'])
Z(z[1])
Z([[7],[3,'showAd']])
Z([[2,'!'],[[7],[3,'subscribed']]])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_3=true;
var x=['./fup-cashback/com-divide-join/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_3_1()
var cT=_v()
_(r,cT)
if(_oz(z,0,e,s,gg)){cT.wxVkey=1
var hU=_mz(z,'com-divide-basemodal',['bind:clickbg',1,'bind:close',1],[],e,s,gg)
var oV=_v()
_(hU,oV)
if(_oz(z,3,e,s,gg)){oV.wxVkey=1
}
var cW=_v()
_(hU,cW)
if(_oz(z,4,e,s,gg)){cW.wxVkey=1
}
oV.wxXCkey=1
cW.wxXCkey=1
_(cT,hU)
}
cT.wxXCkey=1
cT.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-divide-join/index.wxml'] = [$gwx87_XC_3, './fup-cashback/com-divide-join/index.wxml'];else __wxAppCode__['fup-cashback/com-divide-join/index.wxml'] = $gwx87_XC_3( './fup-cashback/com-divide-join/index.wxml' );
	;__wxRoute = "fup-cashback/com-divide-join/index";__wxRouteBegin = true;__wxAppCurrentFile__="fup-cashback/com-divide-join/index.js";define("fup-cashback/com-divide-join/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/objectSpread2"),e=require("../js-request/index"),i=e.updateSubscribeStatus,a=(e.joinDivide,require("../js-lx/index").lx);Component({properties:{visible:{type:Boolean,value:!1,observer:function(t){t&&this.handleMV()}},subscribed:{type:Boolean,value:!1},spaceId:{type:String,value:""},basicInfo:{type:Object,value:{},observer:function(t){t&&this.setData({defaultTip:"报名人次 >".concat(t.baseThreshold||"","可瓜分，未达人数美团币自动退回")})}},ad:{type:Object,value:{},observer:function(t){var e=(t||{}).materials;e&&this.setData({showAd:!!e,btnName:e.buttonText||"",middleImg:e.middlePng||"",tip:e.context||""})}}},data:{curSubscribe:!0,showAd:!1,btnName:"我要报名",middleImg:"https://p0.meituan.net/travelcube/155b83d385057b0ad193c97129a67866283705.png",tip:"",defaultTip:"报名结束时若人数未达标，美团币自动退回"},attached:function(){},methods:{handleMV:function(){this.data.visible&&a.mv("b_fup_49c5o8uv_mv",t(t({},this.formartMvMcData()),{},{jw_event_type:"show"}),{cid:"c_fup_t2jliton"})},formartMvMcData:function(){var t=this.data,e=t.subscribed,i=t.ad,a=t.spaceId,s="jingwan",n="-999",r="-999";try{var c=JSON.parse(i?i.trackingInfo.POSITION:"{}");s=c.campaign_platform||"-999",n=c.utm_source||"-999",r=c.campaign_id||"-999"}catch(t){}return{biz_id:i&&i.materials?i.materials.bizId:"-999",ad_id:i?i.id:"-999",fin_biz:"fup",pos_id:a||"-999",popup_type:e?0:1,campaign_id:r,campaign_platform:s,utm_source:n}},onCheckChange:function(){this.setData({curSubscribe:!this.data.curSubscribe})},onConfirm:function(){a.mc("b_fup_49c5o8uv_mc",t(t({},this.formartMvMcData()),{},{button_status:this.data.curSubscribe,jw_event_type:"click"}),{cid:"c_fup_t2jliton"});var e=this.data.curSubscribe;!this.subscribed&&e&&i({type:1,status:1}),this.triggerEvent("join")},onClose:function(){this.triggerEvent("close")}},pageLifetimes:{show:function(){this.handleMV()}}});
},{isPage:false,isComponent:true,currentFile:'fup-cashback/com-divide-join/index.js'});require("fup-cashback/com-divide-join/index.js");