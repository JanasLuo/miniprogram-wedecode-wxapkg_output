$gwx_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_48 || [];
function gz$gwx_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_48=true;
var x=['./pages/home/home-kangyi/f3p5/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_48_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/home/home-kangyi/f3p5/index.wxml'] = [$gwx_XC_48, './pages/home/home-kangyi/f3p5/index.wxml'];else __wxAppCode__['pages/home/home-kangyi/f3p5/index.wxml'] = $gwx_XC_48( './pages/home/home-kangyi/f3p5/index.wxml' );
	;__wxRoute = "pages/home/home-kangyi/f3p5/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/home/home-kangyi/f3p5/index.js";define("pages/home/home-kangyi/f3p5/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../login/util")),i=require("../../../../util/util"),t=require("../../../../api/index.js"),o=require("../../../../util/miniReport").miniReport;Component({properties:{config:{type:Object},hyEntry:{type:String,value:""}},data:{miniBackground:"",oneFloorLeftPic:"",oneFloorRightPic:"",towFloorLeftPic:"",towFloorCenterPic:"",towFloorRightPic:"",linksInfo:{}},lifetimes:{attached:function(){this.queryAceAdverts()}},methods:{queryAceAdverts:function(){var e=this;t.requestApi("queryAceAdvertsThrough",{ids:this.data.config.adv},"POST").then((function(i){if(0==i.code&&i.data.advertGroupList&&3==i.data.advertGroupList.length){var t=i.data.advertGroupList;e.setData({miniBackground:t[0].list[0].pictureUrl,oneFloorLeftPic:t[1].list[0].pictureUrl,oneFloorRightPic:t[1].list[1].pictureUrl,towFloorLeftPic:t[2].list[0].pictureUrl,towFloorCenterPic:t[2].list[1].pictureUrl,towFloorRightPic:t[2].list[2].pictureUrl,linksInfo:{linkToAdult:t[1].list[0].link,linkToChildren:t[1].list[1].link,linkToPsychic:t[2].list[0].link,linkToDrugs:t[2].list[1].link,linkToRecovery:t[2].list[2].link}})}}))},linkTo:function(t){var r=t.currentTarget.dataset.link,n={linkToAdult:{eid:"MInternetHospitalXCX_Home_AdultFeverClinic",ename:"成人发热门诊"},linkToChildren:{eid:"MInternetHospitalXCX_Home_ChildFeverClinic",ename:"儿童发热门诊"},linkToPsychic:{eid:"MInternetHospitalXCX_Home_Psychological",ename:"心理疏导"},linkToDrugs:{eid:"MInternetHospitalXCX_Home_Medical",ename:"用药咨询"},linkToRecovery:{eid:"MInternetHospitalXCX_Home_RecoveryGuide",ename:"康复指导"}};o("click",{eid:n[r].eid,ext:{event_name:n[r].ename,view_name:"互医小程序首页",page_id:"MInternetHospitalXCX_Home",page_no:"99010830",click_type:1,is_order:"是",sku_position:"否"}});var l=this.data.hyEntry,a=(0,i.addEntryParam)(this.data.linksInfo[r],l);setTimeout((function(){e.default.configurePositionJump(a,"")}),300)}}});
},{isPage:false,isComponent:true,currentFile:'pages/home/home-kangyi/f3p5/index.js'});require("pages/home/home-kangyi/f3p5/index.js");