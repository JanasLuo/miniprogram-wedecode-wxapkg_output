$gwx96_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx96_XC_22 || [];
function gz$gwx96_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx96_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx96_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx96_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'display']])
Z([3,'closeImageMask'])
Z([a,[3,'bigger-img-wraper '],[[2,'?:'],[[7],[3,'standingAnimation']],[1,'animation'],[1,'']]])
Z([[2,'&&'],[[7],[3,'currentPic']],[[2,'!'],[[7],[3,'firstImgReady']]]])
Z([3,'stading-img'])
Z([[9],[[9],[[9],[[8],'w',[1,750]],[[8],'h',[1,750]]],[[8],'c',[1,1]]],[[8],'q',[1,80]]])
Z([3,'aspectFill'])
Z([[7],[3,'currentPic']])
Z([1,false])
Z([[6],[[7],[3,'picUrls']],[3,'length']])
Z([3,'swiperChange'])
Z([[6],[[7],[3,'swiperConfig']],[3,'circular']])
Z([3,'swiper-content'])
Z([[7],[3,'current']])
Z([[6],[[7],[3,'swiperConfig']],[3,'duration']])
Z([[6],[[7],[3,'swiperConfig']],[3,'easingFunction']])
Z([[2,'?:'],[[2,'&&'],[[2,'!'],[[7],[3,'firstImgReady']]],[[7],[3,'currentPic']]],[1,'opacity: 0'],[1,'']])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'picUrls']])
Z(z[17])
Z([3,'swiper-item'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'index']],[[7],[3,'current']]],[1,'onLoadFirstImg'],[1,'']])
Z(z[22])
Z([3,'img-tag'])
Z(z[5])
Z([[7],[3,'index']])
Z([3,'aspectFit'])
Z([[2,'&&'],[[7],[3,'item']],[[6],[[7],[3,'item']],[3,'picUrl']]])
Z(z[8])
Z([3,'desc-wrap'])
Z([[2,'&&'],[[7],[3,'item']],[[6],[[7],[3,'item']],[3,'onlyWatch']]])
Z([[2,'&&'],[[7],[3,'item']],[[6],[[7],[3,'item']],[3,'price']]])
})(__WXML_GLOBAL__.ops_cached.$gwx96_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx96_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx96_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx96_XC_22=true;
var x=['./mtMall/components/examineBiggerImage/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx96_XC_22_1()
var eJL=_v()
_(r,eJL)
if(_oz(z,0,e,s,gg)){eJL.wxVkey=1
var bKL=_mz(z,'view',['catch:tap',1,'class',1],[],e,s,gg)
var oLL=_v()
_(bKL,oLL)
if(_oz(z,3,e,s,gg)){oLL.wxVkey=1
var oNL=_mz(z,'thh-image',['class',4,'clipping',1,'mode',2,'src',3,'transition',4],[],e,s,gg)
_(oLL,oNL)
}
var xML=_v()
_(bKL,xML)
if(_oz(z,9,e,s,gg)){xML.wxVkey=1
var fOL=_mz(z,'swiper',['bindchange',10,'circular',1,'class',2,'current',3,'duration',4,'easingFunction',5,'style',6],[],e,s,gg)
var cPL=_v()
_(fOL,cPL)
var hQL=function(cSL,oRL,oTL,gg){
var aVL=_n('swiper-item')
_rz(z,aVL,'class',21,cSL,oRL,gg)
var tWL=_mz(z,'thh-image',['binderror',22,'bindload',1,'class',2,'clipping',3,'data-index',4,'mode',5,'src',6,'transition',7],[],cSL,oRL,gg)
_(aVL,tWL)
var eXL=_n('view')
_rz(z,eXL,'class',30,cSL,oRL,gg)
var bYL=_v()
_(eXL,bYL)
if(_oz(z,31,cSL,oRL,gg)){bYL.wxVkey=1
}
else{bYL.wxVkey=2
var oZL=_v()
_(bYL,oZL)
if(_oz(z,32,cSL,oRL,gg)){oZL.wxVkey=1
}
oZL.wxXCkey=1
}
bYL.wxXCkey=1
_(aVL,eXL)
_(oTL,aVL)
return oTL
}
cPL.wxXCkey=4
_2z(z,19,hQL,e,s,gg,cPL,'item','index','index')
_(xML,fOL)
}
oLL.wxXCkey=1
oLL.wxXCkey=3
xML.wxXCkey=1
xML.wxXCkey=3
_(eJL,bKL)
}
eJL.wxXCkey=1
eJL.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx96_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx96_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mtMall/components/examineBiggerImage/index.wxml'] = [$gwx96_XC_22, './mtMall/components/examineBiggerImage/index.wxml'];else __wxAppCode__['mtMall/components/examineBiggerImage/index.wxml'] = $gwx96_XC_22( './mtMall/components/examineBiggerImage/index.wxml' );
	;__wxRoute = "mtMall/components/examineBiggerImage/index";__wxRouteBegin = true;__wxAppCurrentFile__="mtMall/components/examineBiggerImage/index.js";define("mtMall/components/examineBiggerImage/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../utils/util.js"),n=t(require("../../utils/context.js")),r=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("mtMall",{privacyMode:!0});Component({options:{multipleSlots:!0},properties:{display:{type:Boolean,value:!1,observer:"displayChange"},current:{type:Number,value:0},picUrls:{type:Array,value:[]},currentPic:{type:String,value:""}},data:{currentImgIdx:0,swiperConfig:{circular:!0,easingFunction:"linear",duration:200},firstImgReady:!1,standingAnimation:!1,finish:"",isMMP:n.default.isMMP},lifetimes:{attached:function(){this.storageNavigationHeight=r.getStorageSync("mtMallNavigationHeight"),this.storageNavigationHeight&&this.getNavigationHeight()},ready:function(){this.storageNavigationHeight||this.getNavigationHeight()}},attached:function(){this.storageNavigationHeight=r.getStorageSync("mtMallNavigationHeight"),this.storageNavigationHeight&&this.getNavigationHeight()},ready:function(){this.storageNavigationHeight||this.getNavigationHeight()},methods:{displayChange:function(t){var e=this;t&&this.triggerEvent("largeImgMv"),setTimeout((function(){e.setData({standingAnimation:t})}),30)},swiperChange:function(t){var e=t.detail.current;this.triggerEvent("changeSwiperImg",{index:e})},closeImageMask:function(){this.triggerEvent("closeImageMask"),this.setData({firstImgReady:!1})},onLoadFirstImg:function(){var t=this;setTimeout((function(){t.setData({firstImgReady:!0})}),500)},getNavigationHeight:function(){var t=this;return i(e().mark((function i(){var n,r,s,g;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,a.getNavigationHeight)();case 2:n=e.sent,r=n.statusBarHeight,s=n.contentHeight,g=n.wxMenuBtnPaddingRight,t.setData({statusBarHeight:r,contentHeight:s,searchPadding:g||0,finish:"finish"});case 7:case"end":return e.stop()}}),i)})))()}}});
},{isPage:false,isComponent:true,currentFile:'mtMall/components/examineBiggerImage/index.js'});require("mtMall/components/examineBiggerImage/index.js");