$gwx2_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_14 || [];
function gz$gwx2_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_14=true;
var x=['./activity-package/business/components/lottery-list-share-poster/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_14_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/business/components/lottery-list-share-poster/index.wxml'] = [$gwx2_XC_14, './activity-package/business/components/lottery-list-share-poster/index.wxml'];else __wxAppCode__['activity-package/business/components/lottery-list-share-poster/index.wxml'] = $gwx2_XC_14( './activity-package/business/components/lottery-list-share-poster/index.wxml' );
	;__wxRoute = "activity-package/business/components/lottery-list-share-poster/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/business/components/lottery-list-share-poster/index.js";define("activity-package/business/components/lottery-list-share-poster/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),t=n(require("../../../../utils/poster/index.js")),a=n(require("../../../../utils/util.js"));function n(e){return e&&e.__esModule?e:{default:e}}var i=require("../../../../requests/request");Component({properties:{sharedata:{type:Object,value:{shareId:""},observer:function(e,r){e&&this.initData()}}},data:{shareImg:"",saveStatus:!1},methods:{previewImages:function(e){var r=e.currentTarget.dataset.url;wx.previewImage({current:r,urls:[r]})},initData:function(){wx.showLoading({title:"请稍后..."}),this.drawImage()},drawImage:function(){var n=this;return r(e().mark((function r(){var s,u,o,c,d,l;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return s="https://z.autoimg.cn/miniprogram_service/wxapp/business_v2/lottery-share-img.jpg",u="",o=n.data.sharedata.shareId,e.next=5,i.GetWxQRcodeByUrl({data:{wxurl:"activity-package/business/list/index",sence:"shareId=".concat(o)}});case 5:if(0===(c=e.sent).returncode&&(u=c.result),u){e.next=10;break}return wx.hideLoading(),e.abrupt("return");case 10:d=n,n.drawImage1=new t.default({obj:d,width:750,height:1334,element:"canvas2",background:"#FFFFFF",progress:function(e){},finish:function(e){wx.hideLoading(),console.log("成功",e),wx.previewImage({urls:[e]})},error:function(e){console.warn("失败",e),wx.hideLoading()}}),l={list:[{type:"image",x:0,y:0,url:"".concat(s),style:{width:750,height:1334}},{type:"image",x:130,y:980,url:"".concat(a.default.proxyImgUrl(u)),style:{width:180,height:180}},{type:"wxml",class:".draw_canvas",limit:".share__canvas",x:0,y:0}]},n.drawImage1.draw(l);case 14:case"end":return e.stop()}}),r)})))()}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/business/components/lottery-list-share-poster/index.js'});require("activity-package/business/components/lottery-list-share-poster/index.js");