$gwx43_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_11 || [];
function gz$gwx43_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShowPlaceholder']])
Z([a,[3,'placeholder-img-container '],[[2,'?:'],[[7],[3,'isWithEmptyBoder']],[1,'border'],[1,'']],[3,' custom-class']])
Z([a,[[7],[3,'styleStr']],[3,';'],[[7],[3,'externalStyle']],[3,';background-color:'],[[7],[3,'pbgColor']],[3,'; width:'],[[2,'?:'],[[6],[[7],[3,'webpConf']],[3,'isAuto']],[1,'100%'],[[2,'||'],[[6],[[7],[3,'webpConf']],[3,'width']],[1,'50rpx']]],[3,'; height: '],[[2,'?:'],[[6],[[7],[3,'webpConf']],[3,'isAuto']],[1,'100%'],[[2,'||'],[[6],[[7],[3,'webpConf']],[3,'height']],[1,'50rpx']]]])
Z([[2,'&&'],[[12],[[6],[[7],[3,'tools']],[3,'getPlaceHolderSize']],[[5],[[7],[3,'webpConf']]]],[[2,'!'],[[7],[3,'customPlaceholder']]]])
Z([[7],[3,'customPlaceholder']])
Z([3,'webpLoadError'])
Z([3,'webpLoadSuccess'])
Z([3,'coustom-placeholder-img'])
Z([[7],[3,'src']])
Z([[6],[[12],[[6],[[7],[3,'tools']],[3,'transformSrc']],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[7],[3,'customPlaceholder']]],[[7],[3,'webpConf']]],[[7],[3,'useWebpUrl']]],[[7],[3,'deviceW']]],[[7],[3,'deviceGrading']]],[1,false]],[1,'']]],[3,'url']])
Z([[7],[3,'lazyLoad']])
Z([[7],[3,'mode']])
Z(z[9])
Z([a,[[2,'?:'],[[7],[3,'isBlockImg']],[1,'display: block;'],[1,'']],[3,'width:'],[[2,'?:'],[[6],[[7],[3,'webpConf']],[3,'isAuto']],[1,'100%'],[[6],[[7],[3,'webpConf']],[3,'width']]],[3,';height:'],[[2,'?:'],[[6],[[7],[3,'webpConf']],[3,'isAuto']],[1,'100%'],[[6],[[7],[3,'webpConf']],[3,'height']]]])
Z([[2,'&&'],[[7],[3,'iOS15WebpAttr']],[[12],[[6],[[7],[3,'tools']],[3,'openWebpAttr']],[[5],[[5],[[7],[3,'customPlaceholder']]],[[7],[3,'useWebpUrl']]]]])
Z([[2,'||'],[[6],[[7],[3,'webpConf']],[3,'isProgressive']],[[2,'==='],[[7],[3,'state']],[1,2]]])
Z(z[5])
Z(z[6])
Z([a,[[2,'?:'],[[6],[[7],[3,'webpConf']],[3,'isWithBackground']],[1,'img-yx'],[1,'']],[3,' '],[[2,'?:'],[[6],[[7],[3,'webpConf']],[3,'isProgressive']],[1,'progressive-img'],[1,'']],[3,' '],z[1][2],[3,' custom-class '],[[2,'?:'],[[2,'==='],[[7],[3,'imgDegradeMode']],[1,'degrade']],[1,'img-degrade'],[1,'']],[3,' low-quality']])
Z(z[8])
Z([[6],[[12],[[6],[[7],[3,'tools']],[3,'transformSrc']],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[7],[3,'src']]],[[7],[3,'webpConf']]],[[7],[3,'useWebpUrl']]],[[7],[3,'deviceW']]],[[7],[3,'deviceGrading']]],[1,false]],[1,'']]],[3,'progressiveUrl']])
Z(z[10])
Z(z[11])
Z(z[20])
Z([a,z[2][1],z[2][2],z[2][3],z[2][2],z[13][1],z[13][2],z[13][3],z[13][4],z[13][5],z[2][2]])
Z([[2,'&&'],[[7],[3,'iOS15WebpAttr']],[[12],[[6],[[7],[3,'tools']],[3,'openWebpAttr']],[[5],[[5],[[7],[3,'src']]],[[7],[3,'useWebpUrl']]]]])
Z([[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'state']],[1,1]],[[2,'!'],[[12],[[6],[[7],[3,'tools']],[3,'isML']],[[5],[[7],[3,'webpConf']]]]]],[[7],[3,'unblurPre']]])
Z(z[5])
Z(z[6])
Z([a,z[18][1],z[18][2],[[2,'?:'],[[2,'||'],[[6],[[7],[3,'webpConf']],[3,'isProgressive']],[[7],[3,'unblurPre']]],[1,'real-img-with-progressive'],[1,'']],z[18][2],z[1][2],z[18][6],z[18][7],z[18][8]])
Z([[7],[3,'imgDegradeMode']])
Z(z[8])
Z([[6],[[12],[[6],[[7],[3,'tools']],[3,'transformSrc']],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[7],[3,'src']]],[[7],[3,'webpConf']]],[[7],[3,'useWebpUrl']]],[[7],[3,'deviceW']]],[[7],[3,'deviceGrading']]],[1,false]],[[7],[3,'imgDegradeMode']]]],[3,'url']])
Z(z[10])
Z(z[11])
Z(z[32])
Z([a,z[2][1],z[2][2],z[2][3],z[2][2],z[13][1],z[13][2],z[13][3],z[13][4],z[13][5],z[2][2]])
Z(z[25])
Z([[7],[3,'imgUpgrade']])
Z(z[5])
Z([[6],[[7],[3,'tools']],[3,'webpLoadSuccessForOriginQuality']])
Z([a,z[18][1],z[18][2],z[18][3],z[18][2],z[1][2],z[18][6],z[18][7],[3,' origin-quality']])
Z(z[30])
Z(z[8])
Z([[6],[[12],[[6],[[7],[3,'tools']],[3,'transformSrc']],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[7],[3,'src']]],[[7],[3,'webpConf']]],[[7],[3,'useWebpUrl']]],[[7],[3,'deviceW']]],[[7],[3,'deviceGrading']]],[[7],[3,'imgUpgrade']]],[1,'']]],[3,'url']])
Z(z[10])
Z(z[11])
Z([[2,'?:'],[[7],[3,'imgUpgrade']],[[6],[[12],[[6],[[7],[3,'tools']],[3,'transformSrc']],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[7],[3,'src']]],[[7],[3,'webpConf']]],[[7],[3,'useWebpUrl']]],[[7],[3,'deviceW']]],[[7],[3,'deviceGrading']]],[[7],[3,'imgUpgrade']]],[1,'']]],[3,'url']],[1,'']])
Z([a,z[2][1],z[2][2],z[2][3],z[2][2],z[13][1],z[13][2],z[13][3],z[13][4],z[13][5],z[2][2]])
Z(z[25])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_11=true;
var x=['./asyncPackages/standardLanding/2d7d.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_11_1()
var fEH=_v()
_(r,fEH)
if(_oz(z,0,e,s,gg)){fEH.wxVkey=1
var cFH=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var hGH=_v()
_(cFH,hGH)
if(_oz(z,3,e,s,gg)){hGH.wxVkey=1
}
var oHH=_v()
_(cFH,oHH)
if(_oz(z,4,e,s,gg)){oHH.wxVkey=1
var cIH=_mz(z,'image',['binderror',5,'bindload',1,'class',2,'data-new-src',3,'data-src',4,'lazyLoad',5,'mode',6,'src',7,'style',8,'webp',9],[],e,s,gg)
_(oHH,cIH)
}
hGH.wxXCkey=1
oHH.wxXCkey=1
oHH.wxXCkey=3
_(fEH,cFH)
}
else{fEH.wxVkey=2
var oJH=_v()
_(fEH,oJH)
if(_oz(z,15,e,s,gg)){oJH.wxVkey=1
var tMH=_mz(z,'image',['binderror',16,'bindload',1,'class',2,'data-new-src',3,'data-src',4,'lazyLoad',5,'mode',6,'src',7,'style',8,'webp',9],[],e,s,gg)
_(oJH,tMH)
}
var lKH=_v()
_(fEH,lKH)
if(_oz(z,26,e,s,gg)){lKH.wxVkey=1
var eNH=_mz(z,'image',['binderror',27,'bindload',1,'class',2,'data-imgdegrade-mode',3,'data-new-src',4,'data-src',5,'lazyLoad',6,'mode',7,'src',8,'style',9,'webp',10],[],e,s,gg)
_(lKH,eNH)
}
var aLH=_v()
_(fEH,aLH)
if(_oz(z,38,e,s,gg)){aLH.wxVkey=1
var bOH=_mz(z,'image',['binderror',39,'bindload',1,'class',2,'data-imgdegrade-mode',3,'data-new-src',4,'data-src',5,'lazyLoad',6,'mode',7,'src',8,'style',9,'webp',10],[],e,s,gg)
_(aLH,bOH)
}
oJH.wxXCkey=1
oJH.wxXCkey=3
lKH.wxXCkey=1
lKH.wxXCkey=3
aLH.wxXCkey=1
aLH.wxXCkey=3
}
fEH.wxXCkey=1
fEH.wxXCkey=3
fEH.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/2d7d.wxml'] = [$gwx43_XC_11, './asyncPackages/standardLanding/2d7d.wxml'];else __wxAppCode__['asyncPackages/standardLanding/2d7d.wxml'] = $gwx43_XC_11( './asyncPackages/standardLanding/2d7d.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/2d7d";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/2d7d.js";define("asyncPackages/standardLanding/2d7d.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../@babel/runtime/helpers/Arrayincludes");var e=require("./_api.js").qw.getApp,t=require("./_api.js").qw.Component,r=e().yx_req("./2ed2.js"),s=e().yx_req("./b952.js"),a=(e().yx_req("./1fcc.js"),e().yx_req("./8460.js")),i=e().yx_req("./b8a1.js")(t),o=e();!0!==o.$imgRecordNext&&(o.$imgRecordNext=!0,(0,a.addImgWeakNetListener)((function(){var t,r=null==(t=e())?void 0:t.page();r&&r.toast&&(r.showWeekNetWorkTime=Date.now(),r.toast({message:"网络环境差，图片加载异常，请切换网络或稍后重试~",timeout:3e3}))}))),i({properties:{src:{type:String,value:""},mode:{type:String,value:"scaleToFill"},lazyLoad:{type:Boolean,value:!0},webpConf:{type:Object,value:{width:"",height:"",watermark:"",quality:"",minify:"",isAuto:!1,isWithBackground:!1,isProgressive:!1,progressiveWith:"",progressiveHeight:"",useWebp:!0}},isWithEmptyBoder:{type:Boolean,value:!1},styleStr:{type:String},externalStyle:{type:String},pbgColor:{type:String,value:"#fff"},customPlaceholder:{type:String},isBlockImg:{type:Boolean,value:!1},imgDegradeMode:{type:String,value:""}},externalClasses:["bitc-image","custom-class","custom-cls"],behaviors:[(0,a.BehaviorFactory)({srcKey:"src",lazyLoadKey:"lazyLoad"})],data:{isShowPlaceholder:!1,useWebpUrl:(0,s.useWebpUrl)(),iOS15WebpAttr:(0,s.iOS15WebpAttr)(),deviceW:o.$systemInfo.getDeviceW(),deviceGrading:o.$deviceGrade.getSimpleDeviceGrading(),unblurPre:!1,state:1,imgUpgrade:!1},lifetimes:{created:function(){this.errorNum=0},attached:function(){try{var e=this.data,t=e.webpConf,s=void 0===t?{}:t,a=s.width,i=s.height,o=e.state;this.isML=parseInt(a,10)>=80||parseInt(i,10)>=80,this.jsState=this.isML?o:1}catch(e){r.log.error("error tag0:"+e.message)}this.jsState||(this.setData({state:1}),this.jsState=1)}},methods:{onImgRetry:function(e,t,r){this.data.isShowPlaceholder&&this.setData({isShowPlaceholder:!1}),this.setData({src:r})},getSecCategory:function(e,t){return void 0===e&&(e=!0),void 0===t&&(t=!1),e?"_webp":t?"_source":"_clip"},webpLoadError:function(e){var t;this.errorNum++;var r=e.target.dataset.src,s=void 0===r?"":r,a=s.indexOf(".webp")>-1,i=!(s.indexOf("@")>-1);(""===e.detail.errMsg||null!=(t=e.detail.errMsg)&&t.includes(this.data.src))&&(this.setData({isShowPlaceholder:!0}),this.bindImageError(e));var o={e:e,url:s,msg:this.getSecCategory(a,i)+"，报错时是否为原图:"+i+"，第"+this.errorNum+"次报错msg:"+(e.detail&&e.detail.errMsg)+"，原始路径: "+this.data.src};this.triggerEvent("error",o)},webpLoadSuccess:function(e){var t=this.data.src;this.bindImageSuccess(e);var r={e:e,url:t};this.triggerEvent("load",r),this.data.unblurPre&&this.setData({unblurPre:!1,state:1})}}});
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/2d7d.js'});require("asyncPackages/standardLanding/2d7d.js");