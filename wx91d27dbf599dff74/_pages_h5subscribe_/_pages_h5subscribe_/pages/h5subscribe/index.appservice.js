$gwx50_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx50_XC_0 || [];
function gz$gwx50_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx50_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx50_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'subsGuider']])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx50_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx50_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx50_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx50_XC_0=true;
var x=['./pages/h5subscribe/index.wxml','../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx50_XC_0_1()
var oB=e_[x[0]].i
var xC=_n('subscribe-guider')
_rz(z,xC,'props',0,e,s,gg)
_(r,xC)
_ai(oB,x[1],e_,x[0],20,2)
var oD=_v()
_(r,oD)
var fE=_oz(z,2,e,s,gg)
var cF=_gd(x[0],fE,e_,d_)
if(cF){
var hG=_1z(z,1,e,s,gg) || {}
var cur_globalf=gg.f
oD.wxXCkey=3
cF(hG,hG,oD,gg)
gg.f=cur_globalf
}
else _w(fE,x[0],21,14)
oB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx50_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx50_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/h5subscribe/index.wxml'] = [$gwx50_XC_0, './pages/h5subscribe/index.wxml'];else __wxAppCode__['pages/h5subscribe/index.wxml'] = $gwx50_XC_0( './pages/h5subscribe/index.wxml' );
	;__wxRoute = "pages/h5subscribe/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/h5subscribe/index.js";define("pages/h5subscribe/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var a in e)Object.prototype.hasOwnProperty.call(e,a)&&(t[a]=e[a]);return t.default=e,t}var t=require("../../bases/page"),a=e(require("../../common/biz")),i=require("../../api/Ptag/Ptag_utils"),s=e(require("../../common/url_utils")),n=require("../../common/h5jump"),r=e(require("../../common/navigator")),o=require("../../config-api"),u=e(require("../../common/subscribe-guider/helper")),d=e(require("../../common/toast/toast"));new t.JDPage({data:{loading:!1,newVersion:!1,rurl:"",activeIds:[],businessTypes:["1"],templateIds:[],appInfo:(0,o.isJingXi)()?{name:"京喜",img:"//img12.360buyimg.com/img/s100x100_jfs/t1/160354/13/5000/15201/600eb070Ee1089d3c/0d56730e2b9b8284.jpg"}:{name:"京东购物",img:"//img10.360buyimg.com/wq/jfs/t1/46461/15/9133/47814/5d64d98eEbf1559ec/22f48218d987232e.jpg"}},computed:{bottomHeight:function(){return 600+125*this.data.templateIds.length}},onLoad:function(e){this.setData({rurl:e.rurl?decodeURIComponent(e.rurl):"",businessTypes:e.businessType?(""+e.businessType).split(","):["1"],activeIds:e.activeId?(""+e.activeId).split(","):[],templateIds:e.templateId?(""+e.templateId).split(","):[]}),this.data.templateIds.length&&this.setData({newVersion:!0})},reportAuthorize:function(e){var t=e.detail.formId;a.setFormIdWithSession(t,this.data.businessTypes[0]).then(function(){wx.navigateBack()}).catch(function(){wx.navigateBack()}),i.PtagUtils.addPtag("138886.1.1")},reportAuthorize2:function(){if(this.loading)return!1;var e=this,t=e.data.templateIds;i.PtagUtils.addPtag("138886.2.1"),wx.canIUse("requestSubscribeMessage")?(e.loading=!0,u.delayShow({tplCount:t.length,delay:800}),wx.requestSubscribeMessage({tmplIds:t,success:function(t){u.hide(),e.loading=!1,e.navigateBack(JSON.stringify(t))},fail:function(t){u.hide(),e.loading=!1,e.navigateBack("fail")}})):(d.show({content:"当前版本过低暂无法使用该功能，请升级至微信最新版本"}),i.PtagUtils.addPtag("138886.2.2"))},goback:function(){i.PtagUtils.addPtag("138886.1.2");var e={};this.data.templateIds.forEach(function(t){e[t]="reject"}),this.navigateBack(JSON.stringify(e))},navigateBack:function(e){var t=this.data.rurl;t?r.goto("/pages/h5/index",(0,n.removeH5Params)({url:s.setUrlParamByObject(t,{action:e})}),{method:"redirectTo"}):wx.navigateBack()}});
},{isPage:true,isComponent:true,currentFile:'pages/h5subscribe/index.js'});require("pages/h5subscribe/index.js");