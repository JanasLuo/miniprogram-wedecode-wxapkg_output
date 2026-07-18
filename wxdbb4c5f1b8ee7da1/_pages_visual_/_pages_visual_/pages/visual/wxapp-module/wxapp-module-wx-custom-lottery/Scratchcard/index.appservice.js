$gwx36_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx36_XC_8 || [];
function gz$gwx36_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx36_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx36_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx36_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx36_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx36_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx36_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx36_XC_8=true;
var x=['./pages/visual/wxapp-module/wxapp-module-wx-custom-lottery/Scratchcard/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx36_XC_8_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx36_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx36_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/visual/wxapp-module/wxapp-module-wx-custom-lottery/Scratchcard/index.wxml'] = [$gwx36_XC_8, './pages/visual/wxapp-module/wxapp-module-wx-custom-lottery/Scratchcard/index.wxml'];else __wxAppCode__['pages/visual/wxapp-module/wxapp-module-wx-custom-lottery/Scratchcard/index.wxml'] = $gwx36_XC_8( './pages/visual/wxapp-module/wxapp-module-wx-custom-lottery/Scratchcard/index.wxml' );
	;__wxRoute = "pages/visual/wxapp-module/wxapp-module-wx-custom-lottery/Scratchcard/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/visual/wxapp-module/wxapp-module-wx-custom-lottery/Scratchcard/index.js";define("pages/visual/wxapp-module/wxapp-module-wx-custom-lottery/Scratchcard/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){let t=getApp();t.MovieComponent({properties:{compData:{type:Object,observer(t){this.setData({compData:t})}},compProps:{type:Object,observer(t){this.setData({compProps:t})}},compStyle:{type:Object,observer(t){const{width:s,scratchWidth:i,scratchHeight:a,scratchTop:h}=t;this.setData({compStyleObj:{...t,width:("number"==typeof s?s:600)+"rpx",scratchWidth:("number"==typeof i?i:480)+"rpx",scratchHeight:("number"==typeof a?a:150)+"rpx",scratchTop:("number"==typeof h?h:70)+"rpx"}})}},compId:{type:String,observer(t){this.setData({compId:t})}}},data:{},methods:{init(){this.show=!1,this.clearPoints=[];this.createSelectorQuery().select("#"+this.canvasId).fields({node:!0,size:!0}).exec(t=>{this.canvas=t[0].node,this.ctx=this.canvas.getContext("2d"),this.canvas.width=t[0].width,this.canvas.height=t[0].height,this.totalArea=this.canvas.width*this.canvas.height,this.drawMask()})},drawMaskColor(){this.ctx.fillStyle=this.maskColor,this.ctx.fillRect(0,0,this.canvas.width,this.canvas.height),this.maskTips&&this.drawMaskTips()},async drawMaskImg(){const t=this;let s=this.canvas.createImage();this.maskImg.indexOf("http")>-1?await wx.getImageInfo({src:this.maskImg,success(t){s.src=t.path},fail(t){drawMaskColor()}}):s.src=this.maskImg,s.onload=function(i){t.ctx.drawImage(s,0,0,t.canvas.width,t.canvas.height),t.maskTips&&t.drawMaskTips()},s.onerror=function(t){drawMaskColor()}},drawMaskTips(){this.ctx.font=100*this.maskTipsFontSize+"rpx MaoYanHeiTi-H-H",this.ctx.fillStyle=this.maskTipsColor,this.ctx.textAlign="center",this.ctx.textBaseline="middle";const t=this.canvas.width/2,s=this.canvas.height/2;let i=this.ctx.measureText(this.maskTips);this.ctx.fillText(this.maskTips,t,s,i.width)},drawMask(){this.maskImg?this.drawMaskImg():this.drawMaskColor()},touchStart(t){this.eraser(t,!0)},touchMove(t){this.eraser(t)},touchEnd(){this.show&&(this.ctx.clearRect(0,0,this.canvas.width,this.canvas.height),this.couponActivityCode&&this.gotoActivityCounponPage())},eraser(t,s){let i=this.clearPoints.length,a=0,h=t.touches[0].x,e=t.touches[0].y,o=h-this.size,c=e-this.size;s&&this.clearPoints.push({x1:o,y1:c,x2:o+this.r,y2:c+this.r});for(let t of this.clearPoints){if(!(t.x1>h||t.y1>e||t.x2<h||t.y2<e))break;a++}i===a&&this.clearPoints.push({x1:o,y1:c,x2:o+this.r,y2:c+this.r}),this.clearPoints.length&&this.r*this.r*this.clearPoints.length>this.scale*this.totalArea&&(this.show=!0),this.ctx.clearRect(o,c,this.r,this.r)},gotoActivityCounponPage(){t.goto("https://m.maoyan.com/coupon/activity?activity_code="+this.couponActivityCode)}},lifetimes:{attached(){const{couponActivityCode:t,maskColor:s="#ccc",maskImg:i,maskTips:a,maskTipsColor:h="#9a0112",maskTipsFontSize:e=14,scale:o=.75,size:c=6}=this.data.compData||{};this.canvasId=this.data.compId,this.couponActivityCode=t,this.maskColor=s,this.maskImg=i,this.maskTips=a,this.maskTipsColor=h,this.maskTipsFontSize=e||14,this.size=c||6,this.r=2*this.size,this.area=this.r*this.r,this.scale=o||.75},ready(){this.init()}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/visual/wxapp-module/wxapp-module-wx-custom-lottery/Scratchcard/index.js'});require("pages/visual/wxapp-module/wxapp-module-wx-custom-lottery/Scratchcard/index.js");