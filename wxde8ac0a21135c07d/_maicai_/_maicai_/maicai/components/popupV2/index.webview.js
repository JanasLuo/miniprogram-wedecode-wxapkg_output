$gwx61_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_43 || [];
function gz$gwx61_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'inited']])
Z([[2,'==='],[[7],[3,'showType']],[1,'pop-with-pic']])
Z([3,'onClose'])
Z([3,'onPopClick'])
Z([[7],[3,'popData']])
Z([1,true])
Z([[2,'==='],[[7],[3,'showType']],[1,'pop-with-coupon']])
Z([[2,'||'],[[6],[[7],[3,'popData']],[3,'bgColor']],[1,'']])
Z([3,'onPopWithCouponClick'])
Z(z[2])
Z([3,'closeDropMask'])
Z([[2,'||'],[[6],[[7],[3,'popData']],[3,'btnColor']],[1,'']])
Z([[2,'||'],[[6],[[7],[3,'popData']],[3,'jumpUrl']],[1,'']])
Z([[2,'||'],[[6],[[7],[3,'popData']],[3,'btnText']],[1,'']])
Z([[2,'||'],[[6],[[7],[3,'popData']],[3,'couponList']],[[4],[[5]]]])
Z([[2,'||'],[[6],[[6],[[7],[3,'popData']],[3,'bgPic']],[3,'url']],[1,'']])
Z([[6],[[7],[3,'popData']],[3,'popupId']])
Z([[6],[[7],[3,'popData']],[3,'type']])
Z(z[5])
Z([[2,'||'],[[6],[[7],[3,'popData']],[3,'subTitle']],[1,'']])
Z([[2,'||'],[[6],[[7],[3,'popData']],[3,'title']],[1,'']])
Z([[2,'==='],[[7],[3,'showType']],[1,'pop-with-news']])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[5])
Z([[2,'||'],[[2,'==='],[[7],[3,'showType']],[1,'pop-with-news-coupon']],[[2,'==='],[[7],[3,'showType']],[1,'pop-with-news-coupon-v2']]])
Z(z[2])
Z(z[3])
Z([3,'onPopClickV2'])
Z(z[4])
Z([[2,'==='],[[7],[3,'showType']],[1,'pop-with-news-coupon-v2']])
Z(z[5])
Z([[2,'==='],[[7],[3,'showType']],[1,'pop-with-activity']])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[5])
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_43=true;
var x=['./maicai/components/popupV2/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_43_1()
var oF7=_v()
_(r,oF7)
if(_oz(z,0,e,s,gg)){oF7.wxVkey=1
var lG7=_v()
_(oF7,lG7)
if(_oz(z,1,e,s,gg)){lG7.wxVkey=1
var aH7=_mz(z,'drop-activity-and-new',['bind:close',2,'bind:popClick',1,'popData',2,'showDrop',3],[],e,s,gg)
_(lG7,aH7)
}
else if(_oz(z,6,e,s,gg)){lG7.wxVkey=2
var tI7=_mz(z,'drop-coupon-popup',['bgColor',7,'bind:btnClick',1,'bind:close',2,'bind:onlyClosePop',3,'btnColor',4,'btnLink',5,'btnTxt',6,'couponData',7,'dropCouponPic',8,'popupId',9,'popupType',10,'showDrop',11,'subtitle',12,'title',13],[],e,s,gg)
_(lG7,tI7)
}
else if(_oz(z,21,e,s,gg)){lG7.wxVkey=3
var eJ7=_mz(z,'drop-news',['bind:close',22,'bind:tapMoreBtn',1,'dropNewsData',2,'showDrop',3],[],e,s,gg)
_(lG7,eJ7)
}
else if(_oz(z,26,e,s,gg)){lG7.wxVkey=4
var bK7=_mz(z,'drop-news-coupon',['bind:close',27,'bind:tapMoreBtn',1,'bind:tapMoreBtnV2',2,'dropNewsCoupon',3,'isNewsCouponV2',4,'showDrop',5],[],e,s,gg)
_(lG7,bK7)
}
else if(_oz(z,33,e,s,gg)){lG7.wxVkey=5
var oL7=_mz(z,'drop-activity',['bind:close',34,'bind:tapMoreBtn',1,'dropActivityData',2,'showDrop',3],[],e,s,gg)
_(lG7,oL7)
}
lG7.wxXCkey=1
lG7.wxXCkey=3
lG7.wxXCkey=3
lG7.wxXCkey=3
lG7.wxXCkey=3
lG7.wxXCkey=3
}
oF7.wxXCkey=1
oF7.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_43";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(outerGlobal.__webview_engine_version__)!='undefined'&&outerGlobal.__webview_engine_version__+1e-6>=0.02+1e-6&&outerGlobal.__mergeData__)
{
env=outerGlobal.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(outerGlobal.__webview_engine_version__)=='undefined'|| outerGlobal.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['maicai/components/popupV2/index.wxml'] = [$gwx61_XC_43, './maicai/components/popupV2/index.wxml'];else __wxAppCode__['maicai/components/popupV2/index.wxml'] = $gwx61_XC_43( './maicai/components/popupV2/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['maicai/components/popupV2/index.wxss'] = setCssToHead([],undefined,{path:"./maicai/components/popupV2/index.wxss"});
}