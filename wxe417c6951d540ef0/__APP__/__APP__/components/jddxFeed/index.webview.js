$gwx_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_3 || [];
function gz$gwx_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onScroll'])
Z([3,'true'])
Z([[7],[3,'scrollTop']])
Z(z[1])
Z([[7],[3,'isScroll']])
Z([[2,'&&'],[[7],[3,'tabData']],[[2,'>'],[[6],[[7],[3,'tabData']],[3,'length']],[1,0]]])
Z([3,'components-mix-feed-bar'])
Z([3,'__wrapper-feed'])
Z([a,[3,'title '],[[2,'?:'],[[7],[3,'feedFixed']],[1,'mix-title-fixed'],[1,'']]])
Z([[7],[3,'tabData']])
Z([3,'index'])
Z([3,'tabClickHandler'])
Z([a,[3,'title-item '],[[2,'?:'],[[2,'=='],[[7],[3,'index']],[[7],[3,'currentTab']]],[1,'title-item-active'],[1,'']]])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'skugroupId']])
Z([3,'title-item-text'])
Z([a,[[6],[[7],[3,'item']],[3,'channelName']]])
Z([3,'title-item-bottom'])
Z([[7],[3,'agencyId']])
Z([[7],[3,'appid']])
Z([3,'cls-comm-feed'])
Z([[2,'?:'],[[7],[3,'showListPage']],[[7],[3,'feedData']],[[7],[3,'mixFeedData']]])
Z([[7],[3,'sortBarFixed']])
Z([3,'comm-feed'])
Z([[2,'?:'],[[7],[3,'showListPage']],[[7],[3,'isEnd']],[[7],[3,'mixIsEnd']]])
Z([[2,'?:'],[[7],[3,'showListPage']],[[7],[3,'showNoMore']],[1,'']])
Z([[7],[3,'sub']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_3=true;
var x=['./components/jddxFeed/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_3_1()
var oZD=_mz(z,'view',['bindscroll',0,'enableBackToTop',1,'scrollTop',1,'scrollWithAnimation',2,'scrollY',3],[],e,s,gg)
var c1D=_v()
_(oZD,c1D)
if(_oz(z,5,e,s,gg)){c1D.wxVkey=1
var o2D=_mz(z,'view',['class',6,'id',1],[],e,s,gg)
var l3D=_mz(z,'scroll-view',['scrollX',-1,'class',8],[],e,s,gg)
var a4D=_v()
_(l3D,a4D)
var t5D=function(b7D,e6D,o8D,gg){
var o0D=_mz(z,'view',['bindtap',11,'class',1,'data-index',2,'data-skugroupId',3],[],b7D,e6D,gg)
var fAE=_n('text')
_rz(z,fAE,'class',15,b7D,e6D,gg)
var cBE=_oz(z,16,b7D,e6D,gg)
_(fAE,cBE)
_(o0D,fAE)
var hCE=_n('view')
_rz(z,hCE,'class',17,b7D,e6D,gg)
_(o0D,hCE)
_(o8D,o0D)
return o8D
}
a4D.wxXCkey=2
_2z(z,9,t5D,e,s,gg,a4D,'item','index','index')
_(o2D,l3D)
_(c1D,o2D)
}
var oDE=_mz(z,'comm-feed',['agencyId',18,'appid',1,'class',2,'feedData',3,'feedFixed',4,'id',5,'isEnd',6,'showNoMore',7,'sub',8],[],e,s,gg)
_(oZD,oDE)
c1D.wxXCkey=1
_(r,oZD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/jddxFeed/index.wxml'] = [$gwx_XC_3, './components/jddxFeed/index.wxml'];else __wxAppCode__['components/jddxFeed/index.wxml'] = $gwx_XC_3( './components/jddxFeed/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['components/jddxFeed/index.wxss'] = setCssToHead(["body{background-color:#f5f5f5}\n.",[1],"cls-page-home{background-color:#f5f5f5;height:100%;width:100%}\n.",[1],"cls-page-home-height{height:100%;position:fixed;width:100%}\n.",[1],"cls-no-scroll{overflow-y:hidden}\n.",[1],"cls-comm-feed{background:#f9f9f9;width:100%}\n.",[1],"cls-btn{background:none;border-radius:0;padding:0}\n.",[1],"cls-btn::after{border:none;border-radius:0}\n.",[1],"sort-bar-wrapper{background:#fff;position:relative}\n.",[1],"sort-bar-wrapper .",[1],"sort-bar{align-items:center;background:#fff;border:",[0,1]," solid #f4f4f4;box-sizing:border-box;display:flex;height:",[0,88],";padding:0 ",[0,32],";width:100%;z-index:999}\n.",[1],"sort-bar-wrapper .",[1],"sort-bar.",[1],"fixed{left:0;position:fixed;top:",[0,0],";z-index:999}\n.",[1],"cls-sorts-comm{align-items:center;color:#333;display:flex;flex:1;flex-direction:row;font-family:PingFangSC-Medium,PingFang SC;font-size:",[0,26],";font-weight:500}\n.",[1],"cls-sorts-comm .",[1],"cls-sort-item{align-items:center;display:flex;height:",[0,48],";line-height:",[0,48],";padding:0 ",[0,50],";position:relative}\n.",[1],"cls-filter{background:#ef4034;border-radius:",[0,24],";color:#333;color:#fff;font-family:PingFangSC-Medium,PingFang SC;font-size:",[0,26],";font-weight:500;height:",[0,48],";line-height:",[0,48],";margin-left:",[0,40],";text-align:center;width:",[0,96],"}\n.",[1],"sort-bar-wrapper .",[1],"sort-bar .",[1],"cls-sorts-comm .",[1],"cls-sort-item:first-child{padding-left:",[0,0],"}\n.",[1],"cls-up-icon{border-bottom-left-radius:2px;border-bottom-right-radius:2px;border-color:transparent transparent #999;border-style:solid;border-width:0 ",[0,10]," ",[0,10],";margin-left:",[0,5],"}\n.",[1],"cls-down-icon{border-left:",[0,10]," solid transparent;border-right:",[0,10]," solid transparent;border-top:",[0,10]," solid #999;border-top-left-radius:2px;border-top-right-radius:2px;margin-left:",[0,5],"}\n.",[1],"cls-up-active{border-color:transparent transparent #ef4034}\n.",[1],"cls-down-active{border-top:",[0,10]," solid #ef4034}\n.",[1],"sort-bar-wrapper .",[1],"sort-bar .",[1],"active{border-radius:",[0,24],";color:#ef4034}\n.",[1],"sort-panel{height:100%;left:0;position:fixed;top:",[0,180],";width:100%;z-index:999}\n.",[1],"sort-panel::before{background:#000;content:\x22 \x22;height:100%;left:0;opacity:.8;position:absolute;top:0;width:100%}\n.",[1],"sort-panel .",[1],"btns,.",[1],"sort-panel .",[1],"wrapper{background:#fff;position:relative}\n.",[1],"sort-panel .",[1],"wrapper{padding:",[0,32]," ",[0,32]," ",[0,40],"}\n.",[1],"sort-panel .",[1],"wrapper .",[1],"category{display:flex;flex-direction:row;justify-content:space-between}\n.",[1],"sort-panel .",[1],"wrapper .",[1],"category \x3e.",[1],"cls-gory-item{background:#f6f6f6;border:",[0,1]," solid #f6f6f6;border-radius:",[0,31],";color:#333;font-family:PingFangSC-Regular,PingFang SC;font-size:",[0,24],";font-weight:400;line-height:",[0,33],";padding:",[0,14]," 0;position:relative;text-align:center;width:",[0,181],"}\n.",[1],"sort-panel .",[1],"wrapper .",[1],"category\x3e .",[1],"cls-gory-item.",[1],"active{background:#fff;border:",[0,1]," solid #ef4034;color:#ef4034}\n.",[1],"sort-panel .",[1],"btns{display:flex;flex-direction:row;height:",[0,103],";text-align:center;width:100%}\n.",[1],"sort-panel .",[1],"btns .",[1],"cls-btn{color:#666;font-family:PingFangSC-Medium,PingFang SC;font-size:",[0,32],";font-weight:500;line-height:",[0,103],";position:relative;width:50%}\n.",[1],"sort-panel .",[1],"btns .",[1],"cls-btn::after{border-top:",[0,1]," solid #eee}\n.",[1],"sort-panel .",[1],"btns .",[1],"cls-btn:last-of-type{color:#ef4034}\n.",[1],"sort-panel .",[1],"btns .",[1],"cls-btn:last-of-type::after{border-left:",[0,1]," solid #eee}\n.",[1],"cls-index-main{background:#fff;height:100%;overflow-y:scroll;position:relative;width:100%}\n.",[1],"back-top{background-image:url(\x22https://m.360buyimg.com/jrqb/jfs/t1/115341/8/9158/13424/5ed85e0eE57bb4f98/60bfa10a87815b93.png\x22);background-repeat:no-repeat;background-size:100%;bottom:",[0,24],";height:",[0,88],";position:fixed;right:",[0,28],";width:",[0,88],";z-index:100}\n.",[1],"components-mix-feed-bar{background-color:#fff;position:relative;width:100%;z-index:1}\n.",[1],"title,.",[1],"title-wrapper{position:relative}\n.",[1],"title{box-sizing:border-box;height:",[0,88],";line-height:",[0,88],";padding-left:",[0,38],";white-space:nowrap;width:100%}\n.",[1],"title.",[1],"mix-title-fixed{background-color:#fff;left:0;position:fixed;top:0}\n.",[1],"title-item{color:#666;display:inline-block;font-family:PingFangSC-Semibold,PingFang SC;font-size:",[0,32],";font-weight:500;padding-right:",[0,44],";position:relative}\n.",[1],"title-item-active .",[1],"title-item-text{color:#ef4034;font-family:PingFangSC-Medium,PingFang SC;font-weight:500}\n.",[1],"title-item-active .",[1],"title-item-bottom{background-color:#ef4034;border-radius:",[0,3],";height:",[0,6],";left:30%;position:absolute;top:",[0,82],";transform:translateX(-50%);width:",[0,40],"}\n.",[1],"cls-blank-home{padding:",[0,49]," ",[0,32]," 0}\n.",[1],"cls-search-title{align-items:center;color:#333;display:flex;font-family:PingFangSC-Medium,PingFang SC;font-size:",[0,32],";font-weight:500;height:",[0,45],";justify-content:space-between;line-height:",[0,45],";margin-bottom:",[0,48],"}\n.",[1],"cls-top-blank{padding-top:",[0,95],"}\n.",[1],"cls-del-history{align-items:center;display:flex}\n.",[1],"cls-del-img{height:",[0,32],";width:",[0,32],"}\n.",[1],"cls-input-list{word-wrap:break-word;overflow:hidden;padding-bottom:",[0,48],";word-break:break-all}\n.",[1],"cls-bt-line{border-bottom:",[0,1]," solid #eee}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./components/jddxFeed/index.wxss:1:1)",{path:"./components/jddxFeed/index.wxss"});
}