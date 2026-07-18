$gwx46_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx46_XC_44 || [];
function gz$gwx46_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx46_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx46_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx46_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onCardActived'])
Z([3,'onTap'])
Z([3,'assist-task-content'])
Z([3,'task-icon'])
Z([[6],[[7],[3,'item']],[3,'listHeadPicture']])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'originPrice']])
})(__WXML_GLOBAL__.ops_cached.$gwx46_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx46_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx46_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx46_XC_44=true;
var x=['./pepper/pages/activities/join-group-assist-activity/components/qw-activity-award-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx46_XC_44_1()
var cAW=_n('mp-dom-exposure')
_rz(z,cAW,'bindonActived',0,e,s,gg)
var oBW=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var aDW=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(oBW,aDW)
var lCW=_v()
_(oBW,lCW)
if(_oz(z,5,e,s,gg)){lCW.wxVkey=1
var tEW=_v()
_(lCW,tEW)
if(_oz(z,6,e,s,gg)){tEW.wxVkey=1
}
tEW.wxXCkey=1
}
lCW.wxXCkey=1
_(cAW,oBW)
_(r,cAW)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx46_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx46_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pepper/pages/activities/join-group-assist-activity/components/qw-activity-award-item/index.wxml'] = [$gwx46_XC_44, './pepper/pages/activities/join-group-assist-activity/components/qw-activity-award-item/index.wxml'];else __wxAppCode__['pepper/pages/activities/join-group-assist-activity/components/qw-activity-award-item/index.wxml'] = $gwx46_XC_44( './pepper/pages/activities/join-group-assist-activity/components/qw-activity-award-item/index.wxml' );
	;__wxRoute = "pepper/pages/activities/join-group-assist-activity/components/qw-activity-award-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="pepper/pages/activities/join-group-assist-activity/components/qw-activity-award-item/index.js";define("pepper/pages/activities/join-group-assist-activity/components/qw-activity-award-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../router/const"),i=require("../../../../../utils/path"),t=require("../../../../../utils/utils"),r=require("../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("pepper",{privacyMode:!0});Component({properties:{item:{type:Object,value:null},index:{type:Number,value:-1}},data:{},pageLifetimes:{show:function(){(0,t.resetActionValid)()}},methods:{onTap:function(){if((0,t.isActionValid)()){var a=this.properties,n=a.item,s=a.index;this.triggerEvent("onCardTap",{item:n,index:s});var d=n.activityId,o=n.awardId,p=n.taskId;r.navigateTo({url:(0,i.getUrlParams)(e.Routes.joinGroupAssistActivityInfoNew,{aid:d,awardId:o,tid:p})})}},onCardActived:function(){var e=this.properties,i=e.item,t=e.index;this.triggerEvent("onCardActived",{item:i,index:t})}}});
},{isPage:false,isComponent:true,currentFile:'pepper/pages/activities/join-group-assist-activity/components/qw-activity-award-item/index.js'});require("pepper/pages/activities/join-group-assist-activity/components/qw-activity-award-item/index.js");