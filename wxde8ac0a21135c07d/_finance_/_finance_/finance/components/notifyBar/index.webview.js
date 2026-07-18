$gwx8_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_0 || [];
function gz$gwx8_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showBar']])
Z([3,'notify-bar-container'])
Z([[2,'==='],[[7],[3,'barType']],[1,'image']])
Z([3,'clickNotifyBar'])
Z([3,'guide-notify-area-img'])
Z([[2,'+'],[[2,'+'],[1,'background-image: url('],[[7],[3,'barImgUrl']]],[1,')']])
Z([[2,'==='],[[7],[3,'barType']],[1,'text']])
Z(z[3])
Z([3,'guide-notify-area-text'])
Z([3,'guide-text'])
Z([a,[[7],[3,'notifyText']]])
Z([[7],[3,'notifyArrowStatus']])
Z([3,'guide-arrow'])
Z([[2,'==='],[[7],[3,'barType']],[1,'tagAndText']])
Z(z[3])
Z([3,'tags-text-area'])
Z([3,'tags-text-list'])
Z([[7],[3,'barTagAndTextList']])
Z([3,'index'])
Z([a,[3,'li '],[[2,'?:'],[[2,'>'],[[6],[[7],[3,'barTagAndTextList']],[3,'length']],[1,1]],[1,'list-two'],[1,'list-one']]])
Z([[6],[[7],[3,'item']],[3,'tag']])
Z([3,'tagText'])
Z([a,[[6],[[7],[3,'item']],[3,'tag']]])
Z([3,'sloganText'])
Z([a,[[6],[[7],[3,'item']],[3,'slogan']]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_0=true;
var x=['./finance/components/notifyBar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_0_1()
var fYB=_v()
_(r,fYB)
if(_oz(z,0,e,s,gg)){fYB.wxVkey=1
var cZB=_n('view')
_rz(z,cZB,'class',1,e,s,gg)
var h1B=_v()
_(cZB,h1B)
if(_oz(z,2,e,s,gg)){h1B.wxVkey=1
var o2B=_mz(z,'view',['bindtap',3,'class',1,'style',2],[],e,s,gg)
_(h1B,o2B)
}
else if(_oz(z,6,e,s,gg)){h1B.wxVkey=2
var c3B=_mz(z,'view',['bindtap',7,'class',1],[],e,s,gg)
var l5B=_n('text')
_rz(z,l5B,'class',9,e,s,gg)
var a6B=_oz(z,10,e,s,gg)
_(l5B,a6B)
_(c3B,l5B)
var o4B=_v()
_(c3B,o4B)
if(_oz(z,11,e,s,gg)){o4B.wxVkey=1
var t7B=_n('text')
_rz(z,t7B,'class',12,e,s,gg)
_(o4B,t7B)
}
o4B.wxXCkey=1
_(h1B,c3B)
}
else if(_oz(z,13,e,s,gg)){h1B.wxVkey=3
var e8B=_mz(z,'view',['bindtap',14,'class',1],[],e,s,gg)
var b9B=_n('view')
_rz(z,b9B,'class',16,e,s,gg)
var o0B=_v()
_(b9B,o0B)
var xAC=function(fCC,oBC,cDC,gg){
var oFC=_n('view')
_rz(z,oFC,'class',19,fCC,oBC,gg)
var cGC=_v()
_(oFC,cGC)
if(_oz(z,20,fCC,oBC,gg)){cGC.wxVkey=1
var oHC=_n('view')
_rz(z,oHC,'class',21,fCC,oBC,gg)
var lIC=_oz(z,22,fCC,oBC,gg)
_(oHC,lIC)
_(cGC,oHC)
}
var aJC=_n('view')
_rz(z,aJC,'class',23,fCC,oBC,gg)
var tKC=_oz(z,24,fCC,oBC,gg)
_(aJC,tKC)
_(oFC,aJC)
cGC.wxXCkey=1
_(cDC,oFC)
return cDC
}
o0B.wxXCkey=2
_2z(z,17,xAC,e,s,gg,o0B,'item','index','index')
_(e8B,b9B)
_(h1B,e8B)
}
h1B.wxXCkey=1
_(fYB,cZB)
}
fYB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance/components/notifyBar/index.wxml'] = [$gwx8_XC_0, './finance/components/notifyBar/index.wxml'];else __wxAppCode__['finance/components/notifyBar/index.wxml'] = $gwx8_XC_0( './finance/components/notifyBar/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['finance/components/notifyBar/index.wxss'] = setCssToHead([".",[1],"notify-bar-container{bottom:",[0,540],";left:0;position:fixed;width:100%}\n.",[1],"guide-notify-area-img{background-position:50%;background-repeat:no-repeat;background-size:100%;border-radius:",[0,20],";box-shadow:0 ",[0,5]," ",[0,20]," 0 rgba(0,0,0,.1);display:block;height:",[0,140],";margin:0 auto ",[0,10],";width:",[0,690],"}\n.",[1],"guide-notify-area-text{border-top:",[0,1]," solid #eee;color:#333;font-family:PingFangSC-Regular;font-size:",[0,28],";height:",[0,119],";letter-spacing:0;line-height:",[0,119],";overflow:hidden;width:100%}\n.",[1],"guide-notify-area-text .",[1],"guide-text{margin-left:",[0,40],"}\n.",[1],"guide-notify-area-text .",[1],"guide-arrow{border-right:",[0,2.5]," solid #999;border-top:",[0,2.5]," solid #999;float:right;height:",[0,17],";margin-right:",[0,40],";margin-top:",[0,49],";transform:rotate(45deg);-webkit-transform:rotate(45deg);width:",[0,17],"}\n.",[1],"guide-notify-area-text .",[1],"guide-arrow:after{content:\x22\x22;display:inline-block;height:100%;overflow:hidden;vertical-align:middle;width:0}\n.",[1],"tags-text-area{border-top:",[0,1]," solid #eee;box-sizing:border-box;overflow:hidden;padding-left:",[0,32],";width:100%}\n.",[1],"tags-text-area .",[1],"tags-text-list{align-items:center;display:flex;flex-direction:column;height:",[0,124],";justify-content:center;margin:0;max-height:",[0,124],";padding:0}\n.",[1],"tags-text-area .",[1],"li{align-items:center;box-sizing:border-box;display:flex;flex:1;overflow:hidden;width:100%}\n.",[1],"tags-text-area .",[1],"li .",[1],"list-two{height:",[0,40],"}\n.",[1],"tags-text-area .",[1],"li .",[1],"list-two:first-child{margin:",[0,18]," 0 ",[0,8],"}\n.",[1],"tags-text-area .",[1],"li .",[1],"list-two:nth-child(2){margin-bottom:",[0,18],"}\n.",[1],"tags-text-area .",[1],"tagText{background:rgba(254,140,0,.05);border:",[0,1]," solid rgba(254,140,0,.4);border-radius:",[0,8],";box-sizing:border-box;color:#fb7e00;flex-shrink:0;font-size:",[0,22],";height:",[0,40],";line-height:",[0,40],";margin-right:",[0,12],";padding:0 ",[0,12],"}\n.",[1],"tags-text-area .",[1],"sloganText{color:#222333;flex-shrink:1;font-size:",[0,28],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n",],undefined,{path:"./finance/components/notifyBar/index.wxss"});
}