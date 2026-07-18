$gwx_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_26 || [];
function gz$gwx_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_26=true;
var x=['./components/share-image/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_26_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/share-image/index.wxml'] = [$gwx_XC_26, './components/share-image/index.wxml'];else __wxAppCode__['components/share-image/index.wxml'] = $gwx_XC_26( './components/share-image/index.wxml' );
	;__wxRoute = "components/share-image/index";__wxRouteBegin = true;__wxAppCurrentFile__="components/share-image/index.js";define("components/share-image/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(wx.mor_modules=wx.mor_modules||[]).push([[5295],{"dq/2":function(e,t,i){var a=i("BDsD"),r=i("3+UJ");Component({properties:{showTag:{type:Boolean,value:!1},soldPrice:{type:String,value:""},minPrice:{type:String,value:""},originalPrice:{type:String,value:""},shareImgUrl:{type:String,value:""}},data:{canvasType:"mobile"},observers:{shareImgUrl:function(e){e&&this.createCanvas(e)}},methods:{onImgOK:function(e){var t,i=(null===(t=null==e?void 0:e.detail)||void 0===t?void 0:t.path)||"";this.triggerEvent("shareImgOk",{imgTempUrl:i})},replaceHttpWithHttpsGeneral:function(e){return e.startsWith("http://")?"https://"+e.substring(7):e},createCanvas:function(e){var t=this,i=[(0,r.fi)(this.replaceHttpWithHttpsGeneral(e),"_360x234xz.jpg"),"https://gw.alicdn.com/imgextra/i4/O1CN01Z9YDDN267izMT5fbj_!!6000000007615-2-tps-144-45.png","https://gw.alicdn.com/imgextra/i3/O1CN01Pc8yBg1U2Gs7zCAWQ_!!6000000002459-2-tps-189-66.png","https://gw.alicdn.com/imgextra/i4/O1CN01rYkWyy1MEcd4yqM5F_!!6000000001403-2-tps-348-96.png"];Promise.all(i.map(this.downloadImage)).then((function(e){r.OB.isPC?(t.setData({canvasType:"pc"}),t.drawPCCanvas(e)):(t.setData({canvasType:"mobile"}),t.drawMobileCanvas(e))})).catch((function(e){t.triggerEvent("shareImgOk",{imgTempUrl:""})}))},drawPrice:function(e){e.translate(0,136);var t=["bold "+(this.hasOriginalPrice()?"12px":"14px")+" Ping Fang","bold "+(this.hasOriginalPrice()?"16px":"20px")+" Ping Fang","bold "+(this.hasOriginalPrice()?"9px":"11px")+" Ping Fang","normal 9px Ping Fang"];e.font=t[0];var i=e.measureText("¥").width;e.font=t[1];var a=e.measureText(this.properties.minPrice?this.properties.minPrice:this.properties.soldPrice).width,r=0;this.properties.showTag&&(e.font=t[2],r=e.measureText("起").width);var n=0;this.hasOriginalPrice()&&(e.font=t[3],n=e.measureText("原价¥"+this.properties.originalPrice).width);var s=Math.max(i+a+r,n);this.drawText(e,t[0],"#FFFFFF",53-s/2,this.hasOriginalPrice()?15:22,"¥"),this.drawText(e,t[1],"#FFFFFF",53-s/2+i,this.hasOriginalPrice()?16:23,this.properties.minPrice?this.properties.minPrice:this.properties.soldPrice),this.properties.showTag&&this.drawText(e,t[2],"#FFFFFF",53-s/2+i+a,this.hasOriginalPrice()?15:22,"起"),this.hasOriginalPrice()&&this.drawText(e,t[3],"#FFFFFF",53-s/2,27,"原价¥"+this.properties.originalPrice)},hasOriginalPrice:function(){return!!this.properties.originalPrice&&"0"!==this.properties.originalPrice},downloadImage:function(e){return new Promise((function(t,i){wx.getImageInfo({src:e,success:function(e){t(e.path)},fail:function(e){i(e)}})}))},drawText:function(e,t,i,a,r,n){e.font=t,e.fillStyle=i,e.fillText(n,a,r)},drawRoundedRect:function(e,t,i,a,r,n){e.beginPath(),e.moveTo(t+n,i),e.arcTo(t+a,i,t+a,i+n,n),e.arcTo(t+a,i+r,t+a-n,i+r,n),e.arcTo(t,i+r,t,i+r-n,n),e.arcTo(t,i,t+n,i,n),e.closePath()},drawImageOnCanvas:function(e,t,i,a,r,n,s){return new Promise((function(o){var c=e.createImage();c.src=i,c.onload=function(){t.drawImage(c,a,r,n,s),o(0)}}))},drawPCCanvas:function(e){var t=this,i=wx.createCanvasContext("pcCanvas",this);this.drawRoundedRect(i,0,0,210,168,8),i.setFillStyle("#ffe60f"),i.fill(),i.save(),this.drawRoundedRect(i,6,6,198,134,6),i.clip(),i.drawImage(e[0],6,6,198,134),i.restore(),i.drawImage(e[1],81,0,48,15),i.drawImage(e[2],130,143,63,22),i.drawImage(e[3],0,136,116,32),this.drawPrice(i),i.draw(!0,(function(){wx.canvasToTempFilePath({canvasId:"pcCanvas",success:function(e){t.triggerEvent("shareImgOk",{imgTempUrl:e.tempFilePath})},fail:function(e){t.triggerEvent("shareImgOk",{imgTempUrl:""})}},t)}))},drawMobileCanvas:function(e){var t=this;this.createSelectorQuery().select("#myCanvas").fields({node:!0,size:!0}).exec((function(i){return(0,a.mG)(t,void 0,void 0,(function(){var t,n,s,o,c,h,l=this;return(0,a.Jh)(this,(function(a){switch(a.label){case 0:return t=i[0].node,n=t.getContext("2d"),s=r.OB.pixelRatio,o=i[0],c=o.width,h=o.height,t.width=c*s,t.height=h*s,n.scale(s,s),this.drawRoundedRect(n,0,0,c,h,8),n.fillStyle="#ffe60f",n.fill(),n.save(),this.drawRoundedRect(n,6,6,198,134,6),n.clip(),[4,this.drawImageOnCanvas(t,n,e[0],6,6,198,134)];case 1:return a.sent(),n.restore(),[4,this.drawImageOnCanvas(t,n,e[1],81,0,48,15)];case 2:return a.sent(),[4,this.drawImageOnCanvas(t,n,e[2],130,143,63,22)];case 3:return a.sent(),[4,this.drawImageOnCanvas(t,n,e[3],0,136,116,32)];case 4:return a.sent(),this.drawPrice(n),wx.canvasToTempFilePath({canvas:t,success:function(e){l.triggerEvent("shareImgOk",{imgTempUrl:e.tempFilePath})},fail:function(e){l.triggerEvent("shareImgOk",{imgTempUrl:""})}}),[2]}}))}))}))}}})}},function(e){e.O(0,[9986,2993],(function(){return"dq/2",e(e.s="dq/2")})),e.O()}]);
},{isPage:false,isComponent:true,currentFile:'components/share-image/index.js'});require("components/share-image/index.js");