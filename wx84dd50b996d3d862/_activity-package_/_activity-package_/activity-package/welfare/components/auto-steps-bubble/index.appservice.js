$gwx2_XC_60=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_60 || [];
function gz$gwx2_XC_60_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_60_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_60_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_60_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'newRenderTasks']])
Z([3,'index'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_60_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_60_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_60=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_60=true;
var x=['./activity-package/welfare/components/auto-steps-bubble/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_60_1()
var b7K=_v()
_(r,b7K)
var o8K=function(o0K,x9K,fAL,gg){
var hCL=_mz(z,'auto-steps-task',['index',2,'item',1],[],o0K,x9K,gg)
_(fAL,hCL)
return fAL
}
b7K.wxXCkey=4
_2z(z,0,o8K,e,s,gg,b7K,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_60";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_60();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/welfare/components/auto-steps-bubble/index.wxml'] = [$gwx2_XC_60, './activity-package/welfare/components/auto-steps-bubble/index.wxml'];else __wxAppCode__['activity-package/welfare/components/auto-steps-bubble/index.wxml'] = $gwx2_XC_60( './activity-package/welfare/components/auto-steps-bubble/index.wxml' );
	;__wxRoute = "activity-package/welfare/components/auto-steps-bubble/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/welfare/components/auto-steps-bubble/index.js";define("activity-package/welfare/components/auto-steps-bubble/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../@babel/runtime/helpers/toConsumableArray"),n=require("../../../../@babel/runtime/helpers/asyncToGenerator");Component({properties:{list1:{type:Array,observer:function(e){this.initBlock()}},list2:{type:Array,observer:function(e){this.initBlock()}},remainCount:{type:Number,value:0,observer:function(e){this.initBlock()}}},data:{signShareInfo:{title:"签到做任务，超多礼品等你换"},newRenderTasks:[],lotteryCard:{taskId:-1,simpleName:"去抽奖",_integralOnly:0}},methods:{initBlock:function(){var e=this;this.__renderTimer&&clearTimeout(this.__renderTimer),this.__renderTimer=setTimeout((function(){e.renderList(),clearTimeout(e.__renderTimer)}),200)},renderList:function(){var i=this;return n(e().mark((function n(){var a,s,o,u,l,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:a=i.data,s=a.list1,o=a.list2,u=a.remainCount,l=a.lotteryCard,c=(c=(c=[].concat(t(s),t(o))).filter((function(e){return!e.status}))).filter((function(e,r){return r<4})),i.setData({newRenderTasks:c,lotteryCard:r(r({},l),{},{_integralOnly:u})});case 5:case"end":return e.stop()}}),n)})))()}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/welfare/components/auto-steps-bubble/index.js'});require("activity-package/welfare/components/auto-steps-bubble/index.js");