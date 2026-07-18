$gwx14_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_29 || [];
function gz$gwx14_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleTouchMove'])
Z([3,'handleTouchStart'])
Z([3,'recommend'])
Z([3,'comments-recommend'])
Z([[7],[3,'imgLoadList']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_29=true;
var x=['./pages/showsubs/comments/components/recommend/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_29_1()
var t5K=_mz(z,'view',['bindtouchmove',0,'bindtouchstart',1,'class',1,'id',2],[],e,s,gg)
var e6K=_n('img-load')
_rz(z,e6K,'imgLoadList',4,e,s,gg)
_(t5K,e6K)
_(r,t5K)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/comments/components/recommend/index.wxml'] = [$gwx14_XC_29, './pages/showsubs/comments/components/recommend/index.wxml'];else __wxAppCode__['pages/showsubs/comments/components/recommend/index.wxml'] = $gwx14_XC_29( './pages/showsubs/comments/components/recommend/index.wxml' );
	;__wxRoute = "pages/showsubs/comments/components/recommend/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/comments/components/recommend/index.js";define("pages/showsubs/comments/components/recommend/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=require("miniprogram-computed"),t="https://p0.meituan.net/scarlett/df920c7d5ef1d07c97df6cb76008fe5a4440.png",a="https://p1.meituan.net/scarlett/e9d4b110ed2344edf7a41a7e43a7fdc66886.png",n="https://p0.meituan.net/scarlett/8de4cad9b98b37f172d1d2738f92b1a06779.png",r="https://p0.meituan.net/scarlett/40ce1358e17a6130f1f77a1995da81787125.png",c="https://p0.meituan.net/scarlett/08dd2995c9f7c49700737642887c39a36892.png",s="https://p0.meituan.net/scarlett/7f2d9c7bd2b3dee758fe69d75a7c7bb17227.png";Component({behaviors:[e],data:{isActive:!1,stars:[t,t,t,t,t],score:0,imgLoadList:[t,a,n,r,c,s,"https://p0.meituan.net/scarlett/4494cf3c4cd081378d37b24f884856b56997.png"]},properties:{receivedScore:{type:Number,value:0}},watch:{score:function(e){var i=[];switch(e){case 1:i=[n];break;case 2:i=[a];break;case 3:i=[a,n];break;case 4:i=[a,a];break;case 5:i=[a,a,n];break;case 6:i=[a,a,a];break;case 7:i=[r,r,r,c];break;case 8:i=[r,r,r,r];break;case 9:i=[r,r,r,r,c];break;case 10:i=[s,s,s,s,s]}for(;i.length<5;)i.push(t);this.setData({stars:i}),this.triggerEvent("bindGetScore",e)},receivedScore:function(e){e&&!this.data.score&&this.setData({score:e})}},methods:{getBoundingClientRect:function(){var e=this;return new Promise((function(t){var a={},n=wx.createSelectorQuery().in(e);n.select("#comments-recommend").boundingClientRect((function(e){var n=e.top,r=e.bottom;a={top:n,left:e.left,right:e.right,bottom:r},t(a)})),n.exec()}))},handleTouchStart:function(e){var t=e.touches[0],a=t.pageX,n=t.pageY;this.handleCalc({pageX:a,pageY:n})},handleTouchMove:function(e){var t=e.touches[0],a=t.pageX,n=t.pageY;this.handleCalc({pageX:a,pageY:n})},handleCalc:function(e){var t=this,a=e.pageX,n=e.pageY;return function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,a){return function n(r,c){try{var s=t[r](c),i=s.value}catch(e){return void a(e)}if(!s.done)return Promise.resolve(i).then((function(e){n("next",e)}),(function(e){n("throw",e)}));e(i)}("next")}))}}(regeneratorRuntime.mark((function e(){var r,c,s,i,o,u,p;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.getBoundingClientRect();case 2:if(r=e.sent,c=r.left,s=r.right,i=r.top,o=r.bottom,!(a<c||a>s||n<i||n>o)){e.next=6;break}return e.abrupt("return");case 6:(u=(a-c)/(s-c))&&(p=Math.ceil(10*u),t.setData({score:p}));case 8:case"end":return e.stop()}}),e,t)})))()}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/showsubs/comments/components/recommend/index.js'});require("pages/showsubs/comments/components/recommend/index.js");