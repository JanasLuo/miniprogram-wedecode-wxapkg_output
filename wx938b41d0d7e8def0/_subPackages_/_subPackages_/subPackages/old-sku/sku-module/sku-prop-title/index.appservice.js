$gwx0_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_35 || [];
function gz$gwx0_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'titleRightTexts']])
Z([[2,'!=='],[[7],[3,'index']],[1,0]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,3]])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_35=true;
var x=['./subPackages/old-sku/sku-module/sku-prop-title/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_35_1()
var xII=_v()
_(r,xII)
var oJI=function(cLI,fKI,hMI,gg){
var cOI=_v()
_(hMI,cOI)
if(_oz(z,1,cLI,fKI,gg)){cOI.wxVkey=1
}
var oPI=_v()
_(hMI,oPI)
if(_oz(z,2,cLI,fKI,gg)){oPI.wxVkey=1
}
cOI.wxXCkey=1
oPI.wxXCkey=1
return hMI
}
xII.wxXCkey=2
_2z(z,0,oJI,e,s,gg,xII,'item','index','')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['subPackages/old-sku/sku-module/sku-prop-title/index.wxml'] = [$gwx0_XC_35, './subPackages/old-sku/sku-module/sku-prop-title/index.wxml'];else __wxAppCode__['subPackages/old-sku/sku-module/sku-prop-title/index.wxml'] = $gwx0_XC_35( './subPackages/old-sku/sku-module/sku-prop-title/index.wxml' );
	;__wxRoute = "subPackages/old-sku/sku-module/sku-prop-title/index";__wxRouteBegin = true;__wxAppCurrentFile__="subPackages/old-sku/sku-module/sku-prop-title/index.js";define("subPackages/old-sku/sku-module/sku-prop-title/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,e=(t(require("../../../../lib/regenerator.js")),t(require("../../../../alita_node/@ali/alita-api/lib/api"))),i=t(require("../../../../lib/miniprogram-computed/index"));Component({behaviors:[i.default],properties:{title:{type:String,default:""},subTitle:{type:String,default:""},rightText:{type:String,default:""},seatImg:{type:String,default:""},size:{type:String,value:"normal"},hasNotice:{type:Boolean,default:!1}},data:{},ready:function(){},computed:{titleRightTexts:function(){var t=[];return this.data.seatImg&&t.push({text:"座位图",type:2}),this.data.rightText&&t.push({text:"优惠说明",type:1}),this.data.hasNotice&&t.push({text:"演出变更",type:3}),console.log("texts-----",t),t}},methods:{showSeatImg:function(){this.properties.seatImg&&e.default.previewImage({urls:[this.properties.seatImg],current:this.properties.seatImg})},onTitleRightClick:function(){this.triggerEvent("TitleRightClick")},onNoticeClick:function(){this.triggerEvent("NoticeClick")},rightTextHandler:function(t){var e=t.currentTarget.dataset.type,i=this.data.titleRightTexts;i&&0!==i.length&&(1!=+e?2!=+e?3!=+e||this.onNoticeClick():this.showSeatImg():this.onTitleRightClick())}}});
},{isPage:false,isComponent:true,currentFile:'subPackages/old-sku/sku-module/sku-prop-title/index.js'});require("subPackages/old-sku/sku-module/sku-prop-title/index.js");