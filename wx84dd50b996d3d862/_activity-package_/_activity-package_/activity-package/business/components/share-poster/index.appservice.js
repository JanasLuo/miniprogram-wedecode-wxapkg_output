$gwx2_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_19 || [];
function gz$gwx2_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_19=true;
var x=['./activity-package/business/components/share-poster/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_19_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/business/components/share-poster/index.wxml'] = [$gwx2_XC_19, './activity-package/business/components/share-poster/index.wxml'];else __wxAppCode__['activity-package/business/components/share-poster/index.wxml'] = $gwx2_XC_19( './activity-package/business/components/share-poster/index.wxml' );
	;__wxRoute = "activity-package/business/components/share-poster/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/business/components/share-poster/index.js";define("activity-package/business/components/share-poster/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=n(require("../../../../utils/poster/index.js")),a=n(require("../../../../utils/util.js"));function n(e){return e&&e.__esModule?e:{default:e}}var i=require("../../../../requests/request");Component({properties:{showPoster:{type:Boolean,value:!1},sharedata:{type:Object,value:{nickname:"",joinedNumber:"",winningRate:"",goodsName:""},observer:function(e,t){e&&this.initData()}}},data:{shareImg:"",saveStatus:!1},methods:{previewImages:function(e){var t=e.currentTarget.dataset.url;wx.previewImage({current:t,urls:[t]})},initData:function(){wx.showLoading({title:"请稍后..."}),this.drawImage()},drawImage:function(){var n=this;return t(e().mark((function t(){var s,o,c,u,l,d,g,h,p,m,w,y;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return s="https://z.autoimg.cn/miniprogram_service/wxapp/business_v2/lottery-poster-bg.png",o="",c="https://z.autoimg.cn/miniprogram_service/wxapp/business_v2/lottery-share-bg.png",u=n.data.sharedata,l=u.activityId,d=u.shareId,g=u.goodsName,u.lotterySubTitle,h=u.goodsPic,p=36,(g="".concat(g)).length>10&&(p=36-3*(g.length-10)),console.log(p),e.next=10,i.GetWxQRcodeByUrl({data:{wxurl:"activity-package/business/index/index",sence:"activityId=".concat(l,"&shareId=").concat(d)}});case 10:if(0===(m=e.sent).returncode&&(o=m.result),o){e.next=15;break}return wx.hideLoading(),e.abrupt("return");case 15:w=n,n.drawImage1=new r.default({obj:w,width:750,height:1334,element:"canvas2",background:"#FFFFFF",progress:function(e){},finish:function(e){wx.hideLoading(),console.log("成功",e),wx.previewImage({urls:[e]})},error:function(e){console.warn("失败",e),wx.hideLoading()}}),y={list:[{type:"image",x:0,y:0,url:"".concat(s),style:{width:750,height:1334}},{type:"image",x:60,y:462,url:"".concat(c),style:{width:628,height:502}},{type:"text",x:60,y:560,text:"".concat(g,"免费抽"),style:{width:628,height:66,fontSize:p,textAlign:"center",color:"#ffffff"}},{type:"image",x:224,y:632,url:"".concat(a.default.proxyImgUrl(h)),style:{width:300,height:300}},{type:"image",x:94,y:1022,url:"".concat(a.default.proxyImgUrl(o)),style:{width:132,height:132}},{type:"wxml",class:".draw_canvas",limit:".share__canvas",x:0,y:0}]},n.drawImage1.draw(y);case 19:case"end":return e.stop()}}),t)})))()}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/business/components/share-poster/index.js'});require("activity-package/business/components/share-poster/index.js");