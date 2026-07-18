$gwx_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_7 || [];
function gz$gwx_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'idx'])
Z([3,'ele'])
Z([[6],[[7],[3,'itemdata']],[3,'rewards1']])
Z(z[0])
Z([[2,'==='],[[6],[[7],[3,'ele']],[3,'rewardType']],[1,1]])
Z([[2,'==='],[[6],[[7],[3,'ele']],[3,'rewardType']],[1,2]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_7=true;
var x=['./component/activity/task-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_7_1()
var fYB=_v()
_(r,fYB)
var cZB=function(o2B,h1B,c3B,gg){
var l5B=_v()
_(c3B,l5B)
if(_oz(z,4,o2B,h1B,gg)){l5B.wxVkey=1
}
var a6B=_v()
_(c3B,a6B)
if(_oz(z,5,o2B,h1B,gg)){a6B.wxVkey=1
}
l5B.wxXCkey=1
a6B.wxXCkey=1
return c3B
}
fYB.wxXCkey=2
_2z(z,2,cZB,e,s,gg,fYB,'ele','idx','idx')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['component/activity/task-item/index.wxml'] = [$gwx_XC_7, './component/activity/task-item/index.wxml'];else __wxAppCode__['component/activity/task-item/index.wxml'] = $gwx_XC_7( './component/activity/task-item/index.wxml' );
	;__wxRoute = "component/activity/task-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="component/activity/task-item/index.js";define("component/activity/task-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=i(require("../../../utils/util.js")),t=require("../../../service/complex/activity-helper.js"),a=i(require("../../../service/complex/taskOption.js"));function i(e){return e&&e.__esModule?e:{default:e}}var n=0;Component({properties:{pageUnload:{type:Boolean,observer:function(){n&&clearInterval(n)}},className:{type:String,value:""},itemdata:{type:Object,observer:function(e){var a=this;if(e&&20===e.taskType){var i=e.completeTime,r=e.cooldownTime;if(!i||i<=0)return;n&&clearInterval(n),n=setInterval((function(){var e=(0,t.handelTaskInterval)(i,r);(e<=0||!e)&&clearInterval(n),a.setData({countdown:(0,t.handelTaskInterval)(i,r)})}),1e3)}}}},data:{openWxProMiniStatus:!1,openWxOfficialArticle:!1,guideAddMini:!1,giftShow:!1,successInfo:"",signShareInfo:{title:"签到做任务，超多礼品等你换"},countdown:-1},pageLifetimes:{show:function(){this.data.openWxOfficialArticle&&(this.data.openWxOfficialArticle=!1,(0,t.completeTaskClick)(this,14))}},methods:e.default.extend(!0,{},a.default)});
},{isPage:false,isComponent:true,currentFile:'component/activity/task-item/index.js'});require("component/activity/task-item/index.js");