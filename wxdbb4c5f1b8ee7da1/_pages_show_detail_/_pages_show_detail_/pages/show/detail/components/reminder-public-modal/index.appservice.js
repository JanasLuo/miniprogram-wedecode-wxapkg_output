$gwx16_XC_54=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_54 || [];
function gz$gwx16_XC_54_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_54_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_54_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_54_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'canvasImg']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_54_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_54_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_54=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_54=true;
var x=['./pages/show/detail/components/reminder-public-modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_54_1()
var c4L=_v()
_(r,c4L)
if(_oz(z,0,e,s,gg)){c4L.wxVkey=1
}
c4L.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_54";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_54();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/reminder-public-modal/index.wxml'] = [$gwx16_XC_54, './pages/show/detail/components/reminder-public-modal/index.wxml'];else __wxAppCode__['pages/show/detail/components/reminder-public-modal/index.wxml'] = $gwx16_XC_54( './pages/show/detail/components/reminder-public-modal/index.wxml' );
	;__wxRoute = "pages/show/detail/components/reminder-public-modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/reminder-public-modal/index.js";define("pages/show/detail/components/reminder-public-modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){if(Array.isArray(t)){for(var e=0,i=Array(t.length);e<t.length;e++)i[e]=t[e];return i}return Array.from(t)}var e,i=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var i=arguments[e];for(var n in i)Object.prototype.hasOwnProperty.call(i,n)&&(t[n]=i[n])}return t},n=require("./tpl/image-maker/_index"),o=(e=n)&&e.__esModule?e:{default:e};Component({properties:{data:{type:Object}},data:{showStatus:!0,onSaleTimeLabel:null,pic:{title:"标题",label:"文案",pic_url:"",logo:"https://s0.pipi.cn/wxapp/images/show/newDetail/reminder-public/logo@3x_2.png",qr:"",yinhao:"https://s0.pipi.cn/wxapp/images/show/newDetail/reminder-public/yinhao@3x.png",yinhao_bak:"https://s0.pipi.cn/wxapp/images/show/newDetail/reminder-public/yinhao-bak@3x.png"},canvasImg:null},created:function(){},attached:function(){var t=this,e=this.data.data;if(e){var n=e.bottom,a=e.color,r=e.picUrl,l=e.qr,c=e.top,s=e.number;wx.showLoading({title:"正在生成图片..."}),this.setData({pic:i({},this.data.pic,{title:c,label:n,qr:l,color:a,number:String(s),pic_url:r})},(function(){t.imageMaker=new o.default({page:t});try{t.drawImg()}catch(t){wx.hideLoading()}}))}},methods:{noop:function(){},drawImg:function(){var t=this;this.data.canvasImg||this.createImg().then((function(e){wx.hideLoading(),t.setData({canvasImg:e})})).catch((function(t){}))},cutLabel:function(t,e,i){if(t){var n=t.split(" "),o=0,a=this.data.pic.color.bottom;return n.length>1?(o=n[0].length>n[1].length?n[0].length:n[1].length,{words:[{words:n[0],textAlign:"center",color:a,size:30,left:375,top:1e3,maxWidth:1e3,fontStyle:"italic",fontFamily:"PingFangSC-Regular"},{words:n[1],textAlign:"center",color:a,size:30,left:375,top:1040,maxWidth:1e3,fontStyle:"italic",fontFamily:"PingFangSC-Regular"}],images:[{src:e,width:45,height:33,left:360+16*o+18,top:1055,blur:!0},{src:i,width:45,height:33,left:345-16*o-18,top:985,blur:!0}]}):(o=n[0].length,{words:[{words:n[0],textAlign:"center",color:a,size:30,left:375,top:1e3,maxWidth:1e3,fontFamily:"PingFangSC-Regular"}],images:[{src:e,width:45,height:33,left:360+16*o+18,top:1025,blur:!0},{src:i,width:45,height:33,left:345-16*o-18,top:985,blur:!0}]})}},createImg:function(){var e=this;return function(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,i){return function n(o,a){try{var r=e[o](a),l=r.value}catch(t){return void i(t)}if(!r.done)return Promise.resolve(l).then((function(t){n("next",t)}),(function(t){n("throw",t)}));t(l)}("next")}))}}(regeneratorRuntime.mark((function i(){var n,o,a,r,l,c,s,g,h,u,f,m;return regeneratorRuntime.wrap((function(i){for(;;)switch(i.prev=i.next){case 0:return n=e.data.pic,o=n.title,a=n.label,r=n.pic_url,l=n.logo,c=n.qr,s=n.yinhao_bak,g=n.yinhao,h=n.color,u=n.number,f=e.cutLabel(a,g,s),m=e.imageMaker.makeImage({width:750,height:1334,bgColor:"#fff",images:[{src:r,width:750,height:1334,left:0,top:0,blur:!0},{src:l,width:147,height:42,left:50,top:1200,blur:!0},{src:c,width:130,height:130,left:580,top:1152,blur:!0,isCircle:!0}].concat(t(f.images)),words:[{words:"我是",color:h.top,size:30,left:50,top:150,fontStyle:"italic",fontFamily:"PingFangSC-Medium"},{words:"第",color:h.number,size:30,left:110,top:150,fontStyle:"italic",fontFamily:"PingFangSC-Medium"},{words:u,color:h.number,width:100,size:72,left:140,top:110,fontStyle:"italic",fontFamily:"PingFangSC-Medium"},{words:"位",color:h.number,size:30,left:140+40.5*u.length,top:148,fontStyle:"italic",fontFamily:"PingFangSC-Medium"},{words:o,color:h.top,size:30,left:50,top:200,fontStyle:"italic",fontFamily:"PingFangSC-Medium"},{words:"微信扫码或长按",color:"rgba(255, 255, 255, 0.7)",size:20,left:430,top:1190,fontWeight:"light",fontFamily:"PingFangSC-Medium"},{words:"立即预约抢票",color:"rgba(255, 255, 255, 0.7)",size:20,left:450,top:1222,fontWeight:"light",fontFamily:"PingFangSC-Medium"}].concat(t(f.words))}),i.abrupt("return",m);case 4:case"end":return i.stop()}}),i,e)})))()},longpresstoSaveImg:function(){this.data.canvasImg&&this.saveImg(this.data.canvasImg)},saveImg:function(t){wx.saveImageToPhotosAlbum({filePath:t,success:function(){wx.showToast({title:"保存成功，分享给朋友们欣赏下吧~",icon:"none"})},fail:function(t){"saveImageToPhotosAlbum:fail auth deny"===t.errMsg&&wx.showToast({title:"抱歉，我们没有权限",icon:"none"})}})},closeModal:function(){this.triggerEvent("closeModalEvent")}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/reminder-public-modal/index.js'});require("pages/show/detail/components/reminder-public-modal/index.js");