$gwx28_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_16 || [];
function gz$gwx28_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showDialog']])
Z([3,'hideDialog'])
Z([3,'doNothing'])
Z([3,'backdrop'])
Z([3,'nullFuncButBindStats'])
Z([3,'reviewShare'])
Z([[2,'!'],[[7],[3,'isWxVideoSence']]])
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_16=true;
var x=['./pages/cinemasub/sub-package/components/likeShare/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_16_1()
var eLQ=_v()
_(r,eLQ)
if(_oz(z,0,e,s,gg)){eLQ.wxVkey=1
var bMQ=_mz(z,'view',['bindtap',1,'catchtouchmove',1,'class',2],[],e,s,gg)
var oNQ=_mz(z,'view',['catchtap',4,'class',1],[],e,s,gg)
var xOQ=_v()
_(oNQ,xOQ)
if(_oz(z,6,e,s,gg)){xOQ.wxVkey=1
}
xOQ.wxXCkey=1
_(bMQ,oNQ)
_(eLQ,bMQ)
}
var oPQ=_n('slot')
_(r,oPQ)
eLQ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/cinemasub/sub-package/components/likeShare/_index.wxml'] = [$gwx28_XC_16, './pages/cinemasub/sub-package/components/likeShare/_index.wxml'];else __wxAppCode__['pages/cinemasub/sub-package/components/likeShare/_index.wxml'] = $gwx28_XC_16( './pages/cinemasub/sub-package/components/likeShare/_index.wxml' );
	;__wxRoute = "pages/cinemasub/sub-package/components/likeShare/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/cinemasub/sub-package/components/likeShare/_index.js";define("pages/cinemasub/sub-package/components/likeShare/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e,t=require("../../../../../scripts/draw-img"),a=(e=t)&&e.__esModule?e:{default:e},i=require("./_rgbUtils"),o=getApp(),r=o.require("scripts/movie"),n=r.userMarkedMovieCount,s=r.markedCountType,d=o.require("scripts/wxacode-unlimit").getWxcode,l="shareImageCanvas";o.MovieComponent({properties:{movieData:{type:Object,value:{},observer:"movieDataChange"},fromPage:String,noCustomNavigation:{type:Boolean,value:!1},showWishAnimation:{type:Boolean,value:!1},wishStatusImg:{type:String,optionalTypes:[null],value:""},wishStatusContent:{type:String,optionalTypes:[null],value:""}},data:{isWxVideoSence:"1175"===o.scene||"1177"===o.scene},attached:function(){},methods:{movieDataChange:function(e){var t=this;return e&&e.img&&!this.colorPromise?(this.colorPromise=new Promise((function(a,r){var n=e.img;n=(n=o.img(n,44,60)).replace(/^(http:\/\/)/g,"https://");var s=(new Date).getTime(),d=setTimeout((function(){r({imgUrl:n,err:{errMsg:"get image colors timeout"},downLoadDuration:(new Date).getTime()-s,currentPages:o.pages().map((function(e){return e.route})),movieId:e.id})}),15e3);wx.getImageInfo({src:n,success:function(h){i.utils.colors(h.path,l,{success:function(e){clearTimeout(d),t.colorObj=e,a()},fail:function(a){t.colorPromise=void 0,clearTimeout(d),r({imgUrl:n,err:a,downLoadDuration:(new Date).getTime()-s,currentPages:o.pages().map((function(e){return e.route})),movieId:e.id})},width:44,height:60})},fail:function(a){t.colorPromise=void 0,clearTimeout(d),r({imgUrl:n,err:a,downLoadDuration:(new Date).getTime()-s,currentPages:o.pages().map((function(e){return e.route})),movieId:e.id})}})})),this.colorPromise):this.colorPromise},saveImage:function(){var e=this;wx.showLoading({title:"正在保存图片...",mask:!0}),wx.authorize({scope:"scope.writePhotosAlbum",success:function(){o.saveImageToPhotosAlbum({filePath:e.data.shareImageUrl,reportParams:{shareType:4,movieId:e.movieData.id},success:function(t){wx.hideLoading(),e.toast("已保存到你的相册，快去分享吧！"),e.stats("cinema"===e.data.fromPage?"b_movie_j4njihbw_mc":"b_movie_ug6t91ih_mc")},fail:function(e){wx.hideLoading()}})},fail:function(t){e.triggerEvent("showsetting"),wx.hideLoading()}})},drawWhiteBG:function(e){e.beginPath(),e.setGlobalAlpha(1),e.arc(56,56,12,1*Math.PI,1.5*Math.PI),e.arc(694,56,12,1.5*Math.PI,0),e.arc(706,236,6,1.5*Math.PI,.5*Math.PI,!0),e.arc(694,1310,12,0,.5*Math.PI),e.arc(56,1310,12,.5*Math.PI,1*Math.PI),e.arc(44,236,6,.5*Math.PI,1.5*Math.PI,!0),e.lineTo(44,56),e.setFillStyle("white"),e.closePath(),e.fill(),e.draw(!0)},drawOthers:function(){var e=this;return new Promise((function(t,a){var r=e.imgCreater.ctx,l=r.createLinearGradient(0,0,0,1588);l.addColorStop(0,i.utils.rgbToHex(e.colorObj.dominant)),l.addColorStop(1,"#2C2C2C"),r.setFillStyle(l),r.fillRect(0,0,750,1588),r.draw(!0),e.drawWhiteBG(r);var h=o.$user.avatarUrl||o.getPropSafely("wxUserInfo.userInfo.avatarUrl",o.$user),c=o.$user.nickName||o.getPropSafely("wxUserInfo.userInfo.nickName",o.$user),g=e.movieData.levelpathBlack,m=e.movieData.nm;c=c.length>18?c.substring(0,18)+"...":c,m=m.length>18?m.substring(0,18)+"...":m,r.setFontSize(30);var u=r.measureText("《"+m+"》").width,x=r.measureText(c).width;c.length>13&&(c=c.length>13?c.substring(0,13)+"...":c,x=r.measureText(c).width-20);var f=(750-u)/2-94-5;f>0&&(r.setLineWidth(2),r.setLineDash([10,10],0),r.setStrokeStyle("#EDEDED"),r.moveTo(94,236),r.lineTo(94+f,236),r.moveTo(656-f,236),r.lineTo(656,236),r.stroke(),r.draw(!0),r.setLineDash([0,0],0));var v=[{drawType:"image",x:80,y:414,zIndex:4,height:872,width:590,url:o.img(e.movieData.img,590,872)},{drawType:"image",x:136,y:136,zIndex:4,height:84,width:84,url:h,avatar:!0,radius:42},{drawType:"rect",x:194,y:1362,height:146,width:366,lineWidth:1,radius:8,borderColor:"rgba(255, 255, 255, 0.2)",backgroundColor:"rgba(255, 255, 255, 0.2)"},{drawType:"text",color:"#555555",zIndex:4,fontSize:28,textAlign:"left",text:c,x:198,y:96},{drawType:"text",color:"#333333",zIndex:4,fontSize:30,textAlign:"center",text:"《"+m+"》",x:375,y:217},{drawType:"text",color:"#333333",zIndex:4,fontSize:30,textAlign:"center",text:"《"+m+"》",x:374.5,y:216.5},{drawType:"image",x:294,y:332,zIndex:4,height:52,width:162,url:"https://p0.meituan.net/scarlett/f692b11d4973fdc7036e5a6596a97d655209.png"},{drawType:"text",color:"rgba(255, 255, 255, 0.7)",zIndex:4,fontSize:18,textAlign:"center",text:"美团、大众点评和微信的一站式影视信息由猫眼提供",x:375,y:1554},{drawType:"text",color:"#FFFFFF",zIndex:4,fontSize:22,textAlign:"left",text:"猫眼想看分享",x:352,y:1401},{drawType:"text",color:"#FFFFFF",zIndex:4,fontSize:22,textAlign:"left",text:"微信扫码查看更多",x:352,y:1447}];if(e&&e.__data__&&e.__data__.wishStatusImg&&e.__data__.wishStatusContent){var w="string"==typeof e.__data__.wishStatusContent?e.__data__.wishStatusContent.length:0;w&&e.drawWishStatus({x:644-20*w,y:44,width:62+20*w,height:44,topRightRadius:12,bottomLeftRadius:12},v)}if(g&&v.push({drawType:"image",x:200+x,y:92,height:34,width:70,url:g}),e.movieData.sc){var p="cinema"===e.data.fromPage?e.movieData.scDesc:e.movieData.snum+"人评";p=p||"尚无评论";var y=e.movieData.sc;y=Number(y).toFixed(1);var I="猫眼点映评分"===e.movieData.scoreLabel?"点映评分：":"猫眼评分：";v=v.concat([{drawType:"text",color:"#333333",zIndex:4,fontSize:26,textAlign:"left",text:I,x:210,y:275},{drawType:"text",color:"#FE9E00",zIndex:4,fontSize:26,textAlign:"center",text:""+(y||"暂无"),x:362,y:275},{drawType:"text",color:"#333333",zIndex:4,fontSize:26,textAlign:"left",text:"("+p+")",x:394,y:275},{drawType:"text",color:"#333333",zIndex:4,fontSize:26,textAlign:"left",text:I,x:209.5,y:274.5},{drawType:"text",color:"#FE9E00",zIndex:4,fontSize:26,textAlign:"center",text:""+(y||"暂无"),x:361.5,y:274.5},{drawType:"text",color:"#333333",zIndex:4,fontSize:26,textAlign:"left",text:"("+p+")",x:393.5,y:274.5}])}else v.push({drawType:"text",color:"#333333",zIndex:4,fontSize:30,textAlign:"center",text:""+(e.movieData.pubDesc||e.movieData.publish||""),x:375,y:276});e.imgCreater.setExtraData(v);var _=[d({pageurl:"cinema"===e.data.fromPage?"/pages/cinemasub/movie":"/pages/movie/movie",scene:{movieId:e.movieData.id,lstype:"qr"},width:130}),n(e.movieData.id,s.wantToSee).catch((function(t){return e.reportError(t)}))];Promise.all(_).then((function(i){var r=o.getPropSafely("data.markedCount",i[1],0),n=o.getPropSafely("data.content",i[1],"").replace(/{}/,""+r);e.imgCreater.setExtraData([{drawType:"image",x:202,y:1370,zIndex:4,height:130,width:130,url:i[0]},{drawType:"text",color:"#999999",zIndex:4,fontSize:24,textAlign:"left",text:n,x:198,y:140}]),e.imgCreater.draw().then((function(){t()})).catch(a)})).catch((function(e){a(e)}))}))},drawWishStatus:function(e,t){var a=e.x,i=void 0===a?564:a,o=e.y,r=void 0===o?44:o,n=e.width,s=void 0===n?142:n,d=e.height,l=void 0===d?44:d,h=e.radius,c=void 0===h?0:h,g=e.topRightRadius,m=void 0===g?12:g,u=e.bottomLeftRadius,x=void 0===u?12:u,f=e.bottomRightRadius,v=void 0===f?0:f,w=e.topLeftRadius,p=void 0===w?0:w,y=this.imgCreater.ctx;y.save();var I=y.createLinearGradient(i,r,i+s,r+l);I.addColorStop(0,"#6693D8"),I.addColorStop(1,"#8071C2"),y.setFillStyle(I),y.beginPath(),y.moveTo(i+c,r),c||m?y.lineTo(i+s-(c||m),r):y.lineTo(i+s,r),(c||m)&&y.arc(i+s-(c||m),r+(c||m),c||m,1.5*Math.PI,2*Math.PI,!1),c||v?y.lineTo(i+s,r+l-(c||v)):y.lineTo(i+s,r+l),(c||v)&&y.arc(i+s-(c||v),r+l-(c||v),c||v,0,.5*Math.PI,!1),c||x?y.lineTo(i+(c||x),r+l):y.lineTo(i,r+l),(c||x)&&y.arc(i+(c||x),r+l-(c||x),c||x,.5*Math.PI,Math.PI,!1),c||p?y.lineTo(i,r+(c||p)):y.lineTo(i,r),(c||p)&&y.arc(i+(c||p),r+(c||p),c||p,Math.PI,1.5*Math.PI,!1),y.closePath(),y.clip(),y.fillRect(i,r,s,l),y.draw(!0),y.restore(),t.push({drawType:"image",x:i+14,y:r+7,zIndex:4,height:32,width:32,url:this.__data__.wishStatusImg},{drawType:"text",x:i+50,y:r+11,color:"rgba(255,255,255,0.90)",fontweight:600,zIndex:4,fontSize:20,textAlign:"left",text:this.__data__.wishStatusContent})},showLoading:function(){this.createImageError?this.toast("生成图片出错，请稍后重试！"):this.data.shareImageUrl||wx.showLoading({mask:!0,title:"正在生成图片"})},hideDialog:function(e){var t=this;e?this.setData({hideAnimation:!1,showDialog:!1}):this.setData({hideAnimation:!0},(function(){setTimeout((function(){t.setData({showDialog:!1},(function(){t.setData({hideAnimation:!1})}))}),300)}))},showDialog:function(e){var t=this,i=!(arguments.length>1&&void 0!==arguments[1])||arguments[1];if(this.movieData=e,!this.data.shareImageUrl||this&&this.__data__&&this.__data__.wishStatusImg){var r=function(){if(!t.imgCreater){var e={useBgImage:!1,timeout:2e4,canvasId:l,fileType:"jpg",destHeight:1588,destWidth:750,imgArr:[]};t.imgCreater=new a.default(t,e)}setTimeout((function(){t.drawOthers().then((function(){return t.imgCreater.draw()})).then((function(e){t.setData({showDialog:!0,shareImageUrl:e},(function(){var a="cinema"===t.data.fromPage?"b_movie_fjtcqq4u_mv":"b_movie_wsldwa14_mv";t.stats("view",a),t.triggerEvent("setimage",{url:e}),wx.hideLoading()}))})).catch((function(e){o.owl.error.pushError({sec_category:"like share load main image error",content:e,level:"error",category:"jsError",contextData:{}},!1),wx.hideLoading()}))}),200)};this.colorObj?r():this.movieDataChange(this.movieData)?this.movieDataChange(this.movieData).then((function(){r()})).catch((function(a){o.owl.error.pushError({sec_category:"like share load color image error",content:a,level:"error",category:"jsError",contextData:{}},!1),(a=a.err||a)&&a.errMsg&&a.errMsg.indexOf("fail canvas is empty")>=0&&i?t.showDialog(e,!1):t.createImageError=a})):this.createImageError={errMsg:"this.colorPromise is undefined"}}else{this.setData({showDialog:!0});var n="cinema"===this.data.fromPage?"b_movie_fjtcqq4u_mv":"b_movie_wsldwa14_mv";this.stats("view",n)}}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/cinemasub/sub-package/components/likeShare/_index.js'});require("pages/cinemasub/sub-package/components/likeShare/_index.js");