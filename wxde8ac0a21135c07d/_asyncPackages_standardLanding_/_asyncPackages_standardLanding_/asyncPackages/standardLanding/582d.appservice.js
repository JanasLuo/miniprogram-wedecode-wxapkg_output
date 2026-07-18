$gwx43_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_17 || [];
function gz$gwx43_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popFinish'])
Z([1,true])
Z([3,'\x27\x27'])
Z([3,'#fff'])
Z([1,false])
Z(z[4])
Z(z[1])
Z(z[1])
Z(z[2])
Z([[7],[3,'show']])
Z(z[1])
Z([3,'center'])
Z([3,'100'])
Z([3,'free-pop'])
Z([3,'bg'])
Z([[6],[[7],[3,'popData']],[3,'bgPic']])
Z([[9],[[8],'width',[1,'600rpx']],[[8],'height',[1,'640rpx']]])
Z([[7],[3,'day']])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_17=true;
var x=['./asyncPackages/standardLanding/582d.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_17_1()
var o8J=_mz(z,'agde',['bindclose',0,'closeOnClickMask',1,'containerStyle',1,'customIpxBarColor',2,'isCatchTouchMove',3,'isFullScreen',4,'isShowIpxBar',5,'mask',6,'maskStyle',7,'show',8,'showCloseButton',9,'type',10,'zIndex',11],[],e,s,gg)
var c9J=_n('view')
_rz(z,c9J,'class',13,e,s,gg)
var lAK=_mz(z,'aebi',['class',14,'src',1,'webpConf',2],[],e,s,gg)
_(c9J,lAK)
var o0J=_v()
_(c9J,o0J)
if(_oz(z,17,e,s,gg)){o0J.wxVkey=1
}
o0J.wxXCkey=1
_(o8J,c9J)
_(r,o8J)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/582d.wxml'] = [$gwx43_XC_17, './asyncPackages/standardLanding/582d.wxml'];else __wxAppCode__['asyncPackages/standardLanding/582d.wxml'] = $gwx43_XC_17( './asyncPackages/standardLanding/582d.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/582d";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/582d.js";define("asyncPackages/standardLanding/582d.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("./_api.js").qw.Component;getApp().yx_req("./b8a1.js")(t)(new function(){this.methods={showDrawResult:function(){var t=this,e=(new Date).getTime(),i=this.data.popData.endTime,a=void 0===i?0:i;if(a&&!this.resultCountTimeInterval){var s,n=a,r=a-e,o=864e5;r>o&&(n=e+r%o,s=Math.floor(r/o)),this.setData({day:s,endTimeNoDay:n}),this.resultCountTimeInterval=setInterval((function(){a>=(e=1e3*(e/1e3+1))?t.setData({resultNowTime:e}):(clearInterval(t.resultCountTimeInterval),t.resultCountTimeInterval=null,t.triggerEvent("timeout"))}),1e3)}},close:function(){this.triggerEvent("activeClick")}},this.properties={show:{type:Boolean},popData:{type:Object,observer:function(t){this.showDrawResult()}}},this.data={}});
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/582d.js'});require("asyncPackages/standardLanding/582d.js");