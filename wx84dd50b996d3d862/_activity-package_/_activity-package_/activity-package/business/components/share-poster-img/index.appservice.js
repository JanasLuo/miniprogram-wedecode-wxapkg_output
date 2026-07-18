$gwx2_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_18 || [];
function gz$gwx2_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_18=true;
var x=['./activity-package/business/components/share-poster-img/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_18_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/business/components/share-poster-img/index.wxml'] = [$gwx2_XC_18, './activity-package/business/components/share-poster-img/index.wxml'];else __wxAppCode__['activity-package/business/components/share-poster-img/index.wxml'] = $gwx2_XC_18( './activity-package/business/components/share-poster-img/index.wxml' );
	;__wxRoute = "activity-package/business/components/share-poster-img/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/business/components/share-poster-img/index.js";define("activity-package/business/components/share-poster-img/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=n(require("../../../../utils/poster/index.js")),r=n(require("../../../../utils/util.js"));function n(e){return e&&e.__esModule?e:{default:e}}require("../../../../requests/request");Component({properties:{showPoster:{type:Boolean,value:!1},sharedata:{type:Object,value:{nickname:"",joinedNumber:"",winningRate:"",goodsName:""},observer:function(e,t){e&&this.initData()}}},data:{shareImg:"",saveStatus:!1},methods:{initData:function(){this.drawImage()},drawImage:function(){var n=this;return t(e().mark((function t(){var s,i,o,u,c,g;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:"https://z.autoimg.cn/miniprogram_service/wxapp/business_v2/lottery-share-bg.png",s=n.data.sharedata,i=s.goodsName,o=s.goodsPic,u=36,(i="".concat(i)).length>10&&(u=36-3*(i.length-10)),c=n,n.drawImageCanvas=new a.default({obj:c,width:628,height:502,element:"canvasSharImg",background:"#FFFFFF",progress:function(e){},finish:function(e){c.triggerEvent("sucess",e)}}),g={list:[{type:"image",x:0,y:0,url:"".concat("https://z.autoimg.cn/miniprogram_service/wxapp/business_v2/lottery-share-bg.png"),style:{width:628,height:502}},{type:"text",x:0,y:92,text:"".concat(i,"免费抽"),style:{width:628,height:66,fontSize:u,textAlign:"center",color:"#ffffff"}},{type:"image",x:164,y:178,url:"".concat(r.default.proxyImgUrl(o)),style:{width:300,height:300}},{type:"wxml",class:".draw_canvas",limit:".share__canvas",x:0,y:0}]},n.drawImageCanvas.draw(g);case 9:case"end":return e.stop()}}),t)})))()}}});
},{isPage:false,isComponent:true,currentFile:'activity-package/business/components/share-poster-img/index.js'});require("activity-package/business/components/share-poster-img/index.js");