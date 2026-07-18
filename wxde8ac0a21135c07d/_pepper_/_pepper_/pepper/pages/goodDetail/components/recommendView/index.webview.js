$gwx46_XC_80=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx46_XC_80 || [];
function gz$gwx46_XC_80_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx46_XC_80_1)return __WXML_GLOBAL__.ops_cached.$gwx46_XC_80_1
__WXML_GLOBAL__.ops_cached.$gwx46_XC_80_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'recommend-view '],[[2,'?:'],[[7],[3,'isShowRecommend']],[1,'popup-panel-anim-top'],[1,'popup-panel-anim-down']]])
Z([3,'recommend-title'])
Z([3,'title-content'])
Z([3,'title-icon'])
Z([3,'https://p1.meituan.net/scarlett/abb5626c77207d6397a5d677e967e09e12316.png'])
Z([a,[3,'title-text '],[[2,'?:'],[[7],[3,'forMt']],[1,'title-text-small'],[1,'']]])
Z([3,'商品已售罄，来看看下面的抢手货吧！'])
Z([3,'changeShowStatus'])
Z([3,'show-btn'])
Z([[2,'?:'],[[7],[3,'isShowRecommend']],[1,'https://p0.meituan.net/scarlett/0954155465c63b447e89f7ac58ec2ad7407.png'],[1,'https://p0.meituan.net/scarlett/db029bf9458b9df6665045304a552904410.png']])
Z([a,[3,'recommend-content recommend-content-'],[[2,'?:'],[[7],[3,'isShowRecommend']],[1,'show'],[1,'hide']]])
Z([3,'scrolltolower'])
Z([3,'scroll-view'])
Z([3,'0'])
Z([3,'scroll-content'])
Z([[6],[[7],[3,'recommendInfos']],[3,'productList']])
Z([3,'productId'])
Z([[7],[3,'item']])
Z([[7],[3,'showMore']])
Z([3,'end-view'])
Z([3,'go-home-img'])
Z([3,'https://p0.meituan.net/scarlett/d818b1ec4ad2e7f82d495c15f22f153512627.png'])
Z([3,'more-desc'])
Z([3,'没有找到心动好货么？去首页逛逛吧～ '])
Z([3,'onMoreTap'])
Z([3,'more-btn'])
Z([3,'去看看'])
Z([3,'empty-view'])
})(__WXML_GLOBAL__.ops_cached.$gwx46_XC_80_1);return __WXML_GLOBAL__.ops_cached.$gwx46_XC_80_1
}
__WXML_GLOBAL__.ops_set.$gwx46_XC_80=z;
__WXML_GLOBAL__.ops_init.$gwx46_XC_80=true;
var x=['./pepper/pages/goodDetail/components/recommendView/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx46_XC_80_1()
var hK4C=_n('view')
_rz(z,hK4C,'class',0,e,s,gg)
var oL4C=_n('view')
_rz(z,oL4C,'class',1,e,s,gg)
var cM4C=_n('view')
_rz(z,cM4C,'class',2,e,s,gg)
var oN4C=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(cM4C,oN4C)
var lO4C=_n('view')
_rz(z,lO4C,'class',5,e,s,gg)
var aP4C=_oz(z,6,e,s,gg)
_(lO4C,aP4C)
_(cM4C,lO4C)
_(oL4C,cM4C)
var tQ4C=_mz(z,'image',['bindtap',7,'class',1,'src',2],[],e,s,gg)
_(oL4C,tQ4C)
_(hK4C,oL4C)
var eR4C=_n('view')
_rz(z,eR4C,'class',10,e,s,gg)
var bS4C=_mz(z,'scroll-view',['scrollX',-1,'bindscrolltolower',11,'class',1,'lowerThreshold',2],[],e,s,gg)
var oT4C=_n('view')
_rz(z,oT4C,'class',14,e,s,gg)
var oV4C=_v()
_(oT4C,oV4C)
var fW4C=function(hY4C,cX4C,oZ4C,gg){
var o24C=_n('recommendItem')
_rz(z,o24C,'recommendInfo',17,hY4C,cX4C,gg)
_(oZ4C,o24C)
return oZ4C
}
oV4C.wxXCkey=4
_2z(z,15,fW4C,e,s,gg,oV4C,'item','index','productId')
var xU4C=_v()
_(oT4C,xU4C)
if(_oz(z,18,e,s,gg)){xU4C.wxVkey=1
var l34C=_n('view')
_rz(z,l34C,'class',19,e,s,gg)
var a44C=_mz(z,'image',['class',20,'src',1],[],e,s,gg)
_(l34C,a44C)
var t54C=_n('view')
_rz(z,t54C,'class',22,e,s,gg)
var e64C=_oz(z,23,e,s,gg)
_(t54C,e64C)
_(l34C,t54C)
var b74C=_mz(z,'view',['bindtap',24,'class',1],[],e,s,gg)
var o84C=_oz(z,26,e,s,gg)
_(b74C,o84C)
_(l34C,b74C)
_(xU4C,l34C)
}
var x94C=_n('view')
_rz(z,x94C,'class',27,e,s,gg)
_(oT4C,x94C)
xU4C.wxXCkey=1
xU4C.wxXCkey=3
_(bS4C,oT4C)
_(eR4C,bS4C)
_(hK4C,eR4C)
_(r,hK4C)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx46_XC_80";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx46_XC_80();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pepper/pages/goodDetail/components/recommendView/index.wxml'] = [$gwx46_XC_80, './pepper/pages/goodDetail/components/recommendView/index.wxml'];else __wxAppCode__['pepper/pages/goodDetail/components/recommendView/index.wxml'] = $gwx46_XC_80( './pepper/pages/goodDetail/components/recommendView/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pepper/pages/goodDetail/components/recommendView/index.wxss'] = setCssToHead([".",[1],"recommend-view{background-color:#f4f4f4;border-radius:",[0,20]," ",[0,20]," 0 0;height:",[0,100],";min-height:",[0,40],";overflow:visible;width:100%}\n.",[1],"recommend-view .",[1],"recommend-title{align-items:center;background:#fff9e3;border-radius:",[0,20]," ",[0,20]," 0 0;box-sizing:border-box;color:#333;display:flex;flex-direction:row;height:",[0,96],";justify-content:space-between;width:100%;z-index:120}\n.",[1],"recommend-view .",[1],"recommend-title .",[1],"title-content{box-sizing:border-box;display:flex;flex-direction:row;height:100%;overflow:visible;padding-left:",[0,36],"}\n.",[1],"recommend-view .",[1],"recommend-title .",[1],"title-content .",[1],"title-icon{height:",[0,74],";margin-right:",[0,20],";margin-top:",[0,27],";width:",[0,98],"}\n.",[1],"recommend-view .",[1],"recommend-title .",[1],"title-content .",[1],"title-text{color:#222;font-family:PingFangSC-Semibold;font-size:",[0,29],";font-weight:600;height:100%;line-height:",[0,96],"}\n.",[1],"recommend-view .",[1],"recommend-title .",[1],"title-content .",[1],"title-text-small{font-size:",[0,29],"}\n.",[1],"recommend-view .",[1],"recommend-title .",[1],"show-btn{box-sizing:border-box;height:",[0,86],";padding:",[0,36],";width:",[0,96],"}\n.",[1],"recommend-content{background-color:#f4f4f4;height:",[0,468],";width:100%}\n.",[1],"recommend-content .",[1],"scroll-view{height:100%}\n.",[1],"recommend-content .",[1],"scroll-content{box-sizing:border-box;display:flex;flex-direction:row;height:100%;padding-left:",[0,8],";padding-top:",[0,40],";white-space:nowrap}\n.",[1],"recommend-content .",[1],"end-view{background-color:#fffdf6;border-radius:",[0,12],";box-shadow:0 4px 20px 0 rgba(0,0,0,.05);height:",[0,388],";margin-left:",[0,16],";width:",[0,312],"}\n.",[1],"recommend-content .",[1],"end-view .",[1],"go-home-img{height:",[0,160],";margin:",[0,48]," ",[0,36]," ",[0,26],";width:",[0,240],"}\n.",[1],"recommend-content .",[1],"end-view .",[1],"more-desc{box-sizing:border-box;color:#000;font-family:PingFangSC-Regular;font-size:",[0,20],";font-weight:400;height:",[0,56],";line-height:",[0,28],";margin:0 ",[0,32]," ",[0,22],";padding:0 ",[0,20],";text-align:center;white-space:normal;width:",[0,248],"}\n.",[1],"recommend-content .",[1],"end-view .",[1],"more-btn{background:#ffd100;border-radius:25px;color:#000;font-family:PingFangSC-Medium;font-size:",[0,22],";font-weight:500;height:",[0,50],";line-height:",[0,50],";margin-left:",[0,92],";text-align:center;width:",[0,126],"}\n.",[1],"recommend-content .",[1],"empty-view{box-sizing:border-box;height:100%;padding:",[0,12],"}\n.",[1],"popup-panel-anim-down{transform:translateY(",[0,0],");transition:transform .3s ease-in-out}\n.",[1],"popup-panel-anim-top{transform:translateY(",[0,-463],");transition:transform .3s ease-in-out}\n",],undefined,{path:"./pepper/pages/goodDetail/components/recommendView/index.wxss"});
}