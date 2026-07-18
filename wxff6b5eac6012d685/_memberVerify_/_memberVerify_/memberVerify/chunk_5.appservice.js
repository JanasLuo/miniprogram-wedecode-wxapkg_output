$gwx10_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_5 || [];
function gz$gwx10_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'member-info-progress'])
Z([3,'finish-progress'])
Z([[7],[3,'showCertificationFlag']])
Z(z[2])
Z(z[2])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_5=true;
var x=['./memberVerify/pages/personRoleChoose/personRoleChoose.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_5_1()
var fQC=_n('view')
_rz(z,fQC,'class',0,e,s,gg)
var hSC=_n('view')
_rz(z,hSC,'class',1,e,s,gg)
var oTC=_v()
_(hSC,oTC)
if(_oz(z,2,e,s,gg)){oTC.wxVkey=1
}
var cUC=_v()
_(hSC,cUC)
if(_oz(z,3,e,s,gg)){cUC.wxVkey=1
}
oTC.wxXCkey=1
cUC.wxXCkey=1
_(fQC,hSC)
var cRC=_v()
_(fQC,cRC)
if(_oz(z,4,e,s,gg)){cRC.wxVkey=1
}
cRC.wxXCkey=1
_(r,fQC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['memberVerify/pages/personRoleChoose/personRoleChoose.wxml'] = [$gwx10_XC_5, './memberVerify/pages/personRoleChoose/personRoleChoose.wxml'];else __wxAppCode__['memberVerify/pages/personRoleChoose/personRoleChoose.wxml'] = $gwx10_XC_5( './memberVerify/pages/personRoleChoose/personRoleChoose.wxml' );
	;__wxRoute = "memberVerify/pages/personRoleChoose/personRoleChoose";__wxRouteBegin = true;__wxAppCurrentFile__="memberVerify/pages/personRoleChoose/personRoleChoose.js";define("memberVerify/pages/personRoleChoose/personRoleChoose.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/defineProperty"),a=getApp(),r=require("../../../utils/request");Page({data:{buttonClicked:!1,showCertificationFlag:!0,checkedPersonMemberRoleType:"",personMemberRoleTypeArray:[{value:"1",name:"我是运动员",disabled:!1,roleStatus:"",roleImg:"../../images/person-player.png"},{value:"2",name:"我是教练员",disabled:!1,roleStatus:"",roleImg:"../../images/person-coach.png"},{value:"3",name:"我是裁判员",disabled:!1,roleStatus:"",roleImg:"../../images/preson-referee.png"},{value:"4",name:"我是评测员",disabled:!1,roleStatus:"",roleImg:"../../images/preson-assessor.png"}]},onLoad:function(e){e.hasOwnProperty("certificationFlag")&&("1"==e.certificationFlag&&this.setData({showCertificationFlag:!1}));this.getRoleInfo()},clickPersonMemberNext:function(){r.buttonClicked(this);var e=this.data.checkedPersonMemberRoleType;e?wx.navigateTo({url:"../personMemberWrite/personMemberWrite?personMemberRoleType="+e}):wx.showToast({title:"请选择个人会员角色",icon:"none",duration:1500})},getRoleInfo:function(){var t=this;r.post(a.globalData.ctaUrl+"approvalData/queryAllRole",{},(function(a){if(a.data.success){var r=a.data.data;if("3"!=r.normalPlayerStatus){var o;t.setData((e(o={},"personMemberRoleTypeArray[0].disabled",!0),e(o,"personMemberRoleTypeArray[0].roleStatus",r.normalPlayerStatus),o))}if("3"!=r.normalCoachStatus){var s;t.setData((e(s={},"personMemberRoleTypeArray[1].disabled",!0),e(s,"personMemberRoleTypeArray[1].roleStatus",r.normalCoachStatus),s))}if("3"!=r.normalRefereeStatus){var l;t.setData((e(l={},"personMemberRoleTypeArray[2].disabled",!0),e(l,"personMemberRoleTypeArray[2].roleStatus",r.normalRefereeStatus),l))}if("3"!=r.normalAssessorStatus){var n;t.setData((e(n={},"personMemberRoleTypeArray[3].disabled",!0),e(n,"personMemberRoleTypeArray[3].roleStatus",r.normalAssessorStatus),n))}}else wx.showToast({title:a.data.msg,icon:"none",duration:1500})}))},radioChange:function(e){this.setData({checkedPersonMemberRoleType:e.detail.value})}});
},{isPage:true,isComponent:true,currentFile:'memberVerify/pages/personRoleChoose/personRoleChoose.js'});require("memberVerify/pages/personRoleChoose/personRoleChoose.js");