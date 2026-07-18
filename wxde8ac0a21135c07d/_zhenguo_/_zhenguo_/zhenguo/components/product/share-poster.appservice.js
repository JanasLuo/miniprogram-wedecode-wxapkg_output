$gwx29_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_15 || [];
function gz$gwx29_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'bindClickClose'])
Z([[7],[3,'isShow']])
Z([3,'main-container'])
Z(z[1])
Z(z[0])
Z([3,'close-container'])
Z([3,'https://p0.meituan.net/travelcube/7c84f21deeb5911aeaba0cba1b5418ff180.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_15=true;
var x=['./zhenguo/components/product/share-poster.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_15_1()
var cUC=_mz(z,'phx-dialog',['bindhide',0,'value',1],[],e,s,gg)
var oVC=_n('view')
_rz(z,oVC,'class',2,e,s,gg)
var lWC=_v()
_(oVC,lWC)
if(_oz(z,3,e,s,gg)){lWC.wxVkey=1
}
var aXC=_mz(z,'view',['bindtap',4,'class',1],[],e,s,gg)
var tYC=_n('image')
_rz(z,tYC,'src',6,e,s,gg)
_(aXC,tYC)
_(oVC,aXC)
lWC.wxXCkey=1
_(cUC,oVC)
_(r,cUC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['zhenguo/components/product/share-poster.wxml'] = [$gwx29_XC_15, './zhenguo/components/product/share-poster.wxml'];else __wxAppCode__['zhenguo/components/product/share-poster.wxml'] = $gwx29_XC_15( './zhenguo/components/product/share-poster.wxml' );
	;__wxRoute = "zhenguo/components/product/share-poster";__wxRouteBegin = true;__wxAppCurrentFile__="zhenguo/components/product/share-poster.js";define("zhenguo/components/product/share-poster.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=require("../../npm/@zhenguo/cbt-enhancement/injections/component.js").Component,i=require("../../npm/@mtfe/weapp-privacy-api/index.js").default,n=(t=require("../../npm/helpers/get-app/index.js"))&&t.__esModule?t:{default:t},o=require("../../npm/core/mt-img.js");var r=function(t){return t?Math.ceil(t/100):0},a=(0,n.default)();e({properties:{product:Object},data:{isShow:!1,dpr:2,width:null,height:null},methods:{reportError:function(t,e){e?a.reportError(t,e):a.reportError(t),console.error(t,e),setTimeout((function(){i.hideLoading()}),3e3)},getSizeAfterZoom:function(t){return t&&isFinite(t)?t*this.data.dpr/2:0},generatePoster:function(){var t=this;this.properties.product&&this.properties.product.title?(i.showLoading({title:"加载中..."}),this.setData({isShow:!0,dpr:2,width:null,height:null}),this.getCanvasPromise().then((function(e){t.renderCanvas(e),a.stats.moduleView("b_airbnb_wfx1qd8b_mv",{goods_id:t.properties.product&&t.properties.product.productId})})).catch((function(e){i.showToast({title:"生成海报失败，请重试",icon:"none"}),t.reportError(e)}))):i.showToast({title:"房源信息获取失败，请重试",icon:"none"})},getCanvasPromise:function(){var t=this;return new Promise((function(e,i){var n=t.createSelectorQuery();try{n.select("#posterCanvas").fields({node:!0,size:!0}).exec((function(t){try{t[0].node?e(t[0]):i("获取海报节点失败")}catch(t){i(t)}}))}catch(t){i(t)}}))},getImageInfoPromise:function(t,e){return new Promise((function(n,o){i.getImageInfo({src:e,success:function(e){var i=t.createImage();i.onload=function(){n(i)},i.onerror=function(t){o(t)},i.src=e.path},fail:function(t){o(t)}})}))},getProductData:function(){var t=this.properties.product;return t&&1===t.productCategory?this.getMinsuProductInfo(t):t&&2===t.productCategory?this.getDistProductInfo(t):null},getMinsuProductInfo:function(t){var e,i=t,n=t&&t.productPrice;if(!i)return null;switch(i.rentType){case 1:e="独立房间·"+(i.rentLayoutRoom||1)+"室"+(i.bedCount||1)+"床·";break;case 2:e="合住房间·独立床位";break;default:e="独享整套房源·"+(i.layoutRoom||"-")+"室"+(i.bedCount||"-")+"床·"}e=e+"可住"+(i.productRpInfo&&i.productRpInfo.maxCheckinGuests||0)+"人";var a=i.productMediaInfoList||[],c=a.find((function(t){return 0===t.mediaCategory}))||a[0],s=c&&c.mediaUrl||"https://p0.meituan.net/travelcube/c3bce0137c3688a9f894673212c59882125480.png",d=r(n.avgFinalPrice),l=r(n.price);return{productId:i.productId,title:i.title,desc:e,coverImage:(0,o.meituanImageUrl)(s,{w:622,h:414,e:1,c:1,Q:80}),displayPrice:d||l||"-",originalPrice:d>0&&d<l?l:null}},getDistProductInfo:function(t){var e=t;if(!e)return null;var i=e.coverImage||"https://p0.meituan.net/travelcube/c3bce0137c3688a9f894673212c59882125480.png";return{productId:e.productId,title:e.title,desc:e.description,coverImage:(0,o.meituanImageUrl)(i,{w:622,h:414,e:1,c:1,Q:80}),displayPrice:null,originalPrice:null}},renderCanvas:function(t){var e=void 0===t?{}:t,n=e.node,o=e.width,r=e.height,a=n.getContext("2d");if(!a)return i.showToast({title:"context获取失败，请重试",icon:"none"}),void this.reportError("[P1]-context获取失败",{level:"info"});this._canvas=n;var c=i.getSystemInfoSync().pixelRatio;this.setData({dpr:c||2,width:o,height:r}),n.width=o*c,n.height=r*c,a.scale(this.data.dpr,this.data.dpr),a.clearRect(0,0,o,r),a.save(),this.drawArcRectPath(a,0,0,o,r,24),a.clip(),a.fillStyle="#fff",a.fill(),a.restore(),this.renderHeadImage(n,a),this.renderTitle(n,a),this.renderSubTitle(n,a),this.renderHorizontalLine(n,a),this.renderQrcode(n,a),this.renderLogoAndText(n,a)},renderHeadImage:function(t,e){var i=this.getProductData(),n=i&&i.coverImage;this.drawHeadImage(t,e,n)},renderTitle:function(t,e){var i=this.getProductData(),n=i&&i.title;this.drawText(e,{x:16,y:231,text:n,fontWeight:"bold",fontSize:16,lineHeight:22,maxWidth:303,maxLine:2,color:"#252525"})},renderSubTitle:function(t,e){var i=this.getProductData()||{},n=i.displayPrice;if(this.drawText(e,{x:16,y:285,text:i.desc,fontSize:12,lineHeight:16,maxWidth:n?180:303,maxLine:1,color:"#252525"}),n){var o=this.data.width-16;if(this.drawText(e,{x:o,y:288,text:"/晚",fontSize:12,lineHeight:12,textAlign:"right",color:"#ccc"}),o-=e.measureText("/晚").width,i.originalPrice){var r="¥"+i.originalPrice;this.drawText(e,{x:o,y:289,text:r,fontFamily:'"MTfin-Regular3.0"',fontWeight:"bold",fontSize:12,lineHeight:12,textAlign:"right",color:"#ccc"});var a=e.measureText(r).width;e.beginPath(),e.moveTo(o,295),e.lineTo(o-a,295),e.closePath(),e.lineWidth=1,e.strokeStyle="rgba(204, 204, 204, 0.5)",e.stroke(),o-=a}o-=2,this.drawText(e,{x:o,y:282,text:String(i.displayPrice),fontFamily:'"MTfin-Regular3.0"',fontSize:20,fontWeight:"bold",lineHeight:20,textAlign:"right",color:"#C0352F"}),o-=e.measureText(String(i.displayPrice)).width,this.drawText(e,{x:o,y:287,text:"¥",fontFamily:'"MTfin-Regular3.0"',fontWeight:"bold",fontSize:12,lineHeight:12,textAlign:"right",color:"#C0352F"})}},renderHorizontalLine:function(t,e){e.fillStyle="rgba(229,229,229,0.5)",e.fillRect(16,321,303,1)},renderQrcode:function(t,e){var n=this,o=this.getProductData(),r=o&&o.productId,c=30-("s~ws~~"+r).length,s=a.stats.phxWakeUp&&a.stats.phxWakeUp.phx_wake_up_source;s&&(s=s.replace(/[\W]/g,"")),s||(s="wxd");var d=r?"s~ws~"+s.slice(0,c)+"~"+r:"";this.drawImage(t,e,{url:"https://h5-zhenguo.meituan.com/ecf/mpqrcode?scene="+d+"&page=pages%2Fproduct%2Fproduct",x:19,y:334,width:82,height:82}).catch((function(t){i.showToast({title:"二维码下载失败，请重试",icon:"none"}),n.reportError("[P1]-canvas二维码下载失败",{level:"info",msg:JSON.stringify({err:t})})}))},renderLogoAndText:function(t,e){this.drawImage(t,e,{url:"https://p0.meituan.net/travelcube/703d4a6267ed85597ebb4a5bcf84a2023201.png",x:121,y:353,width:90,height:20}),this.drawText(e,{x:121,y:385,text:"长按识别二维码，看看我推荐的民宿",fontSize:12,lineHeight:12,color:"#252525"})},drawHeadImage:function(t,e,n){var o=this;i.showLoading({title:"加载中..."}),this.getImageInfoPromise(t,n).then((function(t){e.save(),o.drawArcRectPath(e,12,12,312,206,16),e.clip(),e.drawImage(t,12,12,312,206),e.restore(),i.hideLoading()})).catch((function(t){i.showToast({title:"房源封面加载失败，请重试",icon:"none"}),o.reportError("[P2]-canvas房源封面下载失败",{level:"info",msg:JSON.stringify({err:t})})}))},drawImage:function(t,e,n){var o=n.url,r=n.x,a=n.y,c=n.width,s=n.height;return this.getImageInfoPromise(t,o).then((function(t){return e.save(),e.drawImage(t,r,a,c,s),e.restore(),i.hideLoading(),t})).catch((function(t){return Promise.reject(t)}))},drawArcRectPath:function(t,e,i,n,o,r){void 0===r&&(r=0);var a=Array.isArray(r)?r:[r,r,r,r],c=a[0],s=a[1],d=a[2],l=a[3];t.beginPath(),t.moveTo(e+c,i),t.lineTo(e+n-s,i),t.arcTo(e+n,i,e+n,i+s,s),t.lineTo(e+n,i+o-d),t.arcTo(e+n,i+o,e+n-d,i+o,d),t.lineTo(e+l,i+o),t.arcTo(e,i+o,e,i+o-l,l),t.lineTo(e,i+c),t.arcTo(e,i,e+c,i,c),t.closePath()},drawText:function(t,e){var i=e.x,n=e.y,o=e.text,r=e.fontWeight,a=void 0===r?"normal":r,c=e.fontSize,s=void 0===c?40:c,d=e.fontFamily,l=void 0===d?"sans-serif":d,h=e.lineHeight,u=e.maxWidth,f=e.maxLine,g=void 0===f?null:f,p=e.textAlign,m=void 0===p?"left":p,v=e.color,w=void 0===v?"#323233":v;if("string"==typeof o)if(t.font="normal "+a+" "+s+"px "+l,t.fillStyle=w,t.textBaseline="middle",t.textAlign=m,u){for(var x=o.split(""),T="",P=n,y=g,b=0;b<x.length;b++){var I;if(T+=x[b],t.measureText(T+(null!==(I=x[b+1])&&void 0!==I?I:"")).width>u&&(1===y&&(T=T.slice(0,T.length-1)+"..."),S(T,P),P+=null!=h?h:s,T="",null!==y&&y--,0===y))return}S(T,P)}else t.fillText(o,i,n+s/2);function S(e,n){var o=e;" "===o[0]&&(o=o.substr(1)),t.fillText(o,i,n+s/2)}},bindClickSave:function(){var t=this,e=function(){i.showLoading({title:"图片保存中..."}),i.canvasToTempFilePath({x:0,y:0,width:t.data.width,height:t.data.height,destWidth:t.data.width*(t.data.dpr||2),destHeight:t.data.height*(t.data.dpr||2),fileType:"png",quality:1,canvas:t._canvas,success:function(t){i.saveImageToPhotosAlbum({_mt:{sceneToken:"pt-7abfd4f3cb8dd167"},filePath:t.tempFilePath,success:function(){i.hideLoading(),i.showToast({title:"图片已保存至本地相册",icon:"none"})},fail:function(t){i.hideLoading(),i.showToast({title:"保存失败，请重试或截图分享",icon:"none"}),a.reportError("[P1]-Canvas图片保存失败",{level:"info",msg:JSON.stringify(t||{})})}})},fail:function(t){i.hideLoading(),i.showToast({title:"保存失败，请重试或截图分享",icon:"none"}),a.reportError("[P1]-Canvas输出图片失败",{level:"info",msg:JSON.stringify(t||{})})}})};a.stats.moduleClick("b_airbnb_hqn2qsww_mc",{goods_id:this.properties.product&&this.properties.product.productId}),i.getSetting({success:function(t){void 0===t.authSetting["scope.writePhotosAlbum"]?i.authorize({_mt:{sceneToken:"pt-7abfd4f3cb8dd167"},scope:"scope.writePhotosAlbum",success:function(){e()},fail:function(){i.showToast({title:"相册权限授权失败，请截图分享",icon:"none"})}}):!1===t.authSetting["scope.writePhotosAlbum"]?i.showModal({title:"温馨提示",content:"需要您授权保存到相册的权限",success:function(t){t.confirm&&i.openSetting({success:function(t){t.authSetting["scope.writePhotosAlbum"]?e():i.showToast({title:"相册权限授权失败，请截图分享",icon:"none"})}})}}):e()}})},bindClickClose:function(){this.setData({isShow:!1})}}});
},{isPage:false,isComponent:true,currentFile:'zhenguo/components/product/share-poster.js'});require("zhenguo/components/product/share-poster.js");