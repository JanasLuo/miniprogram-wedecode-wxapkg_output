$gwx4_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4_XC_3 || [];
function gz$gwx4_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx4_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx4_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx4_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx4_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx4_XC_3=true;
var x=['./myTraining/pages/myTrainingCourses/myTrainingCourses.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_XC_3_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx4_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['myTraining/pages/myTrainingCourses/myTrainingCourses.wxml'] = [$gwx4_XC_3, './myTraining/pages/myTrainingCourses/myTrainingCourses.wxml'];else __wxAppCode__['myTraining/pages/myTrainingCourses/myTrainingCourses.wxml'] = $gwx4_XC_3( './myTraining/pages/myTrainingCourses/myTrainingCourses.wxml' );
	;__wxRoute = "myTraining/pages/myTrainingCourses/myTrainingCourses";__wxRouteBegin = true;__wxAppCurrentFile__="myTraining/pages/myTrainingCourses/myTrainingCourses.js";define("myTraining/pages/myTrainingCourses/myTrainingCourses.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../utils/util3.js");Page({data:{list:[],page:1,sum:""},getList:function(a){var i=this,s=wx.getStorageSync("userObj");t.request({url:"entry/wxapp/mytraining",data:{id:s.uid,page:a,type:"1"},success:function(t){t.data.data.orders.forEach((function(t,a){"0"===t.lesson_type&&i.data.list.push(t)})),i.setData({list:i.data.list,sum:t.data.data.total})}})},spxq:function(t){wx.navigateTo({url:"../../../train/pages/videoDetails/videoDetails?id="+t.currentTarget.dataset.id})},onLoad:function(t){},onShow:function(){this.setData({list:[]}),this.getList(this.data.page)},onReachBottom:function(){this.data.page<Math.ceil(Number(this.data.sum)/10)&&(this.getList(this.data.page+1),this.setData({page:this.data.page+1}))}});
},{isPage:true,isComponent:true,currentFile:'myTraining/pages/myTrainingCourses/myTrainingCourses.js'});require("myTraining/pages/myTrainingCourses/myTrainingCourses.js");