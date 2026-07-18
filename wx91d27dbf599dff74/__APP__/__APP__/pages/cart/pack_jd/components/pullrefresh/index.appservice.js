$gwx_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_11 || [];
function gz$gwx_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'curStatus']])
Z([[2,'=='],[[7],[3,'curStatus']],[1,3]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_11=true;
var x=['./pages/cart/pack_jd/components/pullrefresh/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_11_1()
var oFJ=_v()
_(r,oFJ)
if(_oz(z,0,e,s,gg)){oFJ.wxVkey=1
var cGJ=_v()
_(oFJ,cGJ)
if(_oz(z,1,e,s,gg)){cGJ.wxVkey=1
}
cGJ.wxXCkey=1
}
oFJ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/cart/pack_jd/components/pullrefresh/index.wxml'] = [$gwx_XC_11, './pages/cart/pack_jd/components/pullrefresh/index.wxml'];else __wxAppCode__['pages/cart/pack_jd/components/pullrefresh/index.wxml'] = $gwx_XC_11( './pages/cart/pack_jd/components/pullrefresh/index.wxml' );
	;__wxRoute = "pages/cart/pack_jd/components/pullrefresh/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/cart/pack_jd/components/pullrefresh/index.js";define("pages/cart/pack_jd/components/pullrefresh/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var a=arguments[e];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(t[i]=a[i])}return t},e={STOP:0,START:1,READY:2,LOADING:3};new(require("../../../../../bases/component").JDComponent)({properties:{marginTop:{type:Number,value:0},height:{type:Number,value:100},enable:{type:Boolean,value:!0,observer:"reset"},scroll:{type:String,value:""},touchStart:{type:String,value:""},touchMove:{type:String,value:""},touchEnd:{type:String,value:""}},data:{curStatus:e.STOP,uiType:1},attached:function(){this.onPageTouchMove=this.helper.throttle(this.onPageTouchMove,50),this.bindEvents();var t=wx.getSystemInfoSync()||{};this._MinOffSetY=.25*(t.windowHeight||619),this.reset()},detached:function(){this.timeoutId&&(clearTimeout(this.timeoutId),this.timeoutId="")},methods:{bindEvents:function(){var t=this;if(this.page=getCurrentPages().pop(),this.page){var e=this.data,a=e.scroll,i=e.touchStart,n=e.touchMove,s=e.touchEnd;[{name:a,func:this.onPageSrcoll},{name:i,func:this.onPageTouchStart},{name:n,func:this.onPageTouchMove},{name:s,func:this.onPageTouchEnd}].forEach(function(e){if(t.page[e.name]){var a=e.name+"Temp";t[a]=t.page[e.name],t.page[e.name]=function(i){t[a]&&t[a](i),e.func.call(t,i)}}})}},onPageSrcoll:function(t){this._scrollIndex=(this._getDataSet(t)||{}).scrollTop},onPageTouchStart:function(t){if(this.data.enable){var e=(t.touches[0]||t.changedTouches[0]).pageY;!this.startY&&(!this._scrollIndex||this._scrollIndex<10)&&e&&(this.startY=e,this.newY=e)}},onPageTouchMove:function(t){if(this.data.enable){var a=this.data.curStatus;if(this.startY&&a!=e.LOADING){var i=this.getNextStatus(t,!0);this.updateStatus(i)}}},onPageTouchEnd:function(t){if(this.data.enable){var a=this.data.curStatus;this.startY&&a!=e.LOADING&&(this.getNextStatus(t,!1)==e.READY?(this.loadingStartTime=(new Date).getTime(),this.updateStatus(e.LOADING)):this.reset())}},getNextStatus:function(t){var a=!(arguments.length>1&&void 0!==arguments[1])||arguments[1],i=(t.touches[0]||t.changedTouches[0]).pageY,n=i-this.startY,s=i-this.newY;return a&&Math.abs(s)<5?this.data.curStatus:this._scrollIndex>20||a&&s<0?e.STOP:n>=this._MinOffSetY?e.READY:n>=.4*this._MinOffSetY?e.START:(this.newY=this.startY,e.STOP)},updateStatus:function(t){if(t!=this.data.curStatus){this.setData({curStatus:t});var a=void 0;a=t==e.STOP?"close":t==e.LOADING?"loading":"open",this.triggerEvent(a)}},reset:function(){var t=this,a=0;if(!this.timeoutId&&this.loadingStartTime){var i=(new Date).getTime()-this.loadingStartTime;i<700&&(a=700-i)}var n=function(){t.startY=0,t.newY=0,t._scrollIndex=0,t.loadingStartTime=0,t.updateStatus(e.STOP)};this.timeoutId&&(clearTimeout(this.timeoutId),this.timeoutId=""),a>0?this.timeoutId=setTimeout(function(){t.timeoutId="",n()},a):n()},_getDataSet:function(e){return t({},e.currentTarget&&e.currentTarget.dataset,e.target&&e.target.dataset,e.detail,e)}}});
},{isPage:false,isComponent:true,currentFile:'pages/cart/pack_jd/components/pullrefresh/index.js'});require("pages/cart/pack_jd/components/pullrefresh/index.js");