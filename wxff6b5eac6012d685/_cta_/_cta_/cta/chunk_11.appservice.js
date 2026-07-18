$gwx8_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_3 || [];
function gz$gwx8_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'courseRemark']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_3=true;
var x=['./cta/pages/learn/learn.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_3_1()
var fKB=_v()
_(r,fKB)
if(_oz(z,0,e,s,gg)){fKB.wxVkey=1
}
fKB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cta/pages/learn/learn.wxml'] = [$gwx8_XC_3, './cta/pages/learn/learn.wxml'];else __wxAppCode__['cta/pages/learn/learn.wxml'] = $gwx8_XC_3( './cta/pages/learn/learn.wxml' );
	;__wxRoute = "cta/pages/learn/learn";__wxRouteBegin = true;__wxAppCurrentFile__="cta/pages/learn/learn.js";define("cta/pages/learn/learn.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp(),a=require("../../../utils/util");Page({data:{title:"",courseId:null,currentTime:null,duration:null,relationId:null,seekValue:null,statusName:null,classStatus:null,videoControls:!0,courseName:"",courseTeacher:"",courseDuration:"",courseUrl:""},onLoad:function(t){t.id&&this.setData({courseId:t.id}),this.getCourseAndRelationDetail()},onReady:function(){},onShow:function(){},onHide:function(){this.updateUserProgressAndStatus()},onUnload:function(){this.updateUserProgressAndStatus()},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){},bindplay:function(t){console.log("点击开始播放");var a=t.currentTarget.id;if(this.videoContext=wx.createVideoContext(a),0===this.data.classStatus)return this.videoContext.stop(),void wx.showToast({title:"课程培训已结束",icon:"none",duration:3e3});null==this.data.currentTime&&null!=this.data.seekValue&&this.videoContext.seek(this.data.seekValue),this.updateUserProgressAndStatus(t)},bindtimeupdate:function(t){this.setData({currentTime:Math.floor(t.detail.currentTime)})},bindloadedmetadata:function(t){this.setData({duration:Math.floor(t.detail.duration)})},bindpause:function(t){console.log("暂停了"),this.updateUserProgressAndStatus(t)},bindended:function(t){console.log("播放结束"),this.updateUserProgressAndStatus(t)},updateUserProgressAndStatus:function(e){var s=this,o=wx.getStorageSync("openId");console.log("openId is "+o);var n={courseId:this.data.courseId,openId:o,progress:this.data.currentTime,duration:this.data.duration,id:this.data.relationId};a.post(t.globalData.url+"tp-base/api/traincourseuserrelation/submit",n,(function(t){200==t.data.code&&s.setData({relationId:t.data.data.id,statusName:t.data.data.statusName})}),(function(t){console.error("加载失败"+t.errMsg)}),"正在加载...",!1)},getCourseAndRelationDetail:function(e){var s=this;a.requestGet(t.globalData.url+"tp-base/api/traincourseuserrelation/detail",{openId:wx.getStorageSync("openId"),courseId:this.data.courseId},(function(t){null!=t.data.data.id&&s.setData({relationId:t.data.data.id,seekValue:t.data.data.progress,statusName:t.data.data.statusName,classStatus:t.data.data.classStatus,videoControls:0!==t.data.data.classStatus}),null!=t.data.data.trainCourse&&s.setData({courseName:t.data.data.trainCourse.name,courseTeacher:t.data.data.trainCourse.teacher,courseDuration:t.data.data.trainCourse.duration,courseUrl:t.data.data.trainCourse.url,courseRemark:t.data.data.trainCourse.remark})}))}});
},{isPage:true,isComponent:true,currentFile:'cta/pages/learn/learn.js'});require("cta/pages/learn/learn.js");