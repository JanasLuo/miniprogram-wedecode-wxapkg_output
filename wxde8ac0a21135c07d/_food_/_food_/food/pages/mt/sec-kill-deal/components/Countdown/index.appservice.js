$gwx53_XC_89=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx53_XC_89 || [];
function gz$gwx53_XC_89_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_XC_89_1)return __WXML_GLOBAL__.ops_cached.$gwx53_XC_89_1
__WXML_GLOBAL__.ops_cached.$gwx53_XC_89_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([[2,'>'],[[2,'+'],[[2,'+'],[[7],[3,'_d0']],[[7],[3,'_d1']]],[[7],[3,'_d2']]],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx53_XC_89_1);return __WXML_GLOBAL__.ops_cached.$gwx53_XC_89_1
}
__WXML_GLOBAL__.ops_set.$gwx53_XC_89=z;
__WXML_GLOBAL__.ops_init.$gwx53_XC_89=true;
var x=['./food/pages/mt/sec-kill-deal/components/Countdown/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx53_XC_89_1()
var c16=_v()
_(r,c16)
if(_oz(z,0,e,s,gg)){c16.wxVkey=1
var o26=_v()
_(c16,o26)
if(_oz(z,1,e,s,gg)){o26.wxVkey=1
}
o26.wxXCkey=1
}
c16.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx53_XC_89";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx53_XC_89();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food/pages/mt/sec-kill-deal/components/Countdown/index.wxml'] = [$gwx53_XC_89, './food/pages/mt/sec-kill-deal/components/Countdown/index.wxml'];else __wxAppCode__['food/pages/mt/sec-kill-deal/components/Countdown/index.wxml'] = $gwx53_XC_89( './food/pages/mt/sec-kill-deal/components/Countdown/index.wxml' );
	;__wxRoute = "food/pages/mt/sec-kill-deal/components/Countdown/index";__wxRouteBegin = true;__wxAppCurrentFile__="food/pages/mt/sec-kill-deal/components/Countdown/index.js";define("food/pages/mt/sec-kill-deal/components/Countdown/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../@babel/runtime/helpers/slicedToArray"),t=require("../../../npm/@max/jsx2mp-runtime_1.0.17-liwanlu02-100905.6"),r=function(e){return e<10?"0".concat(e):e};var n=function(n){var i=n.startTime,u=n.endTime,o=n.endCallback,a=function(e,t){var r=Date.now(),n=e>r;return{countdownTime:n?e-r:t-r,status:n?"该套餐即将进行限时秒杀":"该套餐正在进行限时秒杀",timerPrefix:n?"距开始":"距结束"}}(i,u),m=a.countdownTime,c=a.status,d=a.timerPrefix,f=function(r,n){var i=(0,t.useState)(r<0?0:r),u=e(i,2),o=u[0],a=u[1],m=(0,t.useRef)({timerId:void 0,remainTime:o});(0,t.useEffect)((function(){return function(){clearTimeout(m.current.timerId)}}),[]),(0,t.useEffect)((function(){0!==m.current.remainTime||"function"!=typeof n?(clearTimeout(m.current.timerId),m.current.timerId=setTimeout((function(){var e=m.current.remainTime-1e3;e<0&&(e=0),m.current.remainTime=e,a(e)}),990)):n()}),[r,n]);var c=o>0?Math.floor(o/864e5%365):0;return{hour:o>0?24*c+Math.floor(o/36e5%24):0,minute:o>0?Math.floor(o/6e4%60):0,second:o>0?Math.floor(o/1e3%60):0}}(m,o),s=f.hour,l=f.minute,T=f.second;this._updateData({_d0:s,_d1:l,_d2:T,_d3:c,_d4:d,_d5:r(s),_d6:r(l),_d7:r(T)}),this._updateMethods({})};Component((0,t.createComponent)(n,{}));
},{isPage:false,isComponent:true,currentFile:'food/pages/mt/sec-kill-deal/components/Countdown/index.js'});require("food/pages/mt/sec-kill-deal/components/Countdown/index.js");