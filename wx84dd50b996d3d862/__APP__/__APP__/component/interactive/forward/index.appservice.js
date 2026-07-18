$gwx_XC_59=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_59 || [];
function gz$gwx_XC_59_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_59_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_59_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_59_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'400'])
Z([3,'wxml2canvas'])
Z([3,'500'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_59_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_59_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_59=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_59=true;
var x=['./component/interactive/forward/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_59_1()
var o2L=_mz(z,'wxml-to-canvas',['height',0,'id',1,'width',1],[],e,s,gg)
_(r,o2L)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_59";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_59();	if (__vd_version_info__.delayedGwx) __wxAppCode__['component/interactive/forward/index.wxml'] = [$gwx_XC_59, './component/interactive/forward/index.wxml'];else __wxAppCode__['component/interactive/forward/index.wxml'] = $gwx_XC_59( './component/interactive/forward/index.wxml' );
	;__wxRoute = "component/interactive/forward/index";__wxRouteBegin = true;__wxAppCurrentFile__="component/interactive/forward/index.js";define("component/interactive/forward/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/defineProperty"),t=r(require("../../../service/user.js")),a=r(require("../../../utils/util")),i=require("../../../utils/ImageCommon.js");function r(e){return e&&e.__esModule?e:{default:e}}var n=require("./demo.js"),o=n.style,u=n.returnWxml;function s(e){var t=e.length;return e.toString().split("").map((function(a,i){try{e.charCodeAt(i)>255&&t++}catch(e){}})),t}Component({options:{pureDataPattern:/^_/},properties:{bizType:Number,cover:String,likeCount:{type:Number,value:0,observer:function(e){var t=this;e&&this.setData({likeCountFormat:a.default.handelViewCount(e,1)},(function(){t.initData()}))}},renderName:{type:String,value:""},authorName:{type:String,value:""},viewCount:{type:Number,value:0},liveViewCount:{type:Number,value:0,observer:function(e){e&&this.initData()}},labelName:{type:String,value:""},playCount:{type:Number,value:0},liveType:{type:Number,value:1,observer:function(e){e&&this.initData()}},oil:{type:String,value:""},mileage:{type:String,value:""},location:{type:String,value:""}},data:{likeCountFormat:"",myUserInfo:{avatar:"https://x.autoimg.cn/space/images/head_50X50.png",nickname:"汽车之家车友"},defaultImg:"https://z.autoimg.cn/miniprogram_service/wxapp/share/app/share_default.png",drawNums:0,_isPageHide:!1,_isHideBackDrawAgain:!1,_noRender:!0,_curPage:null},lifetimes:{attached:function(){var e=this,a=t.default.getUser();a&&a.userid?(a.headimage&&(a.headimage=a.headimage.replace("http://","https://")),this.setData({myUserInfo:{avatar:a.headimage||"https://x.autoimg.cn/space/images/head_50X50.png",nickname:a.nickname}},(function(){e.initData()}))):this.initData();var i=getCurrentPages();this.data._curPage=i[i.length-1]},detached:function(){this.__renderTimer&&clearTimeout(this.__renderTimer)}},pageLifetimes:{show:function(){this.data._isPageHide=!1,(this.data._isHideBackDrawAgain||this.data._noRender)&&this.drawImageClick()},hide:function(){this.data._isPageHide=!0}},methods:{initData:function(){var e=this,t=this.data.drawNums;this.__renderTimer&&clearTimeout(this.__renderTimer),t>10||(this.__renderTimer=setTimeout((function(){e.setData({drawNums:t+1}),e.drawImageClick()}),1e3))},drawImageClick:function(){var e=this;if(!getApp().globalIsPc()){var t=this.data,r=t.cover,n=t.bizType,c=t.myUserInfo,l=t.likeCountFormat,h=t.authorName,d=t.viewCount,m=t.liveViewCount,g=t.labelName,p=t.liveType,v=t.oil,f=t.mileage;if("-1"!=r){var b=c.avatar,w=function(e){if(s(e)<=8)return e;var t=0,a=e.split("").filter((function(e){var a=s(e);return!(t+a>4)&&(t+=a,!0)})).join("");if(t)return"".concat(a,"…");return a}(c.nickname),_=s(l)+3;g=g.length>4?g.substring(0,4)+"...":g,d=a.default.handelViewCount(d,1),"万"!=(d+="").match("万")&&parseInt(d)<100&&(d=""),m=a.default.handelViewCount(m,1),"万"!=(m+="").match("万")&&parseInt(m)<100&&(m="");var k={renderType:1,cover:r,avatar:b,nickname:w,viewCount:d,labelName:g,authorName:h};[3,14,66,68].findIndex((function(e){return e==n}))>-1?k.renderType=2:[20,610048,610050,610059,610066,610089].findIndex((function(e){return e==n}))>-1?("万"!=(m+="").match("万")&&parseInt(m)<100&&(m=""),"万"!=(l+="").match("万")&&parseInt(l)<100&&(l=""),k.liveType=p,k.liveViewCount=m,k.renderType=3,k.likeCountStr=l):[11].findIndex((function(e){return e==n}))>-1?(k.mileage=f,k.oil=v,k.renderType=4):5==n&&("万"!=(l+="").match("万")&&parseInt(l)<100&&(l=""),k.renderType=5,k.likeCountStr=l);var C=this.data.cover.replace(/^https?/,"https").replace(".webp",""),y=i.ImageCommon.ConvartImage(C,"500x0_q100_");this.setData({cover:y}),k.cover=y,this.wxml=u(k);wx.getImageInfo({src:y,success:function(t){var a=t.width/t.height;e.setCoverImg(a,o),l&&(o.likecount_box.width=10*_+26,o.likecount_box.height=38,o.likecount_box.right=0,o.likecount_box.bottom=0,o.likecount.width=10*_,o.likecount.height=38,o.likecount.top=4,o.likecount.left=16),o.bottom_label.width=12*s(g),o.label_fix.right=o.bottom_label.width+20,o.bottom_views.right=o.label_fix.right+36,g||(o.bottom_views.right=16),setTimeout((function(){e.wxml2camvasDrawClick(e.wxml)}),500)},fail:function(e){console.error("转发图绘制失败",e)}})}}},wxml2camvasDrawClick:function(e){var t=this,a=this.selectComponent("#wxml2canvas");a.ctx&&a.canvas?a.renderToCanvas({wxml:e,style:o}).then((function(){t.data._isPageHide?t.data._isHideBackDrawAgain=!0:a.canvasToTempFilePath().then((function(e){t.handleUpdateShareImage(e.tempFilePath)}))})):this.initData()},handleUpdateShareImage:function(t){this.data._isHideBackDrawAgain=!1,this.data._noRender=!1;var a=this.data.renderName;a||(a="forwardInfo.imageUrlResult"),console.log("渲染之前的result",a),console.log("渲染之前的result",t),this.data._curPage&&this.data._curPage.setData(e({},a,t))},setCoverImg:function(e,t){var a=this.data.cover.replace(/^https?/,"https"),r="";Math.floor(100*e)/100==Math.floor(16/9*100)/100?(t.background.height=282,t.background.width=500,t.background.top=0,t.background.left=0):Math.floor(100*e)/100<Math.floor(16/9*100)/100?Math.floor(100*e)/100==Math.floor(4/3*100)/100?(t.background.width=500,t.background.height=500/e,t.background.top=-(t.background.height-282)/2,t.background.left=0):(r=i.ImageCommon.ConvartImage(a,"".concat(500,"x").concat(282,"_q100_e43_")),this.wxml=this.wxml.replace('class="container">','class="container"><image class="vitur_img" src="'.concat(r,'"></image><view class="vitur_mask"></view>')),t.background.height=282,t.background.width=282*e,t.background.top=0,t.background.left=-(t.background.width-500)/2):(t.background.height=282,t.background.width=282*e,t.background.top=0,t.background.left=-(t.background.width-500)/2)}}});
},{isPage:false,isComponent:true,currentFile:'component/interactive/forward/index.js'});require("component/interactive/forward/index.js");