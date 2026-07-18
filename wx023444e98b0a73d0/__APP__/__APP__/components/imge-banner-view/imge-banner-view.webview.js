$gwx_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_6 || [];
function gz$gwx_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'imgsBannerBox data-v-16cf4264'])
Z([3,'__e'])
Z([3,'imgsBanner_swiper data-v-16cf4264'])
Z([[7],[3,'comCurrentImg']])
Z([[4],[[5],[[4],[[5],[[5],[1,'change']],[[4],[[5],[[4],[[5],[[5],[1,'changCurrent']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[2,'+'],[[2,'+'],[1,'height:'],[[2,'+'],[[7],[3,'ImageHeight']],[1,'rpx']]],[1,';']])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'imgList']])
Z(z[6])
Z([3,'data-v-16cf4264'])
Z(z[1])
Z(z[10])
Z([[4],[[5],[[4],[[5],[[5],[1,'load']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'imageLoad']],[[4],[[5],[[5],[1,'$event']],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'imgList']],[1,'']],[[7],[3,'index']]]]]]]]]]]]]]]])
Z([1,true])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'item']],[3,'url']])
Z(z[5])
Z([[7],[3,'isShowSmallImgs']])
Z([3,'scrollImgBox data-v-16cf4264'])
Z([[7],[3,'scrollImgList']])
Z(z[14])
Z([3,'true'])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[6])
Z(z[1])
Z([[4],[[5],[[5],[1,'data-v-16cf4264']],[[2,'?:'],[[2,'=='],[[7],[3,'comCurrentImg']],[[7],[3,'index']]],[1,'activeImageItem'],[1,'']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'onClickImg']],[[4],[[5],[[7],[3,'index']]]]]]]]]]]])
Z([[2,'+'],[1,'item'],[[7],[3,'index']]])
Z(z[14])
Z(z[15])
Z(z[16])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_6=true;
var x=['./components/imge-banner-view/imge-banner-view.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_6_1()
var oHD=_n('view')
_rz(z,oHD,'class',0,e,s,gg)
var cJD=_mz(z,'swiper',['bindchange',1,'class',1,'current',2,'data-event-opts',3,'style',4],[],e,s,gg)
var hKD=_v()
_(cJD,hKD)
var oLD=function(oND,cMD,lOD,gg){
var tQD=_n('swiper-item')
_rz(z,tQD,'class',10,oND,cMD,gg)
var eRD=_mz(z,'image',['bindload',11,'class',1,'data-event-opts',2,'lazyLoad',3,'mode',4,'src',5,'style',6],[],oND,cMD,gg)
_(tQD,eRD)
_(lOD,tQD)
return lOD
}
hKD.wxXCkey=2
_2z(z,8,oLD,e,s,gg,hKD,'item','index','index')
_(oHD,cJD)
var fID=_v()
_(oHD,fID)
if(_oz(z,18,e,s,gg)){fID.wxVkey=1
var bSD=_mz(z,'scroll-view',['class',19,'scrollLeft',1,'scrollWithAnimation',2,'scrollX',3],[],e,s,gg)
var oTD=_v()
_(bSD,oTD)
var xUD=function(fWD,oVD,cXD,gg){
var oZD=_mz(z,'image',['bindtap',27,'class',1,'data-event-opts',2,'id',3,'lazyLoad',4,'mode',5,'src',6],[],fWD,oVD,gg)
_(cXD,oZD)
return cXD
}
oTD.wxXCkey=2
_2z(z,25,xUD,e,s,gg,oTD,'item','index','index')
_(fID,bSD)
}
fID.wxXCkey=1
_(r,oHD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/imge-banner-view/imge-banner-view.wxml'] = [$gwx_XC_6, './components/imge-banner-view/imge-banner-view.wxml'];else __wxAppCode__['components/imge-banner-view/imge-banner-view.wxml'] = $gwx_XC_6( './components/imge-banner-view/imge-banner-view.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['components/imge-banner-view/imge-banner-view.wxss'] = setCssToHead([".",[1],"imgLength.",[1],"data-v-16cf4264{background:rgba(0,0,0,.34);border-radius:",[0,16],";color:#333;font-size:",[0,22],";line-height:",[0,32],";padding:0 ",[0,12],";position:absolute;right:",[0,24],";top:",[0,694],"}\n.",[1],"imgsBanner_swiper.",[1],"data-v-16cf4264{margin-bottom:",[0,-20],";min-height:",[0,300],";-webkit-transition:height .3s;transition:height .3s;width:",[0,750],"}\n.",[1],"imgsBanner_swiper wx-image.",[1],"data-v-16cf4264{height:auto;width:",[0,750],"}\n.",[1],"scrollImgBox.",[1],"data-v-16cf4264{-webkit-box-orient:horizontal;-webkit-box-direction:normal;border-radius:",[0,20],";-webkit-flex-direction:row;flex-direction:row;height:",[0,200],";white-space:nowrap;width:",[0,750],";z-index:999}\n.",[1],"scrollImgBox wx-image.",[1],"data-v-16cf4264{border-radius:",[0,20],";display:inline-block;-webkit-flex-wrap:nowrap;flex-wrap:nowrap;height:",[0,160],";margin-left:",[0,24],";margin-top:",[0,20],";overflow:hidden;width:",[0,160],"}\n.",[1],"scrollImgBox wx-image.",[1],"data-v-16cf4264:last-child{margin-right:",[0,24],"}\n.",[1],"scrollImgBox .",[1],"activeImageItem.",[1],"data-v-16cf4264{height:",[0,180],";margin-top:",[0,10],";width:",[0,180],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./components/imge-banner-view/imge-banner-view.wxss:1:806)",{path:"./components/imge-banner-view/imge-banner-view.wxss"});
}