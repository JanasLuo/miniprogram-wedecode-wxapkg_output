$gwx_XC_57=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_57 || [];
function gz$gwx_XC_57_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_57_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_57_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_57_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'forward-box'])
Z([[7],[3,'newExtendInfo']])
Z([[6],[[7],[3,'newExtendInfo']],[3,'minPrice']])
Z([a,[3,'canvas_'],[[7],[3,'bizType']]])
Z([3,'400'])
Z([a,[3,'wxml2canvas_'],z[3][2]])
Z([3,'500'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_57_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_57_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_57=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_57=true;
var x=['./component/interactive/carsharephoto/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_57_1()
var lUL=_n('view')
_rz(z,lUL,'class',0,e,s,gg)
var aVL=_v()
_(lUL,aVL)
if(_oz(z,1,e,s,gg)){aVL.wxVkey=1
var tWL=_v()
_(aVL,tWL)
if(_oz(z,2,e,s,gg)){tWL.wxVkey=1
}
tWL.wxXCkey=1
}
var eXL=_mz(z,'wxml-to-canvas',['canvasId',3,'height',1,'id',2,'width',3],[],e,s,gg)
_(lUL,eXL)
aVL.wxXCkey=1
_(r,lUL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_57";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_57();	if (__vd_version_info__.delayedGwx) __wxAppCode__['component/interactive/carsharephoto/index.wxml'] = [$gwx_XC_57, './component/interactive/carsharephoto/index.wxml'];else __wxAppCode__['component/interactive/carsharephoto/index.wxml'] = $gwx_XC_57( './component/interactive/carsharephoto/index.wxml' );
	;__wxRoute = "component/interactive/carsharephoto/index";__wxRouteBegin = true;__wxAppCurrentFile__="component/interactive/carsharephoto/index.js";define("component/interactive/carsharephoto/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/defineProperty"),t=require("../../../utils/ImageCommon.js"),a=require("./demo.js"),r=a.style,i=a.returnWxml;function n(e,t,a){var r=e.length;return t=t||.4,e.toString().split("").map((function(i,n){try{var c=e.charCodeAt(n);c>255?r++:46!=c&&49!=c||a||(r+=-t)}catch(e){}})),r}Component({options:{pureDataPattern:/^_/},properties:{bizType:String,extInfo:{type:Object,value:{},observer:function(e,t){t&&e!==t&&(this.setData({newExtendInfo:JSON.stringify(e)}),this.initData())}}},data:{drawNums:0,_isPageHide:!1,_isHideBackDrawAgain:!1,_noRender:!0,newExtendInfo:{}},lifetimes:{attached:function(){this.initData()},detached:function(){this.__renderTimer&&clearTimeout(this.__renderTimer)}},pageLifetimes:{show:function(){this.data._isPageHide=!1,(this.data._isHideBackDrawAgain||this.data._noRender)&&this.drawImageClick()},hide:function(){this.data._isPageHide=!0}},methods:{initData:function(){var e=this,t=this.data.drawNums;this.__renderTimer&&clearTimeout(this.__renderTimer),t>10||(this.__renderTimer=setTimeout((function(){e.setData({drawNums:t+1}),e.drawImageClick()}),1e3))},drawImageClick:function(){var e=this;if(!getApp().globalIsPc()){var a=this.data,c=a.extInfo,s=a.bizType;c.minPrice=c.minPrice?c.minPrice.toString():"",c.minPrice=c.minPrice.replace(/[^0-9\.]/g,""),c.minPrice="."==c.minPrice?"":c.minPrice,this.setData({"newExtendInfo.minPrice":c.minPrice.replace("万起","")}),c.LoadSeriesPRCTypeStr&&(c.LoadSeriesPRCTypeStr=c.LoadSeriesPRCTypeStr.length>6?c.LoadSeriesPRCTypeStr.slice(0,6):c.LoadSeriesPRCTypeStr,c.LoadSeriesPRCTypeStr=c.LoadSeriesPRCTypeStr.sort((function(e,t){return e.length-t.length}))),c.cname&&(c.cname=c.cname.length>3?c.cname.substring(0,3)+"...":c.cname);var l={renderType:1,extInfo:c};switch(s){case"newcar":l.renderType=1;break;case"newcarspec":l.renderType=3;break;case"newenergy":l.renderType=2;break;case"usedcar":l.renderType=4;break;case"moto":l.renderType=5}3==l.renderType&&(c.imgUrl=t.ImageCommon.ConvartImage(c.imgUrl,"246x144_q100_c43_")),r.rt_car.height=144;var o=!1;1!=l.renderType&&2!=l.renderType||(o=!0),5==l.renderType&&(c.minprice=Math.floor(c.minprice.toString().replace(/\,/,"")/1e4*100)/100,c.maxprice=Math.floor(c.maxprice.toString().replace(/\,/,"")/1e4*100)/100),wx.getImageInfo({src:c.imgUrl.replace(/^https?/,"https").replace(".webp",""),success:function(t){if(c.minPrice){var a=e.createSelectorQuery();a.select(".jxs-price").boundingClientRect(),a.exec((function(e){e&&e.length&&e[0]&&(r.price_txt2.left=e[0].width+2)}))}if(1==l.renderType||2==l.renderType||3==l.renderType){if(o){var s=r.rt_carwrap.width,d=r.rt_carwrap.height,h=s*t.height/t.width;r.rt_car.height=h,r.rt_car.top=(d-h)/2}var m=n(c.finalPrice);r.ft_tx3.left=125+19*m;var p=c.LoadSeriesPRCTypeStr||[],_=8,g=1;p.forEach((function(e,t){var a=n(e);r["label_txt_"+t]={},r["label_"+t]={},r["label_txt_"+t].width=10*a,r["label_"+t].width=r["label_txt_"+t].width+24,_+r["label_"+t].width>476&&(_=8,g+=1),r["label_"+t].left=_,r["label_"+t].top=1==g?8:r.label.height+16,_+=r["label_"+t].width+8,g>=3&&(r["label_"+t].top=1e3)})),p.length>0&&1==g&&(r.labels_wrap.height=48,r.labels_wrap.bottom=87+r.labels_wrap.height/2)}else if(4==l.renderType){var f=c.tags||[],u=8;f.forEach((function(e,t){var a=n(e,!0);r["label_txt_"+t]={},r["label_"+t]={},r["label_txt_"+t].width=11*a,r["label_"+t].width=r["label_txt_"+t].width+16,r["label_"+t].left=u,u+=r["label_"+t].width+8}))}var w=i(l);setTimeout((function(){e.wxml2camvasDrawClick(w)}),300)},fail:function(e){console.error("转发图绘制失败",e)}})}},wxml2camvasDrawClick:function(e){var t=this,a=this.selectComponent("#wxml2canvas_".concat(this.data.bizType));a.ctx&&a.canvas?a.renderToCanvas({wxml:e,style:r}).then((function(){a.canvasToTempFilePath().then((function(e){t.data._isPageHide?t.data._isHideBackDrawAgain=!0:t.handleUpdateShareImage(e.tempFilePath)}))})):this.initData()},handleUpdateShareImage:function(t){this.data._isHideBackDrawAgain=!1,this.data._noRender=!1;var a=this.data.renderName,r=getCurrentPages();a||(a="forwardInfo.imageUrlResult"),r[r.length-1].setData(e({},a,t))}}});
},{isPage:false,isComponent:true,currentFile:'component/interactive/carsharephoto/index.js'});require("component/interactive/carsharephoto/index.js");