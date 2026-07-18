$gwx2_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_35 || [];
function gz$gwx2_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'transparent'])
Z([3,'onReload'])
Z([3,'#FFFFFF'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'content'])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([3,'content__title'])
Z([3,'我的中奖记录'])
Z([[2,'&&'],[[6],[[7],[3,'prizes']],[3,'isEnd']],[[2,'=='],[[6],[[6],[[7],[3,'prizes']],[3,'pageList']],[3,'length']],[1,0]]])
Z([3,'您当前尚未中奖哦，中奖几率超大再去试试吧！'])
Z([3,'content__list'])
Z([[6],[[7],[3,'prizes']],[3,'pageList']])
Z([3,'recordId'])
Z([3,'content__item'])
Z([3,'content__date'])
Z([a,[[6],[[7],[3,'item']],[3,'winDate']]])
Z([3,'content__prize'])
Z([a,[[6],[[7],[3,'item']],[3,'prizeName']]])
Z([3,'showSetAddress'])
Z([3,'content__adress'])
Z([[7],[3,'item']])
Z([a,[3,' '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'address']],[1,'修改邮寄地址'],[1,'填写邮寄地址']],[3,' ']])
Z([[7],[3,'prizeInfo']])
Z([3,'closeLayer'])
Z([3,'layer-main'])
Z([3,'layer__title'])
Z([3,'请填写收货信息'])
Z([[2,'=='],[[7],[3,'prizeId']],[1,39]])
Z([3,'layer__subtitle'])
Z([3,'请在'])
Z([3,'layer__text'])
Z([3,'详细地址中填写邮箱'])
Z([3,'setAddressSuccess'])
Z(z[23])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_35=true;
var x=['./activity-package/lottery/my-record/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_35_1()
var xY2=_mz(z,'page-loading',['background',0,'bind:reload',1,'color',1,'networkAwait',2,'networkFailed',3],[],e,s,gg)
_(r,xY2)
var oZ2=_mz(z,'view',['class',5,'hidden',1],[],e,s,gg)
var c22=_n('view')
_rz(z,c22,'class',7,e,s,gg)
var h32=_oz(z,8,e,s,gg)
_(c22,h32)
_(oZ2,c22)
var f12=_v()
_(oZ2,f12)
if(_oz(z,9,e,s,gg)){f12.wxVkey=1
var o42=_n('view')
var c52=_oz(z,10,e,s,gg)
_(o42,c52)
_(f12,o42)
}
else{f12.wxVkey=2
var o62=_n('view')
_rz(z,o62,'class',11,e,s,gg)
var l72=_v()
_(o62,l72)
var a82=function(e02,t92,bA3,gg){
var xC3=_n('view')
_rz(z,xC3,'class',14,e02,t92,gg)
var oD3=_n('view')
_rz(z,oD3,'class',15,e02,t92,gg)
var fE3=_oz(z,16,e02,t92,gg)
_(oD3,fE3)
_(xC3,oD3)
var cF3=_n('view')
_rz(z,cF3,'class',17,e02,t92,gg)
var hG3=_oz(z,18,e02,t92,gg)
_(cF3,hG3)
_(xC3,cF3)
var oH3=_mz(z,'view',['bindtap',19,'class',1,'data-item',2],[],e02,t92,gg)
var cI3=_oz(z,22,e02,t92,gg)
_(oH3,cI3)
_(xC3,oH3)
_(bA3,xC3)
return bA3
}
l72.wxXCkey=2
_2z(z,12,a82,e,s,gg,l72,'item','index','recordId')
_(f12,o62)
}
f12.wxXCkey=1
_(r,oZ2)
var oX2=_v()
_(r,oX2)
if(_oz(z,23,e,s,gg)){oX2.wxVkey=1
var oJ3=_n('layer-box')
_rz(z,oJ3,'bind:close',24,e,s,gg)
var lK3=_n('view')
_rz(z,lK3,'class',25,e,s,gg)
var tM3=_n('text')
_rz(z,tM3,'class',26,e,s,gg)
var eN3=_oz(z,27,e,s,gg)
_(tM3,eN3)
_(lK3,tM3)
var aL3=_v()
_(lK3,aL3)
if(_oz(z,28,e,s,gg)){aL3.wxVkey=1
var bO3=_n('text')
_rz(z,bO3,'class',29,e,s,gg)
var oP3=_oz(z,30,e,s,gg)
_(bO3,oP3)
var xQ3=_n('text')
_rz(z,xQ3,'class',31,e,s,gg)
var oR3=_oz(z,32,e,s,gg)
_(xQ3,oR3)
_(bO3,xQ3)
_(aL3,bO3)
}
var fS3=_mz(z,'address',['bind:success',33,'prizeInfo',1],[],e,s,gg)
_(lK3,fS3)
aL3.wxXCkey=1
_(oJ3,lK3)
_(oX2,oJ3)
}
var cT3=_n('app-privacy-setting')
_rz(z,cT3,'id',35,e,s,gg)
_(r,cT3)
oX2.wxXCkey=1
oX2.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/lottery/my-record/index.wxml'] = [$gwx2_XC_35, './activity-package/lottery/my-record/index.wxml'];else __wxAppCode__['activity-package/lottery/my-record/index.wxml'] = $gwx2_XC_35( './activity-package/lottery/my-record/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['activity-package/lottery/my-record/index.wxss'] = setCssToHead([[2,"./activity-package/lottery/layer.wxss"],"body{background-color:#ee203a}\n.",[1],"content{color:#fff;font-size:",[0,30],";line-height:",[0,36],";padding:0 ",[0,40]," ",[0,60],"}\n.",[1],"content__title{color:#fff;font-size:",[0,44],";font-weight:500;padding:",[0,60]," 0}\n.",[1],"content__list{box-sizing:border-box;padding-left:",[0,32],";position:relative}\n.",[1],"content__list::after{background-color:#707bff;content:\x22\x22;display:block;height:calc(100% - ",[0,76],");left:",[0,24],";position:absolute;top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%);width:",[0,2],";z-index:1}\n.",[1],"content__item{-webkit-align-items:flex-start;align-items:flex-start;box-sizing:border-box;display:-webkit-flex;display:flex;height:",[0,76],";padding:",[0,20]," 0 ",[0,20]," ",[0,16],";position:relative}\n.",[1],"content__item::after{background-color:#ffcc51;border-radius:",[0,8],";content:\x22\x22;display:block;height:",[0,16],";left:",[0,-16],";position:absolute;top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%);width:",[0,16],";z-index:2}\n.",[1],"content__date{width:",[0,150],"}\n.",[1],"content__prize{margin:0 ",[0,20],";max-width:",[0,220],"}\n.",[1],"content__adress{color:#ffcc51;position:relative}\n.",[1],"content__adress::after{background:url(\x22https://s.autoimg.cn/quickapp/activity-lottery/icon-arrow.png?v\x3d1\x22) no-repeat;background-size:100%;content:\x22\x22;display:block;height:",[0,28],";position:absolute;right:",[0,-24],";top:50%;-webkit-transform:translateY(",[0,-14],");transform:translateY(",[0,-14],");width:",[0,16],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./activity-package/lottery/my-record/index.wxss:1:25)",{path:"./activity-package/lottery/my-record/index.wxss"});
}