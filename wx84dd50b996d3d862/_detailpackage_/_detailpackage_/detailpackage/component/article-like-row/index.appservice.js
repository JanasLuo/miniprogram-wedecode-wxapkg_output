$gwx7_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_3 || [];
function gz$gwx7_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'likeBoxShow']])
Z([3,'handleLike'])
Z([3,'like-content'])
Z([3,'like-icon'])
Z([[7],[3,'likeStatus']])
Z([[2,'!'],[[7],[3,'likeStatus']]])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_3=true;
var x=['./detailpackage/component/article-like-row/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_3_1()
var cT=_v()
_(r,cT)
if(_oz(z,0,e,s,gg)){cT.wxVkey=1
var hU=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var oV=_n('view')
_rz(z,oV,'class',3,e,s,gg)
var cW=_v()
_(oV,cW)
if(_oz(z,4,e,s,gg)){cW.wxVkey=1
}
var oX=_v()
_(oV,oX)
if(_oz(z,5,e,s,gg)){oX.wxVkey=1
}
cW.wxXCkey=1
oX.wxXCkey=1
_(hU,oV)
_(cT,hU)
}
cT.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/component/article-like-row/index.wxml'] = [$gwx7_XC_3, './detailpackage/component/article-like-row/index.wxml'];else __wxAppCode__['detailpackage/component/article-like-row/index.wxml'] = $gwx7_XC_3( './detailpackage/component/article-like-row/index.wxml' );
	;__wxRoute = "detailpackage/component/article-like-row/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/component/article-like-row/index.js";define("detailpackage/component/article-like-row/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e,t=(e=require("../../../utils/debounce.js"))&&e.__esModule?e:{default:e};Component({properties:{bizType:{type:Number,value:0},bizId:{type:Number,value:0},likeCount:{type:Number,value:0,observer:function(e){e&&this.likeBoxShowClick()}},likeStatus:{type:Boolean,value:!1}},data:{likeBoxShow:!1,likeCountFormat:""},methods:{likeBoxShowClick:function(){var e=this.data,t=e.likeCount,i=e.likeBoxShow;if(!(t<10)){var l=t;t>1e4&&(l="".concat((t/1e4).toFixed(1),"万")),this.setData({likeBoxShow:!0,likeCountFormat:l}),i||getApp().AH_STAT.Event.stat("evt","show","auto_login_enter_window_show",{source:4})}},handleLike:(0,t.default)((function(){if(!this.data.likeStatus){this.triggerEvent("like");var e=this.data,t=e.bizType,i=e.bizId,l=!1;[3,14].includes(t)&&(l=!0),getApp().AH_STAT.Event.stat("evt","click",{"true-like":"video_details_zan_click","true-cancle-like":"video_details_cancle_zan_click","false-like":"article_details_zan_click","false-cancle-like":"article_details_cancle_zan_click"}["".concat(l,"-like")],{bizType:t,bizId:i})}}),300)}});
},{isPage:false,isComponent:true,currentFile:'detailpackage/component/article-like-row/index.js'});require("detailpackage/component/article-like-row/index.js");