$gwx23_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_6 || [];
function gz$gwx23_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_6=true;
var x=['./pages/mendian_taro/components/cartDot/cartDot.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_6_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/components/cartDot/cartDot.wxml'] = [$gwx23_XC_6, './pages/mendian_taro/components/cartDot/cartDot.wxml'];else __wxAppCode__['pages/mendian_taro/components/cartDot/cartDot.wxml'] = $gwx23_XC_6( './pages/mendian_taro/components/cartDot/cartDot.wxml' );
	;__wxRoute = "pages/mendian_taro/components/cartDot/cartDot";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/components/cartDot/cartDot.js";define("pages/mendian_taro/components/cartDot/cartDot.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../model/basedata");new(require("../../../../bases/component").JDComponent)({data:{dotX:0,dotY:0,showDot:!1,hideCartDot:!0,cartcartAnimationX:"",cartcartAnimationY:"",hide_good_box:!0,bus_x:0,bus_y:0,height:0},attached:function(){var i=(0,t.getGlobalData)().systemInfo.screenHeight,s=void 0===i?667:i;this.busPos={x:20,y:s}},methods:{addToCart:function(t){this.finger={};var i={};this.finger.x=t.touches[0].clientX,this.finger.y=t.touches[0].clientY,this.finger.x>this.busPos.x?this.busPos.y-this.finger.y<250?i.x=this.busPos.x:i.x=(this.finger.x-this.busPos.x)/2+this.busPos.x:i.x=(this.busPos.x-this.finger.x)/2+this.finger.x,this.finger.y<this.busPos.y?i.y=this.finger.y:i.y=this.busPos.y,this.linePos=this.bezier([this.busPos,i,this.finger],30),this.startAnimation()},setDelayTime:function(t){var i=this;return new Promise(function(s,e){i.$setTimeout(function(){s()},t)})},createAnimation:function(i,s){var e=this,n=(0,t.getGlobalData)("systemInfo"),a=n.screenWidth,o=void 0===a?375:a,r=n.screenHeight,h=o,u=(void 0===r?667:r)-50,x=this,y=x.flyX(h,i),c=x.flyY(u,s);x.setData({dotX:i,dotY:s,showDot:!0}),x.setDelayTime(100).then(function(){return x.setData({cartAnimationX:y.export(),cartAnimationY:c.export()}),x.setDelayTime(400)}).then(function(){x.setData({cartAnimationX:e.flyX(0,0,0).export(),cartAnimationY:e.flyY(0,0,0).export(),showDot:!1})})},flyX:function(t,i,s){var e=wx.createAnimation({duration:s||400,timingFunction:"linear"});return e.translateX(-i).step(),e},flyY:function(t,i,s){var e=wx.createAnimation({duration:s||400,timingFunction:"ease-in"});return e.translateY(t-i).step(),e},bezier:function(t,i){for(var s=[],e=[],n=[],a=Math.sqrt(Math.pow(t[1].x-t[0].x,2)+Math.pow(t[1].y-t[0].y,2)),o=a/i,r=Math.sqrt(Math.pow(t[2].x-t[1].x,2)+Math.pow(t[2].y-t[1].y,2))/i,h=(t[1].y-t[0].y)/(t[1].x-t[0].x),u=(t[2].y-t[1].y)/(t[2].x-t[1].x),x=Math.atan(h),y=Math.atan(u),c=1;c<=i;c++){var f=o*c,m=r*c,b={};b.x=f*Math.cos(x)+t[0].x,b.y=f*Math.sin(x)+t[0].y,e.push(b);var d={};d.x=m*Math.cos(y)+t[1].x,d.y=m*Math.sin(y)+t[1].y,n.push(d);var l=(d.y-b.y)/(d.x-b.x),g=Math.atan(l),v=f/a*Math.sqrt(Math.pow(d.x-b.x,2)+Math.pow(d.y-b.y,2)),p={};p.x=v*Math.cos(g)+b.x,p.y=v*Math.sin(g)+b.y,s.push(p)}return{bezier_points:s}},startAnimation:function(){var t=this;if(!this.timer){var i=0,s=this,e=s.linePos.bezier_points;i=e.length,this.setData({hide_good_box:!1,bus_x:s.finger.x,bus_y:s.finger.y}),this.timer=this.$setInterval(function(){e[--i]&&void 0!==e[i].x&&s.setData({bus_x:e[i].x,bus_y:e[i].y}),i<1&&(t.$clearInterval(s.timer),s.timer=null,s.setData({hide_good_box:!0}),s.triggerEvent("downEnd"))},16)}}}});
},{isPage:false,isComponent:true,currentFile:'pages/mendian_taro/components/cartDot/cartDot.js'});require("pages/mendian_taro/components/cartDot/cartDot.js");