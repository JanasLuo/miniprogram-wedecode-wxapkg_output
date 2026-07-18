$gwx42_XC_54=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_54 || [];
function gz$gwx42_XC_54_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_54_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_54_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_54_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleGo'])
Z([3,'notice-inner'])
Z([3,'b_youxuan_fy13ij0g_mv'])
Z([3,'onMvReport'])
Z([[8],'a',[1,1]])
Z([3,'notice-icon'])
Z([1,'https://p0.meituan.net/mpe/cac96b5b327dde44b0c58711e7c32c28509.png'])
Z([[9],[[8],'width',[1,'30rpx']],[[8],'height',[1,'30rpx;']]])
Z([[7],[3,'showNoticeArrow']])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_54_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_54_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_54=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_54=true;
var x=['./asyncCommonPackage/be68.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_54_1()
var fG1=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var hI1=_mz(z,'gfdd',['bid',2,'bindmvReport',1,'lxParams',2],[],e,s,gg)
var oJ1=_mz(z,'aebi',['isBlockImg',-1,'class',5,'src',1,'webpConf',2],[],e,s,gg)
_(hI1,oJ1)
_(fG1,hI1)
var cH1=_v()
_(fG1,cH1)
if(_oz(z,8,e,s,gg)){cH1.wxVkey=1
}
cH1.wxXCkey=1
_(r,fG1)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_54";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_54();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncCommonPackage/be68.wxml'] = [$gwx42_XC_54, './asyncCommonPackage/be68.wxml'];else __wxAppCode__['asyncCommonPackage/be68.wxml'] = $gwx42_XC_54( './asyncCommonPackage/be68.wxml' );
	;__wxRoute = "asyncCommonPackage/be68";__wxRouteBegin = true;__wxAppCurrentFile__="asyncCommonPackage/be68.js";define("asyncCommonPackage/be68.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("./_api.js").qw.getApp,e=require("./_api.js").qw.Component,o=require("./2d0c.js"),i=t().yx_req("./b8a1.js")(e),n=t(),a={cid:"c_youxuan_shouye"};i({properties:{noticeVO:{type:Object,value:{},observer:function(t){this.setData({noticeData:(0,o.initNotice)(t)})}},bgColor:String,hasCateModule:Boolean,requestId:{type:String,value:"",observer:function(t,e){t&&e&&t!==e&&this.onMvReport()}},isElderMode:{type:Boolean,value:!1},customStyle:String},data:{noticeData:{},showNoticeArrow:!1,opacity:0},attached:function(){this.show()},methods:{show:function(){var t=this,e=this.createSelectorQuery();e.select(".text").boundingClientRect(),e.select(".notice-msg").boundingClientRect(),e.exec((function(e){var o,i,n=null==e||null==(o=e[0])?void 0:o.width,a=null==e||null==(i=e[1])?void 0:i.width;t.setData({showNoticeArrow:n>a,opacity:1})}))},handleGo:function(){var t=this.data.noticeData;if(n.$lxLog.mc("b_youxuan_fy13ij0g_mc",this.getLxParams(),a),2==+t.type){var e=t.jumpProtocol;e&&n.$router.goto(e)}else this.triggerEvent("openPop")},getLxParams:function(){return{notice_type:this.data.noticeData.noticeType}},onMvReport:function(){n.$lxLog.mv("b_youxuan_fy13ij0g_mv",this.getLxParams(),a)}}});
},{isPage:false,isComponent:true,currentFile:'asyncCommonPackage/be68.js'});require("asyncCommonPackage/be68.js");