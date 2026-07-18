var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('pages/train/2020cashback/canvas-image/canvas-image',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/activation/index',{"backgroundColorTop":"#1F2B64","backgroundColorBottom":"#141D52","navigationStyle":"custom","enablePullDownRefresh":true,"usingComponents":{"canvas-image":"../2020cashback/canvas-image/canvas-image","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/addpasg/unlimitQRCode/unlimitQRCode',{"navigationBarTitleText":"携程旅行网-小程序欢迎您","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/authorise/web/web',{"navigationBarTitleText":"携程火车票","navigationBarBackgroundColor":"#0086F6","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/awakeMidPage/awakeMidPage',{"navigationBarTitleText":"携程火车票","backgroundColorTop":"#0086F6","backgroundColorBottom":"#EEF1F6","navigationBarBackgroundColor":"#0086F6","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/booking/grab/grab',{"navigationBarTitleText":"填写抢票信息","backgroundColorTop":"#0086F6","backgroundColorBottom":"#EEF1F6","navigationBarBackgroundColor":"#0086F6","disableScroll":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/booking/ordinary/ordinary',{"navigationBarTitleText":"订单填写","backgroundColorTop":"#0086F6","backgroundColorBottom":"#EEF1F6","navigationStyle":"custom","disableScroll":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/booking/unlimitQRCode/unlimitQRCode',{"navigationBarTitleText":"携程旅行网-小程序欢迎您","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/bupiaolist/unlimitQRCode/unlimitQRCode',{"navigationBarTitleText":"携程旅行网-小程序欢迎您","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/cancelrob/unlimitQRCode/unlimitQRCode',{"navigationBarTitleText":"携程旅行网-小程序欢迎您","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/chenggong/unlimitQRCode/unlimitQRCode',{"navigationBarTitleText":"携程旅行网-小程序欢迎您","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/common/components/NewCustomerRight/index',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"renderer":"skyline"});__wxCodeSpace__.addComponentStaticConfig('pages/train/common/components/SwiperBanner/banner',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"renderer":"skyline"});__wxCodeSpace__.addComponentStaticConfig('pages/train/double/unlimitQRCode/unlimitQRCode',{"navigationBarTitleText":"携程旅行网-小程序欢迎您","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/face/face',{"navigationBarTitleText":"验证","backgroundColorTop":"#0086F6","backgroundColorBottom":"#EEF1F6","navigationBarBackgroundColor":"#0086F6","disableScroll":true,"disableSwipeBack":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","authorization-float":"/cwx/component/authorizationFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/index/index',{"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/invitefriends/unlimitQRCode/unlimitQRCode',{"navigationBarTitleText":"携程旅行网-小程序欢迎您","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/inviterob/inviterob',{"backgroundColorTop":"#051157","backgroundColorBottom":"#EEF1F6","navigationBarBackgroundColor":"#051157","navigationStyle":"custom","usingComponents":{"taskList":"/pages/market/directory/task/index","taskSignIn":"/pages/market/directory/taskSignIn/index","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"componentPlaceholder":{"taskList":"view"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/journey/unlimitQRCode/unlimitQRCode',{"navigationBarTitleText":"携程旅行网-小程序欢迎您","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/list/list',{"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/login12306/unlimitQRCode/unlimitQRCode',{"navigationBarTitleText":"携程旅行网-小程序欢迎您","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/midpages0/unlimitQRCode0/unlimitQRCode',{"navigationBarTitleText":"携程旅行网-小程序欢迎您","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/midpages0/unlimitQRCode1/unlimitQRCode',{"navigationBarTitleText":"携程旅行网-小程序欢迎您","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/midpages0/unlimitQRCode2/unlimitQRCode',{"navigationBarTitleText":"携程旅行网-小程序欢迎您","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/midpages0/unlimitQRCode3/unlimitQRCode',{"navigationBarTitleText":"携程旅行网-小程序欢迎您","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/midpages0/unlimitQRCode4/unlimitQRCode',{"navigationBarTitleText":"携程旅行网-小程序欢迎您","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/midpages1/unlimitQRCode0/unlimitQRCode',{"navigationBarTitleText":"携程旅行网-小程序欢迎您","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/midpages1/unlimitQRCode1/unlimitQRCode',{"navigationBarTitleText":"携程旅行网-小程序欢迎您","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/midpages1/unlimitQRCode2/unlimitQRCode',{"navigationBarTitleText":"携程旅行网-小程序欢迎您","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/midpages1/unlimitQRCode3/unlimitQRCode',{"navigationBarTitleText":"携程旅行网-小程序欢迎您","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/midpages1/unlimitQRCode4/unlimitQRCode',{"navigationBarTitleText":"携程旅行网-小程序欢迎您","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/offlinePage/offlinePage',{"navigationBarTitleText":"携程火车票","backgroundColorTop":"#0086F6","backgroundColorBottom":"#EEF1F6","navigationBarBackgroundColor":"#0086F6","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/orderdetail/orderdetail',{"navigationBarTitleText":"订单详情","enablePullDownRefresh":true,"navigationBarBackgroundColor":"#0086F6","navigationBarTextStyle":"white","backgroundTextStyle":"light","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/orderdetail/ordinary/ordinary',{"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/otherlist/otherlist',{"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/passenger/passenger',{"navigationBarTitleText":"新增乘客","backgroundColorTop":"#0086F6","backgroundColorBottom":"#EEF1F6","navigationBarBackgroundColor":"#0086F6","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/robshare/SubscribeGuide/index',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"renderer":"skyline"});__wxCodeSpace__.addComponentStaticConfig('pages/train/robshare/loreal_bar/index',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"renderer":"skyline"});__wxCodeSpace__.addComponentStaticConfig('pages/train/robshare/robTaskModal/index',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"renderer":"skyline"});__wxCodeSpace__.addComponentStaticConfig('pages/train/robshare/skyline',{"navigationBarTitleText":"携程抢票","navigationBarBackgroundColor":"#2884FF","usingComponents":{"swiper-banner":"/pages/train/common/components/SwiperBanner/banner","taskList":"/pages/market/directory/task/index","taskSignIn":"/pages/market/directory/taskSignIn/index","taskModal":"./robTaskModal/index","newGuestPop":"/pages/train/common/components/NewCustomerRight/index","subscribeGuide":"./SubscribeGuide/index","skyline_bar":"./loreal_bar/index","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"componentPlaceholder":{"taskList":"view","taskSignIn":"view"},"disableScroll":true,"navigationStyle":"custom","lazyCodeLoading":"requiredComponents","renderer":"skyline","rendererOptions":{"skyline":{"defaultDisplayBlock":true,"defaultContentBox":true,"disableABTest":true}},"componentFramework":"glass-easel"});__wxCodeSpace__.addComponentStaticConfig('pages/train/robshare2/robshare2',{"navigationBarTitleText":"携程抢票","navigationBarBackgroundColor":"#2884FF","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/share/share',{"navigationBarTitleText":"携程火车票","backgroundColorTop":"#0086F6","backgroundColorBottom":"#EEF1F6","navigationBarBackgroundColor":"#0086F6","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","authorization-float":"/cwx/component/authorizationFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/shareLanding10/shareLanding10',{"navigationBarTitleText":"携程火车票","navigationBarBackgroundColor":"#0086F6","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/shareLanding11/shareLanding11',{"navigationBarTitleText":"携程火车票","navigationBarBackgroundColor":"#0086F6","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/shareLanding12/shareLanding12',{"navigationBarTitleText":"携程火车票","navigationBarBackgroundColor":"#0086F6","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/shareLanding2/shareLanding2',{"navigationBarTitleText":"携程火车票","navigationBarBackgroundColor":"#0086F6","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/shareLanding3/shareLanding3',{"navigationBarTitleText":"携程火车票","navigationBarBackgroundColor":"#0086F6","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/shareLanding4/shareLanding4',{"navigationBarTitleText":"携程火车票","navigationBarBackgroundColor":"#0086F6","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/shareLanding5/shareLanding5',{"navigationBarTitleText":"携程火车票","navigationBarBackgroundColor":"#0086F6","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/shareLanding6/shareLanding6',{"navigationBarTitleText":"携程火车票","navigationBarBackgroundColor":"#0086F6","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/shareLanding7/shareLanding7',{"navigationBarTitleText":"携程火车票","navigationBarBackgroundColor":"#0086F6","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/shareLanding8/shareLanding8',{"navigationBarTitleText":"携程火车票","navigationBarBackgroundColor":"#0086F6","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/shareLanding9/shareLanding9',{"navigationBarTitleText":"携程火车票","navigationBarBackgroundColor":"#0086F6","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/shareWebView/shareWebView',{"navigationBarTitleText":"携程火车票","navigationBarBackgroundColor":"#0086F6","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/staticPage/staticPage',{"navigationBarTitleText":"携程火车票","navigationBarBackgroundColor":"#0086F6","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/subpages/testpage/testpage',{"navigationStyle":"custom","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/subscribe/subscribe',{"navigationBarTitleText":"携程火车票","navigationBarTextStyle":"white","navigationStyle":"custom","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/unlimitQRCode/unlimitQRCode',{"navigationBarTitleText":"携程旅行网-小程序欢迎您","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/webview/webview',{"navigationBarTitleText":"携程火车票","navigationBarBackgroundColor":"#0086F6","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/wechatVideoChannelAssist/index',{"navigationBarTitleText":"携程火车票","navigationBarBackgroundColor":"#0086F6","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/zhongzhuan/zhongzhuan',{"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.setStyleScope('pages/train/common/components/NewCustomerRight/index','S');__wxCodeSpace__.setStyleScope('pages/train/common/components/SwiperBanner/banner','T');__wxCodeSpace__.setStyleScope('pages/train/robshare/SubscribeGuide/index','U');__wxCodeSpace__.setStyleScope('pages/train/robshare/loreal_bar/index','V');__wxCodeSpace__.setStyleScope('pages/train/robshare/robTaskModal/index','W');__wxCodeSpace__.setStyleScope('pages/train/robshare/skyline',undefined);__wxCodeSpace__.addTemplateDependencies("pages/train/addpasg/unlimitQRCode/unlimitQRCode",["pages/train/common/components/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.addTemplateDependencies("pages/train/booking/unlimitQRCode/unlimitQRCode",["pages/train/common/components/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.addTemplateDependencies("pages/train/bupiaolist/unlimitQRCode/unlimitQRCode",["pages/train/common/components/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.addTemplateDependencies("pages/train/cancelrob/unlimitQRCode/unlimitQRCode",["pages/train/common/components/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.addTemplateDependencies("pages/train/chenggong/unlimitQRCode/unlimitQRCode",["pages/train/common/components/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.addTemplateDependencies("pages/train/double/unlimitQRCode/unlimitQRCode",["pages/train/common/components/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.addTemplateDependencies("pages/train/invitefriends/unlimitQRCode/unlimitQRCode",["pages/train/common/components/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.addTemplateDependencies("pages/train/inviterob/inviterob",["pages/train/common/components/robCouponPop/robCouponPop"]);__wxCodeSpace__.addTemplateDependencies("pages/train/journey/unlimitQRCode/unlimitQRCode",["pages/train/common/components/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.addTemplateDependencies("pages/train/login12306/unlimitQRCode/unlimitQRCode",["pages/train/common/components/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.addTemplateDependencies("pages/train/midpages0/unlimitQRCode0/unlimitQRCode",["pages/train/common/components/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.addTemplateDependencies("pages/train/midpages0/unlimitQRCode1/unlimitQRCode",["pages/train/common/components/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.addTemplateDependencies("pages/train/midpages0/unlimitQRCode2/unlimitQRCode",["pages/train/common/components/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.addTemplateDependencies("pages/train/midpages0/unlimitQRCode3/unlimitQRCode",["pages/train/common/components/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.addTemplateDependencies("pages/train/midpages0/unlimitQRCode4/unlimitQRCode",["pages/train/common/components/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.addTemplateDependencies("pages/train/midpages1/unlimitQRCode0/unlimitQRCode",["pages/train/common/components/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.addTemplateDependencies("pages/train/midpages1/unlimitQRCode1/unlimitQRCode",["pages/train/common/components/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.addTemplateDependencies("pages/train/midpages1/unlimitQRCode2/unlimitQRCode",["pages/train/common/components/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.addTemplateDependencies("pages/train/midpages1/unlimitQRCode3/unlimitQRCode",["pages/train/common/components/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.addTemplateDependencies("pages/train/midpages1/unlimitQRCode4/unlimitQRCode",["pages/train/common/components/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.addTemplateDependencies("pages/train/passenger/passenger",["pages/train/common/components/passengerInfoBox/passengerInfoBox"]);__wxCodeSpace__.addTemplateDependencies("pages/train/robshare/skyline",["pages/train/common/components/NewCustomerRight/index","pages/train/common/components/NewCustomerRight/newGuest.templates","pages/train/common/components/StudentCard/studentcard","pages/train/common/components/favoriteModal/favoriteModal","pages/train/common/components/robCouponPop/robCouponPop","pages/train/robshare/lostUserPop/lostUserPop"]);__wxCodeSpace__.addTemplateDependencies("pages/train/unlimitQRCode/unlimitQRCode",["pages/train/common/components/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.enableCodeChunk();__wxCodeSpace__.initializeCodeChunk("__COMMON__",["pages/train/common/components/NewCustomerRight/newGuest.templates","pages/train/common/components/StudentCard/studentcard","pages/train/common/components/favoriteModal/favoriteModal","pages/train/common/components/passengerInfoBox/passengerInfoBox","pages/train/common/components/robCouponPop/robCouponPop","pages/train/common/components/unlimitQRCode/unlimitQRCode","pages/train/robshare/lostUserPop/lostUserPop"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_0",["pages/train/2020cashback/canvas-image/canvas-image","pages/train/activation/index"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_1",["pages/train/addpasg/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_10",["pages/train/common/components/NewCustomerRight/index","pages/train/common/components/SwiperBanner/banner","pages/train/robshare/SubscribeGuide/index","pages/train/robshare/loreal_bar/index","pages/train/robshare/robTaskModal/index","pages/train/robshare/skyline"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_11",["pages/train/double/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_12",["pages/train/face/face"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_13",["pages/train/index/index"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_14",["pages/train/invitefriends/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_15",["pages/train/inviterob/inviterob"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_16",["pages/train/journey/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_17",["pages/train/list/list"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_18",["pages/train/login12306/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_19",["pages/train/midpages0/unlimitQRCode0/unlimitQRCode"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_2",["pages/train/authorise/web/web"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_20",["pages/train/midpages0/unlimitQRCode1/unlimitQRCode"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_21",["pages/train/midpages0/unlimitQRCode2/unlimitQRCode"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_22",["pages/train/midpages0/unlimitQRCode3/unlimitQRCode"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_23",["pages/train/midpages0/unlimitQRCode4/unlimitQRCode"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_24",["pages/train/midpages1/unlimitQRCode0/unlimitQRCode"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_25",["pages/train/midpages1/unlimitQRCode1/unlimitQRCode"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_26",["pages/train/midpages1/unlimitQRCode2/unlimitQRCode"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_27",["pages/train/midpages1/unlimitQRCode3/unlimitQRCode"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_28",["pages/train/midpages1/unlimitQRCode4/unlimitQRCode"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_29",["pages/train/offlinePage/offlinePage"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_3",["pages/train/awakeMidPage/awakeMidPage"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_30",["pages/train/orderdetail/orderdetail"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_31",["pages/train/orderdetail/ordinary/ordinary"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_32",["pages/train/otherlist/otherlist"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_33",["pages/train/passenger/passenger"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_34",["pages/train/robshare2/robshare2"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_35",["pages/train/share/share"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_36",["pages/train/shareLanding10/shareLanding10"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_37",["pages/train/shareLanding11/shareLanding11"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_38",["pages/train/shareLanding12/shareLanding12"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_39",["pages/train/shareLanding2/shareLanding2"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_4",["pages/train/booking/grab/grab"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_40",["pages/train/shareLanding3/shareLanding3"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_41",["pages/train/shareLanding4/shareLanding4"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_42",["pages/train/shareLanding5/shareLanding5"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_43",["pages/train/shareLanding6/shareLanding6"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_44",["pages/train/shareLanding7/shareLanding7"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_45",["pages/train/shareLanding8/shareLanding8"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_46",["pages/train/shareLanding9/shareLanding9"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_47",["pages/train/shareWebView/shareWebView"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_48",["pages/train/staticPage/staticPage"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_49",["pages/train/subpages/testpage/testpage"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_5",["pages/train/booking/ordinary/ordinary"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_50",["pages/train/subscribe/subscribe"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_51",["pages/train/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_52",["pages/train/webview/webview"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_53",["pages/train/wechatVideoChannelAssist/index"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_54",["pages/train/zhongzhuan/zhongzhuan"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_6",["pages/train/booking/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_7",["pages/train/bupiaolist/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_8",["pages/train/cancelrob/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_9",["pages/train/chenggong/unlimitQRCode/unlimitQRCode"]);/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
if (typeof $gwx === 'function') $gwx('init', global);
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
var z=__WXML_GLOBAL__.ops_set.$gwx45 || [];
function gz$gwx45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_1)return __WXML_GLOBAL__.ops_cached.$gwx45_1
__WXML_GLOBAL__.ops_cached.$gwx45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'new-guest-panel'])
Z([a,[3,'new-guest-panel\x27'],[[2,'?:'],[[6],[[7],[3,'data']],[3,'IsHaveRights']],[1,''],[1,'no-rights']]])
Z([[6],[[7],[3,'data']],[3,'needShow']])
Z([[6],[[7],[3,'data']],[3,'JumpUrl']])
Z([3,'coupon-guide-app'])
Z([[6],[[7],[3,'data']],[3,'RuleUrl']])
Z([3,'new-guest-panel-mini'])
Z([3,'new-guest-slideup'])
Z([[2,'>'],[[6],[[6],[[7],[3,'data']],[3,'RightListType2']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx45_1);return __WXML_GLOBAL__.ops_cached.$gwx45_1
}
function gz$gwx45_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_2)return __WXML_GLOBAL__.ops_cached.$gwx45_2
__WXML_GLOBAL__.ops_cached.$gwx45_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'student-card'])
Z([[2,'||'],[[6],[[7],[3,'studentCardInfo']],[3,'IsReceived']],[[6],[[7],[3,'studentCardInfo']],[3,'IsCanReceive']]])
})(__WXML_GLOBAL__.ops_cached.$gwx45_2);return __WXML_GLOBAL__.ops_cached.$gwx45_2
}
function gz$gwx45_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_3)return __WXML_GLOBAL__.ops_cached.$gwx45_3
__WXML_GLOBAL__.ops_cached.$gwx45_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'favoriteModal'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_3);return __WXML_GLOBAL__.ops_cached.$gwx45_3
}
function gz$gwx45_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_4)return __WXML_GLOBAL__.ops_cached.$gwx45_4
__WXML_GLOBAL__.ops_cached.$gwx45_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'passengerInfoBox-passenger'])
Z([[2,'&&'],[[2,'=='],[[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'addPassenger']],[3,'PassengerType']],[1,3]],[[2,'!=='],[[6],[[7],[3,'passengerInfoBoxData']],[3,'cardTypeText']],[1,'护照']]])
Z([[2,'=='],[[6],[[7],[3,'passengerInfoBoxData']],[3,'cardTypeText']],[1,'护照']])
Z([[8],'passengerInfoBoxData',[[7],[3,'passengerInfoBoxData']]])
Z([3,'passengerInfoBox-psgtype--actionsheet'])
Z([[2,'&&'],[[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'addPassenger']],[3,'IsENName']],[[2,'!'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'passengerInfoBoxData']],[3,'cardTypeText']],[1,'护照']],[[2,'==='],[[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'addPassenger']],[3,'Nationality']],[1,'CN']]]]])
Z(z[3])
Z([3,'passengerInfoBox-enname'])
Z(z[3])
Z([3,'passengerInfoBox-fullname'])
Z(z[3])
Z([3,'passengerInfoBox-cardtype'])
Z(z[3])
Z([3,'passengerInfoBox-cardnum'])
Z([[2,'||'],[[2,'||'],[[7],[3,'isNewValidHKMacao']],[[2,'==='],[[6],[[7],[3,'passengerInfoBoxData']],[3,'cardTypeText']],[1,'护照']]],[[2,'==='],[[6],[[7],[3,'passengerInfoBoxData']],[3,'cardTypeText']],[1,'外国人永久居留身份证']]])
Z(z[3])
Z([3,'passengerInfoBox-nationality'])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'passengerInfoBoxData']],[3,'cardTypeText']],[1,'护照']],[[2,'=='],[[6],[[7],[3,'passengerInfoBoxData']],[3,'cardTypeText']],[1,'回乡证']]],[[2,'=='],[[6],[[7],[3,'passengerInfoBoxData']],[3,'cardTypeText']],[1,'台胞证']]],[[2,'=='],[[6],[[7],[3,'passengerInfoBoxData']],[3,'cardTypeText']],[1,'外国人永久居留身份证']]])
Z(z[3])
Z([3,'passengerInfoBox-birth'])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'passengerInfoBoxData']],[3,'cardTypeText']],[1,'外国人永久居留身份证']],[[2,'=='],[[6],[[7],[3,'passengerInfoBoxData']],[3,'cardTypeText']],[1,'回乡证']]],[[2,'=='],[[6],[[7],[3,'passengerInfoBoxData']],[3,'cardTypeText']],[1,'台胞证']]],[[2,'=='],[[6],[[7],[3,'passengerInfoBoxData']],[3,'cardTypeText']],[1,'护照']]])
Z(z[3])
Z([3,'passengerInfoBox-limitDate'])
Z([[9],[[8],'passengerInfoBoxData',[[7],[3,'passengerInfoBoxData']]],[[8],'mobileTipsShow',[[7],[3,'mobileTipsShow']]]])
Z([3,'passengerInfoBox-mobile'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!=='],[[6],[[7],[3,'passengerInfoBoxData']],[3,'cardTypeText']],[1,'二代身份证']],[[2,'!=='],[[6],[[7],[3,'passengerInfoBoxData']],[3,'cardTypeText']],[1,'外国人永久居留身份证']]],[[2,'!=='],[[6],[[7],[3,'passengerInfoBoxData']],[3,'cardTypeText']],[1,'港澳台居民居住证']]],[[2,'||'],[[2,'!=='],[[6],[[7],[3,'passengerInfoBoxData']],[3,'cardTypeText']],[1,'护照']],[[2,'!=='],[[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'addPassenger']],[3,'Nationality']],[1,'CN']]]])
Z(z[3])
Z([3,'passengerInfoBox-email'])
Z([3,'passengerInfoBox-booking-popup'])
Z(z[3])
Z([3,'passengerInfoBox-psgtype--line-display'])
Z([[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'addPassenger']],[3,'IsENName']])
Z(z[3])
Z(z[7])
Z(z[3])
Z(z[9])
Z([[2,'!'],[[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'addPassenger']],[3,'isChild']]])
Z(z[3])
Z(z[11])
Z(z[3])
Z(z[13])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'addPassenger']],[3,'isChild']],[[2,'=='],[[6],[[7],[3,'passengerInfoBoxData']],[3,'cardTypeText']],[1,'护照']]],[[2,'=='],[[6],[[7],[3,'passengerInfoBoxData']],[3,'cardTypeText']],[1,'回乡证']]],[[2,'=='],[[6],[[7],[3,'passengerInfoBoxData']],[3,'cardTypeText']],[1,'台胞证']]])
Z(z[3])
Z(z[19])
Z([3,'passengerInfoBox-booking-embed'])
Z(z[3])
Z([3,'passengerInfoBox-psgtype--input'])
Z(z[31])
Z(z[3])
Z(z[7])
Z(z[3])
Z(z[9])
Z(z[36])
Z(z[3])
Z(z[11])
Z(z[3])
Z(z[13])
Z(z[41])
Z(z[3])
Z(z[19])
Z([3,'passengerInfoBox-invite'])
Z(z[3])
Z(z[46])
Z(z[31])
Z(z[3])
Z(z[7])
Z(z[3])
Z(z[9])
Z(z[36])
Z(z[3])
Z(z[11])
Z(z[3])
Z(z[13])
Z(z[17])
Z(z[3])
Z(z[19])
Z(z[3])
Z(z[22])
Z([3,'passengerInfoBox-psgtype--line-select'])
Z(z[30])
Z([3,'cont'])
Z([[2,'=='],[[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'addPassenger']],[3,'PassengerType']],[1,1]])
Z([[2,'=='],[[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'addPassenger']],[3,'PassengerType']],[1,3]])
Z([[2,'=='],[[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'addPassenger']],[3,'PassengerType']],[1,2]])
Z(z[4])
Z(z[46])
Z(z[9])
Z([[2,'&&'],[[2,'!=='],[[6],[[7],[3,'passengerInfoBoxData']],[3,'cardTypeText']],[1,'二代身份证']],[[2,'!'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'passengerInfoBoxData']],[3,'cardTypeText']],[1,'护照']],[[2,'||'],[[2,'==='],[[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'addPassenger']],[3,'Nationality']],[1,'CN']],[[2,'!'],[[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'addPassenger']],[3,'Nationality']]]]]]])
Z([[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'passengerEditStatus']],[3,'isNeedNameWarn']])
Z(z[7])
Z([[2,'!=='],[[6],[[7],[3,'passengerInfoBoxData']],[3,'cardTypeText']],[1,'外国人永久居留身份证']])
Z([[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'passengerEditStatus']],[3,'isNeedLastNameWarn']])
Z([[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'passengerEditStatus']],[3,'isNeedFirstNameWarn']])
Z([3,'passengerInfoBox-enname--noswitch'])
Z(z[91])
Z(z[92])
Z(z[16])
Z([[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'passengerEditStatus']],[3,'isNeedNationalityWarn']])
Z(z[13])
Z([[2,'&&'],[[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'addPassenger']],[3,'isChild']],[[6],[[7],[3,'passengerInfoBoxData']],[3,'from']]])
Z([[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'passengerEditStatus']],[3,'isNeedIdWarn']])
Z(z[24])
Z([[7],[3,'mobileTipsShow']])
Z(z[27])
Z(z[11])
Z(z[19])
Z([[2,'||'],[[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'passengerEditStatus']],[3,'isShowBirthWarn']],[[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'passengerEditStatus']],[3,'isNeedBirthWarn']]])
Z(z[22])
Z([[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'passengerEditStatus']],[3,'isNeedLimitDateWarn']])
Z([3,'identityName'])
Z([[2,'=='],[[7],[3,'IdentityType']],[1,1]])
Z([[2,'=='],[[7],[3,'IdentityType']],[1,2]])
Z([[2,'=='],[[7],[3,'IdentityType']],[1,7]])
Z([[2,'=='],[[7],[3,'IdentityType']],[1,8]])
Z([[2,'=='],[[7],[3,'IdentityType']],[1,28]])
Z([[2,'=='],[[7],[3,'IdentityType']],[1,32]])
})(__WXML_GLOBAL__.ops_cached.$gwx45_4);return __WXML_GLOBAL__.ops_cached.$gwx45_4
}
function gz$gwx45_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_5)return __WXML_GLOBAL__.ops_cached.$gwx45_5
__WXML_GLOBAL__.ops_cached.$gwx45_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rob-coupon-pop'])
Z([3,'pop-mid-box'])
Z([[2,'==='],[[7],[3,'showMask']],[1,'assistTaskSucceed']])
Z(z[2])
Z([[2,'==='],[[7],[3,'showMask']],[1,'assistTaskReceived']])
Z(z[4])
Z(z[4])
Z(z[4])
Z(z[2])
})(__WXML_GLOBAL__.ops_cached.$gwx45_5);return __WXML_GLOBAL__.ops_cached.$gwx45_5
}
function gz$gwx45_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_6)return __WXML_GLOBAL__.ops_cached.$gwx45_6
__WXML_GLOBAL__.ops_cached.$gwx45_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'unlimitQRCode'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_6);return __WXML_GLOBAL__.ops_cached.$gwx45_6
}
function gz$gwx45_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_7)return __WXML_GLOBAL__.ops_cached.$gwx45_7
__WXML_GLOBAL__.ops_cached.$gwx45_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'lostUserPop'])
Z([[2,'==='],[[7],[3,'lostUserPopType']],[1,'index']])
Z([3,'pop-lost-sec'])
Z([3,'item'])
Z([[2,'||'],[[6],[[7],[3,'lostUserPopDetail']],[3,'AlertGiftList']],[[4],[[5]]]])
Z([3,'index'])
Z([3,'coupon-container'])
Z([[6],[[7],[3,'item']],[3,'Tag']])
Z([[6],[[7],[3,'item']],[3,'IsSend']])
Z([[2,'!=='],[[7],[3,'lostUserPopType']],[1,'index']])
})(__WXML_GLOBAL__.ops_cached.$gwx45_7);return __WXML_GLOBAL__.ops_cached.$gwx45_7
}
__WXML_GLOBAL__.ops_set.$gwx45=z;
__WXML_GLOBAL__.ops_init.$gwx45=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/train/common/components/NewCustomerRight/newGuest.templates.wxml','./pages/train/common/components/StudentCard/studentcard.wxml','./pages/train/common/components/favoriteModal/favoriteModal.wxml','./pages/train/common/components/passengerInfoBox/passengerInfoBox.wxml','./pages/train/common/components/robCouponPop/robCouponPop.wxml','./pages/train/common/components/unlimitQRCode/unlimitQRCode.wxml','./pages/train/robshare/lostUserPop/lostUserPop.wxml'];d_[x[0]]={}
d_[x[0]]["new-guest-panel"]=function(e,s,r,gg){
var z=gz$gwx45_1()
var b=x[0]+':new-guest-panel'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/NewCustomerRight/newGuest.templates.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,3,e,s,gg)){oD.wxVkey=1
}
xC.wxXCkey=1
oD.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["coupon-guide-app"]=function(e,s,r,gg){
var z=gz$gwx45_1()
var b=x[0]+':coupon-guide-app'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/NewCustomerRight/newGuest.templates.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,5,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["new-guest-panel-mini"]=function(e,s,r,gg){
var z=gz$gwx45_1()
var b=x[0]+':new-guest-panel-mini'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/NewCustomerRight/newGuest.templates.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["new-guest-slideup"]=function(e,s,r,gg){
var z=gz$gwx45_1()
var b=x[0]+':new-guest-slideup'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/NewCustomerRight/newGuest.templates.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,8,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx45_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["student-card"]=function(e,s,r,gg){
var z=gz$gwx45_2()
var b=x[1]+':student-card'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/StudentCard/studentcard.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx45_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
d_[x[2]]["favoriteModal"]=function(e,s,r,gg){
var z=gz$gwx45_3()
var b=x[2]+':favoriteModal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/favoriteModal/favoriteModal.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m2=function(e,s,r,gg){
var z=gz$gwx45_3()
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
d_[x[3]]["passengerInfoBox-passenger"]=function(e,s,r,gg){
var z=gz$gwx45_4()
var b=x[3]+':passengerInfoBox-passenger'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/passengerInfoBox/passengerInfoBox.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
var xC=_v()
_(r,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
}
var cI=_v()
_(r,cI)
var oJ=_oz(z,4,e,s,gg)
var lK=_gd(x[3],oJ,e_,d_)
if(lK){
var aL=_1z(z,3,e,s,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[3],6,18)
var oD=_v()
_(r,oD)
if(_oz(z,5,e,s,gg)){oD.wxVkey=1
var tM=_v()
_(oD,tM)
var eN=_oz(z,7,e,s,gg)
var bO=_gd(x[3],eN,e_,d_)
if(bO){
var oP=_1z(z,6,e,s,gg) || {}
var cur_globalf=gg.f
tM.wxXCkey=3
bO(oP,oP,tM,gg)
gg.f=cur_globalf
}
else _w(eN,x[3],10,22)
}
else{oD.wxVkey=2
var xQ=_v()
_(oD,xQ)
var oR=_oz(z,9,e,s,gg)
var fS=_gd(x[3],oR,e_,d_)
if(fS){
var cT=_1z(z,8,e,s,gg) || {}
var cur_globalf=gg.f
xQ.wxXCkey=3
fS(cT,cT,xQ,gg)
gg.f=cur_globalf
}
else _w(oR,x[3],13,22)
}
var hU=_v()
_(r,hU)
var oV=_oz(z,11,e,s,gg)
var cW=_gd(x[3],oV,e_,d_)
if(cW){
var oX=_1z(z,10,e,s,gg) || {}
var cur_globalf=gg.f
hU.wxXCkey=3
cW(oX,oX,hU,gg)
gg.f=cur_globalf
}
else _w(oV,x[3],18,22)
var lY=_v()
_(r,lY)
var aZ=_oz(z,13,e,s,gg)
var t1=_gd(x[3],aZ,e_,d_)
if(t1){
var e2=_1z(z,12,e,s,gg) || {}
var cur_globalf=gg.f
lY.wxXCkey=3
t1(e2,e2,lY,gg)
gg.f=cur_globalf
}
else _w(aZ,x[3],23,22)
var fE=_v()
_(r,fE)
if(_oz(z,14,e,s,gg)){fE.wxVkey=1
var b3=_v()
_(fE,b3)
var o4=_oz(z,16,e,s,gg)
var x5=_gd(x[3],o4,e_,d_)
if(x5){
var o6=_1z(z,15,e,s,gg) || {}
var cur_globalf=gg.f
b3.wxXCkey=3
x5(o6,o6,b3,gg)
gg.f=cur_globalf
}
else _w(o4,x[3],29,22)
}
var cF=_v()
_(r,cF)
if(_oz(z,17,e,s,gg)){cF.wxVkey=1
var f7=_v()
_(cF,f7)
var c8=_oz(z,19,e,s,gg)
var h9=_gd(x[3],c8,e_,d_)
if(h9){
var o0=_1z(z,18,e,s,gg) || {}
var cur_globalf=gg.f
f7.wxXCkey=3
h9(o0,o0,f7,gg)
gg.f=cur_globalf
}
else _w(c8,x[3],34,22)
}
var hG=_v()
_(r,hG)
if(_oz(z,20,e,s,gg)){hG.wxVkey=1
var cAB=_v()
_(hG,cAB)
var oBB=_oz(z,22,e,s,gg)
var lCB=_gd(x[3],oBB,e_,d_)
if(lCB){
var aDB=_1z(z,21,e,s,gg) || {}
var cur_globalf=gg.f
cAB.wxXCkey=3
lCB(aDB,aDB,cAB,gg)
gg.f=cur_globalf
}
else _w(oBB,x[3],39,22)
}
var tEB=_v()
_(r,tEB)
var eFB=_oz(z,24,e,s,gg)
var bGB=_gd(x[3],eFB,e_,d_)
if(bGB){
var oHB=_1z(z,23,e,s,gg) || {}
var cur_globalf=gg.f
tEB.wxXCkey=3
bGB(oHB,oHB,tEB,gg)
gg.f=cur_globalf
}
else _w(eFB,x[3],44,22)
var oH=_v()
_(r,oH)
if(_oz(z,25,e,s,gg)){oH.wxVkey=1
var xIB=_v()
_(oH,xIB)
var oJB=_oz(z,27,e,s,gg)
var fKB=_gd(x[3],oJB,e_,d_)
if(fKB){
var cLB=_1z(z,26,e,s,gg) || {}
var cur_globalf=gg.f
xIB.wxXCkey=3
fKB(cLB,cLB,xIB,gg)
gg.f=cur_globalf
}
else _w(oJB,x[3],49,22)
}
oB.wxXCkey=1
xC.wxXCkey=1
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
hG.wxXCkey=1
oH.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["passengerInfoBox-booking-popup"]=function(e,s,r,gg){
var z=gz$gwx45_4()
var b=x[3]+':passengerInfoBox-booking-popup'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/passengerInfoBox/passengerInfoBox.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var fE=_v()
_(r,fE)
var cF=_oz(z,30,e,s,gg)
var hG=_gd(x[3],cF,e_,d_)
if(hG){
var oH=_1z(z,29,e,s,gg) || {}
var cur_globalf=gg.f
fE.wxXCkey=3
hG(oH,oH,fE,gg)
gg.f=cur_globalf
}
else _w(cF,x[3],54,18)
var oB=_v()
_(r,oB)
if(_oz(z,31,e,s,gg)){oB.wxVkey=1
var cI=_v()
_(oB,cI)
var oJ=_oz(z,33,e,s,gg)
var lK=_gd(x[3],oJ,e_,d_)
if(lK){
var aL=_1z(z,32,e,s,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[3],57,22)
}
else{oB.wxVkey=2
var tM=_v()
_(oB,tM)
var eN=_oz(z,35,e,s,gg)
var bO=_gd(x[3],eN,e_,d_)
if(bO){
var oP=_1z(z,34,e,s,gg) || {}
var cur_globalf=gg.f
tM.wxXCkey=3
bO(oP,oP,tM,gg)
gg.f=cur_globalf
}
else _w(eN,x[3],60,22)
}
var xC=_v()
_(r,xC)
if(_oz(z,36,e,s,gg)){xC.wxVkey=1
var xQ=_v()
_(xC,xQ)
var oR=_oz(z,38,e,s,gg)
var fS=_gd(x[3],oR,e_,d_)
if(fS){
var cT=_1z(z,37,e,s,gg) || {}
var cur_globalf=gg.f
xQ.wxXCkey=3
fS(cT,cT,xQ,gg)
gg.f=cur_globalf
}
else _w(oR,x[3],64,22)
var hU=_v()
_(xC,hU)
var oV=_oz(z,40,e,s,gg)
var cW=_gd(x[3],oV,e_,d_)
if(cW){
var oX=_1z(z,39,e,s,gg) || {}
var cur_globalf=gg.f
hU.wxXCkey=3
cW(oX,oX,hU,gg)
gg.f=cur_globalf
}
else _w(oV,x[3],65,22)
}
var oD=_v()
_(r,oD)
if(_oz(z,41,e,s,gg)){oD.wxVkey=1
var lY=_v()
_(oD,lY)
var aZ=_oz(z,43,e,s,gg)
var t1=_gd(x[3],aZ,e_,d_)
if(t1){
var e2=_1z(z,42,e,s,gg) || {}
var cur_globalf=gg.f
lY.wxXCkey=3
t1(e2,e2,lY,gg)
gg.f=cur_globalf
}
else _w(aZ,x[3],70,22)
}
oB.wxXCkey=1
xC.wxXCkey=1
oD.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["passengerInfoBox-booking-embed"]=function(e,s,r,gg){
var z=gz$gwx45_4()
var b=x[3]+':passengerInfoBox-booking-embed'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/passengerInfoBox/passengerInfoBox.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var fE=_v()
_(r,fE)
var cF=_oz(z,46,e,s,gg)
var hG=_gd(x[3],cF,e_,d_)
if(hG){
var oH=_1z(z,45,e,s,gg) || {}
var cur_globalf=gg.f
fE.wxXCkey=3
hG(oH,oH,fE,gg)
gg.f=cur_globalf
}
else _w(cF,x[3],76,18)
var oB=_v()
_(r,oB)
if(_oz(z,47,e,s,gg)){oB.wxVkey=1
var cI=_v()
_(oB,cI)
var oJ=_oz(z,49,e,s,gg)
var lK=_gd(x[3],oJ,e_,d_)
if(lK){
var aL=_1z(z,48,e,s,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[3],79,22)
}
else{oB.wxVkey=2
var tM=_v()
_(oB,tM)
var eN=_oz(z,51,e,s,gg)
var bO=_gd(x[3],eN,e_,d_)
if(bO){
var oP=_1z(z,50,e,s,gg) || {}
var cur_globalf=gg.f
tM.wxXCkey=3
bO(oP,oP,tM,gg)
gg.f=cur_globalf
}
else _w(eN,x[3],82,22)
}
var xC=_v()
_(r,xC)
if(_oz(z,52,e,s,gg)){xC.wxVkey=1
var xQ=_v()
_(xC,xQ)
var oR=_oz(z,54,e,s,gg)
var fS=_gd(x[3],oR,e_,d_)
if(fS){
var cT=_1z(z,53,e,s,gg) || {}
var cur_globalf=gg.f
xQ.wxXCkey=3
fS(cT,cT,xQ,gg)
gg.f=cur_globalf
}
else _w(oR,x[3],86,22)
var hU=_v()
_(xC,hU)
var oV=_oz(z,56,e,s,gg)
var cW=_gd(x[3],oV,e_,d_)
if(cW){
var oX=_1z(z,55,e,s,gg) || {}
var cur_globalf=gg.f
hU.wxXCkey=3
cW(oX,oX,hU,gg)
gg.f=cur_globalf
}
else _w(oV,x[3],87,22)
}
var oD=_v()
_(r,oD)
if(_oz(z,57,e,s,gg)){oD.wxVkey=1
var lY=_v()
_(oD,lY)
var aZ=_oz(z,59,e,s,gg)
var t1=_gd(x[3],aZ,e_,d_)
if(t1){
var e2=_1z(z,58,e,s,gg) || {}
var cur_globalf=gg.f
lY.wxXCkey=3
t1(e2,e2,lY,gg)
gg.f=cur_globalf
}
else _w(aZ,x[3],91,22)
}
oB.wxXCkey=1
xC.wxXCkey=1
oD.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["passengerInfoBox-invite"]=function(e,s,r,gg){
var z=gz$gwx45_4()
var b=x[3]+':passengerInfoBox-invite'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/passengerInfoBox/passengerInfoBox.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var fE=_v()
_(r,fE)
var cF=_oz(z,62,e,s,gg)
var hG=_gd(x[3],cF,e_,d_)
if(hG){
var oH=_1z(z,61,e,s,gg) || {}
var cur_globalf=gg.f
fE.wxXCkey=3
hG(oH,oH,fE,gg)
gg.f=cur_globalf
}
else _w(cF,x[3],96,18)
var oB=_v()
_(r,oB)
if(_oz(z,63,e,s,gg)){oB.wxVkey=1
var cI=_v()
_(oB,cI)
var oJ=_oz(z,65,e,s,gg)
var lK=_gd(x[3],oJ,e_,d_)
if(lK){
var aL=_1z(z,64,e,s,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[3],99,22)
}
else{oB.wxVkey=2
var tM=_v()
_(oB,tM)
var eN=_oz(z,67,e,s,gg)
var bO=_gd(x[3],eN,e_,d_)
if(bO){
var oP=_1z(z,66,e,s,gg) || {}
var cur_globalf=gg.f
tM.wxXCkey=3
bO(oP,oP,tM,gg)
gg.f=cur_globalf
}
else _w(eN,x[3],102,22)
}
var xC=_v()
_(r,xC)
if(_oz(z,68,e,s,gg)){xC.wxVkey=1
var xQ=_v()
_(xC,xQ)
var oR=_oz(z,70,e,s,gg)
var fS=_gd(x[3],oR,e_,d_)
if(fS){
var cT=_1z(z,69,e,s,gg) || {}
var cur_globalf=gg.f
xQ.wxXCkey=3
fS(cT,cT,xQ,gg)
gg.f=cur_globalf
}
else _w(oR,x[3],106,22)
var hU=_v()
_(xC,hU)
var oV=_oz(z,72,e,s,gg)
var cW=_gd(x[3],oV,e_,d_)
if(cW){
var oX=_1z(z,71,e,s,gg) || {}
var cur_globalf=gg.f
hU.wxXCkey=3
cW(oX,oX,hU,gg)
gg.f=cur_globalf
}
else _w(oV,x[3],107,22)
}
var oD=_v()
_(r,oD)
if(_oz(z,73,e,s,gg)){oD.wxVkey=1
var lY=_v()
_(oD,lY)
var aZ=_oz(z,75,e,s,gg)
var t1=_gd(x[3],aZ,e_,d_)
if(t1){
var e2=_1z(z,74,e,s,gg) || {}
var cur_globalf=gg.f
lY.wxXCkey=3
t1(e2,e2,lY,gg)
gg.f=cur_globalf
}
else _w(aZ,x[3],112,22)
var b3=_v()
_(oD,b3)
var o4=_oz(z,77,e,s,gg)
var x5=_gd(x[3],o4,e_,d_)
if(x5){
var o6=_1z(z,76,e,s,gg) || {}
var cur_globalf=gg.f
b3.wxXCkey=3
x5(o6,o6,b3,gg)
gg.f=cur_globalf
}
else _w(o4,x[3],114,22)
}
oB.wxXCkey=1
xC.wxXCkey=1
oD.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["passengerInfoBox-psgtype--line-select"]=function(e,s,r,gg){
var z=gz$gwx45_4()
var b=x[3]+':passengerInfoBox-psgtype--line-select'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/passengerInfoBox/passengerInfoBox.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["passengerInfoBox-psgtype--line-display"]=function(e,s,r,gg){
var z=gz$gwx45_4()
var b=x[3]+':passengerInfoBox-psgtype--line-display'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/passengerInfoBox/passengerInfoBox.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',80,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,81,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,82,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(oB,fE)
if(_oz(z,83,e,s,gg)){fE.wxVkey=1
}
xC.wxXCkey=1
oD.wxXCkey=1
fE.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["passengerInfoBox-psgtype--actionsheet"]=function(e,s,r,gg){
var z=gz$gwx45_4()
var b=x[3]+':passengerInfoBox-psgtype--actionsheet'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/passengerInfoBox/passengerInfoBox.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["passengerInfoBox-psgtype--input"]=function(e,s,r,gg){
var z=gz$gwx45_4()
var b=x[3]+':passengerInfoBox-psgtype--input'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/passengerInfoBox/passengerInfoBox.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["passengerInfoBox-fullname"]=function(e,s,r,gg){
var z=gz$gwx45_4()
var b=x[3]+':passengerInfoBox-fullname'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/passengerInfoBox/passengerInfoBox.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,87,e,s,gg)){oB.wxVkey=1
}
var xC=_v()
_(r,xC)
if(_oz(z,88,e,s,gg)){xC.wxVkey=1
}
oB.wxXCkey=1
xC.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["passengerInfoBox-enname"]=function(e,s,r,gg){
var z=gz$gwx45_4()
var b=x[3]+':passengerInfoBox-enname'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/passengerInfoBox/passengerInfoBox.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,90,e,s,gg)){oB.wxVkey=1
}
var xC=_v()
_(r,xC)
if(_oz(z,91,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(r,oD)
if(_oz(z,92,e,s,gg)){oD.wxVkey=1
}
oB.wxXCkey=1
xC.wxXCkey=1
oD.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["passengerInfoBox-enname--noswitch"]=function(e,s,r,gg){
var z=gz$gwx45_4()
var b=x[3]+':passengerInfoBox-enname--noswitch'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/passengerInfoBox/passengerInfoBox.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,94,e,s,gg)){oB.wxVkey=1
}
var xC=_v()
_(r,xC)
if(_oz(z,95,e,s,gg)){xC.wxVkey=1
}
oB.wxXCkey=1
xC.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["passengerInfoBox-nationality"]=function(e,s,r,gg){
var z=gz$gwx45_4()
var b=x[3]+':passengerInfoBox-nationality'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/passengerInfoBox/passengerInfoBox.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,97,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["passengerInfoBox-cardnum"]=function(e,s,r,gg){
var z=gz$gwx45_4()
var b=x[3]+':passengerInfoBox-cardnum'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/passengerInfoBox/passengerInfoBox.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,99,e,s,gg)){oB.wxVkey=1
}
var xC=_v()
_(r,xC)
if(_oz(z,100,e,s,gg)){xC.wxVkey=1
}
oB.wxXCkey=1
xC.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["passengerInfoBox-mobile"]=function(e,s,r,gg){
var z=gz$gwx45_4()
var b=x[3]+':passengerInfoBox-mobile'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/passengerInfoBox/passengerInfoBox.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,102,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["passengerInfoBox-email"]=function(e,s,r,gg){
var z=gz$gwx45_4()
var b=x[3]+':passengerInfoBox-email'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/passengerInfoBox/passengerInfoBox.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["passengerInfoBox-cardtype"]=function(e,s,r,gg){
var z=gz$gwx45_4()
var b=x[3]+':passengerInfoBox-cardtype'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/passengerInfoBox/passengerInfoBox.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["passengerInfoBox-birth"]=function(e,s,r,gg){
var z=gz$gwx45_4()
var b=x[3]+':passengerInfoBox-birth'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/passengerInfoBox/passengerInfoBox.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,106,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["passengerInfoBox-limitDate"]=function(e,s,r,gg){
var z=gz$gwx45_4()
var b=x[3]+':passengerInfoBox-limitDate'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/passengerInfoBox/passengerInfoBox.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,108,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["identityName"]=function(e,s,r,gg){
var z=gz$gwx45_4()
var b=x[3]+':identityName'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/passengerInfoBox/passengerInfoBox.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,110,e,s,gg)){oB.wxVkey=1
}
var xC=_v()
_(r,xC)
if(_oz(z,111,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(r,oD)
if(_oz(z,112,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(r,fE)
if(_oz(z,113,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(r,cF)
if(_oz(z,114,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(r,hG)
if(_oz(z,115,e,s,gg)){hG.wxVkey=1
}
oB.wxXCkey=1
xC.wxXCkey=1
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
hG.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m3=function(e,s,r,gg){
var z=gz$gwx45_4()
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
d_[x[4]]["rob-coupon-pop"]=function(e,s,r,gg){
var z=gz$gwx45_5()
var b=x[4]+':rob-coupon-pop'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/robCouponPop/robCouponPop.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,3,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(oB,fE)
if(_oz(z,4,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oB,cF)
if(_oz(z,5,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(oB,hG)
if(_oz(z,6,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(oB,oH)
if(_oz(z,7,e,s,gg)){oH.wxVkey=1
}
var cI=_v()
_(oB,cI)
if(_oz(z,8,e,s,gg)){cI.wxVkey=1
}
xC.wxXCkey=1
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
hG.wxXCkey=1
oH.wxXCkey=1
cI.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m4=function(e,s,r,gg){
var z=gz$gwx45_5()
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
d_[x[5]]["unlimitQRCode"]=function(e,s,r,gg){
var z=gz$gwx45_6()
var b=x[5]+':unlimitQRCode'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/unlimitQRCode/unlimitQRCode.wxml"],"",1)
if(p_[b]){_wl(b,x[5]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m5=function(e,s,r,gg){
var z=gz$gwx45_6()
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
d_[x[6]]["lostUserPop"]=function(e,s,r,gg){
var z=gz$gwx45_7()
var b=x[6]+':lostUserPop'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/robshare/lostUserPop/lostUserPop.wxml"],"",1)
if(p_[b]){_wl(b,x[6]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
var xC=_n('view')
_rz(z,xC,'class',2,e,s,gg)
var fE=_v()
_(xC,fE)
var cF=function(oH,hG,cI,gg){
var lK=_n('view')
_rz(z,lK,'class',6,oH,hG,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,7,oH,hG,gg)){aL.wxVkey=1
}
var tM=_v()
_(lK,tM)
if(_oz(z,8,oH,hG,gg)){tM.wxVkey=1
}
aL.wxXCkey=1
tM.wxXCkey=1
_(cI,lK)
return cI
}
fE.wxXCkey=2
_2z(z,4,cF,e,s,gg,fE,'item','index','index')
var oD=_v()
_(xC,oD)
if(_oz(z,9,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
_(r,xC)
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m6=function(e,s,r,gg){
var z=gz$gwx45_7()
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/common/components/NewCustomerRight/newGuest.templates.wxml'] = [$gwx45, './pages/train/common/components/NewCustomerRight/newGuest.templates.wxml'];else __wxAppCode__['pages/train/common/components/NewCustomerRight/newGuest.templates.wxml'] = $gwx45( './pages/train/common/components/NewCustomerRight/newGuest.templates.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/common/components/StudentCard/studentcard.wxml'] = [$gwx45, './pages/train/common/components/StudentCard/studentcard.wxml'];else __wxAppCode__['pages/train/common/components/StudentCard/studentcard.wxml'] = $gwx45( './pages/train/common/components/StudentCard/studentcard.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/common/components/favoriteModal/favoriteModal.wxml'] = [$gwx45, './pages/train/common/components/favoriteModal/favoriteModal.wxml'];else __wxAppCode__['pages/train/common/components/favoriteModal/favoriteModal.wxml'] = $gwx45( './pages/train/common/components/favoriteModal/favoriteModal.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/common/components/passengerInfoBox/passengerInfoBox.wxml'] = [$gwx45, './pages/train/common/components/passengerInfoBox/passengerInfoBox.wxml'];else __wxAppCode__['pages/train/common/components/passengerInfoBox/passengerInfoBox.wxml'] = $gwx45( './pages/train/common/components/passengerInfoBox/passengerInfoBox.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/common/components/robCouponPop/robCouponPop.wxml'] = [$gwx45, './pages/train/common/components/robCouponPop/robCouponPop.wxml'];else __wxAppCode__['pages/train/common/components/robCouponPop/robCouponPop.wxml'] = $gwx45( './pages/train/common/components/robCouponPop/robCouponPop.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/common/components/unlimitQRCode/unlimitQRCode.wxml'] = [$gwx45, './pages/train/common/components/unlimitQRCode/unlimitQRCode.wxml'];else __wxAppCode__['pages/train/common/components/unlimitQRCode/unlimitQRCode.wxml'] = $gwx45( './pages/train/common/components/unlimitQRCode/unlimitQRCode.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/robshare/lostUserPop/lostUserPop.wxml'] = [$gwx45, './pages/train/robshare/lostUserPop/lostUserPop.wxml'];else __wxAppCode__['pages/train/robshare/lostUserPop/lostUserPop.wxml'] = $gwx45( './pages/train/robshare/lostUserPop/lostUserPop.wxml' );
	__wxCodeSpace__.batchAddCompiledScripts(function(R,D,Q,gdc){});__wxCodeSpace__.batchAddCompiledTemplate(function(G,R,D,Q,gdc,X,Y,Z,RG={}){var P=RG.P||function(a){return typeof a==='function'?a:()=>{}};return {'pages/train/common/components/NewCustomerRight/newGuest.templates':(()=>{var H={};var S;var I=(P)=>{if(!S)S=Object.assign({},H);return S[P]};H["new-guest-panel"]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={},K=U===true,c,e=(C,T)=>{C?T("\n            限时免费领\n        "):T()},d=(C,T,E)=>{if(c===1){E("button",{},(N,C)=>{if(C)L(N,"btn-get");if(C)O(N,"bindtap","onClickReceiveNewGuestBtn")},e)}},g=(C,T)=>{C||K||Z(U.data,"OriginPrice")?T(Y(X(D.data).OriginPrice)):T()},h=(C)=>{},i,k=(C)=>{},j=(C,T,E)=>{if(i===1){E("view",{},(N,C)=>{if(C)L(N,"ifont-qus");if(C)O(N,"bindtap","onClickGoNewGuestRule")},k)}},f=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"price")},g);E("image",{},(N,C)=>{if(C||K||Z(U.data,"TitleUrl"))O(N,"src",X(D.data).TitleUrl)},h);i=X(D.data).JumpUrl?1:0;B(i,j)},m=(C,n,o,p,q,r,T,E)=>{var t=(C)=>{},u=(C,T)=>{C||K||Z(p,"Name")?T(Y(X(n).Name)):T()},v=(C,T)=>{C||K||Z(p,"Desc")?T(Y(X(n).Desc)):T()},s=(C,T,E)=>{E("image",{},(N,C)=>{if(C||K||Z(p,"IconUrl"))O(N,"src",X(n).IconUrl)},t);E("view",{},(N,C)=>{if(C)L(N,"title")},u);E("view",{},(N,C)=>{if(C)L(N,"desc")},v)};E("view",{},(N,C)=>{if(C)L(N,"item")},s)},l=(C,T,E,B,F)=>{F(X(D.data).RightList,null,U?Z(U.data,"RightList"):undefined,[0,"data","RightList"],m)},b=(C,T,E,B)=>{c=X(D.data).needShow?1:0;B(c,d);E("view",{},(N,C)=>{if(C)L(N,"tit")},f);E("view",{},(N,C)=>{if(C)L(N,"list")},l)},a=(C,T,E)=>{E("view",{},(N,C)=>{var $A=X(D.data).IsHaveRights;if(C||K||!!(Z(U.data,"IsHaveRights")||($A?undefined:undefined))||undefined)L(N,"new-guest-panel'"+Y($A?"":"no-rights"))},b)};;return {C:a,B:A}};H["coupon-guide-app"]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={},K=U===true,c=(C,T)=>{C?T("\n        去领取\n    "):T()},e=(C,T)=>{C||K||Z(U.data,"Price")?T(Y(X(D.data).Price)):T()},f=(C)=>{},g,i=(C)=>{},h=(C,T,E)=>{if(g===1){E("view",{},(N,C)=>{if(C)L(N,"ifont-qus");if(C)O(N,"bindtap","gotoOtherPage");if(C||K||Z(U.data,"RuleUrl"))R.d(N,"url",X(D.data).RuleUrl)},i)}},d=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"price")},e);E("image",{},(N,C)=>{if(C)O(N,"src","https://images3.c-ctrip.com/train/2023-3/app-maipiao/12.14/APPdaoliu/wenan_home.png")},f);g=X(D.data).RuleUrl?1:0;B(g,h)},k=(C,l,m,n,o,p,T,E)=>{var r=(C)=>{},s=(C,T)=>{C||K||Z(n,"Title")?T(Y(X(l).Title)):T()},t=(C,T)=>{C||K||Z(n,"SubTitle")?T(Y(X(l).SubTitle)):T()},q=(C,T,E)=>{E("image",{},(N,C)=>{if(C||K||Z(n,"ImgUrl"))O(N,"src",X(l).ImgUrl)},r);E("view",{},(N,C)=>{if(C)L(N,"title")},s);E("view",{},(N,C)=>{if(C)L(N,"desc")},t)};E("view",{},(N,C)=>{if(C)L(N,"item")},q)},j=(C,T,E,B,F)=>{F(X(D.data).EntranceGiftList,"ImgUrl",U?Z(U.data,"EntranceGiftList"):undefined,[0,"data","EntranceGiftList"],k)},b=(C,T,E)=>{E("button",{},(N,C)=>{if(C)L(N,"btn-get");if(C)O(N,"bindtap","gotoOtherPage");if(C||K||Z(U.data,"ButtonUrl"))R.d(N,"url",X(D.data).ButtonUrl);if(C)R.d(N,"source","banner")},c);E("view",{},(N,C)=>{if(C)L(N,"tit")},d);E("view",{},(N,C)=>{if(C)L(N,"list")},j)},a=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"coupon-guide-app")},b)};;return {C:a,B:A}};H["new-guest-panel-mini"]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={},K=U===true,d=(C)=>{},e=(C,T)=>{C||K||Z(U.data,"price")?T(Y(X(D.data).price)):T()},f=(C)=>{},c=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"img1");if(C)O(N,"mode","aspectFit");if(C)O(N,"src","https://images3.c-ctrip.com/train/2023-3/zengzhang/7yue/xinke/wenan-liebiao1.png")},d);E("text",{},(N,C)=>{if(C)L(N,"price number-zx2")},e);E("image",{},(N,C)=>{if(C)L(N,"img2");if(C)O(N,"mode","aspectFit");if(C)O(N,"src","https://images3.c-ctrip.com/train/2023-3/zengzhang/7yue/xinke/wenan-liebiao2.png")},f)},h=(C,i,j,k,l,m,T,E)=>{var n=(C,T)=>{C||K||Z(k,"content")?T(Y(X(i).content)):T()};E("view",{},(N,C)=>{if(C)L(N,"tag")},n)},g=(C,T,E,B,F)=>{F(X(D.data).descList,null,U?Z(U.data,"descList"):undefined,[0,"data","descList"],h)},i=(C,T)=>{C?T("查看"):T()},b=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tit")},c);E("view",{},(N,C)=>{if(C)L(N,"list")},g);E("view",{},(N,C)=>{if(C)L(N,"check");if(C)O(N,"bindtap","onClickOpenNewGuestPop")},i)},a=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"new-guest-panel-mini");if(C||K||!!Z(U.data,"bgImg")||undefined)R.y(N,"background-image: url('"+Y(X(D.data).bgImg)+"');")},b)};;return {C:a,B:A}};H["new-guest-slideup"]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={},K=U===true,b=(C)=>{},d=(C)=>{},f=(C,T)=>{C||K||Z(U.data,"OriginPrice")?T(Y(X(D.data).OriginPrice)):T()},g=(C)=>{},e=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"p")},f);E("image",{},(N,C)=>{if(C||K||Z(U.data,"TitleUrl"))O(N,"src",X(D.data).TitleUrl)},g)},h=(C,T)=>{C||K||Z(U.data,"ExpireTimeDesc")?T(Y(X(D.data).ExpireTimeDesc)):T()},i,l=(C,m,n,o,p,q,T,E)=>{var t=(C,T)=>{C||K||Z(o,"Price")?T(Y(X(m).Price)):T()},s=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"amount")},t);C?T("元\n                "):T()},v=(C,T)=>{C||K||Z(o,"Name")?T(Y(X(m).Name)):T()},w=(C,T)=>{C||K||Z(o,"Desc")?T(Y(X(m).Desc)):T()},u=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"title")},v);E("view",{},(N,C)=>{if(C)L(N,"desc")},w)},r=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"left")},s);E("view",{},(N,C)=>{if(C)L(N,"cont")},u)};E("view",{},(N,C)=>{if(C)L(N,"return-cash-card")},r)},k=(C,T,E,B,F)=>{F(X(D.data).RightListType2,null,U?Z(U.data,"RightListType2"):undefined,[0,"data","RightListType2"],l)},j=(C,T,E)=>{if(i===1){E("view",{},(N,C)=>{if(C)L(N,"return-cash-card-box")},k)}},n=(C,T)=>{C||K||!!Z(Z(U.data,"RightListType1"),"length")||undefined?T(Y("另享"+Y(X(X(D.data).RightListType1).length)+"项免费权益")):T()},p=(C,q,r,s,t,u,T,E)=>{var w=(C)=>{},y=(C,T)=>{C||K||Z(s,"Name")?T(Y(X(q).Name)):T()},z=(C,T)=>{C||K||Z(s,"Desc")?T(Y(X(q).Desc)):T()},x=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"title")},y);E("view",{},(N,C)=>{if(C)L(N,"desc")},z)},B0=(C,T)=>{C?T("价值"):T()},C0=(C,T)=>{C||K||!!Z(s,"Price")||undefined?T(Y(Y(X(q).Price)+"元")):T()},A0=(C,T,E)=>{E("text",{},(N,C)=>{},B0);E("text",{},(N,C)=>{},C0)},v=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"icon");if(C||K||Z(s,"IconUrl"))O(N,"src",X(q).IconUrl)},w);E("view",{},(N,C)=>{if(C)L(N,"cont")},x);E("view",{},(N,C)=>{if(C)L(N,"value")},A0)};E("view",{},(N,C)=>{if(C)L(N,"item")},v)},o=(C,T,E,B,F)=>{F(X(D.data).RightListType1,null,U?Z(U.data,"RightListType1"):undefined,[0,"data","RightListType1"],p)},m=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"sub")},n);E("view",{},(N,C)=>{if(C)L(N,"list")},o)},c=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"ifont-closed-line");if(C)O(N,"bindtap","hideBackDrop")},d);E("view",{},(N,C)=>{if(C)L(N,"tit")},e);E("view",{},(N,C)=>{if(C)L(N,"expire")},h);i=X(X(D.data).RightListType2).length>0?1:0;B(i,j);E("view",{},(N,C)=>{if(C)L(N,"box")},m)},a=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"backmask active");if(C)O(N,"bindtap","hideBackDrop")},b);E("view",{},(N,C)=>{if(C)L(N,"new-guest-slideup")},c)};;return {C:a,B:A}};H[""]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={},K=U===true,a=(C)=>{};;return {C:a,B:A}};return Object.assign(function(R){return H[R]},{_:H})})(),'pages/train/common/components/StudentCard/studentcard':(()=>{var H={};var S;var I=(P)=>{if(!S)S=Object.assign({},H);return S[P]};H["student-card"]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={},K=U===true,b,e=(C,T)=>{var $A=X(D.studentCardInfo).IsReceived;C||K||!!Z(U.studentCardInfo,"IsReceived")||($A?undefined:undefined)?T(Y($A?"去查看":"学生免费领")):T()},d=(C,T,E)=>{E("button",{},(N,C)=>{if(C)L(N,"btn-go");if(C)O(N,"bindtap","toStudentCardPage");var $A=D.from=="robshare";if(C||K||!!U.from||($A?undefined:undefined))R.d(N,"ubtKey",$A?"train_grab_hpstudent":"train_inquire_hpstudent");var $B=X(D.studentCardInfo).IsReceived;if(C||K||!!Z(U.studentCardInfo,"IsReceived")||($B?Z(U.studentCardInfo,"CardDetailUrl"):Z(U.studentCardInfo,"ReceiveCardUrl")))R.d(N,"url",$B?X(D.studentCardInfo).CardDetailUrl:X(D.studentCardInfo).ReceiveCardUrl)},e)},c=(C,T,E)=>{if(b===1){E("view",{},(N,C)=>{if(C)L(N,"banner-jinli")},d)}},a=(C,T,E,B)=>{b=X(D.studentCardInfo).IsReceived||X(D.studentCardInfo).IsCanReceive?1:0;B(b,c)};;return {C:a,B:A}};H[""]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={},K=U===true,a=(C)=>{};;return {C:a,B:A}};return Object.assign(function(R){return H[R]},{_:H})})(),'pages/train/common/components/favoriteModal/favoriteModal':(()=>{var H={};var S;var I=(P)=>{if(!S)S=Object.assign({},H);return S[P]};H["favoriteModal"]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={},K=U===true,b=(C)=>{},e=(C)=>{},f=(C,T)=>{C?T("添加到我的小程序"):T()},d=(C,T,E)=>{E("icon",{},(N,C)=>{if(C)L(N,"add-arr")},e);E("view",{},(N,C)=>{if(C)L(N,"txt")},f)},i=(C)=>{},h=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"ifont-closed");if(C)O(N,"bindtap","hideBackdrop")},i)},g=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"pop-collect-f")},h)},c=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"add-top")},d);E("view",{},(N,C)=>{if(C)L(N,"pop-mid-bd-f")},g)},a=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"backmask active");if(C)O(N,"bindtap","hideBackDrop");if(C)O(N,"catchtouchmove","preventBackMove")},b);E("view",{},(N,C)=>{if(C)L(N,"pop-add-tips");if(C)O(N,"bindtap","hideBackDrop")},c)};;return {C:a,B:A}};H[""]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={},K=U===true,a=(C)=>{};;return {C:a,B:A}};return Object.assign(function(R){return H[R]},{_:H})})(),'pages/train/common/components/robCouponPop/robCouponPop':(()=>{var H={};var S;var I=(P)=>{if(!S)S=Object.assign({},H);return S[P]};H["rob-coupon-pop"]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={},K=U===true,b=(C)=>{},e=(C)=>{},f=(C,T)=>{C||K||Z(U.taskRwardInfo,"Title")?T(Y(X(D.taskRwardInfo).Title)):T()},g,i=(C,T)=>{C||K||!!Z(U.taskRwardInfo,"Content")||undefined?T(Y("\n        "+Y(X(D.taskRwardInfo).Content)+"\n      ")):T()},h=(C,T,E)=>{if(g===1){E("view",{},(N,C)=>{if(C)L(N,"task-reward-tip")},i)}},j,n=(C)=>{},o=(C,T)=>{var $A=0;C||K||Z(Z(Z(U.taskRwardInfo,"TrainRewardInfoList"),$A),"Content")?T(Y(X(X(X(D.taskRwardInfo).TrainRewardInfoList)[$A]).Content)):T()},m=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"kuaisu");if(C)O(N,"src","https://images3.c-ctrip.com/train/2022/app/8.47/zengzhang/xiaochengxu_zhulirenwu/icon_sudu.png")},n);E("text",{},(N,C)=>{if(C)L(N,"speed")},o)},q=(C)=>{},r=(C,T)=>{var $A=1;C||K||Z(Z(Z(U.taskRwardInfo,"TrainRewardInfoList"),$A),"Content")?T(Y(X(X(X(D.taskRwardInfo).TrainRewardInfoList)[$A]).Content)):T()},p=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"sheng");if(C)O(N,"src","https://images3.c-ctrip.com/train/2022/app/8.47/zengzhang/xiaochengxu_zhulirenwu/icon_yuan.png")},q);E("text",{},(N,C)=>{},r)},l=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tag-container tag-left")},m);E("view",{},(N,C)=>{if(C)L(N,"tag-container tag-right")},p)},k=(C,T,E)=>{if(j===1){E("view",{},(N,C)=>{if(C)L(N,"task-reward-tags")},l)}},s,u=(C,T)=>{C||K||!!Z(U.taskRwardInfo,"SubTitle")||undefined?T(Y("\n        "+Y(X(D.taskRwardInfo).SubTitle)+"\n      ")):T()},t=(C,T,E)=>{if(s===1){E("view",{},(N,C)=>{if(C)L(N,"task-reward-tip")},u)}},v,z=(C,T)=>{var $A=0;C||K||Z(Z(Z(U.taskRwardInfo,"CouponList"),$A),"Amount")?T(Y(X(X(X(D.taskRwardInfo).CouponList)[$A]).Amount)):T()},A0=(C,T)=>{var $A=0;C||K||Z(Z(Z(U.taskRwardInfo,"CouponList"),$A),"Unit")?T(Y(X(X(X(D.taskRwardInfo).CouponList)[$A]).Unit)):T()},y=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"discount")},z);E("text",{},(N,C)=>{},A0)},B0=(C)=>{},C0=(C)=>{},E0=(C,T)=>{var $A=0;C||K||Z(Z(Z(U.taskRwardInfo,"CouponList"),$A),"Title")?T(Y(X(X(X(D.taskRwardInfo).CouponList)[$A]).Title)):T()},F0=(C,T)=>{var $A=0;C||K||Z(Z(Z(U.taskRwardInfo,"CouponList"),$A),"SubTitle")?T(Y(X(X(X(D.taskRwardInfo).CouponList)[$A]).SubTitle)):T()},D0=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"ticket-title")},E0);E("view",{},(N,C)=>{if(C)L(N,"ticket-desc")},F0)},x=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"ticket-left")},y);E("view",{},(N,C)=>{if(C)L(N,"ticket-stick")},B0);E("view",{},(N,C)=>{if(C)L(N,"ticket-right")},C0);E("view",{},(N,C)=>{if(C)L(N,"ticket-info")},D0)},w=(C,T,E)=>{if(v===1){E("view",{},(N,C)=>{if(C)L(N,"task-reward-ticket")},x)}},G0,I0=(C,T)=>{C?T("\n        立即浏览\n      "):T()},H0=(C,T,E)=>{if(G0===1){E("button",{},(N,C)=>{if(C)L(N,"task-reward-btn");if(C)O(N,"bindtap","onClickGoToTaskPage")},I0)}},J0,L0=(C,T)=>{C||K||!!U.taskCountDownText||undefined?T(Y("\n        "+Y(D.taskCountDownText)+"\n      ")):T()},K0=(C,T,E)=>{if(J0===1){E("view",{},(N,C)=>{if(C)L(N,"countdown")},L0)}},M0,O0=(C,T)=>{C?T("\n        我知道了\n      "):T()},N0=(C,T,E)=>{if(M0===1){E("button",{},(N,C)=>{if(C)L(N,"task-reward-btn");if(C)O(N,"bindtap","onClickHideTaskPop")},O0)}},d=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"task-reward-background")},e);E("view",{},(N,C)=>{if(C)L(N,"task-reward-title")},f);g=D.showMask==="assistTaskSucceed"?1:0;B(g,h);j=D.showMask==="assistTaskSucceed"?1:0;B(j,k);s=D.showMask==="assistTaskReceived"?1:0;B(s,t);v=D.showMask==="assistTaskReceived"?1:0;B(v,w);G0=D.showMask==="assistTaskReceived"?1:0;B(G0,H0);J0=D.showMask==="assistTaskReceived"?1:0;B(J0,K0);M0=D.showMask==="assistTaskSucceed"?1:0;B(M0,N0)},c=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"pop-mid-box")},d)},a=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"rob-pop-shadow")},b);E("view",{},(N,C)=>{var $A=D.showMask==="assistTaskSucceed";if(C||K||!!U.showMask||($A?undefined:undefined))L(N,$A?"task-reward-pop":"task-reward-pop task-receive-pop")},c)};;return {C:a,B:A}};H[""]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={},K=U===true,a=(C)=>{};;return {C:a,B:A}};return Object.assign(function(R){return H[R]},{_:H})})(),'pages/train/robshare/lostUserPop/lostUserPop':(()=>{var H={};var S;var I=(P)=>{if(!S)S=Object.assign({},H);return S[P]};H["lostUserPop"]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={},K=U===true,c,e=(C)=>{},d=(C,T,E)=>{if(c===1){E("view",{},(N,C)=>{if(C)L(N,"backmask active");if(C)O(N,"bindtap","hideBackDrop")},e)}},f=(C)=>{},i=(C,T)=>{C||K||Z(U.lostUserPopDetail,"AlertTitle")?T(Y(X(D.lostUserPopDetail).AlertTitle)):T()},j=(C)=>{},h=(C,T,E)=>{E("text",{},(N,C)=>{},i);E("image",{},(N,C)=>{if(C)R.y(N,"height:29rpx;width:29rpx");if(C)O(N,"bindtap","onClickLostUserRuleBtn");if(C)O(N,"src","https://images3.c-ctrip.com/train/2023-3/zengzhang/6yue/liushi/wenhao.png");if(C)O(N,"alt","");if(C)O(N,"mode","aspectFit");if(C||K||!!(Z(U.lostUserPopDetail,"RuleUrl")||Z(U.lostUserSwiperDetail,"RuleUrl"))||undefined)R.d(N,"url",X(D.lostUserPopDetail).RuleUrl||X(D.lostUserSwiperDetail).RuleUrl)},j)},k=(C,T)=>{C||K||Z(U.lostUserPopDetail,"AlertSubTitle")?T(Y(X(D.lostUserPopDetail).AlertSubTitle)):T()},m=(C,n,o,p,q,r,T,E)=>{var u=(C,T)=>{C||K||Z(p,"Price")?T(Y(X(n).Price)):T()},v,x=(C,T)=>{C||K||Z(p,"Tag")?T(Y(X(n).Tag)):T()},w=(C,T,E)=>{if(v===1){E("view",{},(N,C)=>{if(C)L(N,"tag")},x)}},t=(C,T,E,B)=>{E("text",{},(N,C)=>{if(C)L(N,"num")},u);C||K||!!Z(p,"Unit")||undefined?T(Y("\n                        "+Y(X(n).Unit)+"\n                        ")):T();v=X(n).Tag?1:0;B(v,w)},z=(C,T)=>{C||K||Z(p,"Title")?T(Y(X(n).Title)):T()},A0=(C,T)=>{C||K||Z(p,"SubTitle")?T(Y(X(n).SubTitle)):T()},y=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"coupon-title")},z);E("view",{},(N,C)=>{if(C)L(N,"coupon-desc")},A0)},B0,D0=(C,T)=>{C?T("已领取"):T()},C0=(C,T,E)=>{if(B0===1){E("view",{},(N,C)=>{if(C)L(N,"receive-tag")},D0)}},s=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"coupon-left")},t);E("view",{},(N,C)=>{if(C)L(N,"coupon-right")},y);B0=X(n).IsSend?1:0;B(B0,C0)};E("view",{},(N,C)=>{if(C)L(N,"coupon-container")},s)},l=(C,T,E,B,F)=>{F(X(D.lostUserPopDetail).AlertGiftList||[],"index",U?!!(Z(U.lostUserPopDetail,"AlertGiftList")||Q.a([]))||undefined:undefined,null,m)},o,q=(C,T)=>{C?T("\n                    知道了\n                "):T()},r=(C,T)=>{C?T("知道了"):T()},p=(C,T,E)=>{if(o===1){E("button",{},(N,C)=>{if(C)O(N,"bindtap","onClickLosrUserSubscribeBtn")},q)}else{E("button",{},(N,C)=>{if(C)O(N,"bindtap","hideBackDrop")},r)}},s=(C,T)=>{C||K||Z(U.lostUserPopDetail,"AlertTip")?T(Y(X(D.lostUserPopDetail).AlertTip)):T()},n=(C,T,E,B)=>{o=D.lostUserPopType==="index"?1:0;B(o,p);E("text",{},(N,C)=>{if(C)L(N,"tips")},s)},t=(C)=>{},u,x=(C)=>{},y=(C,T)=>{C||K||!!U.GrabAccelNumber||undefined?T(Y("您的好友已获得"+Y(D.GrabAccelNumber)+"个助力包")):T()},w=(C,T,E)=>{E("image",{},(N,C)=>{if(C)O(N,"mode","aspectFit");if(C)O(N,"src","https://images3.c-ctrip.com/train/2023-3/zengzhang/sept/zhuli/pop/%E6%96%87%E6%A1%882.png")},x);E("text",{},(N,C)=>{},y)},v=(C,T,E)=>{if(u===1){E("view",{},(N,C)=>{if(C)L(N,"assist-info");if(C)R.y(N,"top: -60rpx;width:100%")},w)}},g=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"title")},h);E("view",{},(N,C)=>{var $A=D.lostUserPopType==="index";if(C||K||!!(U.lostUserPopType||($A?undefined:undefined))||undefined)L(N,"subtitle "+Y($A?"":"hidden"))},k);E("view",{},(N,C)=>{if(C)L(N,"coupon-list")},l);E("view",{},(N,C)=>{if(C)L(N,"pop-botm")},n);E("text",{},(N,C)=>{if(C)L(N,"ifont-closed");if(C)O(N,"bindtap","hideBackDrop")},t);u=D.lostUserPopType!=="index"?1:0;B(u,v)},b=(C,T,E,B)=>{c=D.lostUserPopType==="index"?1:0;B(c,d);E("image",{},(N,C)=>{if(C)L(N,"coin-decoration");var $A=D.lostUserPopType==="index";if(C||K||!!(U.lostUserPopType||($A?undefined:undefined))||undefined)R.y(N,"width:100%;top:"+Y($A?"19%":"233rpx"));if(C)O(N,"mode","widthFix");if(C)O(N,"src","https://images3.c-ctrip.com/train/2023-3/zengzhang/6yue/liushi/jinbi@3x.png")},f);E("view",{},(N,C)=>{if(C)L(N,"pop-lost-sec")},g)},a=(C,T,E,B,F,S,J)=>{J(b)};;return {C:a,B:A}};H[""]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={},K=U===true,a=(C)=>{};;return {C:a,B:A}};return Object.assign(function(R){return H[R]},{_:H})})(),}});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/train/common/TPage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var n=require("../../../@babel/runtime/helpers/objectSpread2"),e=require("../../../cwx/cwx"),o=require("./model"),t=require("./trainConfig"),r=require("../common/common"),i=null,c=new Promise((function(n,e){wx.j("QAS"),(0,o.ConfigInfoModel)({ConfigKey:"train_wx_webview_share_new_config"},(function(o){wx.j("LDF"),o.ConfigInfo&&o.ConfigInfo.Content?n(JSON.parse(o.ConfigInfo.Content)):e(o)}),e)})),a=(0,r.getConfigByKeysPromise)({keys:["train-wx-page-offline-config"]}).then((function(n){if(wx.j("TVU"),1!=n.resultCode)throw"获取配置失败";return n.configs[0].data})).catch((function(n){return console.log(n)}));c.then((function(n){wx.j("MX0"),i=n}));var f=function(n){var o=n.name,t=n.url;wx.j("p5C"),e.cwx.loadFontFace({family:o,source:'url("'.concat(t,'")'),success:function(n){wx.j("5Dt"),console.log(o,"[success] res:",n)},fail:function(n){wx.j("7u2"),console.log(o,"[fail] res:",n)},complete:function(n){wx.j("1bt"),console.log(o,"[complete] res:",n)}})};exports.default=function(o){function r(n){wx.j("2kq");var r=o.onShow;r&&r.call(this,n);var i=getCurrentPages();if(!t.shared.isTrainApp&&i.length>0){var c=i[i.length-1],f=null==c?void 0:c.route;a.then((function(n){return null==n?void 0:n.forEach((function(n){var o;wx.j("s3J"),new RegExp("^".concat(null===(o=n.offlinePath)||void 0===o?void 0:o.slice(1))).test(f)&&e.cwx.redirectTo({url:"/pages/train/offlinePage/offlinePage?title=".concat(n.offlineTitle,"&subtitle=").concat(n.offlineSubTitle)})}))})).catch((function(n){return console.log(n)}))}}function u(n){wx.j("ArW");var e=o.onLoad;e&&e.call(this,n),f({name:"train-number-font",url:"https://images3.c-ctrip.com/train/train-wechat/number_zx_2.ttf"}),f({name:"train-iconfont",url:"https://images3.c-ctrip.com/train/train-wechat/font_1270175_tj78jzudgj.ttf"})}if(wx.j("Pk4"),o.onShareAppMessage)try{var l=o.onShareAppMessage,s=n(n({},o),{},{onShareAppMessage:function(e){wx.j("5w4");var o=l.call(this,e)||{},t=new Promise((function(e,t){wx.j("gMZ");var r=function(o){wx.j("1BH"),c.then((function(t){wx.j("GxN"),i=t,e(function(e){wx.j("Q4r");var o=e.path,t=o;return i.forEach((function(n){wx.j("cRA"),new RegExp("^".concat(n.originalPath)).test(o)&&(t="".concat(n.targetPath,"?url=").concat(encodeURIComponent(o)))})),n(n({},e),{},{path:t})}(o))})).catch(t)};o.promise?o.promise.then((function(n){wx.j("2H2"),r(n)})).catch(t):r(o)}));return n(n({},o),{},{promise:t})},onShow:r,onLoad:u});return(0,e.CPage)(s)}catch(n){console.error(n)}var w=n(n({},o),{},{onShow:r,onLoad:u});return(0,e.CPage)(w)};
},{isPage:false,isComponent:false,currentFile:'pages/train/common/TPage.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/train/common/WXVersion.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.WXVersion=void 0;exports.WXVersion="20240905";
},{isPage:false,isComponent:false,currentFile:'pages/train/common/WXVersion.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/train/common/account12306.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.init12306Account=function(){if(wx.j("Oss"),"NoInit"!=t.accountState)return;t.accountState="Initing";var a=e.TrainBookStore.getAttr("bind12306");if(t.accountState=null!=a&&a.name?"SUCCESS":"Fail",t.account12306=(null==a?void 0:a.name)||"",t.name=(null==a?void 0:a.name)||"",t.displayName=(null==a?void 0:a.displayName)||"",null!=a&&a.pwd){a.pwd;var o=a.newAccountInfo;e.TrainBookStore.setAttr("bind12306",o)}null!=a&&a.name&&(0,n.notifyStartUpModel)({UserName:a.name,Channel:"WX"},(function(e){wx.j("fro"),1===!e.RetCode&&console.log("notifyStartUp fail: ".concat(e.RetMessage))}))},exports.onLogin12306Success=function(e){wx.j("clS"),e&&e.userName&&(t.accountState="SUCCESS",t.displayName=e.displayName,t.name=e.userName,t.pwd=e.loginPw)};var e=require("./store"),n=require("./model"),t={hasInited:!1,accountState:"NoInit",needMessageVerify:!1,needFaceVerify:!1};
},{isPage:false,isComponent:false,currentFile:'pages/train/common/account12306.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/train/common/cDate.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0,exports.isDayAfterN=function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0;if(wx.j("98T"),!(e&&e instanceof Date))return!1;var n=new Date,r=new Date(n.getFullYear(),n.getMonth(),n.getDate()+t);if(r.getDate()===e.getDate()&&r.getMonth()===e.getMonth()&&r.getYear()===e.getYear())return!0;return!1};var e=require("../../../@babel/runtime/helpers/classCallCheck"),t=require("../../../@babel/runtime/helpers/createClass"),n=function(){function n(t){e(this,n),wx.j("nkV"),this.date=t?new Date(t):new Date,this._DAY1=["周日","周一","周二","周三","周四","周五","周六"],this._DAY2=["星期天","星期一","星期二","星期三","星期四","星期五","星期六"],this._MAPS={d:function(e,t,n){wx.j("15I");var r=t.getDate().toString();return r.length<2&&(r="0"+r),e.replace(new RegExp(n,"mg"),r)},j:function(e,t,n){return wx.j("uQf"),e.replace(new RegExp(n,"mg"),t.getDate())},N:function(e,t,n){wx.j("dLw");var r=t.getDay();return 0===r&&(r=7),e.replace(new RegExp(n,"mg"),r)},w:function(e,t,n){wx.j("PDf");var r=t.getDay(),a=this._DAY1[r];return e.replace(new RegExp(n,"mg"),a)},W:function(e,t,n){wx.j("Uw8");var r=t.getDay(),a=this._DAY2[r];return e.replace(new RegExp(n,"mg"),a)},m:function(e,t,n){wx.j("8RW");var r=(t.getMonth()+1).toString();return r.length<2&&(r="0"+r),e.replace(new RegExp(n,"mg"),r)},n:function(e,t,n){return wx.j("uiw"),e.replace(n,t.getMonth()+1)},Y:function(e,t,n){return wx.j("vaU"),e.replace(new RegExp(n,"mg"),t.getFullYear())},y:function(e,t,n){return wx.j("lAg"),e.replace(new RegExp(n,"mg"),t.getYear())},g:function(e,t,n){wx.j("EcI");var r=t.getHours();return r>=12&&(r-=12),e.replace(new RegExp(n,"mg"),r)},G:function(e,t,n){return wx.j("Ezv"),e.replace(new RegExp(n,"mg"),t.getHours())},h:function(e,t,n){wx.j("xxV");var r=t.getHours();return r>=12&&(r-=12),(r+="").length<2&&(r="0"+r),e.replace(new RegExp(n,"mg"),r)},H:function(e,t,n){wx.j("Nsb");var r=t.getHours().toString();return r.length<2&&(r="0"+r),e.replace(new RegExp(n,"mg"),r)},i:function(e,t,n){wx.j("xc0");var r=t.getMinutes().toString();return r.length<2&&(r="0"+r),e.replace(new RegExp(n,"mg"),r)},s:function(e,t,n){wx.j("9hf");var r=t.getSeconds().toString();return r.length<2&&(r="0"+r),e.replace(new RegExp(n,"mg"),r)},I:function(e,t,n){wx.j("BNl");var r=t.getMinutes().toString();return e.replace(new RegExp(n,"mg"),r)},S:function(e,t,n){wx.j("JQn");var r=t.getSeconds().toString();return e.replace(new RegExp(n,"mg"),r)},D:function(e,t,r){wx.j("k7G");var a=n.getServerDate();a.setHours(0,0,0,0),(t=new Date(t.valueOf())).setHours(0,0,0,0);var c=864e5,i="",u=t-a;return u>=0&&(u<c?i="今天":u<2*c?i="明天":u<3*c&&(i="后天")),e.replace(new RegExp(r,"mg"),i)}}}return t(n,[{key:"addDay",value:function(e){return wx.j("v0Z"),e=e||0,this.date.setDate(this.date.getDate()+e),this}},{key:"valueOf",value:function(){return wx.j("nci"),this.date}},{key:"getTime",value:function(){return wx.j("2vt"),this.date.valueOf()}},{key:"format",value:function(e){for(var t in wx.j("TWH"),"string"!=typeof e&&(e=""),this._MAPS)e=this._MAPS[t].call(this,e,this.date,t);return e}},{key:"trimDay",value:function(){return wx.j("J6G"),this.date.setHours(0),this.date.setMinutes(0),this.date.setSeconds(0),this}},{key:"stamp",value:function(){return wx.j("DTd"),parseInt(this.date.getTime()/1e3)}}],[{key:"parse",value:function(e,t){if(wx.j("Igx"),void 0===e)return new Date;if("string"==typeof e){var r=/^(\d{4})\-?(\d{1,2})\-?(\d{1,2})/i;(e=e||"").match(r)&&(e=e.replace(r,"$2/$3/$1"));var a=Date.parse(e),c=new Date(a||new Date);return t?c:new n(c)}return"number"==typeof e?new Date(e):new Date}},{key:"format",value:function(e,t){return wx.j("y22"),n.createUTC8CDate(e).format(t)}},{key:"weekday",value:function(e){wx.j("Xad");return["周日","周一","周二","周三","周四","周五","周六"][n.createUTC8CDate(e).valueOf().getDay()]}},{key:"getServerDate",value:function(e){wx.j("AWb");var t=n.createUTC8CDate().valueOf(),r=function(t){return wx.j("cCX"),"function"==typeof e?e(t):t};return function(){if(wx.j("Yz5"),"undefined"==typeof __SERVERDATE__||!__SERVERDATE__.server)return r(t);var e=new Date(__SERVERDATE__.server.valueOf()+((new Date).valueOf()-__SERVERDATE__.local.valueOf()));return r(e)}()}},{key:"getFormatDate",value:function(e,t){if(wx.j("xbP"),!e)return"";switch(t){case"yyyy-MM-dd":return"".concat(e.slice(0,4),"-").concat(e.slice(4,6),"-").concat(e.slice(6,8));case"yyyy-MM-dd hh:mm:ss":return"".concat(e.slice(0,4),"-").concat(e.slice(4,6),"-").concat(e.slice(6,8)," ").concat(e.slice(8,10),":").concat(e.slice(10,12),":").concat(e.slice(12,14));case"yyyyMMdd":return"".concat(e.slice(0,4)).concat(e.slice(4,6)).concat(e.slice(6,8));case"yyyy/MM/dd":return"".concat(e.slice(0,4),"/").concat(e.slice(4,6),"/").concat(e.slice(6,8));case"hh:mm":return"".concat(e.slice(8,10),":").concat(e.slice(10,12));case"hh:mm:ss":return"".concat(e.slice(8,10),":").concat(e.slice(10,12),":").concat(e.slice(12,14));case"MM月mm日":return"".concat(e.slice(4,6),"月").concat(e.slice(6,8),"日");case"M月D日H时I分":return"".concat(e.slice(4,6),"月").concat(e.slice(6,8),"日").concat(e.slice(8,10),"时").concat(e.slice(10,12),"分");case"M月D日H:I":return"".concat(e.slice(4,6),"月").concat(e.slice(6,8),"日").concat(e.slice(8,10),":").concat(e.slice(10,12));default:return e}}},{key:"parseCDateTime",value:function(e,t){return wx.j("jhU"),new n(function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:8;wx.j("Lnp");var n,a=/(-?)([0-9]+)(([+|-])([0-9]+))?/gim,c=a.exec(e);if(c){var i=parseInt(c[1]+c[2],10),u=(n=r(i,t)).toISOString(),o=u.indexOf("0001-01-01")>-1;o&&(n.__invalid=!0)}else(n=new Date).__invalid=!0;return n}(e,t))}},{key:"createUTC8CDate",value:function(e){wx.j("X7W");var t=n.parse(e);return new n(t.getTime())}}]),n}();function r(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:8;wx.j("B8A");var n=6e4*new Date(e).getTimezoneOffset()+60*(t||0)*6e4;return new Date(e+n)}exports.default=n;
},{isPage:false,isComponent:false,currentFile:'pages/train/common/cDate.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/train/common/cValidate.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.isValidCardEmail=function(t){return wx.j("toP"),/^([A-Za-z0-9_\-\.])+\@([A-Za-z0-9_\-\.])+\.([A-Za-z]{2,4})$/.test(t)},exports.isValidCardNum=r,exports.isValidFPCResidencePermit=function(r){if(wx.j("RUI"),!r)return!1;if(/^[a-zA-Z]{3}(\d){12}/.test(r))return!0;if(!/^9\d{17}$/.test(r))return!1;if(null==t[parseInt(r.substr(1,2))])return!1;var e=r.substr(6,4)+"-"+Number(r.substr(10,2))+"-"+Number(r.substr(12,2)),s=new Date(e.replace(/-/g,"/"));if(e!=s.getFullYear()+"-"+(s.getMonth()+1)+"-"+s.getDate())return!1;for(var a=0,i=17;i>=0;i--)a+=Math.pow(2,i)%11*parseInt(r.charAt(17-i),11);if(a%11!=1)return!1;return!0},exports.isValidGATResidencePermit=function(t){if(wx.j("s1a"),!t.startsWith("810000")&&!t.startsWith("820000")&&!t.startsWith("830000"))return!1;return r(t)},exports.isValidHKMacao=function(t){wx.j("RFW");return/^[HMhm]{1}([0-9]{10}|[0-9]{8})$/.test(t)||/^(HA|MA){1}[0-9]{7}$/.test(t)},exports.isValidPassport=function(t){return wx.j("7t1"),/^[a-zA-Z0-9]{5,17}$/.test(t)},exports.isValidTaiwan=function(t){wx.j("qBv");return/^[0-9]{8}$/.test(t)||/^[0-9]{10}$/.test(t)};var t={11:"北京",12:"天津",13:"河北",14:"山西",15:"内蒙",21:"辽宁",22:"吉林",23:"黑龙",31:"上海",32:"江苏",33:"浙江",34:"安徽",35:"福建",36:"江西",37:"山东",41:"河南",42:"湖北",43:"湖南",44:"广东",45:"广西",46:"海南",50:"重庆",51:"四川",52:"贵州",53:"云南",54:"西藏",61:"陕西",62:"甘肃",63:"青海",64:"宁夏",65:"新疆",71:"台湾",81:"香港",82:"澳门",83:"台湾",91:"国外"};function r(r){wx.j("iwv");var e=0,s=r;if(!/^\d{17}(\d|x)$/i.test(s))return!1;if(s=s.replace(/x$/i,"a"),null==t[parseInt(s.substr(0,2))])return!1;var a=s.substr(6,4)+"-"+Number(s.substr(10,2))+"-"+Number(s.substr(12,2)),i=new Date(a.replace(/-/g,"/"));if(a!=i.getFullYear()+"-"+(i.getMonth()+1)+"-"+i.getDate())return!1;for(var n=17;n>=0;n--)e+=Math.pow(2,n)%11*parseInt(s.charAt(17-n),11);return e%11==1}
},{isPage:false,isComponent:false,currentFile:'pages/train/common/cValidate.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/train/common/common.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0});var t={saveUserFormID:!0,GetShareImgNew:!0,GetShareImgPromise:!0,trainGetPassengerListPromise:!0,getHBPeakPeriodStrategyPromise:!0,GetPreSaleDayConfig:!0,getConfigInfoJSON:!0,getHBConfigV2:!0,openCalendar:!0,openCountryCode:!0,getCityIds:!0,openCity:!0,loadTrainStation:!0,getOfflineUnions:!0,getTrainSuccessRangeList:!0,handleGrabRate:!0,getUserBindedPhoneNumber:!0,ShareGrabModel:!0,trainGrabForecastInfoPromise:!0,RobTicketShareInfoModel:!0,AccelerateGrabTicketRateModel:!0,CalculateAcceleratePackageModel:!0,ConfigInfoPromise:!0,GetGrabTicketSucRateInfoPromise:!0,CouponListPromise:!0,setConfigSwitchAsyncPromise:!0,TrainListPromise:!0,GetPaySignPromise:!0,AcquireActivityCouponPromise:!0,GetCancelOrderRecommendInfoPromise:!0,OrderCancelPromise:!0,PreHoldSeatResultPromise:!0,GetPrePayInfoForH5Promise:!0,OrderDetailPromise:!0,GetRegister12306UserInfoPromise:!0,CheckAccountCanLogOutV2Promise:!0,ctripNewGuestStepPromise:!0,GetConfigInfoPromise:!0,GrabTicketApproachRecommendPromise:!0,GetActivityCouponInfoPromise:!0,AddOrderAccountInfoPromise:!0,getConfigByKeysPromise:!0,getOrderHelpScenePromise:!0,qyUserWithWechatFriend:!0,bindUidOrderIdOnTrainAccountAssist:!0,getABTestVersionByCid:!0,getOrderIdByUnionId:!0,getHtmlConfigByKeys:!0,getVendorListInfoV5ModelPromise:!0,Sync12306OrderInfoPromise:!0,GetStationInfoV2Promise:!0,TrainListModelPromise:!0,getDirectListTopQuickPromise:!0,getTrainSearchConditionPromise:!0,getLossGiftDetail:!0,receiveLossGift:!0,promotionSendCouponInfoPromise:!0,sendEnterpriseWeChatMsg:!0,getActivityWelfareInfo:!0,receiveActivityWelfare:!0,getActivityCoupon:!0,sendActivityCoupon:!0,getActivityWelfare:!0,sendActivityWelfare:!0,ShareGrabPromise:!0,downloadFile:!0,doSaveImageToAlbum:!0,saveImageToAlbumHandle:!0,login12306:!0};exports.GetPrePayInfoForH5Promise=exports.GetPaySignPromise=exports.GetGrabTicketSucRateInfoPromise=exports.GetConfigInfoPromise=exports.GetCancelOrderRecommendInfoPromise=exports.GetActivityCouponInfoPromise=exports.CouponListPromise=exports.ConfigInfoPromise=exports.CheckAccountCanLogOutV2Promise=exports.CalculateAcceleratePackageModel=exports.AddOrderAccountInfoPromise=exports.AcquireActivityCouponPromise=exports.AccelerateGrabTicketRateModel=void 0,exports.GetPreSaleDayConfig=function(){return wx.j("cMf"),T({ConfigKey:"sale-day-12306"}).then((function(e){if(wx.j("pUg"),e.ConfigInfo&&e.ConfigInfo.Content){var t=JSON.parse(e.ConfigInfo.Content),o=function(e){var t=e.preSaleDays,o=void 0===t?30:t,r=e.preRobDays,i=void 0===r?60:r,n=e.policyChangeDate,a=void 0===n?"":n,s=e.policyEndDate,c=void 0===s?"":s;wx.j("yxG");var d={preSaleDays:o,preRobDays:i};if(!a||!c)return d;var l=new Date(a).setHours(0,0,0,0),f=new Date(c).setHours(0,0,0,0),u=(new Date).setHours(0,0,0,0),p=(f-u)/864e5,m=i-o;d=u<l?{preSaleDays:o=p,preRobDays:i=m+o}:{preSaleDays:o,preRobDays:i};return d}(t),r=o.preSaleDays,i=o.preRobDays;p.shared.preSaleDays=r||30,p.shared.preRobDays=i||60,p.shared.calendarTip=t.calendarTip||"春运火车票火热抢购中，提前下单出行更轻松"}else p.shared.preSaleDays=30,p.shared.preRobDays=60,p.shared.calendarTip="春运火车票火热抢购中，提前下单出行更轻松"})).catch((function(){wx.j("CPw"),p.shared.preSaleDays=30,p.shared.preRobDays=60,p.shared.calendarTip="春运火车票火热抢购中，提前下单出行更轻松"}))},exports.GetRegister12306UserInfoPromise=void 0,exports.GetShareImgNew=function(){return wx.j("fbr"),T({ConfigKey:"train_wx_robshare_shareimgs_20191219"}).then((function(e){if(wx.j("iqH"),e.ConfigInfo&&e.ConfigInfo.Content)return e.ConfigInfo.Content.split(",")}))},exports.GetShareImgPromise=function(e){wx.j("qlU");var t=c.default.getDeferred(),o=a(a({},e),{},{RequestId:s.cwx.cwx_mkt.openid,ReqTime:""+(new Date).getTime(),Partner:"ctrip",channel:p.shared.channel});return(0,d.GetShareImgModel)(o,(function(e){wx.j("anx"),e.ImgUrl?t.resolve(e):t.reject()}),(function(e){wx.j("uUo"),t.reject(e)})),t.promise},exports.getActivityWelfareInfo=exports.getActivityWelfare=exports.getActivityCoupon=exports.getABTestVersionByCid=exports.downloadFile=exports.doSaveImageToAlbum=exports.default=exports.ctripNewGuestStepPromise=exports.bindUidOrderIdOnTrainAccountAssist=exports.TrainListPromise=exports.TrainListModelPromise=exports.Sync12306OrderInfoPromise=exports.ShareGrabPromise=exports.ShareGrabModel=exports.RobTicketShareInfoModel=exports.PreHoldSeatResultPromise=exports.OrderDetailPromise=exports.OrderCancelPromise=exports.GrabTicketApproachRecommendPromise=exports.GetStationInfoV2Promise=void 0,exports.getCityIds=function(e,t){wx.j("Jfg");var o=l.TrainStationStore.get()||{},r=[];for(var i in o.cityMainList)r=r.concat(o.cityMainList[i]);var n=r.find((function(t){return t.cityName===e}))||{dStation:e},a=r.find((function(e){return e.cityName===t}))||{aStation:t};return"".concat(n.CtripCityID,"_").concat(a.CtripCityID)},exports.getConfigByKeysPromise=void 0,exports.getConfigInfoJSON=g,exports.getDirectListTopQuickPromise=void 0,exports.getHBConfigV2=function(){if(wx.j("hWK"),C)return Promise.resolve(C);return g("train_wx_hbconfig_v2").then((function(e){return wx.j("Ha2"),C=e}))},exports.getHBPeakPeriodStrategyPromise=function(e){return wx.j("qHO"),c.default.promisifyModel(d.getHBPeakPeriodStrategyModel)(e)},exports.handleGrabRate=exports.getVendorListInfoV5ModelPromise=exports.getUserBindedPhoneNumber=exports.getTrainSuccessRangeList=exports.getTrainSearchConditionPromise=exports.getOrderIdByUnionId=exports.getOrderHelpScenePromise=exports.getOfflineUnions=exports.getLossGiftDetail=exports.getHtmlConfigByKeys=void 0,exports.loadTrainStation=b,exports.login12306=void 0,exports.openCalendar=function(e,t){wx.j("kfO");var o=e.choosenDate,r=void 0===o?"":o,i=e.title,n=e.enddate,a=e.withoutInfo,d=void 0!==a&&a,l=e.fromOrderDetail,f=void 0!==l&&l,m=e.tips,y=void 0===m?"":m,x=u.default.createUTC8CDate(r).format("Y-n-j"),g=u.default.createUTC8CDate().format("Y-n-j"),C=u.default.createUTC8CDate().addDay(p.shared.preSaleDays-1).format("Y-n-j"),P=f?C:n||u.default.createUTC8CDate().addDay(p.shared.preRobDays-1).format("Y-n-j"),h=d?null:c.default.getCalendarInfo(P);c.default.isUTC8()||(y="出发到达时间均为北京时间");s.cwx.component.calendar({choosenDate:x,beginDate:g,endDate:P,title:i,tips:y,info:h},t)},exports.openCity=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1?arguments[1]:void 0;wx.j("usq");var o=e.title,r=function(){var e=n(i().mark((function e(){var r,n,a,f,u;return i().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return f=function(e,t,o){wx.j("rLb");var r=e.toLowerCase(),i=n.filter((function(e){return wx.j("TY7"),e.cityName.indexOf(r)>-1||e.py.indexOf(r)>-1||e.pyHead.indexOf(r)>-1}));o(i=s._.sortBy(i,"cityID"))},wx.j("eI5"),r={inlandCities:l.TrainStationStore.get()||{},interCities:{}},e.next=5,v();case 5:for(a in r.inlandCities.hotCities=P,n=[],r.inlandCities.cityMainList)n=n.concat(r.inlandCities.cityMainList[a]);u=function(){wx.j("bil"),l.TrainStationStore.setAttr("historyCities",""),c.default.ubtTrace("c_trn_c_10320654345",{bizKey:"clearHistory",version:p.shared.isCtripApp?"主版":"独立版"})},s.cwx.component.city({title:o,handleSearch:f,loadData:function(e){wx.j("BTE"),e(r)},handleCurrentPosition:function(e,t){wx.j("3Cy");var o={Latitude:e.latitude,Longitude:e.longitude,Language:"CN"};(0,d.LBSModel)(o,(function(e){wx.j("YEC");var o=w(e),r=n.find((function(e){return e.cityName===o}))||{cityName:o};t(r)}),(function(){}))},handleClearHistory:u},(function(e){wx.j("fsl"),I(e),t(e)}));case 10:case"end":return e.stop()}}),e)})));return function(){return e.apply(this,arguments)}}();h?r():b().then((function(){wx.j("XQy"),r()}))},exports.openCountryCode=function(e){wx.j("jkx"),s.cwx.component.areas({immediateCallback:e.callback})},exports.saveImageToAlbumHandle=exports.receiveLossGift=exports.receiveActivityWelfare=exports.qyUserWithWechatFriend=exports.promotionSendCouponInfoPromise=void 0,exports.saveUserFormID=function(e){if(wx.j("zj6"),!e)return;s.cwx.mkt.saveUserFormID&&s.cwx.mkt.saveUserFormID(e)},exports.setConfigSwitchAsyncPromise=exports.sendEnterpriseWeChatMsg=exports.sendActivityWelfare=exports.sendActivityCoupon=void 0,exports.trainGetPassengerListPromise=function(e){wx.j("wi9");var t=a({channel:"ctripwx"},e);return c.default.promisifyModel(d.TrainGetPassengerListModel)(t).then((function(e){if(wx.j("JTX"),e.TrainPassengerList){var t=c.default.handleMemPas(e.TrainPassengerList);return{memberPas:t=c.default.sortMemPas(t)}}var o=c.default.handleMemPas([]);return{memberPas:o=c.default.sortMemPas(o)}})).catch((function(){wx.j("3kR");var e=c.default.handleMemPas([]);return{memberPas:e=c.default.sortMemPas(e)}}))},exports.trainGrabForecastInfoPromise=void 0;var o=require("../../../@babel/runtime/helpers/slicedToArray"),r=require("../../../@babel/runtime/helpers/createForOfIteratorHelper"),i=require("../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../@babel/runtime/helpers/objectSpread2"),s=require("../../../cwx/cwx"),c=e(require("./util")),d=require("./model"),l=require("./store"),f=require("./account12306"),u=e(require("./cDate")),p=require("./trainConfig"),m=require("./service/12306");Object.keys(m).forEach((function(e){"default"!==e&&"__esModule"!==e&&(Object.prototype.hasOwnProperty.call(t,e)||e in exports&&exports[e]===m[e]||Object.defineProperty(exports,e,{enumerable:!0,get:function(){return m[e]}}))}));var y=require("./service/success-rate");Object.keys(y).forEach((function(e){"default"!==e&&"__esModule"!==e&&(Object.prototype.hasOwnProperty.call(t,e)||e in exports&&exports[e]===y[e]||Object.defineProperty(exports,e,{enumerable:!0,get:function(){return y[e]}}))}));var x={setConfigSwitchAsync:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:e;wx.j("ro7");var o={ConfigKey:e};return new Promise((function(e){wx.j("6q5"),(0,d.ConfigInfoModel)(o,(function(o){wx.j("vSW"),o.ConfigInfo&&o.ConfigInfo.Content?e([c.default.setConfigSwitch(t,o.ConfigInfo.Content),t]):e([c.default.setConfigSwitch(t,!1),t])}),(function(){wx.j("MEB"),e([c.default.setConfigSwitch(t,!1),t])}))}))},ShareGrabModel:function(){return wx.j("mCq"),d.ShareGrabModel.apply(void 0,arguments)},RobTicketShareInfoModel:function(){return wx.j("VYM"),d.RobTicketShareInfoModel.apply(void 0,arguments)},AccelerateGrabTicketRateModel:function(){return wx.j("gJe"),d.AccelerateGrabTicketRateModel.apply(void 0,arguments)},CalculateAcceleratePackageModel:function(){return wx.j("o65"),d.CalculateAcceleratePackageModel.apply(void 0,arguments)},_GetPaySignPromise:c.default.promisifyModel(d.GetPaySignModel)};exports.default=x;function g(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";return wx.j("NvL"),T({ConfigKey:e}).then((function(e){return JSON.parse(e.ConfigInfo.Content)})).catch((function(e){wx.j("ac4"),console.log(e)}))}var C=null;var P=[],h=!1;function v(){return M.apply(this,arguments)}function M(){return(M=n(i().mark((function e(){var t,o,r,n,a,s,c,d,f;return i().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.j("PEt"),e.prev=1,e.next=4,A({keys:["hotCities"]});case 4:if(r=e.sent,n=r.resultCode,a=r.resultMessage,s=r.configs,1===n){e.next=10;break}throw a;case 10:c=(null===(t=s.find((function(e){return"hotCities"===e.key})))||void 0===t||null===(o=t.data)||void 0===o?void 0:o.hotCities)||[],d=l.TrainStationStore.getAttr("cityMainList")||{},f=[],c.forEach((function(e){wx.j("EK9");var t=d[e.firstLetter].find((function(t){return t.cityName===e.cityName}));t&&f.push(t)})),P=f,e.next=20;break;case 17:e.prev=17,e.t0=e.catch(1),console.log("获取qconfig失败",e.t0);case 20:case"end":return e.stop()}}),e,null,[[1,17]])})))).apply(this,arguments)}function w(e){if(wx.j("4Y6"),!e)return"";if(S(e.ProvinceName))return e.ProvinceName;var t=e.CityEntities&&e.CityEntities[0].CityName;if(!t)return"";if(S(t))return t;var o=t.substr(t.length-1,t.length);return"市"!=o&&"县"!=o&&"旗"!=o||(t=t.substr(0,t.length-1)),t}function S(e){if(wx.j("aAW"),!e)return!1;var t=l.TrainStationStore.get()||{};for(var o in t.cityMainList){var i,n=r(t.cityMainList[o]);try{for(n.s();!(i=n.n()).done;){var a=i.value;if(a&&a.cityName==e)return!0}}catch(e){n.e(e)}finally{n.f()}}return!1}function I(e){wx.j("ljU");var t=l.TrainStationStore.getAttr("historyCities")||[],o=s._.find(t,(function(t){return t.cityName==e.cityName})),r=t.indexOf(o);r>-1&&t.splice(r,1),t.unshift(e),t=t.slice(0,6),l.TrainStationStore.setAttr("historyCities",t)}function b(){wx.j("YHD");return new Promise((function(e){wx.j("ZUb"),c.default.showLoading();var t=l.TrainStationStore.getAttr("cityMainList_lastUpdateTime")||"";(0,d.TrainStationModel)({ChannelName:"ctrip.wx",LastUpdateTime:t},(function(t){(wx.j("yc1"),t&&t.LastUpdateTime&&l.TrainStationStore.setAttr("cityMainList_lastUpdateTime",t.LastUpdateTime),t.TrainStationsInfo)&&function(e){if(wx.j("qbE"),e.length){var t=[],o={};s._.each(e,(function(e){wx.j("lk3");var o={cityName:e.StationName,cityID:e.StationID,CtripCityName:e.CityName,py:e.PinYin,pyHead:e.PinYinHead,firstLetter:e.FirstLetter,CtripCityID:e.CtripCityID};t.push(o)})),t=s._.sortBy(t,"firstLetter"),s._.each(t,(function(e){wx.j("qul"),o[e.firstLetter]||(o[e.firstLetter]=[]),o[e.firstLetter].push({cityName:e.cityName,CtripCityName:e.CtripCityName,cityID:e.cityID,py:e.py,pyHead:e.pyHead,CtripCityID:e.CtripCityID})})),l.TrainStationStore.setAttr("cityMainList",o),h=!0}}(t.TrainStationsInfo);c.default.hideLoading(),e()}),(function(){}))}))}exports.getOfflineUnions=function(){wx.j("Djj");var e=null;return function(){return wx.j("Rju"),e?Promise.resolve(e):T({ConfigKey:"train_wx_offline_unions"}).then((function(t){return wx.j("LXp"),t.ConfigInfo&&t.ConfigInfo.Content&&(e=t.ConfigInfo.Content.split(",")),e})).catch((function(){return wx.j("0D5"),[]}))}}(),exports.getTrainSuccessRangeList=function(){if(wx.j("rXj"),p.shared.trainSuccessRangeList)return Promise.resolve();return T({ConfigKey:"CTrainGrabSucRateConfig"}).then((function(e){if(wx.j("Cy8"),e.ConfigInfo&&e.ConfigInfo.Content){var t=JSON.parse(e.ConfigInfo.Content);if(t.isOpen){var o=t.trainSuccessRangeList,r=void 0===o?[]:o;p.shared.trainSuccessRangeList=r}}})).catch((function(){}))},exports.handleGrabRate=function(e){if(wx.j("Ax8"),!e)return"23.1%";if(p.shared.trainSuccessRangeList){+e>1&&(e=+e/100);var t=p.shared.trainSuccessRangeList.find((function(t){return wx.j("4TI"),+e>=t.minValue&&+e<t.maxValue}));return t&&t.levelDesc?t.levelDesc:"23.1%"}return+e<1&&(e=(100*e).toFixed(1)),e+"%"},exports.getUserBindedPhoneNumber=function(){return wx.j("Lxw"),new Promise((function(e,t){wx.j("iJr"),s.cwx.user.getPhoneNumberByTicket((function(o,r,i,n){wx.j("7my"),0!=o&&(console.warn(i),t()),e(n),console.info("getPhoneNumberByTicket, phoneNumber:"+n+", resCode:"+o+", errMsg:"+i)}))}))},exports.ShareGrabModel=x.ShareGrabModel,exports.trainGrabForecastInfoPromise=c.default.promisifyModel(d.trainGrabForecastInfoModel),exports.RobTicketShareInfoModel=x.RobTicketShareInfoModel,exports.AccelerateGrabTicketRateModel=x.AccelerateGrabTicketRateModel,exports.CalculateAcceleratePackageModel=x.CalculateAcceleratePackageModel;var T=exports.ConfigInfoPromise=c.default.promisifyModel(d.ConfigInfoModel),A=(exports.GetGrabTicketSucRateInfoPromise=c.default.promisifyModel(d.GetGrabTicketSucRateInfoModel),exports.CouponListPromise=c.default.promisifyModel(d.CouponListModel),exports.setConfigSwitchAsyncPromise=x.setConfigSwitchAsync,exports.TrainListPromise=c.default.promisifyModel(d.TrainListModel),exports.GetPaySignPromise=x._GetPaySignPromise,exports.AcquireActivityCouponPromise=c.default.promisifyModel(d.AcquireActivityCouponModel),exports.GetCancelOrderRecommendInfoPromise=c.default.promisifyModel(d.GetCancelOrderRecommendInfoModel),exports.OrderCancelPromise=c.default.promisifyModel(d.OrderCancelModel),exports.PreHoldSeatResultPromise=c.default.promisifyModel(d.PreHoldSeatResultModel),exports.GetPrePayInfoForH5Promise=c.default.promisifyModel(d.getPrePayInfoForH5Model),exports.OrderDetailPromise=c.default.promisifyModel(d.OrderDetailModel),exports.GetRegister12306UserInfoPromise=c.default.promisifyModel(d.GetRegister12306UserInfoModel),exports.CheckAccountCanLogOutV2Promise=c.default.promisifyModel(d.CheckAccountCanLogOutV2Model),exports.ctripNewGuestStepPromise=c.default.promisifyModel(d.ctripNewGuestStepModel),exports.GetConfigInfoPromise=T,exports.GrabTicketApproachRecommendPromise=function(){return wx.j("S3Z"),c.default.promisifyModel(d.createModel.apply(void 0,arguments))}(d.modelList.GrabTicketApproachRecommend),exports.GetActivityCouponInfoPromise=c.default.promisifyModel(d.GetActivityCouponInfoModel),exports.AddOrderAccountInfoPromise=c.default.promisifyModel(d.AddOrderAccountInfoModel),exports.getConfigByKeysPromise=c.default.promisifyModel(d.getConfigByKeysModel)),j=(exports.getOrderHelpScenePromise=c.default.promisifyModel(d.getOrderHelpSceneModel),exports.qyUserWithWechatFriend=c.default.promisifyModel(d.qyUserWithWechatFriendModel),exports.bindUidOrderIdOnTrainAccountAssist=c.default.promisifyModel(d.bindUidOrderIdOnTrainAccountAssistModel),exports.getABTestVersionByCid=c.default.promisifyModel(d.getABTestVersionByCidModel),exports.getOrderIdByUnionId=c.default.promisifyModel(d.getOrderIdByUnionIdModel),exports.getHtmlConfigByKeys=c.default.promisifyModel(d.getHtmlConfigByKeysModel),exports.getVendorListInfoV5ModelPromise=c.default.promisifyModel(d.getVendorListInfoV5Model),exports.Sync12306OrderInfoPromise=c.default.promisifyModel(d.Sync12306OrderInfoModel),exports.GetStationInfoV2Promise=c.default.promisifyModel(d.GetStationInfoV2Model),exports.TrainListModelPromise=c.default.promisifyModel(d.TrainListModel),exports.getDirectListTopQuickPromise=c.default.promisifyModel(d.getDirectListTopQuickModel),exports.getTrainSearchConditionPromise=c.default.promisifyModel(d.getTrainSearchConditionModel),exports.getLossGiftDetail=c.default.promisifyModel(d.getLossGiftDetailModel),exports.receiveLossGift=c.default.promisifyModel(d.receiveLossGiftModel),exports.promotionSendCouponInfoPromise=c.default.promisifyModel(d.promotionSendCouponInfoModel),exports.sendEnterpriseWeChatMsg=c.default.promisifyModel(d.SendEnterpriseWeChatMsgModel),exports.getActivityWelfareInfo=c.default.promisifyModel(d.getActivityWelfareInfoModel),exports.receiveActivityWelfare=c.default.promisifyModel(d.receiveActivityWelfareModel),exports.getActivityCoupon=c.default.promisifyModel(d.getActivityCouponModel),exports.sendActivityCoupon=c.default.promisifyModel(d.sendActivityCouponModel),exports.getActivityWelfare=c.default.promisifyModel(d.getActivityWelfareModel),exports.sendActivityWelfare=c.default.promisifyModel(d.sendActivityWelfareModel),exports.ShareGrabPromise=c.default.promisifyModel(d.ShareGrabModel),exports.downloadFile=function(e){return wx.j("JaY"),new Promise((function(t,o){wx.j("I3G"),wx.downloadFile({url:e,success:function(e){wx.j("iK0"),200===e.statusCode&&(e.tempFilePath?t(e.tempFilePath):o(e))},fail:function(e){wx.j("hGb"),c.default.showToast(e.errMsg||"下载失败","none")}})}))}),G=exports.doSaveImageToAlbum=function(e,t,o){wx.j("kEX"),wx.saveImageToPhotosAlbum({filePath:e,success:function(){wx.j("XP2"),t&&t()},fail:function(e){wx.j("rv7"),console.log(e),o&&o()}})};exports.saveImageToAlbumHandle=function(e,t,o,r){wx.j("1V2"),wx.getSetting({success:function(i){wx.j("D7m"),i.authSetting["scope.writePhotosAlbum"]?j(e).then((function(e){wx.j("DXI"),G(e,t,o)})):wx.authorize({scope:"scope.writePhotosAlbum",success:function(){wx.j("Gn1"),j(e).then((function(e){wx.j("VZ2"),G(e,t,o)}))},fail:function(){wx.j("ywj"),c.default.showToast("请先授权相册权限","none"),r()}})},fail:function(e){wx.j("M1j"),c.default.showToast("授权失败","none"),console.log(e)}})},exports.login12306=function(e){var t=e.from,r=void 0===t?"":t,i=e.push,n=void 0===i?"":i,a=e.success,c=e.fail,d=e.scene,u=e.userName,p=void 0===u?"":u,m=e.refundPsgName,y=void 0===m?"":m,x=e.refundPassportNumber,g=void 0===x?"":x,C=e.pageId,P=void 0===C?"":C;wx.j("yjN");s.cwx.getCurrentPage().navigateTo({url:"/pages/train/webview/webview",data:{url:"".concat("https://m.ctrip.com/","webapp/train/activity/ctrip-train-12306/#/login?from=").concat(r,"&userName=").concat(p,"&refundPsgName=").concat(y,"&refundPassportNumber=").concat(g,"&push=").concat(n,"&source=").concat(d,"&pageId=").concat(P),bridgeIns:function(e){if(wx.j("Ub4"),console.log("TRN PROPS gotten",e.detail.data),e.detail.data){null==a||a(e.detail.data);var t=o(e.detail.data,1)[0],r=t.userName,i=void 0===r?"":r,n=t.displayName,d=void 0===n?"":n,u=t.loginPW,p=void 0===u?"":u;if(i&&p){var m={displayName:d,name:i};l.TrainBookStore.setAttr("bind12306",m),l.TrainBookStore.setAttr("auth",s.cwx.user.auth),(0,f.onLogin12306Success)({userName:i,displayName:d,loginPW:p})}}else null==c||c()},needLogin:!0}})};
},{isPage:false,isComponent:false,currentFile:'pages/train/common/common.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/train/common/components/NewCustomerRight/newcustomerMixin.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.newcustomerMixin=void 0;var t=require("../../../../../@babel/runtime/helpers/regeneratorRuntime");require("../../../../../@babel/runtime/helpers/Arrayincludes");var i=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../../../@babel/runtime/helpers/objectSpread2"),n=require("../../model"),s=e(require("../../util")),u=[7,15,20,21,18];function o(){return(o=i(t().mark((function e(i){var r;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.j("l64"),e.prev=1,e.next=4,s.default.promisifyModel(n.getActivityStautsInfoV2)(i);case 4:if(1===(r=e.sent).retCode){e.next=7;break}throw r;case 7:if(r.activityInfo&&3===r.activityInfo.activityType){e.next=9;break}throw r;case 9:return e.abrupt("return",r.activityInfo);case 12:return e.prev=12,e.t0=e.catch(1),console.log("新客信息失败嘞",e.t0),e.abrupt("return");case 16:case"end":return e.stop()}}),e,null,[[1,12]])})))).apply(this,arguments)}exports.newcustomerMixin={getNewCustomerRights:function(e,t){wx.j("lSQ");var i={Channel:"ctripwx",FromType:t};return u.includes(t)&&(i.newFlag=!0),new Promise((function(t,s){wx.j("AZR"),(0,n.NewCustomersRightsDetailModel)(i,(function(i){if(wx.j("sts"),1==i.RetCode&&i.RightList&&i.OriginPrice){var n=i.RightList,u=i.OriginPrice,o=i.Title,l=i.AbValue,a=i.JumpUrl,c=i.ButtonName,p=i.NewFlagAbValue,g=null===n?[]:n.filter((function(e){return 1===e.Type})),h=null===n?[]:n.filter((function(e){return 2===e.Type})),f=g.reduce((function(e,t){return e+t.Price}),0);return e&&e.setData&&("a"==l?e.setData({newCustomerRightInfo:{RightList:n,OriginPrice:u,Title:o,AbValue:l,JumpUrl:a,ButtonName:c,NewFlagAbValue:p,priceAmount:u,RightInfoType2:{list:h},RightInfoType1:{list:g,price:f}}}):e.setData({newCustomerRightInfo:{RightList:n.map((function(e){return r(r({},e),{},{desc1:e.Desc.split("|")[0],desc2:e.Desc.split("|")[1]})})),OriginPrice:u,Title:o,AbValue:l,JumpUrl:a,ButtonName:c,NewFlagAbValue:p,priceAmount:u,RightInfoType2:{list:h},RightInfoType1:{list:g,price:f}}})),t(i)}return s()}))}))},checkCanReceiveNewCustomerRight:function(){wx.j("Kzp");var e=s.default.getDeferred();return(0,n.IsCanReceiveNewCustomerRightsModel)({},(function(t){wx.j("wpT"),1==t.RetCode&&t.IsCanReceive?e.resolve():e.reject()})),e.promise},receiveNewCustomerRight:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:1,t=arguments.length>1?arguments[1]:void 0,i=arguments.length>2?arguments[2]:void 0;wx.j("F6l");var o=r({ChannelName:"ctripwx",FromType:e,RightType:t},i);return u.includes(e)&&(o.newFlag=!0),t||(o.newFlag=!0),s.default.promisifyModel(n.ReceiveNewCustomerRightsModel)(o)},trainGetNewGuestInfo:function(){return wx.j("GEv"),s.default.promisifyModel(n.TrainGetNewGuestInfoModel)({}).then((function(e){var t=e.IsNewGuest,i=e.RetCode;return wx.j("AbZ"),1===i&&t?Promise.resolve():Promise.reject()}))},getUserNewCustomerRight:function(e,t){return wx.j("vKI"),new Promise((function(i,r){wx.j("VYd");var s={FromType:t,Channel:"WX"};u.includes(t)&&(s={FromType:t,newFlag:!0,Channel:"WX"}),(0,n.UserNewCustomersRightsInfoModel)(s,(function(t){if(wx.j("N7s"),1!=t.RetCode)return r();var n=t.TopTips,s=t.RightList,u=t.Tiltle,o=t.TitleUrl,l=t.Content,a=t.IsHaveRights,c=t.OriginPrice,p=t.ExpireTimeDesc,g=t.RightType,h=t.JumpUrl,f=null===s?[]:s.filter((function(e){return 1===e.Type})),m=null===s?[]:s.filter((function(e){return 2===e.Type}));e.setData({TopTips:n,newCustomerRightInfo:{RightList:s,Tiltle:u,Content:l,IsHaveRights:a,OriginPrice:c,RightType:g,JumpUrl:h,hasReceived:!0,RightListType1:f,RightListType2:m},newGuestGiftInfo:{RightList:s,Tiltle:u,TitleUrl:o,Content:l,IsHaveRights:a,OriginPrice:c,ExpireTimeDesc:p,RightType:g,JumpUrl:h,hasReceived:!0,RightListType1:f,RightListType2:m}}),i(t.TopTips)}))}))},getUserNewCustomerRightOnly:function(e,t,i){return wx.j("F9E"),new Promise((function(r,s){wx.j("5Pn");var o={FromType:t,Channel:"WX"};u.includes(t)&&(o={FromType:t,newFlag:!0,Channel:"WX"}),(0,n.UserNewCustomersRightsInfoModel)(o,(function(t){if(wx.j("iY9"),1!=t.RetCode)return s();t.TopTips;var n=t.RightList,u=t.Tiltle,o=(t.TitleUrl,t.Content),l=t.IsHaveRights,a=t.OriginPrice,c=(t.ExpireTimeDesc,t.RightType),p=t.JumpUrl,g={};g[i]={RightList:n,Tiltle:u,Content:o,IsHaveRights:l,OriginPrice:a,RightType:c,JumpUrl:p,hasReceived:!0},e.setData(g),r(t.TopTips)}))}))},getListActivityStautsInfo:function(e){return o.apply(this,arguments)}};
},{isPage:false,isComponent:false,currentFile:'pages/train/common/components/NewCustomerRight/newcustomerMixin.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/train/common/components/StudentCard/studentcard.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=require("../../model"),r=e(require("../../util"));exports.default={data:{},methods:{getStudentRightsInfo:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:1,a=arguments.length>1?arguments[1]:void 0;wx.j("IdE");var d={ChannelName:"ctripwx",FromType:e},i=r.default.getDeferred();return(0,t.StudentCardInfoModel)(d,(function(e){if(wx.j("k3t"),1==e.RetCode){var t=e.IsCanReceive,r=e.IsReceived,d=e.ReceiveCardUrl,l=e.CardDetailUrl;a&&a.setData&&a.setData({studentCardInfo:{IsCanReceive:t,IsReceived:r,ReceiveCardUrl:d,CardDetailUrl:l}}),i.resolve()}else i.reject()})),i.promise},toStudentCardPage:function(e){wx.j("XJl");var t=e.currentTarget.dataset.url;r.default.jumpToUrl(t)}}};
},{isPage:false,isComponent:false,currentFile:'pages/train/common/components/StudentCard/studentcard.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/train/common/components/Subscribe/Subscribe.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default;require("../../../../../@babel/runtime/helpers/Arrayincludes"),require("../../../../../@babel/runtime/helpers/Arrayincludes"),Object.defineProperty(exports,"__esModule",{value:!0}),exports.subscribeMixin=void 0,require("../../../../../@babel/runtime/helpers/Arrayincludes");var r=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../../../@babel/runtime/helpers/objectSpread2"),i=require("../../model"),u=require("../../../../../cwx/cwx"),o=e(require("../../util")),s=function(e){return o.default.promisifyModel(i.SubscribeMessageTemplateModel)(e)},c=function(e){wx.j("DPW");var r=e.map((function(e){var r,t=e.ActivityCode,n=e.FromType;return r={ActivityCode:t,FromType:n},o.default.promisifyModel(i.QuerySubscribeMessageStatusModel)(r)}));return Promise.all(r).then((function(r){return r.map((function(r,t){var n=r.Status;return{id:e[t].id,Status:1===n}}))}))},a=function(e){var r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};wx.j("UZJ");var t=e.map((function(e){var t=e.id,i=e.ActivityCode,u=e.FromType;return s(n({TemplateIDList:[t],ActivityCode:i,FromType:u},r))}));return Promise.all(t)};exports.subscribeMixin={checkSubscribeStatus:function(e){return c(e).then((function(r){return wx.j("rnQ"),e.map((function(e){wx.j("bvm");var t=e.id,i=r.find((function(e){return e.id===t})).Status;return n(n({},e),{},{status:i})}))})).catch((function(e){return wx.j("4Qk"),o.default.showToast("订阅失败，请稍后再试","none"),console.log("火车票订阅状态接口失败",e),null}))},requestSubscribe:function(e,r){wx.j("b7H");var t=e.filter((function(e){return!e.status})),n=t.map((function(e){return e.id}));return console.log("传入模板",n,e),new Promise((function(i,s){if(wx.j("j3P"),!n.length)return i({});u.cwx.mkt.subscribeMsg(n,(function(u){var c,l=u.errMsg,f=u.templateSubscribeStateInfos;if(wx.j("dqC"),l)return console.log("用户取消订阅"),i({errMsg:l});var d=null==f||null===(c=f.filter((function(e){return e.subscribeState})))||void 0===c?void 0:c.map((function(r){var t=r.templateId;return e.find((function(e){return e.id===t}))})),b=(d=d.length?d:t).map((function(e){return e.id})),p=o.default.getArrDiff(n,b);console.log("订阅与没订阅的模板id",b,p),a(d,r).then((function(){wx.j("GKL"),o.default.showToast("订阅成功","none"),i({subIds:b,unSubIds:p})})).catch((function(e){wx.j("i6E"),console.log("火车票订阅失败",e),o.default.showToast("订阅失败，请稍后重试","none"),s(e)}))}),(function(e){var r;if(wx.j("aO1"),console.log("市场订阅失败",e),null!=e&&null!==(r=e.errMsg)&&void 0!==r&&r.includes("TAP gesture"))return s(e);o.default.showToast("订阅失败，请稍后重试","none"),s(e)}))}))},getNotLongSubIds:function(){var e=arguments;return t(r().mark((function t(){var n;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return n=e.length>0&&void 0!==e[0]?e[0]:[],wx.j("KYu"),r.abrupt("return",new Promise((function(e,r){wx.j("3XK"),wx.getSetting({withSubscriptions:!0,success:function(r){wx.j("eRr"),console.log(r.subscriptionsSetting,"subscriptionsSetting");var t=r.subscriptionsSetting;if(null!=t&&t.mainSwitch){var i=Object.keys(t.itemSettings||{});e(n.filter((function(e){return!i.includes(e)})))}else e([])},fail:function(){wx.j("Ict"),e([])}})})));case 3:case"end":return r.stop()}}),t)})))()}};
},{isPage:false,isComponent:false,currentFile:'pages/train/common/components/Subscribe/Subscribe.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/train/common/components/buMap/buMap.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.buMapMixin=void 0,exports.getBuList=n,exports.goBu=s,exports.goCHome=a;var r=e(require("../../../../../cwx/cwx")),t=require("../../common"),o=e(require("../../util")),u=require("../../trainConfig"),i={};function n(e){return wx.j("wBl"),u.shared.isCtripApp?i[e]?Promise.resolve(i[e]):(0,t.getConfigInfoJSON)(e).then((function(r){return wx.j("UXp"),i[e]=r,r})):Promise.resolve()}function s(e){if(wx.j("RNg"),"/pages/home/homepage"==e)return o.default.reLaunchCHome();r.default.navigateTo({url:e})}function a(e){return wx.j("eS7"),o.default.reLaunchCHome(e)}exports.buMapMixin={methods:{getBuList:n,goBu:s,goCHome:a}};
},{isPage:false,isComponent:false,currentFile:'pages/train/common/components/buMap/buMap.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/train/common/components/passengerInfoBox/passengerInfoBox.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../../../@babel/runtime/helpers/interopRequireWildcard").default;require("../../../../../@babel/runtime/helpers/Arrayincludes"),Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0,require("../../../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../../../@babel/runtime/helpers/defineProperty"),s=require("../../../../../cwx/cwx"),n=e(require("../../util")),i=a(require("../../cDate")),r=n.default.cardTypesByName;exports.default={data:{passengerInfoBoxData:{showPsgType:"",cardTypeText:"二代身份证",nationalityName:"中国",showEditPop:!1,addPassenger:{PassengerType:1,IdentityType:1,IdentityNo:"",CNName:"",ENFirstName:"",ENLastName:"",PassengerID:0,isChild:0,IsENName:!1,Birthday:"",IdentityLimitDate:"",CheckStatus:"",CheckStatusName:"",Nationality:"CN"},passengerEditStatus:{isNeedNameWarn:!1,isNeedIdWarn:!1,isNeedBirthWarn:!1,isShowBirthWarn:!1,isNeedLastNameWarn:!1,isNeedFirstNameWarn:!1,isNeedLimitDateWarn:!1,isNeedNationalityWarn:!1,nameWarn:"",idWarn:"",enNameWarn:"",birthWarn:"请选择出生日期",limitDateWarn:"",nationalityWarn:"请选择国籍"},statuesMap:{1:{validate:{name:!1,idcard:!1}},2:{validate:{name:!1,idcard:!1,birthday:!1,limitDate:!1,nationality:!1},firstName:!1,lastName:!1},7:{validate:{name:!1,idcard:!1,birthday:!1,limitDate:!1},firstName:!1,lastName:!1},8:{validate:{name:!1,idcard:!1,birthday:!1,limitDate:!1},firstName:!1,lastName:!1},28:{validate:{name:!1,idcard:!1,limitDate:!1,birthday:!1,nationality:!1},firstName:!1,lastName:!1},32:{validate:{name:!1,idcard:!1},firstName:!1,lastName:!1}},todayString:"",curPasgIndex:0,pasgTypes:[{name:"成人票",type:1},{name:"学生票",type:3},{name:"儿童票",type:2}]},isNewValidHKMacao:!1,isIOS:n.default.isIOS()<0,isClickedNum:!1},methods:{toPassportInfo:function(){wx.j("Kdk"),this.navigateTo({url:"../webview/webview",data:{url:"https://pages.ctrip.com/ztrip/document/passport-info.html?__ares_maxage=3m"}})},getTodayString:function(){wx.j("6FY");var a=(new Date).toISOString().slice(0,10);this.setData(t({},"passengerInfoBoxData.todayString",a))},updateStatue:function(a,e,t){wx.j("LLF"),this.data.passengerInfoBoxData.statuesMap[a].validate[e]=t},setStatusFalse:function(){wx.j("lT3"),n.default.setObjAttrFalse(this.data.passengerInfoBoxData.statuesMap)},inputPsgName:function(a){if(wx.j("R7b"),this.setData({"passengerInfoBoxData.addPassenger.CNName":a.detail.value}),this.checkPsgName(a)){var e,t=this.data.passengerInfoBoxData.addPassenger.IdentityType,s=this.checkValidate(null===(e=this.data.passengerInfoBoxData.statuesMap[t])||void 0===e?void 0:e.validate);"function"==typeof this.checkBlurStatus&&!this.data.passengerInfoBoxData.showEditPop&&this.checkBlurStatus(s)}},checkPsgName:function(a){var e=this;wx.j("PJj");var t,s=a?a.detail.value:this.data.passengerInfoBoxData.addPassenger.CNName;if(this.checkCName()){console.log("姓名验证成功"),this.setData({"passengerInfoBoxData.passengerEditStatus.isNeedNameWarn":!1});var n=this.data.passengerInfoBoxData.addPassenger.IdentityType;return this.updateStatue(n,"name",!0),!0}console.log("姓名验证失败"),t=s?"姓名首字必须用汉字，第二字起可用拼音，且一旦用拼音则后续都须使用拼音":"请填写姓名",setTimeout((function(){wx.j("RfO"),e.setData({"passengerInfoBoxData.passengerEditStatus.nameWarn":t,"passengerInfoBoxData.passengerEditStatus.isNeedNameWarn":!0})}),this.data.isIOS?500:100);var i=this.data.passengerInfoBoxData.addPassenger.IdentityType;this.updateStatue(i,"name",!1)},checkInputStatus:function(){var a;wx.j("ioz");var e=this.data.passengerInfoBoxData,t=void 0===e?{}:e,s=t.addPassenger,i=s.IdentityType,r=s.MobilePhone,d=s.Email,o=s.Nationality,g=s.ENFirstName,p=s.ENLastName;if("二代身份证"===t.cardTypeText||"外国人永久居留身份证"===t.cardTypeText||"港澳台居民居住证"===t.cardTypeText||"护照"===t.cardTypeText&&"CN"===o){if(this.setData({"passengerInfoBoxData.addPassenger.Email":""}),!n.default.isMobile(r))return n.default.showToast("请输入乘客本人11位手机号","none");if(!("外国人永久居留身份证"!==t.cardTypeText||n.default.isValidENName(g)&&n.default.isValidENName(p)))return n.default.showToast("请输入乘客姓（英文）/名（中文）","none")}else{if(!r&&!d)return n.default.showToast("请输入11位手机号码或电子邮箱","none");if(r&&!n.default.isMobile(r))return n.default.showToast("请输入乘客本人11位手机号","none");if(d&&!(0,n.isValidCardEmail)(d))return n.default.showToast("请输入正确的邮箱","none")}return this.checkValidate(null===(a=this.data.passengerInfoBoxData.statuesMap[i])||void 0===a?void 0:a.validate)},updateInputStatus:function(){var a;wx.j("lwg");var e=this.data.passengerInfoBoxData.addPassenger.IdentityType;0==e&&(e=1,this.setData({"passengerInfoBoxData.addPassenger.IdentityType":e}));var t=(null===(a=this.data.passengerInfoBoxData.statuesMap[e])||void 0===a?void 0:a.validate)||{},s=this.data.passengerInfoBoxData.addPassenger;if(t.hasOwnProperty("name"))if(this.data.passengerInfoBoxData.addPassenger.fromWechatInfo){var n=r[this.data.passengerInfoBoxData.cardTypeText];this.updateStatue(n,"name",!0)}else s.IsENName?(this.checkPsgFirstName(),this.checkPsgLastName()):this.checkPsgName();if(t.hasOwnProperty("idcard"))if(this.data.passengerInfoBoxData.addPassenger.fromWechatInfo){var i=r[this.data.passengerInfoBoxData.cardTypeText];this.updateStatue(i,"idcard",!0)}else this.checkPsgCardNum();t.hasOwnProperty("birthday")&&this.checkBirthChange(),t.hasOwnProperty("nationality")&&this.checkNationality(),t.hasOwnProperty("limitDate")&&this.checkIdentityLimitDate()},inputPsgCardNumHandler:function(a){wx.j("jxX"),this.setData({"passengerInfoBoxData.addPassenger.IdentityNo":!!a&&a.detail&&a.detail.value||""});var e=!!a&&a.detail&&a.detail.value||"";/^(HA|MA){1}\S*/.test(e)?this.setData(t({},"isNewValidHKMacao",!0)):this.setData(t({},"isNewValidHKMacao",!1))},inputPsgCardNum:function(a){if(wx.j("Tub"),this.setData({"passengerInfoBoxData.addPassenger.IdentityType":r[this.data.passengerInfoBoxData.cardTypeText]}),this.checkPsgCardNum(a)){var e,t=this.data.passengerInfoBoxData.addPassenger.IdentityType,s=this.checkValidate(null===(e=this.data.passengerInfoBoxData.statuesMap[t])||void 0===e?void 0:e.validate);"function"==typeof this.checkBlurStatus&&!this.data.passengerInfoBoxData.showEditPop&&this.checkBlurStatus(s)}},inputMobileHandler:function(a){wx.j("xf4"),this.setData({"passengerInfoBoxData.addPassenger.MobilePhone":!!a&&a.detail&&a.detail.value||""})},inputEmailHandler:function(a){wx.j("ALN"),this.setData({"passengerInfoBoxData.addPassenger.Email":!!a&&a.detail&&a.detail.value||""})},checkPsgCardNum:function(){if(wx.j("YHR"),this.checkIdCard()){console.log("证件信息验证成功");var a=r[this.data.passengerInfoBoxData.cardTypeText];return this.updateStatue(a,"idcard",!0),!0}console.log("证件信息验证失败");var e=r[this.data.passengerInfoBoxData.cardTypeText];this.updateStatue(e,"idcard",!1)},inputPsgFirstName:function(a){if(wx.j("XJ2"),this.setData({"passengerInfoBoxData.addPassenger.ENFirstName":a.detail.value}),this.checkPsgFirstName(a)){var e,t=this.data.passengerInfoBoxData.addPassenger.IdentityType,s=this.checkValidate(null===(e=this.data.passengerInfoBoxData.statuesMap[t])||void 0===e?void 0:e.validate);"function"==typeof this.checkBlurStatus&&!this.data.passengerInfoBoxData.showEditPop&&this.checkBlurStatus(s)}},checkPsgFirstName:function(){wx.j("u7b");var a=this.data.passengerInfoBoxData.addPassenger.IdentityType;return/^[A-Za-z .·]+$/.test(this.data.passengerInfoBoxData.addPassenger.ENFirstName)?(console.log("FirstName验证成功"),this.setData({"passengerInfoBoxData.passengerEditStatus.isNeedFirstNameWarn":!1}),this.data.passengerInfoBoxData.statuesMap[a].firstName=!0,this.updateStatue(a,"name",!!this.data.passengerInfoBoxData.statuesMap[a].lastName),!0):(console.log("FirstName验证失败"),this.setData({"passengerInfoBoxData.passengerEditStatus.isNeedFirstNameWarn":!0,"passengerInfoBoxData.passengerEditStatus.enNameWarn":"请填写正确的姓名"}),void(this.data.passengerInfoBoxData.statuesMap[a].firstName=!1))},inputPsgLastName:function(a){if(wx.j("Lvg"),this.setData({"passengerInfoBoxData.addPassenger.ENLastName":a.detail.value}),this.checkPsgLastName()){var e,t=this.data.passengerInfoBoxData.addPassenger.IdentityType,s=this.checkValidate(null===(e=this.data.passengerInfoBoxData.statuesMap[t])||void 0===e?void 0:e.validate);"function"==typeof this.checkBlurStatus&&!this.data.passengerInfoBoxData.showEditPop&&this.checkBlurStatus(s)}},checkPsgLastName:function(){var a=this;wx.j("MAu");var e=this.data.passengerInfoBoxData.addPassenger.IdentityType;return/^[A-Za-z .·]+$/.test(this.data.passengerInfoBoxData.addPassenger.ENLastName)?(console.log("LastName验证成功"),this.setData({"passengerInfoBoxData.passengerEditStatus.isNeedLastNameWarn":!1}),this.data.passengerInfoBoxData.statuesMap[e].lastName=!0,this.updateStatue(e,"name",!!this.data.passengerInfoBoxData.statuesMap[e].firstName),!0):(console.log("LastName验证失败"),setTimeout((function(){wx.j("Qyc"),a.setData({"passengerInfoBoxData.passengerEditStatus.isNeedLastNameWarn":!0,"passengerInfoBoxData.passengerEditStatus.enNameWarn":"请填写正确的姓名"})}),this.data.isIOS?500:100),this.data.passengerInfoBoxData.statuesMap[e].lastName=!1,!1)},birthChange:function(a){wx.j("wOR");var e=a.detail.value;if(this.setData({"passengerInfoBoxData.addPassenger.Birthday":e}),this.checkBirthChange(a)){var t,s=this.data.passengerInfoBoxData.addPassenger.IdentityType,n=this.checkValidate(null===(t=this.data.passengerInfoBoxData.statuesMap[s])||void 0===t?void 0:t.validate);return"function"==typeof this.checkBlurStatus&&!this.data.passengerInfoBoxData.showEditPop&&this.checkBlurStatus(n),n}},limitDateChange:function(a){wx.j("5IP");var e=a.detail.value;this.setData({"passengerInfoBoxData.addPassenger.IdentityLimitDate":e}),this.checkIdentityLimitDate()},checkBirthChange:function(){if(wx.j("njo"),this.checkBirth(),this.checkBirth()){var a=this.data.passengerInfoBoxData.addPassenger.IdentityType;return this.updateStatue(a,"birthday",!0),!0}var e=this.data.passengerInfoBoxData.addPassenger.IdentityType;return this.updateStatue(e,"birthday",!1),!1},checkCName:function(){wx.j("HKA");var a=this.data.passengerInfoBoxData.addPassenger.CNName;return!!a&&!!n.default.isValidChineseName(a)},checkValidate:function(){var a=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};wx.j("mtM");var e=Object.keys(a),t=e.every((function(e){return wx.j("mHK"),console.log(e+": ",a[e]),a[e]}));if(!t){var s=!1,n=!0;e.forEach((function(e){wx.j("ju3"),"birthday"===e?!a[e]&&(s=!0):n=n&&a[e]})),s&&n&&this.setData({"passengerInfoBoxData.passengerEditStatus.isNeedBirthWarn":!0,"passengerInfoBoxData.passengerEditStatus.birthWarn":"请确认您的出生日期"})}return console.log("当前乘客输入是否全部通过验证: "+t),t},checkNumberNeedRest:function(){wx.j("LkS");var a=this.data.passengerInfoBoxData.addPassenger.showNo;!!a&&a.indexOf("*")>-1&&this.setData({"passengerInfoBoxData.addPassenger.showNo":"","passengerInfoBoxData.addPassenger.IdentityNo":"","passengerInfoBoxData.addPassenger.fromWechatInfo":!1,isClickedNum:!0})},checkMobileNumberNeedRest:function(){wx.j("4sa");var a=this.data.passengerInfoBoxData.addPassenger.showMobile;!!a&&a.indexOf("*")>-1&&this.setData({"passengerInfoBoxData.addPassenger.showMobile":"","passengerInfoBoxData.addPassenger.MobilePhone":""})},checkEmailNeedRest:function(){wx.j("WHj"),this.setData({"passengerInfoBoxData.addPassenger.Email":""})},checkIdCard:function(){wx.j("rEx");var a=this.data.passengerInfoBoxData.addPassenger,e=a.IdentityType,t=a.noDataType,s=a.IdentityNo;if(!s)return this.setData({"passengerInfoBoxData.passengerEditStatus.isNeedIdWarn":!0,"passengerInfoBoxData.passengerEditStatus.idWarn":"请填写证件号码"}),!1;if(1!=t||this.data.isClickedNum){if(1==e){if(!(0,n.isValidCardNum)(s))return this.setData({"passengerInfoBoxData.passengerEditStatus.isNeedIdWarn":!0,"passengerInfoBoxData.passengerEditStatus.idWarn":"请填写正确的身份证号码"}),!1;this.setData({"passengerInfoBoxData.passengerEditStatus.isNeedIdWarn":!1})}else if(2==e){if(!(0,n.isValidPassport)(s))return this.setData({"passengerInfoBoxData.passengerEditStatus.isNeedIdWarn":!0,"passengerInfoBoxData.passengerEditStatus.idWarn":"请填写正确的护照"}),!1;this.setData({"passengerInfoBoxData.passengerEditStatus.isNeedIdWarn":!1})}else if(7==e){if(!(0,n.isValidHKMacao)(s))return this.setData({"passengerInfoBoxData.passengerEditStatus.isNeedIdWarn":!0,"passengerInfoBoxData.passengerEditStatus.idWarn":"请填写正确的回乡证号码"}),!1;this.setData({"passengerInfoBoxData.passengerEditStatus.isNeedIdWarn":!1})}else if(8==e){if(!(0,n.isValidTaiwan)(s))return this.setData({"passengerInfoBoxData.passengerEditStatus.isNeedIdWarn":!0,"passengerInfoBoxData.passengerEditStatus.idWarn":"请填写正确的台胞证号码"}),!1;this.setData({"passengerInfoBoxData.passengerEditStatus.isNeedIdWarn":!1})}else if(28==e){if(!(0,n.isValidFPCResidencePermit)(s))return this.setData({"passengerInfoBoxData.passengerEditStatus.isNeedIdWarn":!0,"passengerInfoBoxData.passengerEditStatus.idWarn":"请填写正确的外国人永久居留身份证号码"}),!1;this.setData({"passengerInfoBoxData.passengerEditStatus.isNeedIdWarn":!1})}else if(32==e){if(!(0,n.isValidGATResidencePermit)(s))return this.setData({"passengerInfoBoxData.passengerEditStatus.isNeedIdWarn":!0,"passengerInfoBoxData.passengerEditStatus.idWarn":"请填写正确港澳台居民居住证"}),!1;this.setData({"passengerInfoBoxData.passengerEditStatus.isNeedIdWarn":!1})}}else;return!0},checkNationality:function(){wx.j("i6u");var a=this.data.passengerInfoBoxData.addPassenger.Nationality,e=this.data.passengerInfoBoxData.addPassenger.IdentityType;a?(this.setData({"passengerInfoBoxData.passengerEditStatus.isNeedNationalityWarn":!1}),this.updateStatue(e,"nationality",!0)):this.setData({"passengerInfoBoxData.passengerEditStatus.isNeedNationalityWarn":!0})},checkIdentityLimitDate:function(){wx.j("Zxg");var a=this.data.passengerInfoBoxData.addPassenger.IdentityLimitDate,e=this.data.passengerInfoBoxData.addPassenger.IdentityType;a?7!==e&&i.default.parse(a).getTime()<new Date((new Date).setHours(0,0,0,0)).getTime()?this.setData({"passengerInfoBoxData.passengerEditStatus.isNeedLimitDateWarn":!0,"passengerInfoBoxData.passengerEditStatus.limitDateWarn":"证件已过有效期"}):(this.setData({"passengerInfoBoxData.passengerEditStatus.isNeedLimitDateWarn":!1}),this.updateStatue(e,"limitDate",!0)):this.setData({"passengerInfoBoxData.passengerEditStatus.isNeedLimitDateWarn":!0,"passengerInfoBoxData.passengerEditStatus.limitDateWarn":"请填写有效期限"})},checkBirth:function(){wx.j("a3G");var a=this.data.passengerInfoBoxData.addPassenger.Birthday;return a?(this.setData({"passengerInfoBoxData.passengerEditStatus.isNeedBirthWarn":!1}),i.default.parse(a).getTime()>(new i.default).getTime()?(this.setData({"passengerInfoBoxData.passengerEditStatus.isNeedBirthWarn":!0,"passengerInfoBoxData.passengerEditStatus.birthWarn":"请选择正确的出生日期"}),!1):(this.setData({"passengerInfoBoxData.passengerEditStatus.isNeedBirthWarn":!1}),!0)):(this.setData({"passengerInfoBoxData.passengerEditStatus.isNeedBirthWarn":!0,"passengerInfoBoxData.passengerEditStatus.birthWarn":"请选择出生日期"}),!1)},showCardType:function(){var a=this;wx.j("3MG");var e=s._.values(n.default.cardTypes);wx.showActionSheet({itemList:e,success:function(s){wx.j("uPu");var n=e[s.tapIndex],i=r[n];if(n&&i){var d=!1;"护照"===n&&""===a.data.passengerInfoBoxData.addPassenger.CNName||["回乡证","台胞证"].indexOf(n)>-1&&!a.hasENName()||"外国人永久居留身份证"===n&&(d=!0,"CN"==a.data.passengerInfoBoxData.addPassenger.Nationality&&a.setData({"passengerInfoBoxData.addPassenger.Nationality":"","passengerInfoBoxData.nationalityName":"","passengerInfoBoxData.passengerEditStatus.isNeedNationalityWarn":!0})),["外国人永久居留身份证","台胞证"].includes(n)&&a.getTodayString(),"回乡证"===n&&a.setData(t({},"passengerInfoBoxData.todayString","")),a.setStatusFalse(),console.log("切换证件类型后statuesMap: "),console.log(a.data.passengerInfoBoxData.statuesMap),a.setData({"passengerInfoBoxData.passengerEditStatus.isNeedIdWarn":!1,"passengerInfoBoxData.passengerEditStatus.isNeedNameWarn":!1,"passengerInfoBoxData.passengerEditStatus.isNeedBirthWarn":!1,"passengerInfoBoxData.passengerEditStatus.isShowBirthWarn":!1,"passengerInfoBoxData.passengerEditStatus.isNeedFirstNameWarn":!1,"passengerInfoBoxData.passengerEditStatus.isNeedLastNameWarn":!1,"passengerInfoBoxData.passengerEditStatus.isNeedLimitDateWarn":!1,"passengerInfoBoxData.cardTypeText":n,"passengerInfoBoxData.addPassenger.CNName":"","passengerInfoBoxData.addPassenger.ENFirstName":"","passengerInfoBoxData.addPassenger.ENLastName":"","passengerInfoBoxData.addPassenger.IdentityNo":"","passengerInfoBoxData.addPassenger.showNo":"","passengerInfoBoxData.addPassenger.IsENName":d,"passengerInfoBoxData.addPassenger.IsSelf":!1,"passengerInfoBoxData.addPassenger.CheckStatus":"","passengerInfoBoxData.addPassenger.CheckStatusName":"","passengerInfoBoxData.addPassenger.IdentityType":i,"passengerInfoBoxData.addPassenger.IdentityLimitDate":"",isNewValidHKMacao:!1}),a.data.passengerInfoBoxData.addPassenger.PassengerID||a.setData({"passengerInfoBoxData.addPassenger.PassengerID":0})}}})},tapToSelectNation:function(){var a=this;wx.j("GsA"),n.default.openNationality({},(function(e){wx.j("3IM"),28!=a.data.passengerInfoBoxData.addPassenger.IdentityType||"CN"!=e.code?(a.setData({"passengerInfoBoxData.nationalityName":e.cityName,"passengerInfoBoxData.addPassenger.Nationality":e.code,"passengerInfoBoxData.passengerEditStatus.isNeedNationalityWarn":!1}),"CN"===e.code&&a.setData({"passengerInfoBoxData.addPassenger.IsENName":!1})):n.default.showToast("请选择非中国国家","none")}))},selectPasType:function(a){wx.j("izo");var e=a.currentTarget.dataset.index;this.setData(t({},"passengerInfoBoxData.curPasgIndex",e)),this.resetPsgType(this.data.passengerInfoBoxData.pasgTypes[e].type)},selectPasTypeForInvite:function(){var a=this;wx.j("q0j"),wx.showActionSheet({itemList:["成人票","学生票","儿童票"],success:function(e){wx.j("F6n"),console.log(e.tapIndex),a.setData(t({},"passengerInfoBoxData.curPasgIndex",e.tapIndex)),a.resetPsgType(a.data.passengerInfoBoxData.pasgTypes[e.tapIndex].type)}})},resetPsgType:function(a){var e,t;wx.j("zgl");var s=r[this.data.passengerInfoBoxData.cardTypeText],n=this.data.passengerInfoBoxData.addPassenger.IdentityType;if(s!==n){var i=this.data.passengerInfoBoxData.statuesMap[s],d=this.data.passengerInfoBoxData.statuesMap[n];void 0!==i.firstName&&void 0!==d.firstName&&(i.firstName=d.firstName),void 0!==i.lastName&&void 0!==d.lastName&&(i.lastName=d.lastName),d.firstName&&d.lastName&&void 0===i.firstName?i.validate.name=!1:i.validate.name=d.validate.name,void 0!==i.validate.birthday&&void 0!==d.validate.birthday&&(i.validate.birthday=d.validate.birthday)}this.setData({"passengerInfoBoxData.addPassenger.IdentityType":s,"passengerInfoBoxData.addPassenger.IsSelf":!1,"passengerInfoBoxData.addPassenger.CheckStatus":"","passengerInfoBoxData.addPassenger.CheckStatusName":"","passengerInfoBoxData.addPassenger.isChild":2==a,"passengerInfoBoxData.addPassenger.PassengerType":a}),void 0!==(null===(e=this.data.passengerInfoBoxData.statuesMap[s])||void 0===e||null===(t=e.validate)||void 0===t?void 0:t.birthday)&&this.checkValidate(this.data.passengerInfoBoxData.statuesMap[s].validate)},hasENName:function(){return wx.j("5uA"),this.data.passengerInfoBoxData.addPassenger.ENLastName||this.data.passengerInfoBoxData.addPassenger.ENFirstName},switchLanguage:function(){wx.j("F54"),this.changeNameFlag(),this.setData({"passengerInfoBoxData.passengerEditStatus.isNeedIdWarn":!1,"passengerInfoBoxData.passengerEditStatus.isNeedNameWarn":!1,"passengerInfoBoxData.passengerEditStatus.isNeedBirthWarn":!1,"passengerInfoBoxData.passengerEditStatus.isShowBirthWarn":!1,"passengerInfoBoxData.passengerEditStatus.isNeedFirstNameWarn":!1,"passengerInfoBoxData.passengerEditStatus.isNeedLastNameWarn":!1,"passengerInfoBoxData.passengerEditStatus.isNeedLimitDateWarn":!1,"passengerInfoBoxData.addPassenger.IsENName":!this.data.passengerInfoBoxData.addPassenger.IsENName})},changeNameFlag:function(){wx.j("vuc");var a=this.data.passengerInfoBoxData.addPassenger.IdentityType;this.updateStatue(a,"name",!1),this.data.passengerInfoBoxData.statuesMap[a].lastName=!1,this.data.passengerInfoBoxData.statuesMap[a].firstName=!1}}};
},{isPage:false,isComponent:false,currentFile:'pages/train/common/components/passengerInfoBox/passengerInfoBox.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/train/common/components/robCouponPop/robCouponPop.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;require("../../../../../cwx/cwx"),exports.default={data:{},methods:{onClickGoToTaskPage:function(){},onClickHideTaskPop:function(){},setTaskNavigateCountDown:function(e){}}};
},{isPage:false,isComponent:false,currentFile:'pages/train/common/components/robCouponPop/robCouponPop.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/train/common/components/unlimitQRCode/unlimitQRCode.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.unlimitQRCode=void 0;var e=require("../../../../../cwx/cwx.js");exports.unlimitQRCode={data:{},onLoad:function(e){var t=e.scene?decodeURIComponent(e.scene):"";this.ubtTrace(101070,{scene:t}),console.log("unlimitQRCode",t),t&&this.getSceneConfig(t)},getSceneConfig:function(t){wx.j("ED2");var r,o=this,i=new Date;r={appid:e.cwx.appId,scene:t,path:this.route,exInfo:null},this.ubtTrace(101069,{request:r,requestTime:i}),e.cwx.request({url:"/restapi/soa2/12673/exchangeAppPath",method:"POST",data:r,success:function(e){wx.j("SwN"),e&&e.data&&e.data.ResponseStatus&&"Success"==e.data.ResponseStatus.Ack?(console.log("errorCode",e.data.errcode),0==Number(e.data.errcode)?(console.log("unlimitQRCode",e.data.fullpath),o.goTargetUrl(e.data.fullpath)):(o.ubtTrace(101100,{timeDuration:new Date-i+"ms",errcode:e.data.errcode,errmsg:e.data.errmsg}),o.goHome())):(o.ubtTrace(101064,{timeDuration:new Date-i+"ms",response:JSON.stringify(e||"")}),o.goHome())},fail:function(e){wx.j("Q1Y"),console.log("unlimitQRCode",e),o.ubtTrace(101065,{timeDuration:new Date-i+"ms",response:"错误信息："+e}),o.goHome()}})},goTargetUrl:function(t){wx.j("ho2");var r=this;if(-1!==t.indexOf("pages/home/homepage")||-1!==t.indexOf("pages/myctrip/list/list")||-1!==t.indexOf("pages/myctrip/tablist/tabAllList")){var o=decodeURIComponent(t);e.cwx.mkt.setUnion({allianceid:this.getUrlQuery(o,"allianceid")||"",sid:this.getUrlQuery(o,"sid")||"",ouid:this.getUrlQuery(o,"ouid")||"",sourceid:this.getUrlQuery(o,"sourceid")||""}),e.cwx.reLaunch({url:"/"+t.trim()})}else t?("/"===t[0]&&(t=t.slice(1)),e.cwx.redirectTo({url:"/"+t.trim(),fail:function(e){wx.j("z5D"),r.ubtTrace(101066,{targetUrl:t,errmsg:"错误信息："+(e.errMsg||e)}),r.goHome()}})):(r.ubtTrace(101067,{targetUrl:"目标页为空"}),r.goHome())},goHome:function(){wx.j("8Bw"),e.cwx.switchTab({url:"/pages/home/homepage"})},getUrlQuery:function(e,t){wx.j("oDv");var r=e.split("?");if(!(r.length<2)){var o=r[1];if(o)for(var i=o.split("&"),a=0;a<i.length;a++){var s=i[a].split("=");if(s[0]===t)return s[1]}}}};
},{isPage:false,isComponent:false,currentFile:'pages/train/common/components/unlimitQRCode/unlimitQRCode.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/train/common/globalListener.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.globalListenerInit=function(){wx.j("tDq");try{e.cwx.onError((function(r){wx.j("Xdn");try{var o=e.cwx.getCurrentPage();if(!o.route.includes("train"))return;o.ubtDevTrace("trn_mini_error",{err:r,vm:JSON.stringify(o.data)}),(0,t.recordErrorLogModel)({message:r.substring(0,1e3),url:o.route,source:o.route,channel:n.shared.channel},(function(){}))}catch(r){console.error(r)}})),e.cwx.onUnhandledRejection((function(r){wx.j("qI4");try{var o=e.cwx.getCurrentPage();if(!o.route.includes("train"))return;if("hideLoading:fail:toast can't be found"===r.reason.errMsg)return;o.ubtDevTrace("trn_mini_error",{err:r.reason.stack,vm:JSON.stringify(o.data)}),(0,t.recordErrorLogModel)({message:r.reason.stack.substring(0,1e3),url:o.route,source:o.route,channel:n.shared.channel},(function(){}))}catch(r){console.error(r)}})),e.cwx.onUserCaptureScreen((function(){wx.j("Kde");var r=e.cwx.getCurrentPage();r.route.includes("grab/grab")?o.default.ubtTrace("c_trn_c_10650037939",{bizKey:"shareScreenshotClick"}):r.route.includes("ordinary/ordinary")&&o.default.ubtTrace("c_trn_c_10650037941",{bizKey:"shareScreenshotClick"})}))}catch(r){console.error(r)}};var e=require("../../../cwx/cwx"),t=require("./model"),n=require("./trainConfig"),o=r(require("./util"));
},{isPage:false,isComponent:false,currentFile:'pages/train/common/globalListener.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/train/common/model.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.RecommendRescheduleGrabTicketModel=exports.ReceiveXgwhPackageModel=exports.ReceiveRedBookActivityReward=exports.ReceiveNewCustomerRightsModel=exports.ReceiveExternalTaskReward=exports.ReceiveExternalTask=exports.RecallPackageDetailModel=exports.QuerySubscribeMessageStatusModel=exports.PushUserSharePassengerInfoModel=exports.ProductSaleRecommendModal=exports.PrefetchListModel=exports.PrePayActionOutModel=exports.PreHoldSeatResultModel=exports.OrderDetailModel=exports.OrderCancelModel=exports.OnlineChangeSeatPromotionInfo=exports.NewCustomersRightsDetailModel=exports.Login12306Model=exports.LBSModel=exports.JoinGroupEntranceModel=exports.IsCanReceiveNewCustomerRightsModel=exports.IntelligentAuthorizeOperate=exports.InsertActionLog=exports.InnovationWorkCreateOrderV2Model=exports.InnovationWorkCreateOrderModel=exports.ImageCheck=exports.HomePageSecondScreenRecommendModel=exports.GrabTicketFlowShared=exports.GrabTicketBookingDetailV3Model=exports.GetXgwhPackageInfoModel=exports.GetWeChatGroupInfo=exports.GetVerifyOrderPayTypeInfoModel=exports.GetVendorListInfoV6=exports.GetUserTag=exports.GetUserScenesMarketingInfoModel=exports.GetUserReceiveDetailOfNewUserCoupon=exports.GetUserRealAuthenticationInfoModel=exports.GetUserInfoForIndexModel=exports.GetUserAccountInfo=exports.GetTrainSuperPowerUnlockInfo=exports.GetTrainHBInfoDetailModel=exports.GetTrainCrossTaskDetailFront=exports.GetTrainApp123ForGetMemberDetailsInfo=exports.GetTicketEntranceModel=exports.GetSysConfig=exports.GetStudentCardDetailInfoModel=exports.GetStationInfoV2Model=exports.GetShareImgModel=exports.GetRightsPerceiveInfoModel=exports.GetRegister12306UserInfoModel=exports.GetRedBookActivityInfo=exports.GetQConfigSwitchModel=exports.GetQConfigContentModel=exports.GetPaySignModel=exports.GetOrderPointPayNotify=exports.GetOrderCashBackCouponInfoModel=exports.GetOrderAllowanceEntranceInfoModel=exports.GetOnTrainThenByTicketSoluModel=exports.GetNoticeCollection=exports.GetJLSuccessRateModel=exports.GetIntelligentAuthorizeAlertInfo=exports.GetGrabTicketSucRateInfoModel=exports.GetGrabTicketAlertInfo=exports.GetGrabOrderAcceleratedTaskList=exports.GetFriendsHelpTaskListModel=exports.GetFastPayOrderPayTypeInfoModel=exports.GetExternalTaskInfo=exports.GetEncodeTicketSharingParamModel=exports.GetDefaultCouponInfoModel=exports.GetDedicatedGrabAisleInfoModal=exports.GetClaimPriceListModel=exports.GetChatScenceQuestionListModel=exports.GetChatScenceAnswerModel=exports.GetCancelOrderRecommendInfoModel=exports.GetBindAccountInfoModel=exports.GetAppXPageTopCardInfoModel=exports.GetActivityCouponInfoModel=exports.GetActivateAssistedFriendsInfoModel=exports.GetAccountMobilePhoneModel=exports.GetAcceleratePackageListInfoModel=exports.FriendHelpEntrance=exports.FriendHelp=exports.FreeReceiveVipGrabRightsHelpModel=exports.CouponListModel=exports.ConfigInfoModel=exports.CheckIsOpenSuperMemberModel=exports.CheckIsCanGiftPackageForWxModel=exports.CheckFaceSuccessNotifyModel=exports.CheckAccountCanLogOutV2Model=exports.Check12306Model=exports.ChatScence=exports.ChangeTicketOrderDetailModel=exports.CalculateAcceleratePackageModel=exports.ApplyProductClaimModel=exports.AddReScheduleOrderOutModel=exports.AddOrderAccountInfoModel=exports.ActivitySendCouponModel=exports.ActivationLandingPageInfoModel=exports.AcquireActivityCouponModel=exports.AccelerateGrabTicketRateModel=void 0,exports.combineServiceProductDetailModel=exports.collectCoupon=exports.citySearchInner=exports.checkPrePayOutModel=exports.bindUserCommonPageTaskModel=exports.bindUidOrderIdOnTrainAccountAssistModel=exports.bindUidAndUnionidModel=exports.UserNewCustomersRightsInfoModel=exports.TransferSmartOptions=exports.TransferListModel=exports.TrainTicketReturnRuleAsyncsModel=exports.TrainTicketDetailModel=exports.TrainStopModel=exports.TrainStationModel=exports.TrainPreEleCounterTicketArtificialReturnModel=exports.TrainPreEleCounterTicketArtificialReschedule=exports.TrainOrderRecommendUseCarModel=exports.TrainOrderProductDetail=exports.TrainNoticeModel=exports.TrainModifyPassengerModel=exports.TrainListModel=exports.TrainInsertTransferRouteRecommendModel=exports.TrainGrabFastCreateOrderModel=exports.TrainGrabFastBuyTicketDetailModel=exports.TrainGetStationTipInfoModel=exports.TrainGetPaymentRequestIdAuthModel=exports.TrainGetPassengerListModel=exports.TrainGetNewGuestInfoModel=exports.TrainGetGrabNewAccelerateInfoModel=exports.TrainGetGrabNewAccelerateFriendListModel=exports.TrainFaceAuthenticationRiskModel=exports.TrainExternalRecommendCardsModel=exports.TrainCheckCouponStatusModel=exports.TrainChangeOrderOuter=exports.TrainBookingByTrainNameV6ForApp=exports.TrainAlternateOrderPreCancelModel=exports.Sync12306OrderInfoModel=exports.SubscribeMessageTemplateModel=exports.StudentCardInfoModel=exports.StudentCardDetailModel=exports.SharedCallBack=exports.ShareGrabModel=exports.SendUserScenesMarketingInfoModel=exports.SendEnterpriseWeChatMsgModel=exports.RobTicketShareInfoModel=exports.RegisterUserAccountInfoV2Model=exports.RefundTicketModel=void 0,exports.createModel=f,exports.trainOrderRecommendHotelV2Model=exports.trainGrabForecastInfoModel=exports.trainGetWXUserStateByUIDModal=exports.trainBookingByTrainNameV7Model=exports.sendActivityWelfareModel=exports.sendActivityCouponModel=exports.recordErrorLogModel=exports.receiveLossGiftModel=exports.receiveActivityWelfareModel=exports.qyUserWithWechatFriendModel=exports.qyGetGroupEntryQrCodeWithUidModel=exports.promotionSendCouponInfoModel=exports.notifyStartUpModel=exports.modelList=exports.launchActivityOn2021TrainTravelTask=exports.handleChildTicketModel=exports.getVendorListInfoV5Model=exports.getUserStreamingByCid=exports.getUserStatusOnTrainWechatEnterpriseModel=exports.getUserIdByUnionidModel=exports.getUserCouponByProductType=exports.getTrainSearchConditionModel=exports.getStatusOn2021TrainTravelTask=exports.getRedBookActivityRecommend=exports.getPrePayInfoForH5Model=exports.getPTPPassengerAgeRangeInfo=exports.getOrderIdByUnionIdModel=exports.getOrderHelpSceneModel=exports.getOrderHBInfoModel=exports.getLossGiftDetailModel=exports.getHtmlConfigByKeysModel=exports.getHotLocation=exports.getHBPeakPeriodStrategyModel=exports.getGrabDiagnosisInfoModel=exports.getFollowPublicAccountInfoModel=exports.getDirectListTopQuickModel=exports.getConfigByKeysModel=exports.getBlindBoxCity=exports.getAgg=exports.getActivityWelfareModel=exports.getActivityWelfareInfoModel=exports.getActivityStautsInfoV2=exports.getActivityStautsInfo=exports.getActivityCouponModel=exports.getAbordTrainOrderList=exports.getABTestVersionByCidModel=exports.ctripNewGuestStepModel=void 0,require("../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../cwx/cwx"),o=e(require("../../../cwx/cpage/ubt_wx")),a=e(require("./util")),i=require("./WXVersion"),c=require("./trainConfig"),s="/restapi/soa2/";console.log(r.__global.env);var l="10064",d="13534",p="17076",h="14666",u="14674",x=exports.modelList={getNoticeCollection:{channel:"26715",path:"getNoticeCollection"},GetUserTag:{channel:"14703",path:"GetUserTag"},orderPointPayNotify:{channel:"14681",path:"OrderPointPayNotify"},trainApp123ForGetMemberDetailsInfo:{channel:"13534",path:"TrainApp123ForGetMemberDetailsInfo"},trainnotice:{channel:"14666",path:"GetNoticeInfo"},trainstation:{channel:"18213",path:"GetTrainStationV3"},traininfo:{channel:"14666",path:"GetBookingByTrainNameV3"},trainlist:{channel:"14666",path:"GetBookingByStationV3"},transfertrainlist:{channel:"14666",path:"TrainTransferListSearch"},transferSmartOptions:{channel:"14666",path:"GetOnTrainThenByTicketSoluList"},trainBookingByTrainNameV6ForApp:{channel:"14666",path:"TrainBookingByTrainNameV6ForApp"},getVendorListInfoV6:{channel:"14666",path:"GetVendorListInfoV6"},trainInsertTransferRouteRecommend:{channel:"17076",path:"trainInsertTransferRouteRecommend"},trainticketdetail:{channel:"14666",path:"TrainTicketDetailSearchV4"},couponlist:{channel:"17076",path:"GetCouponListByOut"},trainstop:{channel:"14666",path:"GetTrainStopListV3"},configinfo:{channel:"19436",path:"GetConfigInfo"},xproduct:{channel:"14666",path:"GetTrainXProductDesc"},preholdseat:{channel:"14681",path:"GetPreHoldSeatResult"},orderdetail:{channel:"18212",path:"TrainOrderDetailSearchV3Out"},ordercancel:{channel:"14681",path:"OrderCancel"},refundticket:{channel:"14681",path:"RefundTicket"},location:{channel:"10398",path:"LBSLocateCity"},check12306:{channel:"13534",path:"CheckUserAccountStatusResultV2"},login12306:{channel:"13534",path:"CheckUserAccountV2"},sharegrab:{channel:"13534",path:"GrabTicketSharedLoad"},robTicketShareInfo:{channel:"13534",path:"GrabTicketFlowShared"},grabTicketSharedAcce:{channel:"13534",path:"GrabTicketSharedAcce"},addRescheduleOrderOut:{channel:"14681",path:"AddReScheduleOrderOut"},TrainPreEleCounterTicketArtificialReturn:{channel:"14681",path:"TrainPreEleCounterTicketArtificialReturn"},TrainPreEleCounterTicketArtificialReschedule:{channel:"14681",path:"TrainPreEleCounterTicketArtificialReschedule"},GetAcceleratePackageListInfo:{channel:d,path:"GetAcceleratePackageListInfo"},CalculateAcceleratePackage:{channel:"13534",path:"CalculateAcceleratePackage"},TrainGetPassengerList:{channel:"13534",path:"TrainGetPassengerList"},TrainModifyPassenger:{channel:"13534",path:"TrainModifyPassenger"},GetShareImg:{channel:"17076",path:"GetShareImg"},getJLSuccessRate:{channel:"14666",path:"grabSuccessRate"},grabTicketRecommendTrainList:{channel:"14674",path:"GrabTicketRecommendTrainList"},acquireActivityCoupon:{channel:"17076",path:"acquireActivityCoupon"},GetGrabTicketSucRateInfo:{channel:"14666",path:"GetGrabTicketSucRateInfo"},reservableTrainList:{channel:"26715",path:"warpReservableTrainList"},CrossStationGrabTicket:{channel:"14674",path:"CrossStationGrabTicket"},GetPaySign:{channel:"14666",path:"GetPaySign"},GetCancelOrderRecommendInfo:{channel:l,path:"GetCancelOrderRecommendInfo"},getOnTrainThenByTicketSolu:{channel:p,path:"getOnTrainThenByTicketSolu"},trainGrabForecastInfo:{channel:u,path:"trainGrabForecastInfo"},ctripNewGuestStep:{channel:h,path:"ctripNewGuestStep"},GrabTicketApproachRecommend:{channel:h,path:"GrabTicketApproachRecommend"},GetFriendsHelpTaskList:{channel:h,path:"GetFriendsHelpTaskList"},CheckIsOpenSuperMember:{channel:"19436",path:"checkIsOpenSuperMember"},getOrderHBInfo:{channel:"14681",path:"getOrderHBInfo"},getHBPeakPeriodStrategy:{channel:"14674",path:"HBPeakPeriodStrategy"},TrainCheckCouponStatus:{channel:"17076",path:"TrainCheckCouponStatus"},getPrePayInfoForH5:{channel:"14681",path:"GetPrePayInfoV2"},PrePayActionOut:{channel:"14681",path:"PrePayActionOut"},checkPrePayOut:{channel:"14681",path:"checkPrePayOut"},GetActivityCouponInfo:{channel:"17076",path:"GetActivityCouponInfo"},ActivitySendCoupon:{channel:"17076",path:"ActivitySendCoupon"},CheckIsCanGiftPackageForWx:{channel:"17076",path:"CheckIsCanGiftPackageForWx"},TrainOrderProductDetail:{channel:"14666",path:"TrainOrderProductDetail"},TrainChangeOrderOuter:{channel:"14681",path:"TrainChangeOrderOuter"},GetGrabOrderAcceleratedTaskList:{channel:"14666",path:"GetGrabOrderAcceleratedTaskList"},GrabTicketFlowShared:{channel:"13534",path:"GrabTicketFlowShared"},InsertActionLog:{channel:"14156",path:"insertActionLogV1"},GetRealNamePacket:{channel:"14523",path:"sendPacket"},GetBindAccountInfo:{channel:"14666",path:"GetBindAccountInfo"},TrainGetGrabNewAccelerateFriendList:{channel:"17703",path:"TrainGetGrabNewAccelerateFriendListForWx"},TrainGetGrabNewAccelerateInfo:{channel:"17703",path:"TrainGetGrabNewAccelerateInfoForWx"},ChatScence:{channel:"14681",path:"ChatScence"},GetTicketEntrance:{channel:"14666",path:"GetTicketEntrance"},GrabReservedTicketNextStep:{channel:"14674",path:"GrabReservedTicketNextStep"},GrabHBDetail:{channel:"14666",path:"GrabHBDetail"},GetRegister12306UserInfo:{channel:"13534",path:"GetRegister12306UserInfo"},CheckAccountCanLogOutV2:{channel:"14674",path:"CheckAccountCanLogOutV2"},RegisterUserAccountInfoV2:{channel:"17703",path:"RegisterUserAccountInfoV2"},GetQConfigContent:{channel:"19436",path:"GetQConfigContent"},GetQConfigSwitch:{channel:"19436",path:"GetQConfigSwitch"},GetVerifyOrderPayTypeInfo:{channel:"14681",path:"GetVerifyOrderPayTypeInfo"},TrainGetStationTipInfo:{channel:"14674",path:"TrainGetStationTipInfo"},InnovationWorkCreateOrder:{channel:"14703",path:"InnovationWorkCreateOrder"},InnovationWorkCreateOrderV2:{channel:"14681",path:"InnovationWorkCreateOrder"},TrainTicketReturnRuleAsyncs:{channel:"14681",path:"TrainTicketReturnRuleAsyncs"},GetUserInfoForIndex:{channel:"17076",path:"GetUserInfoForIndex"},TrainGetPaymentRequestIdAuth:{channel:"18212",path:"TrainGetPaymentRequestIdAuth"},GetDefaultCouponInfo:{channel:"14666",path:"GetDefaultCouponInfo"},PushUserSharePassengerInfo:{channel:"13534",path:"PushUserSharePassengerInfo"},GetOrderAllowanceEntranceInfo:{channel:"14703",path:"GetOrderAllowanceEntranceInfo"},GrabTicketBookingDetailV2:{channel:"18213",path:"GrabTicketBookingDetailV2"},GrabTicketBookingDetailV3:{channel:"18213",path:"GrabTicketBookingDetailV3"},SubscribeMessageTemplate:{channel:"17076",path:"SubscribeMessageTemplate"},GetChatScenceQuestionList:{channel:"14681",path:"GetChatScenceQuestionList"},GetChatScenceAnswer:{channel:"14681",path:"GetChatScenceAnswer"},GrabTicketInfoDetail:{channel:"18213",path:"GrabTicketInfoDetail"},FreeReceiveVipGrabRightsLandingPageInfo:{channel:"13534",path:"FreeReceiveVipGrabRightsLandingPageInfo"},GetActivateAssistedFriendsInfo:{channel:"13534",path:"GetActivateAssistedFriendsInfo"},IsCanReceiveNewCustomerRights:{channel:"13534",path:"IsCanReceiveNewCustomerRights"},FreeReceiveVipGrabRightsHelp:{channel:"13534",path:"FreeReceiveVipGrabRightsHelp"},ReceiveNewCustomerRights:{channel:"13534",path:"ReceiveNewCustomerRights"},NewCustomersRightsDetail:{channel:"14674",path:"NewCustomersRightsDetail"},UserNewCustomersRightsInfo:{channel:"13534",path:"UserNewCustomersRightsInfo"},HomePageReceiveStudentCardProcess:{channel:"13534",path:"HomePageReceiveStudentCardProcess"},GetStudentCardDetailInfo:{channel:"13534",path:"GetUserStudentCardInfo"},GetFastPayOrderPayTypeInfo:{channel:"14703",path:"GetFastPayOrderPayTypeInfo"},StudentCardDetail:{channel:"14666",path:"StudentCardDetail"},GetOrderCashBackCouponInfo:{channel:"14703",path:"GetOrderCashBackCouponInfo"},ImageCheck:{channel:"14674",path:"GetTrainImageAuthenticationResult"},TrainFaceAuthenticationRisk:{channel:"14666",path:"TrainFaceAuthenticationRisk"},AddOrderAccountInfo:{channel:"14703",path:"AddOrderAccountInfo"},CheckFaceSuccessNotify:{channel:"14681",path:"CheckFaceSuccessNotify"},TrainExternalRecommendCards:{channel:"17076",path:"TrainExternalRecommendCards"},QuerySubscribeMessageStatus:{channel:"17076",path:"QuerySubscribeMessageStatus"},TrainAlternateOrderPreCancel:{channel:"14681",path:"TrainAlternateOrderPreCancel"},GetTrainHBInfoDetail:{channel:"14681",path:"GetTrainHBInfoDetail"},bindUidAndUnionid:{channel:"17076",path:"BindUidAndUnionid"},getUserIdByUnionid:{channel:"17076",path:"getUserIdByUnionid"},GetAppXPageTopCardInfo:{channel:"14666",path:"GetAppXPageTopCardInfo"},TrainOrderRecommendUseCar:{channel:"17076",path:"TrainOrderRecommendUseCar"},GetIntelligentAuthorizeAlertInfo:{channel:"14681",path:"GetIntelligentAuthorizeAlertInfo"},IntelligentAuthorizeOperate:{channel:"14681",path:"intelligentAuthorizeOperate"},trainGetWXUserStateByUID:{channel:"14674",path:"trainGetWXUserStateByUID"},GetUserRealAuthenticationInfo:{channel:"13534",path:"GetUserRealAuthenticationInfo"},getFollowPublicAccountInfo:{channel:"14674",path:"getFollowPublicAccountInfo"},TrainGrabFastBuyTicketDetail:{channel:"14666",path:"TrainGrabFastBuyTicketDetail"},TrainGrabFastCreateOrder:{channel:"14681",path:"TrainGrabFastCreateOrder"},ReceiveXgwhPackage:{channel:"13534",path:"ReceiveXgwhPackage"},GetXgwhPackageInfo:{channel:"13534",path:"GetXgwhPackageInfo"},SendUserScenesMarketingInfo:{channel:"17076",path:"SendUserScenesMarketingInfo"},GetUserScenesMarketingInfo:{channel:"17076",path:"GetUserScenesMarketingInfo"},RecallPackageDetail:{channel:"13534",path:"RecallPackageDetail"},GetUserAccountInfo:{channel:"13534",path:"GetUserAccountInfo"},GetEncodeTicketSharingParamModel:{channel:"17679",path:"GetEncodeTicketSharingParam"},GetRightsPerceiveInfo:{channel:"14681",path:"GetRightsPerceiveInfo"},ApplyProductClaim:{channel:"14681",path:"ApplyProductClaim"},GetClaimPriceList:{channel:"14703",path:"GetClaimPriceList"},GetAccountMobilePhone:{channel:"17703",path:"GetAccountMobilePhone"},JoinGroupEntrance:{channel:"14703",path:"JoinGroupEntrance"},TrainGetNewGuestInfo:{channel:"17076",path:"TrainGetNewGuestInfo"},recordErrorLog:{channel:"23619",path:"recordErrorLog"},HomePageSecondScreenRecommend:{channel:"17076",path:"HomePageSecondScreenRecommend"},trainOrderRecommendHotelV2:{channel:"17076",path:"trainOrderRecommendHotelV2"},ChangeTicketOrderDetail:{channel:"14681",path:"ChangeTicketOrderDetail"},GetDedicatedGrabAisleInfo:{channel:"14681",path:"GetDedicatedGrabAisleInfo"},getConfigByKeys:{channel:"23841",path:"getConfigByKeys"},getOrderHelpScene:{channel:"13534",path:"getOrderHelpScene"},GetGrabDiagnosisInfo:{channel:"14666",path:"GetGrabDiagnosisInfo"},ProductSaleRecommend:{channel:"17076",path:"ProductSaleRecommend"},GetExternalTaskInfo:{channel:"21699",path:"GetExternalTaskInfo"},ReceiveExternalTaskReward:{channel:"21699",path:"ReceiveExternalTaskReward"},ReceiveExternalTask:{channel:"21699",path:"ReceiveExternalTask"},FriendHelp:{channel:"13534",path:"FriendHelp"},FriendHelpEntrance:{channel:"13534",path:"FriendHelpEntrance"},getStatusOn2021TrainTravelTask:{channel:"17679",path:"getStatusOn2021TrainTravelTask"},launchActivityOn2021TrainTravelTask:{channel:"17679",path:"launchActivityOn2021TrainTravelTask"},GetUserReceiveDetailOfNewUserCoupon:{channel:"23619",path:"GetUserReceiveDetailOfNewUserCoupon"},TrainBookingByTrainNameV7:{channel:"14666",path:"TrainBookingByTrainNameV7"},combineServiceProductDetail:{channel:"14681",path:"combineServiceProductDetail"},GetVendorListInfoV5:{channel:"14666",path:"GetVendorListInfoV5"},Sync12306OrderInfo:{channel:"14703",path:"Sync12306OrderInfo"},RecommendRescheduleGrabTicket:{channel:"17076",path:"RecommendRescheduleGrabTicket"},ReceiveRedBookActivityReward:{channel:"13534",path:"ReceiveRedBookActivityReward"},GetRedBookActivityInfo:{channel:"13534",path:"GetRedBookActivityInfo"},getUserStatusOnTrainWechatEnterprise:{channel:"23619",path:"getUserStatusOnTrainWechatEnterprise"},qyGetGroupEntryQrCodeWithUid:{channel:"13218",path:"qyGetGroupEntryQrCodeWithUid"},bindUserCommonPageTask:{channel:"17679",path:"bindUserCommonPageTask"},notifyStartUp:{channel:"13534",path:"NotifyStartUp"},getHtmlConfigByKeys:{channel:"23841",path:"getHtmlConfigByKeys"},GetWeChatGroupInfo:{channel:"17076",path:"GetWeChatGroupInfo"},GetStationInfoV2:{channel:"19436",path:"GetStationInfoV2"},GetTrainCrossTaskDetailFront:{channel:"21699",path:"GetTrainCrossTaskDetailFront"},handleChildTicket:{channel:"14681",path:"handleChildTicket"},getTrainSuperPowerUnlockInfoByOrderId:{channel:"23619",path:"getTrainSuperPowerUnlockInfoByOrderId"},SharedCallBack:{channel:"14674",path:"SharedCallBack"},GetDirectListTopQuick:{channel:"14674",path:"GetDirectListTopQuickSieve"},TrainGetSearchCondition:{channel:"14666",path:"TrainGetSearchConditionForApp"},GetLossGiftDetail:{channel:"13534",path:"GetLossGiftDetail"},ReceiveLossGift:{channel:"13534",path:"ReceiveLossGift"},promotionSendCouponInfo:{channel:"14674",path:"PromotionSendCouponInfo"},GetActivityStautsInfo:{channel:"17703",path:"GetActivityStautsInfo"},GetActivityStautsInfoV2:{channel:"17703",path:"GetActivityStautsInfoV2"},GetHotLocation:{channel:"19799",path:"getHotLocation"},getUserCouponByProductType:{channel:"17132",path:"getUserCouponByProductType"},getBlindBoxCity:{channel:"14703",path:"getBlindBoxCity"},GetGrabTicketAlertInfo:{channel:"13534",path:"GetGrabTicketAlertInfo"},CitySearchInner:{channel:"19799",path:"citySearchInner"},GetPTPPassengerAgeRangeInfo:{channel:"19799",path:"getPTPPassengerAgeRangeInfo"},getAbordTrainOrderList:{channel:"17417",path:"orderList"},OnlineChangeSeatPromotionInfo:{channel:"14703",path:"OnlineChangeSeatPromotionInfo"},GetSysConfig:{channel:"19799",path:"GetSysConfig"},collectCoupon:{channel:"17132",path:"collectCoupon"},SendEnterpriseWeChatMsg:{channel:"13534",path:"SendEnterpriseWeChatMsg"},GetUserStreamingByCid:{channel:"23619",path:"getUserStreamingByCid"},qyUserWithWechatFriend:{channel:"13534",path:"qyUserWithWechatFriend"},bindUidOrderIdOnTrainAccountAssist:{channel:"17679",path:"bindUidOrderIdOnTrainAccountAssist"},getABTestVersionByCid:{channel:"23619",path:"getABTestVersionByCid"},getOrderIdByUnionId:{channel:"23619",path:"getOrderIdByUnionId"},getAgg:{channel:"31383",path:"Agg"},redBookActivityRecommend:{channel:"17076",path:"RedBookActivityRecommend"},getActivityWelfareInfo:{channel:"17703",path:"GetActivityWelfareInfo"},receiveActivityWelfare:{channel:"17703",path:"ReceiveActivityWelfare"},getActivityCoupon:{channel:"31456",path:"GetActivityCoupon"},sendActivityCoupon:{channel:"31456",path:"SendActivityCoupon"},getActivityWelfare:{channel:"31456",path:"GetActivityWelfare"},sendActivityWelfare:{channel:"31456",path:"SendActivityWelfare"}};function g(e,t,n,r,o,a){return G.apply(this,arguments)}function G(){return(G=n(t().mark((function e(n,l,d,p,h,u){var x,g,G,f,T,I,C,M,k,y,S,A,m,P,R,v,O,b,B,U,w,L,D;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:wx.j("N4G"),M=(null===(x=r.cwx.getLaunchOptionsSync)||void 0===x||null===(g=x.call(r.cwx))||void 0===g||null===(G=g.query)||void 0===G?void 0:G.pageDataMockToken)||(null===(f=r.cwx.getCurrentPage)||void 0===f||null===(T=f.call(r.cwx))||void 0===T||null===(I=T.options)||void 0===I?void 0:I.pageDataMockToken);try{M=M||JSON.parse(r.cwx.getCurrentPage().options.params).pageDataMockToken}catch(e){}if(k=null===(C=n.match(/\/(\d+)\//))||void 0===C?void 0:C[1],y=n.match(/\/(.[^\/]*)$/)[1],!M||n.includes("27001/json/mockService")){e.next=14;break}return S={RequestParams:l,SoaInfo:{ServiceCode:k,ServiceName:y},Token:M},e.next=9,new Promise((function(e){wx.j("lrs"),r.cwx.request({url:s+"27001/json/mockService",data:S,method:d,success:function(t){wx.j("6h1"),e((null==t?void 0:t.data)||null)},fail:function(t){wx.j("trY"),e(null)}})}));case 9:if(!(A=e.sent)||-1===A.RetCode){e.next=14;break}return p(A),u(),e.abrupt("return");case 14:if(m=r.cwx.util.systemInfo||{},P=m.platform||"",R=m.model,v=a.default.getCurrentCity()||"",O=c.shared&&c.shared.requestChannel||"",b="".concat(P," | ").concat(R," | ").concat(v),B="1"===wx.getStorageSync("_enableProxyMock"),U=r.cwx.locate.getCachedGeoPoint(),w={head:{extension:[{name:"xtrainwxplatform",value:P},{name:"xtrainwxversion",value:i.WXVersion},{name:"xtrainminiappchannel",value:O},{name:"xtrainclientInfo",value:b},{name:"xtrainwxcityname",value:v},{name:"xtrainwxlatitude",value:U&&String(U.latitude)||"0"},{name:"xtrainwxlongitude",value:U&&String(U.longitude)||"0"},{name:"clientInfo",value:b},{name:"x-train-channel",value:"miniapp"},{name:"x-train-subchannel",value:"Train.Train"},{name:"x-train-miniapp-version",value:i.WXVersion}]}},Object.assign(l,w),+new Date,L=c.useCanary?{"x-ctx-CanaryReq":"1","x-ctx-CanaryIdc":c.canaryMap[c.useCanary]}:{},!B){e.next=31;break}return D=o.default.getState(),L.sessionid="".concat(null==D?void 0:D.vid,"-").concat(null==D?void 0:D.sid),r.cwx.request({url:n.replace("/restapi","/ztmockprod/restapi"),data:l,method:d,header:L,success:function(e){if(wx.j("xF4"),e.statusCode>=400)return h&&h(e);p(e.data)},fail:function(e){wx.j("yVa"),h&&h(e)},complete:function(){wx.j("pAd"),u&&u()}}),e.abrupt("return");case 31:r.cwx.request({url:n,data:l,method:d,header:L,success:function(e){if(wx.j("sIC"),e.statusCode>=400)return a.default.devTrace("o_mini_train_request_error",{url:n,errMsg:null==e?void 0:e.errMsg,code:e.statusCode}),h&&h(e);p(e.data)},fail:function(e){wx.j("MY7"),h&&h(e)},complete:function(){wx.j("b4R"),u&&u()}});case 32:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function f(e,t){var n=e.channel,o=e.path;wx.j("x8o");var a=s+n+(t?"/":"/json/")+o+("fat"===r.__global.env?"?subEnv=fat11306":""),i=function(){};return function(e,t,n){var r=arguments.length>3&&void 0!==arguments[3]?arguments[3]:i;wx.j("bb1"),g(a,e,void 0,t,n,r)}}exports.TrainNoticeModel=f(x.trainnotice),exports.GetNoticeCollection=f(x.getNoticeCollection),exports.TrainStationModel=f(x.trainstation),exports.TrainListModel=f(x.trainlist),exports.PrefetchListModel=f(x.reservableTrainList),exports.TrainTicketDetailModel=f(x.trainticketdetail),exports.CouponListModel=f(x.couponlist),exports.TrainStopModel=f(x.trainstop),exports.ConfigInfoModel=f(x.configinfo),exports.PreHoldSeatResultModel=f(x.preholdseat),exports.OrderDetailModel=f(x.orderdetail),exports.OrderCancelModel=f(x.ordercancel),exports.RefundTicketModel=f(x.refundticket),exports.LBSModel=f(x.location),exports.Login12306Model=f(x.login12306),exports.Check12306Model=f(x.check12306),exports.AddReScheduleOrderOutModel=f(x.addRescheduleOrderOut),exports.TrainPreEleCounterTicketArtificialReturnModel=f(x.TrainPreEleCounterTicketArtificialReturn),exports.TrainPreEleCounterTicketArtificialReschedule=f(x.TrainPreEleCounterTicketArtificialReschedule),exports.GetEncodeTicketSharingParamModel=f(x.GetEncodeTicketSharingParamModel),exports.TrainGetPassengerListModel=f(x.TrainGetPassengerList,!0),exports.TrainModifyPassengerModel=f(x.TrainModifyPassenger,!0),exports.GetAcceleratePackageListInfoModel=f(x.GetAcceleratePackageListInfo),exports.ShareGrabModel=f(x.sharegrab),exports.RobTicketShareInfoModel=f(x.robTicketShareInfo),exports.AccelerateGrabTicketRateModel=f(x.grabTicketSharedAcce),exports.CalculateAcceleratePackageModel=f(x.CalculateAcceleratePackage),exports.GetShareImgModel=f(x.GetShareImg),exports.GetJLSuccessRateModel=f(x.getJLSuccessRate),exports.AcquireActivityCouponModel=f(x.acquireActivityCoupon),exports.GetGrabTicketSucRateInfoModel=f(x.GetGrabTicketSucRateInfo),exports.GetPaySignModel=f(x.GetPaySign),exports.GetCancelOrderRecommendInfoModel=f(x.GetCancelOrderRecommendInfo),exports.GetOnTrainThenByTicketSoluModel=f(x.getOnTrainThenByTicketSolu),exports.TransferListModel=f(x.transfertrainlist),exports.TransferSmartOptions=f(x.transferSmartOptions),exports.TrainBookingByTrainNameV6ForApp=f(x.trainBookingByTrainNameV6ForApp),exports.GetVendorListInfoV6=f(x.getVendorListInfoV6),exports.TrainInsertTransferRouteRecommendModel=f(x.trainInsertTransferRouteRecommend),exports.PrePayActionOutModel=f(x.PrePayActionOut),exports.checkPrePayOutModel=f(x.checkPrePayOut),exports.getPrePayInfoForH5Model=f(x.getPrePayInfoForH5),exports.ctripNewGuestStepModel=f(x.ctripNewGuestStep),exports.trainGrabForecastInfoModel=f(x.trainGrabForecastInfo),exports.CheckIsOpenSuperMemberModel=f(x.CheckIsOpenSuperMember),exports.getOrderHBInfoModel=f(x.getOrderHBInfo),exports.getHBPeakPeriodStrategyModel=f(x.getHBPeakPeriodStrategy),exports.TrainCheckCouponStatusModel=f(x.TrainCheckCouponStatus),exports.GetActivityCouponInfoModel=f(x.GetActivityCouponInfo),exports.ActivitySendCouponModel=f(x.ActivitySendCoupon),exports.CheckIsCanGiftPackageForWxModel=f(x.CheckIsCanGiftPackageForWx),exports.TrainOrderProductDetail=f(x.TrainOrderProductDetail),exports.TrainChangeOrderOuter=f(x.TrainChangeOrderOuter),exports.GetGrabOrderAcceleratedTaskList=f(x.GetGrabOrderAcceleratedTaskList),exports.GrabTicketFlowShared=f(x.GrabTicketFlowShared),exports.InsertActionLog=f(x.InsertActionLog),exports.GetBindAccountInfoModel=f(x.GetBindAccountInfo),exports.TrainGetGrabNewAccelerateFriendListModel=f(x.TrainGetGrabNewAccelerateFriendList),exports.TrainGetGrabNewAccelerateInfoModel=f(x.TrainGetGrabNewAccelerateInfo),exports.ChatScence=f(x.ChatScence),exports.GetTicketEntranceModel=f(x.GetTicketEntrance),exports.GetRegister12306UserInfoModel=f(x.GetRegister12306UserInfo),exports.CheckAccountCanLogOutV2Model=f(x.CheckAccountCanLogOutV2),exports.RegisterUserAccountInfoV2Model=f(x.RegisterUserAccountInfoV2),exports.GetQConfigContentModel=f(x.GetQConfigContent),exports.GetQConfigSwitchModel=f(x.GetQConfigSwitch),exports.GetVerifyOrderPayTypeInfoModel=f(x.GetVerifyOrderPayTypeInfo),exports.TrainGetStationTipInfoModel=f(x.TrainGetStationTipInfo),exports.GetStationInfoV2Model=f(x.GetStationInfoV2),exports.InnovationWorkCreateOrderModel=f(x.InnovationWorkCreateOrder),exports.TrainTicketReturnRuleAsyncsModel=f(x.TrainTicketReturnRuleAsyncs),exports.GetUserInfoForIndexModel=f(x.GetUserInfoForIndex),exports.TrainGetPaymentRequestIdAuthModel=f(x.TrainGetPaymentRequestIdAuth),exports.GetDefaultCouponInfoModel=f(x.GetDefaultCouponInfo),exports.PushUserSharePassengerInfoModel=f(x.PushUserSharePassengerInfo),exports.GetOrderAllowanceEntranceInfoModel=f(x.GetOrderAllowanceEntranceInfo),exports.GrabTicketBookingDetailV3Model=f(x.GrabTicketBookingDetailV3),exports.SubscribeMessageTemplateModel=f(x.SubscribeMessageTemplate),exports.GetChatScenceQuestionListModel=f(x.GetChatScenceQuestionList),exports.GetChatScenceAnswerModel=f(x.GetChatScenceAnswer),exports.ActivationLandingPageInfoModel=f(x.FreeReceiveVipGrabRightsLandingPageInfo),exports.GetActivateAssistedFriendsInfoModel=f(x.GetActivateAssistedFriendsInfo),exports.IsCanReceiveNewCustomerRightsModel=f(x.IsCanReceiveNewCustomerRights),exports.StudentCardInfoModel=f(x.HomePageReceiveStudentCardProcess),exports.FreeReceiveVipGrabRightsHelpModel=f(x.FreeReceiveVipGrabRightsHelp),exports.ReceiveNewCustomerRightsModel=f(x.ReceiveNewCustomerRights),exports.NewCustomersRightsDetailModel=f(x.NewCustomersRightsDetail),exports.UserNewCustomersRightsInfoModel=f(x.UserNewCustomersRightsInfo),exports.GetStudentCardDetailInfoModel=f(x.GetStudentCardDetailInfo),exports.StudentCardDetailModel=f(x.StudentCardDetail),exports.GetOrderCashBackCouponInfoModel=f(x.GetOrderCashBackCouponInfo),exports.InnovationWorkCreateOrderV2Model=f(x.InnovationWorkCreateOrderV2),exports.GetFastPayOrderPayTypeInfoModel=f(x.GetFastPayOrderPayTypeInfo),exports.ImageCheck=f(x.ImageCheck),exports.TrainFaceAuthenticationRiskModel=f(x.TrainFaceAuthenticationRisk),exports.AddOrderAccountInfoModel=f(x.AddOrderAccountInfo),exports.CheckFaceSuccessNotifyModel=f(x.CheckFaceSuccessNotify),exports.TrainExternalRecommendCardsModel=f(x.TrainExternalRecommendCards),exports.QuerySubscribeMessageStatusModel=f(x.QuerySubscribeMessageStatus),exports.TrainAlternateOrderPreCancelModel=f(x.TrainAlternateOrderPreCancel),exports.GetTrainHBInfoDetailModel=f(x.GetTrainHBInfoDetail),exports.bindUidAndUnionidModel=f(x.bindUidAndUnionid),exports.getUserIdByUnionidModel=f(x.getUserIdByUnionid),exports.GetAppXPageTopCardInfoModel=f(x.GetAppXPageTopCardInfo),exports.TrainOrderRecommendUseCarModel=f(x.TrainOrderRecommendUseCar),exports.trainGetWXUserStateByUIDModal=f(x.trainGetWXUserStateByUID),exports.getFollowPublicAccountInfoModel=f(x.getFollowPublicAccountInfo),exports.GetUserRealAuthenticationInfoModel=f(x.GetUserRealAuthenticationInfo),exports.GetFriendsHelpTaskListModel=f(x.GetFriendsHelpTaskList),exports.GetIntelligentAuthorizeAlertInfo=f(x.GetIntelligentAuthorizeAlertInfo),exports.IntelligentAuthorizeOperate=f(x.IntelligentAuthorizeOperate),exports.TrainGrabFastBuyTicketDetailModel=f(x.TrainGrabFastBuyTicketDetail),exports.TrainGrabFastCreateOrderModel=f(x.TrainGrabFastCreateOrder),exports.ReceiveXgwhPackageModel=f(x.ReceiveXgwhPackage),exports.GetXgwhPackageInfoModel=f(x.GetXgwhPackageInfo),exports.SendUserScenesMarketingInfoModel=f(x.SendUserScenesMarketingInfo),exports.GetUserScenesMarketingInfoModel=f(x.GetUserScenesMarketingInfo),exports.RecallPackageDetailModel=f(x.RecallPackageDetail),exports.GetRightsPerceiveInfoModel=f(x.GetRightsPerceiveInfo),exports.ApplyProductClaimModel=f(x.ApplyProductClaim),exports.GetClaimPriceListModel=f(x.GetClaimPriceList),exports.GetAccountMobilePhoneModel=f(x.GetAccountMobilePhone),exports.JoinGroupEntranceModel=f(x.JoinGroupEntrance),exports.TrainGetNewGuestInfoModel=f(x.TrainGetNewGuestInfo),exports.recordErrorLogModel=f(x.recordErrorLog),exports.trainOrderRecommendHotelV2Model=f(x.trainOrderRecommendHotelV2),exports.HomePageSecondScreenRecommendModel=f(x.HomePageSecondScreenRecommend),exports.ChangeTicketOrderDetailModel=f(x.ChangeTicketOrderDetail),exports.GetDedicatedGrabAisleInfoModal=f(x.GetDedicatedGrabAisleInfo),exports.getConfigByKeysModel=f(x.getConfigByKeys),exports.getOrderHelpSceneModel=f(x.getOrderHelpScene),exports.getGrabDiagnosisInfoModel=f(x.GetGrabDiagnosisInfo),exports.ProductSaleRecommendModal=f(x.ProductSaleRecommend),exports.GetExternalTaskInfo=f(x.GetExternalTaskInfo),exports.ReceiveExternalTaskReward=f(x.ReceiveExternalTaskReward),exports.ReceiveExternalTask=f(x.ReceiveExternalTask),exports.FriendHelp=f(x.FriendHelp),exports.FriendHelpEntrance=f(x.FriendHelpEntrance),exports.getStatusOn2021TrainTravelTask=f(x.getStatusOn2021TrainTravelTask),exports.launchActivityOn2021TrainTravelTask=f(x.launchActivityOn2021TrainTravelTask),exports.GetUserReceiveDetailOfNewUserCoupon=f(x.GetUserReceiveDetailOfNewUserCoupon),exports.trainBookingByTrainNameV7Model=f(x.TrainBookingByTrainNameV7),exports.getVendorListInfoV5Model=f(x.GetVendorListInfoV5),exports.combineServiceProductDetailModel=f(x.combineServiceProductDetail),exports.Sync12306OrderInfoModel=f(x.Sync12306OrderInfo),exports.RecommendRescheduleGrabTicketModel=f(x.RecommendRescheduleGrabTicket),exports.ReceiveRedBookActivityReward=f(x.ReceiveRedBookActivityReward),exports.GetRedBookActivityInfo=f(x.GetRedBookActivityInfo),exports.getUserStatusOnTrainWechatEnterpriseModel=f(x.getUserStatusOnTrainWechatEnterprise),exports.qyGetGroupEntryQrCodeWithUidModel=f(x.qyGetGroupEntryQrCodeWithUid),exports.bindUserCommonPageTaskModel=f(x.bindUserCommonPageTask),exports.notifyStartUpModel=f(x.notifyStartUp),exports.getHtmlConfigByKeysModel=f(x.getHtmlConfigByKeys),exports.GetWeChatGroupInfo=f(x.GetWeChatGroupInfo),exports.GetTrainCrossTaskDetailFront=f(x.GetTrainCrossTaskDetailFront),exports.handleChildTicketModel=f(x.handleChildTicket),exports.GetTrainSuperPowerUnlockInfo=f(x.getTrainSuperPowerUnlockInfoByOrderId),exports.SharedCallBack=f(x.SharedCallBack),exports.getDirectListTopQuickModel=f(x.GetDirectListTopQuick),exports.getTrainSearchConditionModel=f(x.TrainGetSearchCondition),exports.getLossGiftDetailModel=f(x.GetLossGiftDetail),exports.receiveLossGiftModel=f(x.ReceiveLossGift),exports.GetUserAccountInfo=f(x.GetUserAccountInfo),exports.GetOrderPointPayNotify=f(x.orderPointPayNotify),exports.GetTrainApp123ForGetMemberDetailsInfo=f(x.trainApp123ForGetMemberDetailsInfo),exports.promotionSendCouponInfoModel=f(x.promotionSendCouponInfo),exports.getActivityStautsInfo=f(x.GetActivityStautsInfo),exports.getActivityStautsInfoV2=f(x.GetActivityStautsInfoV2),exports.getHotLocation=f(x.GetHotLocation),exports.getUserCouponByProductType=f(x.getUserCouponByProductType),exports.getBlindBoxCity=f(x.getBlindBoxCity),exports.GetGrabTicketAlertInfo=f(x.GetGrabTicketAlertInfo),exports.citySearchInner=f(x.CitySearchInner),exports.getAbordTrainOrderList=f(x.getAbordTrainOrderList),exports.getPTPPassengerAgeRangeInfo=f(x.GetPTPPassengerAgeRangeInfo),exports.OnlineChangeSeatPromotionInfo=f(x.OnlineChangeSeatPromotionInfo),exports.GetUserTag=f(x.GetUserTag),exports.SendEnterpriseWeChatMsgModel=f(x.SendEnterpriseWeChatMsg),exports.GetSysConfig=f(x.GetSysConfig),exports.collectCoupon=f(x.collectCoupon),exports.getUserStreamingByCid=f(x.GetUserStreamingByCid),exports.qyUserWithWechatFriendModel=f(x.qyUserWithWechatFriend),exports.bindUidOrderIdOnTrainAccountAssistModel=f(x.bindUidOrderIdOnTrainAccountAssist),exports.getABTestVersionByCidModel=f(x.getABTestVersionByCid),exports.getOrderIdByUnionIdModel=f(x.getOrderIdByUnionId),exports.getAgg=f(x.getAgg),exports.getRedBookActivityRecommend=f(x.redBookActivityRecommend),exports.getActivityWelfareInfoModel=f(x.getActivityWelfareInfo),exports.receiveActivityWelfareModel=f(x.receiveActivityWelfare),exports.getActivityCouponModel=f(x.getActivityCoupon),exports.sendActivityCouponModel=f(x.sendActivityCoupon),exports.getActivityWelfareModel=f(x.getActivityWelfare),exports.sendActivityWelfareModel=f(x.sendActivityWelfare);
},{isPage:false,isComponent:false,currentFile:'pages/train/common/model.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/train/common/pageid.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.pageIds=void 0;exports.pageIds={wx0e6ed4f51db9d078:{activation:{pageId:"10650047418"},ordinary:{pageId:"10650026051"},grab:{pageId:"10650026053"},coupon:{pageId:"10320672798"},index:{pageId:"10320640935"},list:{pageId:"10320640939"},orderdetail:{pageId:"10320640941"},otherlist:{pageId:"10320672796"},package:{pageId:"10320672795"},passenger:{pageId:"10320672799"},register12306:{pageId:"10320665617"},robshare:{pageId:"10320655842"},timetable:{pageId:"10320672797"},daigoushare:{pageId:"10320672800"},webview:{pageId:"10320674007"},qprevise:{pageId:"10320674380"},inviterob:{pageId:"10650033089"},cancelrob:{pageId:"10320677548"},bupiaolist:{pageId:"10320677769"},zhongzhuan:{pageId:"10650001394"},newguestgifts:{pageId:"10650002842"},addpasg:{pageId:"10650002840"},share:{pageId:"10650008151"},grabrate:{pageId:"10650025889"},fanxian:{pageId:"10650021417"},cashback:{pageId:"10650043812"},stu:{pageId:"10650032124"},invitefriends:{pageId:"10650040966"},shareCoupon:{pageId:"10650068442"}},11048657:{activation:{pageId:"10650047418"},ordinary:{pageId:"10650026051"},grab:{pageId:"10650026053"},coupon:{pageId:"10320672798"},index:{pageId:"10320640935"},list:{pageId:"10320640939"},orderdetail:{pageId:"10320640941"},otherlist:{pageId:"10320672796"},package:{pageId:"10320672795"},passenger:{pageId:"10320672799"},register12306:{pageId:"10320665617"},robshare:{pageId:"10650140764"},timetable:{pageId:"10320672797"},daigoushare:{pageId:"10320672800"},webview:{pageId:"10320674007"},qprevise:{pageId:"10320674380"},inviterob:{pageId:"10650033089"},cancelrob:{pageId:"10320677548"},bupiaolist:{pageId:"10320677769"},zhongzhuan:{pageId:"10650001394"},newguestgifts:{pageId:"10650002842"},addpasg:{pageId:"10650002840"},share:{pageId:"10650008151"},grabrate:{pageId:"10650025889"},result:{pageId:"10650014306"},fanxian:{pageId:"10650021417"},cashback:{pageId:"10650043812"}},wxd18d0e7f7784a6c4:{activation:{pageId:"10650047418"},ordinary:{pageId:"10650070008"},grab:{pageId:"10650026053"},coupon:{pageId:"10320669107"},index:{pageId:"10320655869"},list:{pageId:"10320655868"},orderdetail:{pageId:"10320655866"},otherlist:{pageId:"10320669109"},package:{pageId:"10320669108"},passenger:{pageId:"10320669111"},register12306:{pageId:"10320665618"},robshare:{pageId:"10320655843"},timetable:{pageId:"10320669110"},daigoushare:{pageId:"10320669819"},webview:{pageId:"10320674007"},qprevise:{pageId:"10320674381"},inviterob:{pageId:"10650033089"},cancelrob:{pageId:"10320677552"},bupiaolist:{pageId:"10320677769"},zhongzhuan:{pageId:"10650001394"},newguestgifts:{pageId:"10650002842"},addpasg:{pageId:"10650002840"},share:{pageId:"10650008151"},grabrate:{pageId:"10650025891"},result:{pageId:"10650014306"},fanxian:{pageId:"10650021417"},cashback:{pageId:"10650043812"},stu:{pageId:"10650032124"},invitefriends:{pageId:"10650040966"},shareCoupon:{pageId:"10650068442"}},2017081708237081:{booking:{pageId:"10320674500"},package:{pageId:"10320674501"},passenger:{pageId:"10320674502"},index:{pageId:"10320672612"},list:{pageId:"10320674499"},orderdetail:{pageId:"10320674503"},coupon:{pageId:"10320669107"},otherlist:{pageId:"10320669109"},register12306:{pageId:"10320665618"},robshare:{pageId:"10320655843"},timetable:{pageId:"10320669110"},daigoushare:{pageId:"10320669819"},webview:{pageId:"10320674007"},qprevise:{pageId:"10320674381"},inviterob:{pageId:"10650033089"},cancelrob:{pageId:"10320677549"},bupiaolist:{pageId:"10320677769"},zhongzhuan:{pageId:"10650001394"},newguestgifts:{pageId:"10650002842"},addpasg:{pageId:"10650002840"},share:{pageId:"10650008151"},grabrate:{pageId:"10650025891"},result:{pageId:"10650014306"},fanxian:{pageId:"10650021417"},cashback:{pageId:"10650043812"},invitefriends:{pageId:"10650040966"}}};
},{isPage:false,isComponent:false,currentFile:'pages/train/common/pageid.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/train/common/service/12306.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";
},{isPage:false,isComponent:false,currentFile:'pages/train/common/service/12306.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/train/common/service/success-rate.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";
},{isPage:false,isComponent:false,currentFile:'pages/train/common/service/success-rate.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/train/common/store.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.TrainToolStroe=exports.TrainStationStore=exports.TrainQueryStore=exports.TrainIndexWelfarePopStoreNoLogin=exports.TrainIndexWelfarePopStore=exports.TrainBookStore=exports.TrainActStore=exports.OverseaTrainQueryStore=exports.OverseaStationStore=void 0;var e=require("../../../@babel/runtime/helpers/classCallCheck"),t=require("../../../@babel/runtime/helpers/createClass"),r=require("../../../cwx/cwx"),o=function(){function o(t){e(this,o),wx.j("cXW"),this.key=t}return t(o,[{key:"set",value:function(e){if(wx.j("8oT"),null==e)return r.cwx.setStorageSync(this.key,"");r.cwx.setStorageSync(this.key,e)}},{key:"get",value:function(){return wx.j("oQI"),r.cwx.getStorageSync(this.key)||{}}},{key:"setAttr",value:function(e,t){wx.j("cUM");var r=this.get()||{};t&&t.timeout?t.expiredTime=Date.now()+60*t.timeout*1e3:Array.isArray(t)&&t.forEach((function(e,r){wx.j("7pt"),"[object Object]"===Object.prototype.toString.call(t[r])&&(t[r].expiredTime=Date.now()+60*e.timeout*1e3)})),r[e]=t,this.set(r)}},{key:"getAttr",value:function(e){wx.j("vhC");var t=this.get();return"[object Object]"===Object.prototype.toString.call(t[e])?Date.now()>parseInt(t[e].expiredTime)&&delete t[e]:"[object Array]"===Object.prototype.toString.call(t[e])&&t[e].map((function(r,o){wx.j("Zdd"),Date.now()>parseInt(r.expiredTime)&&t[e].splice(o,1)})),t[e]}},{key:"removeAttr",value:function(e){wx.j("FHs");var t=this.get();delete t[e],this.set(t)}}],[{key:"getInstance",value:function(e){return wx.j("8gQ"),new o(e)}}]),o}();exports.TrainStationStore=o.getInstance("TRAIN_STATION_STORE"),exports.TrainQueryStore=o.getInstance("TRAIN_QUERY_STORE"),exports.TrainBookStore=o.getInstance("TRAIN_BOOK_STORE"),exports.TrainActStore=o.getInstance("TRAIN_ACTIVITY_STORE"),exports.TrainToolStroe=o.getInstance("TRAIN_TOOL_STORE"),exports.OverseaTrainQueryStore=o.getInstance("OVERSEA_TRAIN_QUERY_STORE"),exports.OverseaStationStore=o.getInstance("OVERSEA_STATION_STORE"),exports.TrainIndexWelfarePopStore=o.getInstance("TRAIN_INDEX_WELFARE_POP_STORE_"+r.cwx.user.duid),exports.TrainIndexWelfarePopStoreNoLogin=o.getInstance("TRAIN_INDEX_WELFARE_POP_STORE_NO_LOGIN");
},{isPage:false,isComponent:false,currentFile:'pages/train/common/store.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/train/common/trainConfig.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.useCanary=exports.shared=exports.canaryMap=void 0;var e=require("../../../cwx/cwx"),a=require("./pageid"),r=require("./globalListener");exports.shared=function(){wx.j("gXU");var r=e.cwx.train,n={partnerName:"Ctrip.Train",maxOtherAmount:11,traceChannel:"weixin",childAgeLimit:"2023-01-01"};switch(e.cwx.appId){case"11048657":n.channel="Baidu",n.requestChannel="Train.Baidu",n.traceChannel="baidu";break;case"wxd18d0e7f7784a6c4":n.channel="WX_Train",n.requestChannel="Train.Train",n.traceChannel="train";break;case"2017081708237081":n.channel="AliApp",n.requestChannel="Train.Aliapp",n.traceChannel="alipay";break;case"wx0e6ed4f51db9d078":default:n.channel="WX",n.requestChannel="Train.Ctrip"}return n.pageIds=a.pageIds[e.cwx.appId],n.isTrainApp="Train.Train"===n.requestChannel,n.isCtripApp="Train.Ctrip"===n.requestChannel,n.isAliApp="Train.Aliapp"===n.requestChannel,n.isBaiduApp="Train.Baidu"===n.requestChannel,n.pasCntLimit=5,Object.assign(r,n),r}(),exports.canaryMap={xy:"SHAXY",rb:"SHARB",ali:"SHAALI"},exports.useCanary="";(0,r.globalListenerInit)();
},{isPage:false,isComponent:false,currentFile:'pages/train/common/trainConfig.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/train/common/util.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0});var t={};exports.default=void 0;var n=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator");require("../../../@babel/runtime/helpers/Arrayincludes");var a=require("../../../@babel/runtime/helpers/typeof"),i=require("../../../cwx/cwx"),o=require("./trainConfig"),c=e(require("./cDate")),s=require("./store"),u=require("./model"),d=require("./WXVersion"),f=require("./cValidate");Object.keys(f).forEach((function(e){"default"!==e&&"__esModule"!==e&&(Object.prototype.hasOwnProperty.call(t,e)||e in exports&&exports[e]===f[e]||Object.defineProperty(exports,e,{enumerable:!0,get:function(){return f[e]}}))}));var l={1:"二代身份证",2:"护照",7:"回乡证",8:"台胞证",28:"外国人永久居留身份证",32:"港澳台居民居住证"},w={parseQuery:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";wx.j("ZJI");for(var t={},n=e.replace(/^(\?|#)/,"").split(/&amp;|&/),r=0;r<n.length;r++)if(n[r]){var a=n[r].indexOf("=");-1===a&&(a=n[r].length);var i=n[r].substring(0,a),o=n[r].substring(a+1);t.hasOwnProperty(i)?(Array.isArray(t[i])||(t[i]=[t[i]]),t[i].push(decodeURIComponent(o))):t[i]=decodeURIComponent(o)}return t},jumpToUrl:function(e){if(wx.j("WsQ"),e){if(-1!==e.indexOf("https")||-1!==e.indexOf("http")){var t=JSON.stringify({url:encodeURIComponent(e)});i.cwx.navigateTo({url:"/pages/train/authorise/web/web?data=".concat(t)})}else if(-1!==e.indexOf("appId")){var n,r=e.match(/[?&]([^=&#]+)=([^&#]*)/g);for(var a in r){var o=r[a].split("="),c=o[0].substr(1),s=o[1];"appId"==c&&(n=s)}i.cwx.navigateToMiniProgram({appId:n,path:e,envVersion:"release",success:function(){}})}else i.cwx.navigateTo({url:e});console.log("---------------- navigateTo",e)}},getCurrentCity:function(){wx.j("TiC");var e=i.cwx.locate.getCachedCtripCity();return e?function(e){wx.j("eFh");try{return!!e.data&&e.data.ctripPOIInfo.cityIDList[0].cityName||""}catch(e){console.log("getCurrentCity",e)}}(e):""},formatIdcardSecret:function(e){return wx.j("ZDI"),e?e.replace(/^(.{4})(?:\d+)(.{3})$/,"$1*********$2"):""},formatOtherSecret:function(e){if(wx.j("VQH"),e.length<4)return e;var t=Math.floor(e.length/3),n=e.length-t-1;return e.slice(0,t)+new Array(n).join("*")+e.slice(-2)},randomBirth:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:1;wx.j("FqS");var t=(new Date).getFullYear()-5,n=new Date((new Date).setYear(t)).setDate(e);return new Date(n).toISOString().slice(0,10)},pad:function(e){return wx.j("GVY"),e<10?"0"+e:e},isMobile:function(e,t){return wx.j("kq5"),(t&&"86"!==t?/^[0-9]+.?[0-9]*$/:/^(1[0-9][0-9])\d{8}$/).test(e)},isValidChineseName:function(e){wx.j("TlZ");return/^([\u3400-\u9FFF]{1,20}((?:·|\.)[\u3400-\u9FFF]{1,20})|[\u3400-\u9FFF]{2,20}$|([\u3400-\u9FFF]{1,20}[a-zA-z]{1,20})$)/.test(e)},isValidENName:function(e){return wx.j("0iZ"),!!e&&/^[A-Za-z .·]+$/.test(e.replace(/ /g,""))},handleSeats:function(e){wx.j("4Fc");var t=0;return e.forEach((function(e){wx.j("wXA"),t+=e.SeatInventory})),t},setTitle:function(e){wx.j("TIk"),wx.setNavigationBarTitle({title:e})},setNavigationBarColor:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};wx.j("96K"),w.safeWX("setNavigationBarColor",void 0,e)},canIUse:function(){wx.j("9hs");for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return w.safeWX.apply(w,["canIUse",void 0].concat(t))},safeWX:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:function(){};wx.j("BtZ");for(var n=arguments.length,r=new Array(n>2?n-2:0),a=2;a<n;a++)r[a-2]=arguments[a];return i.cwx[e]?i.cwx[e].apply(i.cwx,r):t.apply(void 0,r)},showLoading:function(e){if(wx.j("twU"),i.cwx.showLoading)return i.cwx.showLoading({title:e||"正在加载",mask:!0});i.cwx.showToast({title:e||"正在加载",icon:"loading",duration:1e4,mask:!0})},hideLoading:function(){if(wx.j("Wn5"),i.cwx.hideLoading)return i.cwx.hideLoading()},showToast:function(e,t,n){wx.j("lEb"),i.cwx.showToast({title:e,icon:t||"success",mask:!0,duration:n||1500})},hideToast:function(){wx.j("lUU"),i.cwx.hideToast()},showModal:function(e){wx.j("cps"),wx.showModal({title:e.title||"提示",content:e.m,showCancel:e.showCancel||!1,cancelText:e.cancelText||"取消",cancelColor:"#19a0f0",confirmText:e.confirmText||"确定",confirmColor:"#19a0f0",success:e.done})},goToHomepage:function(){wx.j("aQk"),o.shared.isTrainApp?i.cwx.switchTab({url:"/pages/trainAuto/index/index"}):i.cwx.switchTab({url:"/pages/home/homepage"})},reLaunchCHome:function(e){wx.j("ZIR"),o.shared.isTrainApp?i.cwx.reLaunch({url:"/pages/trainAuto/index/index"+(e?"?"+e:"")}):i.cwx.reLaunch({url:"/pages/home/homepage"+(e?"?"+e:"")})},goTrainHome:function(e){wx.j("WKn"),o.shared.isTrainApp?i.cwx.reLaunch({url:"/pages/trainAuto/index/index"+(e?"?"+e:"")}):i.cwx.navigateTo({url:"/pages/train/index/index"+(e?"?"+e:"")})},configs:{},setConfig:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]&&arguments[1];return wx.j("CLG"),w.configs[e]=t,t},getConfig:function(e,t){return wx.j("eEk"),w.configs[e]||t},setConfigSwitch:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0;return wx.j("CJe"),w.setConfig(e,!!parseInt(t))},getCalendarInfo:function(e){wx.j("drI");for(var t=(new c.default).addDay(o.shared.preSaleDays),n={},r=c.default.parse(e).getTime(),a=c.default.parse(t.format("Y-n-j"));a.getTime()<=r;)n[a.format("Y-n-j")]={title:"抢"},a=a.addDay(1);return n},isIntersection:function(){wx.j("DK9");for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];if(t.length<2)return!1;var r=new Map,a=!1;return t.forEach((function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];wx.j("j2N"),a||e.forEach((function(e){if(wx.j("pdJ"),!a){if(r[e])return void(a=!0);r[e]=1}}))})),a},validateNaviToMini:function(){return wx.j("cG9"),!!i.cwx.navigateToMiniProgram||(w.showModal({m:"亲爱的 你的微信版本太低啦 无法访问当前页面 快去更新微信APP吧",confirmText:"知道啦"}),!1)},navigateToMiniProgram:function(e){var t=e.path,n=void 0===t?"":t,r=e.envVersion,a=void 0===r?"release":r;wx.j("wyI"),w.validateNaviToMini()&&i.cwx.navigateToMiniProgram({appId:"wxd18d0e7f7784a6c4",envVersion:a,path:n})},getHongKongStationNameShow:function(e){if(wx.j("ObT"),e)return"香港"==e?"中国"+e:e},revertHongKongStationNameShow:function(e){if(wx.j("zr1"),e)return"中国香港"===e?"香港":e},getAbroadOutParams:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};wx.j("iTe");var t=decodeURIComponent(e.fromcity||e.fromCity),n=e.fromcitycode||e.fromCityCode,r=decodeURIComponent(e.tocity||e.toCity),a=e.tocitycode||e.toCityCode,i=e.departuredate||e.departureDate,o=e.departuretimelow||e.departureTimeLow,c=e.utmSource||e.utmsource;return{fromCity:t,fromCityCode:n,toCity:r,toCityCode:a,departureDate:i,departureTimeLow:o,utmSource:c,hasOutParams:e.fromcity||e.fromCity||e.tocity||e.toCity}},getOutParams:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};wx.j("7AW");var t=decodeURIComponent(e.dstation||e.dStation||"上海"),n=decodeURIComponent(e.astation||e.aStation||"北京"),r=decodeURIComponent(e.ddate||e.dDate||e.ddata||e.dData||""),a=decodeURIComponent(e.trainname||e.trainName||"").toUpperCase(),i=decodeURIComponent(e.seat||""),o=e.isgd,c="string"==typeof e.stu?"true"===e.stu:e.stu,s=decodeURIComponent(e.autoFilterDStation||""),u=decodeURIComponent(e.autoFilterAStation||""),d=e.arriveAreaId,f=e.departAreaId,l=e.isPoint;return{dStation:t,aStation:n,departAreaId:f,arriveAreaId:d,dDate:r,isgd:!(!o||"0"==o||"false"==o)&&o,seat:i,trainName:a,stu:!!c,hasOutParams:e.dstation||e.dStation||e.astation||e.aStation||e.dDate||e.ddate||c||o,autoFilterDStation:s,autoFilterAStation:u,isPoint:l}},getDeferred:function(){wx.j("h8j");var e={};return e.promise=new Promise((function(t,n){wx.j("eNs"),e.resolve=t,e.reject=n})),e},_openidPromise:null,getOpenId:function(){return wx.j("TY3"),w._openidPromise||function(){wx.j("ebf");var e=w.getDeferred();if(i.cwx.cwx_mkt.openid||!i.cwx.Observer)e.resolve(i.cwx.cwx_mkt.openid);else{i.cwx.Observer.addObserverForKey("OpenIdObserver",r);var t=80,n=setInterval((function(){wx.j("aMb"),(--t<0||i.cwx.cwx_mkt.openid)&&(clearInterval(n),i.cwx.Observer.removeObserverForKey("OpenIdObserver",r),e.resolve(i.cwx.cwx_mkt.openid))}),100)}return void(w._openidPromise=e.promise);function r(t){wx.j("W5U"),i.cwx.Observer.removeObserverForKey("OpenIdObserver",r),e.resolve(t)}}(),w._openidPromise},getRobShareObj:function(e){var t=e.ArriveStation,n=void 0===t?"":t,r=e.oid,a=void 0===r?"":r,o=e.avatar,c=void 0===o?"":o,s=e.subOrderId,u=void 0===s?"":s,d=e.shareImgs,f=void 0===d?[]:d,l=e.aid,x=void 0===l?"1023020":l,p=e.sid,v=void 0===p?"1625631":p,h=e.success,g=void 0===h?function(){}:h,m=e.fail,y=void 0===m?function(){}:m,j=e.newFeatureFlag,I=e.filterType,C=void 0===I?"":I,T=e.stuFlag,N=void 0===T?0:T,S=e.sharePath,b=void 0===S?"/pages/train/robshare/robshare":S,P=e.ref,O=e.type,D=e.shareKey,F=e.shareUserShareKey,A=e.webviewUrl,M=e.assistSource,k=e.finderUserName,U=e.videoFeedId,E=e.videoBackgroundImageUrl,L=e.guideImgUrl,R=e.shareCardImgUrl;wx.j("rat");var B,K=n?"我正在抢到".concat(n,"的火车票，请求助力"):"我正在抢火车票，请求助力";i.cwx.mkt.getUnion((function(e){wx.j("dGE"),B=e}));var q="".concat(b).concat(-1===b.indexOf("?")?"?":"&","oid=").concat(a,"&stuFlag=").concat(N,"&newFeatureFlag=").concat(j,"&channel=moreShare");A&&(q+="&url="+encodeURIComponent("".concat(A,"?oid=").concat(a,"&stuFlag=").concat(N,"&newFeatureFlag=").concat(j,"&subOrderId=").concat(u,"&allianceid=").concat(x,"&sid=").concat(v))),P&&(q+="&ref="+P),c&&(q+="&avatar="+c),u&&(q+="&subOrderId="+u),O&&(q+="&type="+O),D&&(q+="&shareKey="+D),F&&(q+="&shareUserShareKey="+F),k&&(q+="&finderUserName="+k),U&&(q+="&videoFeedId="+U),E&&(q+="&backgroundImageUrl="+E),L&&(q+="&guideImgUrl="+L),M&&(q+="&assistSource="+M),x&&v?q=w.aidsidPath(q,x,v):B&&(q=w.aidsidPath(q,B.allianceid,B.sid));var _="https://images3.c-ctrip.com/train/wechat/jiasu/onshareapp.jpg";if(f.length)if("time"===C){var G=+new Date,V=f.find((function(e){return G>=+new Date(e.beginTime)&&G<=+new Date(e.endTime)}));_=V&&V.src?V.src:R||"https://images3.c-ctrip.com/train/2023-3/zengzhang/7yue/xinke/img-zhuli@3x.jpg"}else _=f[Math.floor(Math.random()*f.length)];return console.log("分享路径",q),{bu:"train",title:K,path:q,imageUrl:_,success:g,fail:y}},isGaoTie:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";return wx.j("4Eg"),/^G|C/.test(e)},isDongChe:function(e){return wx.j("Kq4"),/^D/.test(e)},isPuKuai:function(e){return wx.j("pll"),/^Z|K|T/.test(e)},getTrainType:function(e){wx.j("FKs");var t="其他";return w.isGaoTie(e)?t="高铁":w.isDongChe(e)?t="动车":w.isPuKuai(e)&&(t="普快"),t},isFirstClassSeat:function(e){return wx.j("bP4"),"一等座"===e},isSecondClassSeat:function(e){return wx.j("BFN"),"二等座"===e},isBussinessClassSeat:function(e){return wx.j("OHK"),"商务座"===e},isHardSeat:function(e){return wx.j("tqj"),"硬座"===e},isSoftSeat:function(e){return wx.j("lnF"),"软座"===e},isHardLieSeat:function(e){return wx.j("UlQ"),"硬卧"===e},isSoftLieSeat:function(e){return wx.j("7G0"),"软卧"===e},isNoSeat:function(e){return wx.j("9b3"),"无座"===e},isCDGTrain:function(e){return wx.j("QCE"),w.isDongChe(e)||w.isGaoTie(e)},isSameTrainType:function(e,t){return wx.j("wd0"),w.getTrainType(e)===w.getTrainType(t)},unique:function(e){wx.j("RT9");for(var t=[],n=0;n<e.length;n++)-1==t.indexOf(e[n])&&t.push(e[n]);return t},getTrainTypes:function(e){wx.j("HXs");var t=["G","D","C"],n=e.map((function(e){return e[0]})).map((function(e){return t.indexOf(e)>-1?e:"O"}));return w.unique(n)},convertBlank:function(e){return wx.j("ZMv"),e&&e.toLowerCase&&("null"==e.toLowerCase()||"undefined"==e.toLowerCase())&&(e=""),e},useMixin:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];wx.j("nDx"),(i._.isArray(t)?t:[t]).forEach((function(t){wx.j("BMb"),t.data&&Object.assign(e.data,t.data),t.methods&&Object.keys(t.methods).forEach((function(n){wx.j("TNH"),e[n]=t.methods[n]}))}))},isAuthValid:function(e){if(wx.j("1yj"),!(e&&e.ResponseStatus&&e.ResponseStatus.Ack&&"Failure"==e.ResponseStatus.Ack))return!0;var t=e.ResponseStatus.Errors;if(t&&t.length>0){var n=t[0].ErrorCode;if(n&&-1!==n.indexOf("MobileRequestFilterException"))return!1}},promisifyModel:function(e,t){return wx.j("WkO"),function(){for(var n=arguments.length,r=new Array(n),a=0;a<n;a++)r[a]=arguments[a];var i;return wx.j("bMV"),t&&t.thisArg?i=t.thisArg:t&&(i=t),new Promise((function(t,n){wx.j("GpM"),r.push((function(e){wx.j("9FK"),t(e)})),r.push((function(e){wx.j("PP4"),n(e)})),r.push((function(){})),e.apply(i,r)}))}},aidsidPath:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"";wx.j("dBn");var r="allianceid=".concat(t,"&sid=").concat(n);return e.indexOf("?")>-1?e+"&".concat(r):e+"?".concat(r)},platform:function(){return wx.j("EEH"),(i.cwx.util.systemInfo||{}).platform||""},isIOS:function(){return wx.j("F2d"),~w.platform().toLowerCase().indexOf("ios")},isAndroid:function(){return wx.j("c1n"),~w.platform().toLowerCase().indexOf("android")},isIphoneX:function(){wx.j("KS6");var e=wx.getSystemInfoSync(),t=e.model.slice(e.model.indexOf("<")+1,e.model.indexOf(">"));return["iPhone10,3","iPhone10,6","iPhone11,2","iPhone11,4","iPhone11,6","iPhone11,8","iPhone12,1","iPhone12,3","iPhone12,5"].findIndex((function(e){return e===t}))>-1},ubtTrace:x,ubtMetric:function(e,t){wx.j("3Gk");var n=i.cwx.getCurrentPage();if(t.channel=o.shared.traceChannel,!t.PageId){var r=null==n?void 0:n.pageId;t.PageId=r}n&&n.ubtTrace&&e&&n.ubtMetric({name:e,tag:t,value:1})},shareTrace:function(e){var t=e.c,n=void 0===t?-1:t,r=e.msg,a=void 0===r?"":r;wx.j("pCU"),x(101880,{c:n,msg:a})},devTrace:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"trian_tinyapp_user_events",t=arguments.length>1?arguments[1]:void 0;wx.j("iF1");var n=i.cwx.getCurrentPage();if(t.channel=o.shared.traceChannel,!t.PageId){var r=null==n?void 0:n.pageId;t.pageId=r}n&&n.ubtTrace&&e&&n.ubtDevTrace(e,t)},ubtFuxiTrace:function(e,t){wx.j("7nv");var n=i.cwx.getCurrentPage();t.channel=o.shared.traceChannel,n&&n.ubtTrace&&e&&n.ubtTrace(e,t)},getUnion:function(){wx.j("dxs");var e=w.getDeferred();return i.cwx.mkt.getUnion((function(t){wx.j("xda"),e.resolve(t)})),e.promise},validateJiulong:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:e.ArriveStation,n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:e.DepartStation;return wx.j("kpc"),!w.isIntersection(["香港","九龙"],[t,n])||(w.showModal({m:"小程序暂不支持购买广州到九龙的车票，请您谅解"}),!1)},delay:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:1e3;return wx.j("UiO"),new Promise((function(t){return setTimeout(t,e)}))},getTicketInfo:function(e){var t=e.orderInfo;return wx.j("F4x"),t.TicketInfos[0]},setObjAttrFalse:function e(t){wx.j("uKl"),Object.keys(t).forEach((function(n){wx.j("E1k"),"object"===a(t[n])?e(t[n]):t[n]=!1}))},handleMemPas:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];wx.j("Zyw");var t=[];o.shared&&o.shared.tmpFailPsg&&o.shared.tmpFailPsg.length&&(e=e.concat(o.shared.tmpFailPsg));return e=e.filter((function(e){return e&&(e.CNName||e.ENFirstName||e.ENLastName)})),i._.each(e,(function(e){wx.j("t9p");var n={};n.Birthday=e.Birthday,n.CNName=e.CNName,n.ENFirstName=e.ENFirstName,n.ENLastName=e.ENLastName,n.IdentityNo=e.IdentityNo,n.IdentityType=e.IdentityType,n.IsENName=e.IsENName,n.IsSelf=e.IsSelf,n.PassengerID=e.PassengerID,n.PassengerType=e.PassengerType,n.CheckStatus=e.CheckStatus,n.CheckStatusName=e.CheckStatusName,n.Nationality=e.Nationality,n.NationalityName=e.NationalityName,n.CountryCode=e.CountryCode,n.ename=e.ENLastName+" "+e.ENFirstName,n.birth=e.Birthday&&e.Birthday.split(" ")[0]||"",n.IsBind=e.IsBind,n.IdentityLimitDate=e.IdentityLimitDate||"",n.noDataType=e.IdentityNoDataType||e.noDataType||0,n.noMaskData=e.IdentityNoMaskData||e.noMaskData||"",n.IdentityNoIsMatch=!!e.IdentityNoIsMatch,n.MobilePhone=e.MobilePhone,n.Email=e.Email,n.convertStu=e.convertStu;var r=l[e.IdentityType];n.idcard=r?{type:e.IdentityType,no:e.IdentityNo,text:l[e.IdentityType],noDataType:e.IdentityNoDataType||e.noDataType||0,noMaskData:e.IdentityNoMaskData||e.noMaskData||"",IdentityNoIsMatch:!!e.IdentityNoIsMatch}:{},n.isChild=2==n.PassengerType,n.needMobile=!n.MobilePhone,n.needEmail=!n.Email,n.pasName=n.IsENName&&(n.ENFirstName||n.ENLastName)||!n.CNName?n.ename:n.CNName,(n.isChild||n.idcard.text&&n.idcard.no)&&t.push(n)})),t},cardTypes:l,cardTypesByName:{"二代身份证":1,"护照":2,"回乡证":7,"台胞证":8,"外国人永久居留身份证":28,"港澳台居民居住证":32},getHours:function(){return wx.j("8j7"),new Array(25).fill().map((function(e,t){return t>9?"".concat(t,":00"):"0".concat(t,":00")}))},sortMemPas:function(e){wx.j("pEE");var t=e.filter((function(e){return wx.j("puY"),e.idcard.text&&e.idcard.no})),n=e.filter((function(e){return wx.j("LSt"),!(e.idcard.text||e.idcard.no)}));return t.concat(n)},goReward:function(e){wx.j("tfv"),e.navigateTo({url:"../summerdetail/summerdetail"})},isUTC8:function(){return wx.j("sQP"),-480===(new Date).getTimezoneOffset()},wait:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0,t=arguments.length>1?arguments[1]:void 0;wx.j("FMT");var n,r=i.cwx.getCurrentPage();if(!t||r.route===t){var a=w.getDeferred();return n=setTimeout(a.resolve,e),{promise:a.promise,timeoutId:n}}clearTimeout(n)},compareVersion:p,isVersionGte:v,canAddMiniapp:function(){wx.j("5LA");var e=i.cwx.getSystemInfoSync().platform;return"ios"===(void 0===e?"":e).toLowerCase()&&v("6.7.1")},addSearch:function(e,t,n){wx.j("Jdh");var r="";if(e.includes("".concat(t,"="))){var a=new RegExp("".concat(t,"=([^=&]*)"));e=e.replace(a,"".concat(t,"=").concat(n))}else e.includes("?")?r+="&":r+="?",r+="".concat(t,"=").concat(n);return e+r},insertActionLog:function(e,t){wx.j("F2I");var n={},r=(new c.default).format("YmdHis"),a=o.shared.channel,s=i.cwx.clientID,f="".concat(r).concat(a).concat(e).concat(s).concat("25pfgff7kn7z9rea5tdznyaerkh7agkt");if(!(f=i.cwx.md5&&i.cwx.md5(f)))return;n.channel=a,n.code=t,n.actionName=e,n.appVersion=d.WXVersion,n.luaVersion="",n.deviceId=s,n.sign=f.toLowerCase(),n.reqTime=r,(0,u.InsertActionLog)(n,(function(e){wx.j("XLR"),console.log("InsertActionLog",e)}))},getArrDiff:function(e,t){return wx.j("spt"),e.concat(t).filter((function(e,t,n){return n.indexOf(e)===n.lastIndexOf(e)}))},openNationality:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1?arguments[1]:void 0;wx.j("R0v");var a=e.title,o=void 0===a?"选择国家/地区":a,c=function(){var e=r(n().mark((function e(){var t;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(wx.j("0Fc"),!s.TrainStationStore.getAttr("mainNationList")){e.next=3;break}return e.abrupt("return");case 3:return e.prev=3,e.next=6,w.promisifyModel(u.getConfigByKeysModel)({keys:["nationality-dictionary"]});case 6:1===(t=e.sent).resultCode&&s.TrainStationStore.setAttr("mainNationList",{data:t.configs[0].data,timeout:43200}),e.next=13;break;case 10:e.prev=10,e.t0=e.catch(3),console.log("获取国籍失败",e.t0);case 13:case"end":return e.stop()}}),e,null,[[3,10]])})));return function(){return e.apply(this,arguments)}}(),d=function(){var e;wx.j("uo9");var n={inlandCities:{cityMainList:null===(e=s.TrainStationStore.getAttr("mainNationList"))||void 0===e?void 0:e.data}||{},interCities:{}};i.cwx.component.city({title:o,handleSearch:function(e,t,r){wx.j("jtJ");var a=[];for(var i in n.inlandCities.cityMainList)/[A-Z]+/.test(i)&&(a=a.concat(n.inlandCities.cityMainList[i]));var o=e.toUpperCase();r(a.filter((function(e){return wx.j("jve"),e.cityName.indexOf(o)>-1||e.code.indexOf(o)>-1||e.anchor===o})))},loadData:function(e){wx.j("f0B"),e(n)},isShowCurrentPosition:!1},(function(e){wx.j("BLs"),t(e)}))};c().then(d)},stringifyQuery:function(e,t){wx.j("jR1");var n="";for(var r in e)if(e.hasOwnProperty(r)){var a=e[r];if(Array.isArray(a))for(var i=0;i<a.length;i++)n+="&"+r+"="+(t?a[i]:encodeURIComponent(a[i]));else n+="&"+r+"="+(t?a:encodeURIComponent(a))}return n.replace("&","")},encodeAES:function(e){wx.j("TcA");var t=i.cwx.aes.enc.Utf8.parse("-!@QWaszx#^GDFUN"),n=i.cwx.aes.enc.Utf8.parse("09,.34ajoydfuEEi");return i.cwx.aes.AES.encrypt(i.cwx.aes.enc.Utf8.parse(e),t,{mode:i.cwx.aes.mode.CBC,padding:i.cwx.aes.pad.Pkcs7,iv:n}).toString()}};function x(e,t){wx.j("gEl");var n=i.cwx.getCurrentPage();t.channel=o.shared.traceChannel,n&&n.ubtTrace&&e&&n.ubtTrace(e,t)}function p(e,t){wx.j("jJC"),e=e.split("."),t=t.split(".");for(var n=Math.max(e.length,t.length);e.length<n;)e.push("0");for(;t.length<n;)t.push("0");for(var r=0;r<n;r++){var a=parseInt(e[r]),i=parseInt(t[r]);if(a>i)return 1;if(a<i)return-1}return 0}function v(e){wx.j("iyw");var t=i.cwx.getSystemInfoSync().version;return p(void 0===t?"0.0.0":t,e)>=0}exports.default=w;
},{isPage:false,isComponent:false,currentFile:'pages/train/common/util.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/train/utils/preloadSkyline.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes"),require("../../../@babel/runtime/helpers/Arrayincludes"),Object.defineProperty(exports,"__esModule",{value:!0}),exports.preLoadSkyline=void 0,require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../cwx/cwx"),r=require("../common/trainConfig");exports.preLoadSkyline=function(i){wx.j("15S");var n=i||(r.shared.isTrainApp?"/pages/trainAuto/index/index":"/pages/train/index/index");n.includes("skyline")&&wx.preloadSkylineView&&wx.preloadSkylineView(),wx.j("lIX"),n.includes("pages/trainAuto/index/index")?e.cwx.reLaunch({url:n}):e.cwx.redirectTo({url:n})};
},{isPage:false,isComponent:false,currentFile:'pages/train/utils/preloadSkyline.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/train/utils/utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.formatNewGuestPopData=exports.alertMetric=void 0;var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../cwx/cwx");exports.alertMetric=function(e,r){wx.j("3Me"),t.cwx.sendUbtByPage.ubtMetric({name:e,value:1,tag:r})},exports.formatNewGuestPopData=function(t){wx.j("dTC");var r=t.RightInfo.DescList,i=r.reduce((function(e,t){return e+t.Price}),0),n={list:null===r?[]:r.filter((function(e){return 1===e.Type}))},u={list:null===r?[]:r.filter((function(e){return 2===e.Type}))};return e(e({},t),{},{priceAmount:i,RightInfoType1:n,RightInfoType2:u})};
},{isPage:false,isComponent:false,currentFile:'pages/train/utils/utils.js'});$gwx45_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_0 || [];
function gz$gwx45_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_0_1
}
function gz$gwx45_XC_0_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_0_2)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_0_2
__WXML_GLOBAL__.ops_cached.$gwx45_XC_0_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([[2,'!'],[[7],[3,'firstStack']]])
Z([3,'scrollMove'])
Z([3,'index-box'])
Z([3,'true'])
Z([a,[3,'height: '],[[7],[3,'systemHeight']],[3,'px;']])
Z([[7],[3,'IsSelf']])
Z([[7],[3,'ArriveStation']])
Z([3,'wrap'])
Z([[2,'!'],[[7],[3,'IsSelf']]])
Z([[2,'||'],[[2,'&&'],[[2,'!'],[[7],[3,'IsSelf']]],[[7],[3,'IsCanAssisted']]],[[2,'&&'],[[2,'&&'],[[7],[3,'IsSelf']],[[2,'=='],[[6],[[7],[3,'RightsInfo']],[3,'Status']],[1,0]]],[[2,'=='],[[7],[3,'GrabOrderStatus']],[1,0]]]])
Z([3,'card-box without-side-margin'])
Z([[2,'&&'],[[7],[3,'showWecom']],[[7],[3,'wecomQRCode']]])
Z([3,'cont'])
Z([[2,'=='],[[6],[[7],[3,'RightsInfo']],[3,'Type']],[1,1]])
Z([[2,'=='],[[6],[[7],[3,'RightsInfo']],[3,'Type']],[1,2]])
Z([[7],[3,'prizeDesc']])
Z(z[6])
Z([3,'card-xinke'])
Z([[2,'=='],[[6],[[7],[3,'RightsInfo']],[3,'Status']],[1,1]])
Z(z[19])
Z([[6],[[7],[3,'AssistedFriendsList']],[3,'length']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'newUserFlag']],[[2,'==='],[[6],[[7],[3,'newCustomerRightInfo']],[3,'RightType']],[1,1]]],[[6],[[7],[3,'newCustomerRightInfo']],[3,'IsHaveRights']]],[[6],[[6],[[7],[3,'newCustomerRightInfo']],[3,'RightList']],[3,'length']]])
Z([[6],[[7],[3,'newCustomerRightInfo']],[3,'RightList']])
Z([3,'onClickGoToTrainActivity'])
Z([3,'ticket-box'])
Z([[7],[3,'item']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'Type']],[1,3]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'newUserFlag']],[[2,'==='],[[6],[[7],[3,'newCustomerRightInfo']],[3,'RightType']],[1,0]]],[[6],[[7],[3,'newCustomerRightInfo']],[3,'IsHaveRights']]],[[6],[[6],[[7],[3,'newCustomerRightInfo']],[3,'RightList']],[3,'length']]])
Z([[2,'&&'],[[7],[3,'otherRightsInfoForCoupon']],[[2,'=='],[[6],[[7],[3,'otherRightsInfoForCoupon']],[3,'Type']],[1,1]]])
Z([[6],[[7],[3,'rules']],[3,'length']])
Z([[7],[3,'showType']])
Z([[2,'=='],[[7],[3,'showType']],[1,'newCustomerRight']])
Z([[2,'=='],[[7],[3,'showType']],[1,'assistSuccess']])
Z([[2,'=='],[[7],[3,'showType']],[1,'receiveFail']])
Z([[2,'=='],[[7],[3,'showType']],[1,'userInfo']])
Z([[2,'=='],[[7],[3,'showType']],[1,'momentsPost']])
Z([3,'hideBackDrop'])
Z([3,'noop'])
Z([3,'share-image'])
Z([3,'354'])
Z([[7],[3,'canvasBg']])
Z([3,'300'])
Z([3,'onSharePictureFailAward'])
Z([3,'onSharePictureSaveAward'])
Z([3,'onSharePictureSuccessAward'])
Z([3,'https://images3.c-ctrip.com/train/app/827/qiangpiao/xcx/BT_baocun.png'])
Z([[7],[3,'qrcodePath']])
Z([3,'88'])
Z([3,'191'])
Z([3,'252'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_0_2);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_0_2
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_0=true;
var x=['./pages/train/2020cashback/canvas-image/canvas-image.wxml','./pages/train/activation/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_0_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx45_XC_0_2()
var xQ=_n('perinfo-protect-float')
_rz(z,xQ,'forceExitMiniapp',0,e,s,gg)
_(r,xQ)
var oJ=_v()
_(r,oJ)
if(_oz(z,1,e,s,gg)){oJ.wxVkey=1
}
var oR=_mz(z,'scroll-view',['bindscroll',2,'class',1,'scrollY',2,'style',3],[],e,s,gg)
var fS=_v()
_(oR,fS)
if(_oz(z,6,e,s,gg)){fS.wxVkey=1
var cT=_v()
_(fS,cT)
if(_oz(z,7,e,s,gg)){cT.wxVkey=1
}
cT.wxXCkey=1
}
else{fS.wxVkey=2
}
var hU=_n('view')
_rz(z,hU,'class',8,e,s,gg)
var oV=_v()
_(hU,oV)
if(_oz(z,9,e,s,gg)){oV.wxVkey=1
}
var cW=_v()
_(hU,cW)
if(_oz(z,10,e,s,gg)){cW.wxVkey=1
var lY=_n('view')
_rz(z,lY,'class',11,e,s,gg)
var aZ=_v()
_(lY,aZ)
if(_oz(z,12,e,s,gg)){aZ.wxVkey=1
}
else{aZ.wxVkey=2
var e2=_n('view')
_rz(z,e2,'class',13,e,s,gg)
var b3=_v()
_(e2,b3)
if(_oz(z,14,e,s,gg)){b3.wxVkey=1
}
var o4=_v()
_(e2,o4)
if(_oz(z,15,e,s,gg)){o4.wxVkey=1
}
b3.wxXCkey=1
o4.wxXCkey=1
_(aZ,e2)
var t1=_v()
_(aZ,t1)
if(_oz(z,16,e,s,gg)){t1.wxVkey=1
}
t1.wxXCkey=1
}
aZ.wxXCkey=1
_(cW,lY)
}
else if(_oz(z,17,e,s,gg)){cW.wxVkey=2
var x5=_n('view')
_rz(z,x5,'class',18,e,s,gg)
var o6=_v()
_(x5,o6)
if(_oz(z,19,e,s,gg)){o6.wxVkey=1
}
var f7=_v()
_(x5,f7)
if(_oz(z,20,e,s,gg)){f7.wxVkey=1
var c8=_v()
_(f7,c8)
if(_oz(z,21,e,s,gg)){c8.wxVkey=1
}
c8.wxXCkey=1
}
o6.wxXCkey=1
f7.wxXCkey=1
_(cW,x5)
}
else if(_oz(z,22,e,s,gg)){cW.wxVkey=3
var h9=_v()
_(cW,h9)
var o0=function(oBB,cAB,lCB,gg){
var tEB=_mz(z,'view',['bindtap',24,'class',1,'data-right-info',2],[],oBB,cAB,gg)
var eFB=_v()
_(tEB,eFB)
if(_oz(z,27,oBB,cAB,gg)){eFB.wxVkey=1
}
eFB.wxXCkey=1
_(lCB,tEB)
return lCB
}
h9.wxXCkey=2
_2z(z,23,o0,e,s,gg,h9,'item','index','')
}
else if(_oz(z,28,e,s,gg)){cW.wxVkey=4
}
else if(_oz(z,29,e,s,gg)){cW.wxVkey=5
}
else{cW.wxVkey=6
}
var oX=_v()
_(hU,oX)
if(_oz(z,30,e,s,gg)){oX.wxVkey=1
}
oV.wxXCkey=1
cW.wxXCkey=1
oX.wxXCkey=1
_(oR,hU)
fS.wxXCkey=1
_(r,oR)
var lK=_v()
_(r,lK)
if(_oz(z,31,e,s,gg)){lK.wxVkey=1
}
var aL=_v()
_(r,aL)
if(_oz(z,32,e,s,gg)){aL.wxVkey=1
}
var tM=_v()
_(r,tM)
if(_oz(z,33,e,s,gg)){tM.wxVkey=1
}
var eN=_v()
_(r,eN)
if(_oz(z,34,e,s,gg)){eN.wxVkey=1
}
var bO=_v()
_(r,bO)
if(_oz(z,35,e,s,gg)){bO.wxVkey=1
}
var oP=_v()
_(r,oP)
if(_oz(z,36,e,s,gg)){oP.wxVkey=1
var bGB=_mz(z,'view',['catchtap',37,'catchtouchmove',1,'class',2],[],e,s,gg)
var oHB=_mz(z,'canvas-image',['backgroundHeight',40,'backgroundUrl',1,'backgroundWidth',2,'bind:fail',3,'bind:savesuccess',4,'bind:success',5,'btnUrl',6,'pagePath',7,'qrcodeWidth',8,'qrcodeX',9,'qrcodeY',10],[],e,s,gg)
_(bGB,oHB)
_(oP,bGB)
}
oJ.wxXCkey=1
lK.wxXCkey=1
aL.wxXCkey=1
tM.wxXCkey=1
eN.wxXCkey=1
bO.wxXCkey=1
oP.wxXCkey=1
oP.wxXCkey=3
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/2020cashback/canvas-image/canvas-image.wxml'] = [$gwx45_XC_0, './pages/train/2020cashback/canvas-image/canvas-image.wxml'];else __wxAppCode__['pages/train/2020cashback/canvas-image/canvas-image.wxml'] = $gwx45_XC_0( './pages/train/2020cashback/canvas-image/canvas-image.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/activation/index.wxml'] = [$gwx45_XC_0, './pages/train/activation/index.wxml'];else __wxAppCode__['pages/train/activation/index.wxml'] = $gwx45_XC_0( './pages/train/activation/index.wxml' );
	;__wxRoute = "pages/train/2020cashback/canvas-image/canvas-image";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/2020cashback/canvas-image/canvas-image.js";define("pages/train/2020cashback/canvas-image/canvas-image.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../common/util")),t=(0,require("../../common/model").createModel)({channel:"17076",path:"getWxqrCode"}),n=function(){return wx.getSystemInfoSync().screenWidth};Component({properties:{backgroundWidth:{type:[Number,String],value:0},backgroundHeight:{type:[Number,String],value:0},qrcodeWidth:{type:[Number,String],value:0},qrcodeHeight:{type:[Number,String],value:0},qrcodeX:{type:[Number,String],value:0},qrcodeY:{type:[Number,String],value:0},backgroundUrl:{type:[String],value:""},btnUrl:{type:[String],value:"https://images3.c-ctrip.com/train/app/824/butie/fenxiang_BT.png"},pagePath:{type:[String],value:""},btnStyle:{type:[String],value:""},btnText:{type:[String],value:""},title:{type:[String],value:""},subTitle:{type:[String],value:""},subTitle2:{type:[String],value:""},yaoTitle:{type:[String],value:""},donationTellTitle:{type:[String],value:""},donationShareTitle:{type:[String],value:""},donationShareSubTitle:{type:[String],value:""}},data:{showBtn:!1},attached:function(){console.log(n());var e=this.data,t=e.backgroundWidth,i=e.backgroundHeight,a=e.qrcodeWidth,o=e.qrcodeHeight,r=e.qrcodeX,u=e.qrcodeY,c=t?parseInt(t):.85*n(),s=i?parseInt(i):1.28*c,l=a?parseInt(a):.3*c,g=o?parseInt(o):l,d=r?parseInt(r):(c-l)/2,h=u?parseInt(u):.765*c;console.log(c,s,l,g,d,h),this.setData({backgroundWidth:c,backgroundHeight:s,qrcodeWidth:l,qrcodeHeight:g,qrcodeX:d,qrcodeY:h})},ready:function(){var e=this;setTimeout((function(){wx.j("6qk"),e.getQRCodeImageUrl().then((function(t){return e.drawCanvas(t)})).catch((function(){wx.j("3ZG"),e.triggerEvent("fail",{msg:"生成图片失败，请稍候再试"})}))}),2e3)},methods:{getQRCodeImageUrl:function(){wx.j("7HZ");var e={ActivityCode:"CtripWXActivateCashBack0001",Page:"pages/market/unlimitQRCode/index",path:this.data.pagePath,PathName:"H5_robaccelerate"};return new Promise((function(n,i){wx.j("e6E"),t(e,(function(e){wx.j("Auc"),1===e.RetCode?n(e.QrUrl):i(e)}))}))},loadBackgroundImage:function(){wx.j("G84");var e=this.data.backgroundUrl;return new Promise((function(t,n){wx.j("0Qw"),wx.getImageInfo({src:e,success:function(e){wx.j("IOF"),t(e)},fail:function(){wx.j("lMY"),n()}})}))},loadQRCodeImage:function(e){return wx.j("NkZ"),new Promise((function(t,n){wx.j("Kic"),wx.getImageInfo({src:e,success:function(e){wx.j("VpM"),t(e)},fail:function(){wx.j("32G"),n()}})}))},drawCanvas:function(e){var t=this;wx.j("8dk");var n=this.properties,i=n.backgroundWidth,a=n.backgroundHeight,o=n.qrcodeWidth,r=n.qrcodeHeight,u=n.qrcodeX,c=n.qrcodeY,s=n.title,l=n.subTitle,g=n.subTitle2,d=n.yaoTitle,h=n.donationTellTitle,f=n.donationShareTitle,w=n.donationShareSubTitle;Promise.all([this.loadBackgroundImage(),this.loadQRCodeImage(e)]).then((function(e){wx.j("QeO");var n=wx.createCanvasContext("myImage",t);n.drawImage(e[0].path,0,0,i,a),n.drawImage(e[1].path,u,c,o,r),n.fillStyle="#FFFFFF",n.setFontSize(20),n.setTextAlign("center"),n.fillText(s,160,52),n.setFontSize(16),n.fillText(l,160,80),n.fillText(g,160,100),n.fillText(h,130,100),n.fillText(f,140,100),n.fillText(w,140,120),n.font="bold 20px sans-serif",n.fillStyle="#F7D1A3",n.fillText(d,136,80),n.draw(),t.setData({showBtn:!0}),t.triggerEvent("success",{msg:"生成图片成功"})})).catch((function(e){return console.log(e)}))},checkAuthority:function(){return wx.j("KL9"),new Promise((function(e,t){wx.j("N3c"),wx.getSetting({success:function(n){wx.j("17M"),n.authSetting["scope.writePhotosAlbum"]?e():wx.authorize({scope:"scope.writePhotosAlbum",success:function(){wx.j("kTb"),e()},fail:function(){wx.j("nA1"),t()}})}})}))},generateImageFilePath:function(){var e=this;wx.j("G5s");var t=this.data,n=t.backgroundWidth,i=t.backgroundHeight;return new Promise((function(t,a){wx.j("yX3"),wx.canvasToTempFilePath({x:0,y:0,width:n,height:i,destWidth:2*n,destHeight:2*i,canvasId:"myImage",success:function(e){return t(e)},fail:function(){return a()}},e)}))},saveImageToPhotosAlbum:function(e){return wx.j("V5U"),new Promise((function(t,n){wx.j("UFU"),wx.saveImageToPhotosAlbum({filePath:e,success:function(e){return t(e)},fail:function(){return n()}})}))},handleSave:function(){var t=this;wx.j("AXx"),this.checkAuthority().then((function(){wx.j("7js"),e.default.showLoading("保存中..."),t.generateImageFilePath().then((function(n){wx.j("dAf"),t.saveImageToPhotosAlbum(n.tempFilePath).then((function(){wx.j("5Qk"),e.default.hideLoading(),t.triggerEvent("savesuccess",{})}),(function(){return e.default.hideLoading()}))}))}),(function(){return wx.j("8iO"),wx.showModal({title:"授权失败",content:"请在小程序设置界面（「右上角」-「关于」-「右上角」-「设置」）中打开「保存到相册」",confirmText:"去设置",cancelText:"取消",success:function(e){wx.j("woM"),e.confirm&&wx.openSetting({success:function(e){wx.j("n1T"),e.authSetting["scope.writePhotosAlbum"]&&t.handleSave()}})}})}))},noop:function(){}}});
},{isPage:false,isComponent:true,currentFile:'pages/train/2020cashback/canvas-image/canvas-image.js'});require("pages/train/2020cashback/canvas-image/canvas-image.js");;__wxRoute = "pages/train/activation/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/activation/index.js";define("pages/train/activation/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/typeof"),r=require("../../../@babel/runtime/helpers/objectSpread2"),n=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),s=require("../../../cwx/cwx"),i=e(require("../common/TPage")),o=require("../common/model"),c=require("../common/common"),u=require("../common/trainConfig"),d=e(require("../common/util")),f=require("../common/store"),h=e(require("../common/cDate")),l=require("../common/components/NewCustomerRight/newcustomerMixin"),p=wx.getSystemInfoSync(),g={checkPerformance:!0,pageId:u.shared.pageIds.activation.pageId,data:{IsAssisted:!1,timeOutEvent:null,showType:"",statusBarHeight:p.statusBarHeight,IsSelf:!1,GrabOrderStatus:0,ArriveStation:"",newCustomersRights:null,RightsInfo:{Type:0},prizeDesc:"",OtherRightsInfoList:[],expiredTime:"",IsCanAssisted:!0,AssistedFriendsList:[],rules:[],userInfo:null,loginFlag:!1,IsHaveStudentPassenage:!1,canvasBg:"https://images3.c-ctrip.com/train/app/827/qiangpiao/xcx/pic_xcx_pyq.png",otherRightsInfoForCoupon:{},usertype:1,newUserFromType:22,newCustomerRightInfo:{},newUserFlag:!1,showWecom:!1,wecomQRCode:""},onLoad:function(e){var t=this;return a(n().mark((function r(){var a,i,o;return n().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return wx.hideShareMenu(),a=e.OrderNumber,i=e.Avatar,o=e.usertype,t.OrderNumber=a,t.setData({Avatar:i,usertype:o}),d.default.ubtTrace(222595,{PageId:10650047418,userType:t.data.usertype}),r.next=7,t.getConfigs();case 7:t.checkUserInfo(),1==getCurrentPages().length&&t.setData({firstStack:!0}),s.cwx.getSystemInfo({success:function(e){wx.j("EUG");var r=e.windowHeight,n=e.statusBarHeight;t.setData({systemHeight:r,statusBarHeight:n})}});case 11:case"end":return r.stop()}}),r)})))()},onShow:function(){var e=this;return a(n().mark((function t(){return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:s.cwx.user.wxLogin((function(e){return console.log("刷新登录态")})),s.cwx.user.isLogin()?s.cwx.user.checkLoginStatusFromServer((function(t){wx.j("Qcj"),t?e.setData({loginFlag:!0}):(s.cwx.user.logout((function(){wx.j("dB1"),console.log("logout")})),e.setData({loginFlag:!1})),e.onShowLoginCb()})):(e.setData({loginFlag:!1}),e.onShowLoginCb());case 2:case"end":return t.stop()}}),t)})))()},onShowLoginCb:function(){var e=this;return a(n().mark((function t(){var r,a,s,i,o,c,u,d,f,h,p,g,w,m,x,v;return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.j("L2C"),t.next=3,e.getLandingPageData();case 3:return r=t.sent,a=r.IsCanAssisted,s=r.RetCode,i=r.IsSelf,t.prev=7,t.next=10,l.newcustomerMixin.trainGetNewGuestInfo();case 10:e.setData({newUserFlag:!0}),t.next=15;break;case 13:t.prev=13,t.t0=t.catch(7);case 15:if(!e.data.loginFlag||!e.data.IsHaveStudentPassenage){t.next=41;break}return t.next=18,e.getStudentRightsInfo();case 18:if(o=t.sent,c=o.ReceiveCardUrl,u=o.IsCanReceive,d=o.IsReceived,f=o.CardDetailUrl,!d){t.next=33;break}return t.next=26,e.getStudentRights();case 26:h=t.sent,p=(p=h.TrainRightsList)&&p.slice(0,4),g={TrainRightsList:p,ReceiveCardUrl:c,IsReceived:d,CardDetailUrl:f,IsCanReceive:u},e.setData({studentsCardsInfo:g}),t.next=41;break;case 33:if(!u){t.next=41;break}return t.next=36,e.getStudentRightsList();case 36:w=t.sent,m=(m=w.TrainRightsList)&&m.slice(0,4),x={TrainRightsList:m,ReceiveCardUrl:c,IsReceived:d,CardDetailUrl:f,IsCanReceive:u},e.setData({studentsCardsInfo:x});case 41:return e.ubtTrace("train_student_newbieent",!!e.data.studentsCardsInfo&&(e.data.IsSelf||!e.data.IsSelf&&!e.data.IsCanAssisted)),t.next=44,l.newcustomerMixin.getUserNewCustomerRight(e,e.data.newUserFromType);case 44:if((a||i)&&e.data.loginFlag){t.next=50;break}return t.next=47,e.checkCanReceiveRights();case 47:v=t.sent,e.setData({canReceiveNewCustomerRight:v.IsCanReceive}),!v.IsCanReceive&&e.data.loginFlag||e.getNewCustomerRights().then((function(t){if(wx.j("kq3"),1==t.RetCode&&t.RightList){var r=t.RightList,n=t.OriginPrice;e.setData({newCustomerRightInfo:{RightList:r,OriginPrice:n}})}}));case 50:if(1!=s){t.next=54;break}return t.abrupt("return",Promise.resolve());case 54:return t.abrupt("return",Promise.reject());case 55:case"end":return t.stop()}}),t,null,[[7,13]])})))()},getLandingPageData:function(){var e=this;return a(n().mark((function t(){var r,a,s,i,c,u,f,l,p,g,w,m,x,v,y;return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.j("smu"),d.default.showLoading("正在加载"),r={OrderNumber:e.OrderNumber},t.next=5,d.default.promisifyModel(o.ActivationLandingPageInfoModel)(r);case 5:if(1!=(a=t.sent).RetCode){t.next=15;break}return d.default.hideLoading(),s=a.ArriveStation,i=a.AssistedFriendsList,c=a.GrabOrderStatus,u=a.IsSelf,f=a.IsCanAssisted,l=a.IsHaveStudentPassenage,p=a.NotCanAssistedReason,g=a.RightsInfo,w=a.FreeActivateFriendsNumber,m=a.prizeDesc,x=a.OtherRightsInfoList,v=a.IsAssisted,e.setData({ArriveStation:s,AssistedFriendsList:i,GrabOrderStatus:c,IsSelf:u,IsCanAssisted:f,IsHaveStudentPassenage:l,NotCanAssistedReason:p,RightsInfo:g,FreeActivateFriendsNumber:w,prizeDesc:m,OtherRightsInfoList:x,IsAssisted:v}),x&&x.find((function(e){return 1==e.Type}))&&(y=h.default.parse(x.find((function(e){return 1==e.Type})).ExpiredTime.slice(0,8)).format("Y-m-d"),e.setData({otherRightsInfoForCoupon:x.find((function(e){return 1==e.Type})),expiredTime:y}),d.default.ubtTrace("s_trn_c_trace_10650047418",{exposureType:"normal",bizKey:"vipRightOldExposure",userType:e.data.usertype})),(0==(null==g?void 0:g.Status)&&!u&&f||u&&0==(null==g?void 0:g.Status)&&0==c)&&d.default.ubtTrace("s_trn_c_trace_10650047418",{exposureType:"normal",bizKey:"vipRightNewExposure",userType:e.data.usertype}),t.abrupt("return",Promise.resolve(a));case 15:return d.default.showToast(a.RetMessage||"网络错误，请稍后再试 :(","none"),t.abrupt("return",Promise.reject());case 17:case"end":return t.stop()}}),t)})))()},getAssistedFriendList:function(){wx.j("JWC");var e={OrderNumber:this.OrderNumber};return d.default.promisifyModel(o.GetActivateAssistedFriendsInfoModel)(e)},checkCanReceiveRights:function(){return wx.j("dD5"),d.default.promisifyModel(o.IsCanReceiveNewCustomerRightsModel)({})},getStudentRightsInfo:function(){wx.j("z2z");return d.default.promisifyModel(o.StudentCardInfoModel)({ChannelName:"ctripwx",FromType:""})},getNewCustomerRights:function(){wx.j("kaf");var e={Channel:"ctripwx",FromType:this.data.newUserFromType};return d.default.promisifyModel(o.NewCustomersRightsDetailModel)(e)},getStudentRights:function(){wx.j("mbR");return d.default.promisifyModel(o.GetStudentCardDetailInfoModel)({Channel:"ctripwx"})},getStudentRightsList:function(){wx.j("8zR");return d.default.promisifyModel(o.StudentCardDetailModel)({Channel:"ctripwx"})},getVipRightsInfo:function(){wx.j("ieT");return d.default.promisifyModel(o.UserNewCustomersRightsInfoModel)({Channel:"ctripwx"})},getConfigs:function(){var e=this;return a(n().mark((function t(){return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:wx.j("Qyf"),(0,c.getConfigInfoJSON)("train_wx_activation_rule").then((function(t){wx.j("rGa"),e.setData({rules:t})}));case 2:case"end":return t.stop()}}),t)})))()},showShareBoard:function(){wx.j("SAD"),this.setData({canvasBg:1==this.data.RightsInfo.Type?"https://images3.c-ctrip.com/train/app/827/qiangpiao/xcx/pic_xcx_pyq.png":"https://images3.c-ctrip.com/train/app/827/qiangpiao/xcx/pic_xcx_studengt_fenxiang.png",showType:"shareBoard"})},hideBackDrop:function(){wx.j("Mvn"),this.setData({showType:""})},vipRightToBuy:function(e){wx.j("KGc");var t=e.currentTarget.dataset.buytype;d.default.ubtTrace("c_trn_c_10650047418",{bizKey:"vipRightOldtoBuy",scene:t}),this.buyTicket()},buyTicket:function(){wx.j("U9h");d.default.goTrainHome("OrderSource=TRA_Rights_Share_844Version")},doAssist:function(){var e=this;return a(n().mark((function t(){return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:wx.j("npJ"),e.assist().then(a(n().mark((function t(){return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:wx.j("sCe"),e.data.newUserFlag&&e.receiveNewCustomerRight();case 2:case"end":return t.stop()}}),t)})))).catch((function(e){wx.j("KPo"),console.log(e)}));case 2:case"end":return t.stop()}}),t)})))()},assist:function(){var e=this;return a(n().mark((function t(){var r,a;return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.j("hTw"),d.default.showLoading("激活中"),r={OrderNumber:e.OrderNumber,PhotoUrl:e.data.userInfo&&e.data.userInfo.avatarUrl,NickName:e.data.userInfo&&e.data.userInfo.nickName},t.next=5,d.default.promisifyModel(o.FreeReceiveVipGrabRightsHelpModel)(r);case 5:return a=t.sent,t.next=8,e.getLandingPageData();case 8:if(d.default.hideLoading(),1!=a.RetCode||!a.IsSuccess){t.next=14;break}return d.default.showToast("助力成功"),t.abrupt("return",Promise.resolve());case 14:return e.hideBackDrop(),d.default.showToast(a.RetMessage||"激活失败，请稍后再试 :(","none"),t.abrupt("return",Promise.reject());case 17:case"end":return t.stop()}}),t)})))()},getUserInfoAndAsssit:function(e){wx.j("MDJ"),this.hideBackDrop(),e.detail&&"getUserInfo:ok"===e.detail.errMsg&&this.setData({userInfo:JSON.parse(e.detail.rawData)}),this.doAssist()},getUserProfileAndAssist:function(){var e,t=this;wx.j("pF4"),this.hideBackDrop();try{wx.getUserProfile({desc:"用于完善会员资料",success:(e=a(n().mark((function e(a){return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.j("z2c"),d.default.ubtTrace(222590,{PageId:10650047418,userType:t.data.usertype,subResult:1}),d.default.ubtTrace("c_trn_c_10650047418",{bizKey:"nicknameAuthClick",result:1}),t.setData({userInfo:a.userInfo}),f.TrainActStore.setAttr("USERINFO",r(r({},a.userInfo),{},{openid:s.cwx.cwx_mkt.openid})),e.next=7,t.getWecomEntranceAlreadyAdd();case 7:e.sent?t.doAssist():(t.setData({showWecom:!0}),d.default.ubtTrace("s_trn_c_trace_10650047418",{bizKey:"WecomAddFriendExposure",userType:t.data.usertype}),console.log("showwecom style"));case 9:case"end":return e.stop()}}),e)}))),function(t){return e.apply(this,arguments)}),fail:function(){wx.j("THo"),d.default.ubtTrace("c_trn_c_10650047418",{bizKey:"nicknameAuthClick",result:0}),t.doAssist(),d.default.ubtTrace(222590,{PageId:10650047418,userType:t.data.usertype,subResult:2})}})}catch(e){this.doAssist()}},loginAndAssist:function(e){var t=this;return a(n().mark((function e(){return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:wx.j("7uo"),t.myAuthorize({success:function(){var e=a(n().mark((function e(){return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.j("NiS"),t.setData({loginFlag:!0}),e.next=4,t.onShowLoginCb();case 4:if(!t.data.userInfo){e.next=11;break}return e.next=7,t.getWecomEntranceAlreadyAdd();case 7:e.sent?t.doAssist():(t.setData({showWecom:!0}),d.default.ubtTrace("s_trn_c_trace_10650047418",{bizKey:"WecomAddFriendExposure",userType:t.data.usertype}),console.log("showwecom style")),e.next=14;break;case 11:d.default.ubtTrace("c_trn_c_10650047418",{bizKey:"nicknameAuthExposure",userType:t.data.usertype}),t.setData({showType:"userInfo"}),d.default.ubtTrace(222589,{PageId:10650047418,userType:t.data.usertype});case 14:case"end":return e.stop()}}),e)})));return function(){return e.apply(this,arguments)}}(),reject:function(){wx.j("X0v"),d.default.showToast("授权成功后才可助力哦","none")}});case 2:case"end":return e.stop()}}),e)})))()},receiveStudentRight:function(){var e=this;return a(n().mark((function t(){return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:wx.j("u0w"),e.ubtTrace("train_student_newbiepop",e.data.studentsCardsInfo&&e.data.studentsCardsInfo.IsCanReceive),e.data.studentsCardsInfo&&e.data.studentsCardsInfo.IsCanReceive?(d.default.hideLoading(),e.setData({showType:"studentCard"}),e.onShowLoginCb()):(d.default.hideLoading(),e.receiveNewCustomerRight());case 3:case"end":return t.stop()}}),t)})))()},receiveNewCustomerRight:function(){var e=this;return a(n().mark((function t(){return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.j("yRz"),d.default.showLoading(),t.next=4,l.newcustomerMixin.getUserNewCustomerRight(e,e.data.newUserFromType);case 4:if(!e.data.newCustomerRightInfo.IsHaveRights){t.next=7;break}return d.default.hideLoading(),t.abrupt("return");case 7:return t.abrupt("return",l.newcustomerMixin.checkCanReceiveNewCustomerRight().then((function(){return l.newcustomerMixin.getNewCustomerRights(e,e.data.newUserFromType)})).then((function(){wx.j("Rip");var t="a"==e.data.newCustomerRightInfo.AbValue?0:1;return l.newcustomerMixin.receiveNewCustomerRight(e.data.newUserFromType,t,{OpenId:s.cwx.cwx_mkt.openid||""})})).then(function(){var t=a(n().mark((function t(r){return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(wx.j("MF8"),1!==r.RetCode||!r.IsReceiveSuccess||!e.data.newCustomerRightInfo.RightList.length){t.next=8;break}return t.next=4,l.newcustomerMixin.getUserNewCustomerRight(e,e.data.newUserFromType);case 4:d.default.hideLoading(),d.default.showToast("恭喜你，领取成功","none"),t.next=9;break;case 8:d.default.hideLoading();case 9:console.log(r,e.data.newCustomerRightInfo.RightList,"zzzzzzzzz");case 10:case"end":return t.stop()}}),t)})));return function(e){return t.apply(this,arguments)}}()).catch((function(){wx.j("pgM"),d.default.hideLoading(),d.default.showToast("抱歉，仅限火车票新用户领取","none")})));case 8:case"end":return t.stop()}}),t)})))()},loginAndReceiveNewCustomerRight:function(e){var t,r=this;wx.j("t4a"),this.myAuthorize({success:(t=a(n().mark((function e(){var t,a;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.j("PLV"),r.setData({loginFlag:!0}),e.next=4,r.onShowLoginCb();case 4:return e.next=6,r.checkCanReceiveRights();case 6:t=e.sent,a=t.IsCanReceive,1==t.RetCode&&a?r.buyTicket():r.setData({showType:"receiveFail"});case 10:case"end":return e.stop()}}),e)}))),function(){return t.apply(this,arguments)}),reject:function(){wx.j("7Mp"),d.default.showToast("授权成功后才可领取","none")}})},shareMoments:function(){wx.j("C0y"),d.default.showLoading();var e="pages/train/activation/index?OrderNumber=".concat(this.OrderNumber,"&Avatar=").concat(this.data.Avatar),t=u.shared.isTrainApp?e:"pages/home/homepage?toUrl=".concat(encodeURIComponent("/".concat(e)));this.setData({qrcodePath:t,showType:"momentsPost"})},onSharePictureSuccessAward:function(){wx.j("2td"),d.default.hideLoading()},onSharePictureSaveAward:function(e){var t=this;wx.j("nrL"),console.log(e),wx.showModal({title:"提示",content:"图片保存成功，快去发个朋友圈吧~",showCancel:!1,success:function(){wx.j("GAJ"),t.setData({showShareImagesAward:!1}),t.hideBackDrop()}})},onSharePictureFailAward:function(e){wx.j("MW0"),console.log(e.detail),this.data.showShareImagesAward&&(d.default.hideLoading(),d.default.showToast(e.detail.msg||"保存失败 请稍后重试:(","none"))},onShareAppMessage:function(e){var t="pages/train/activation/index?OrderNumber=".concat(this.OrderNumber,"&Avatar=").concat(this.data.Avatar),r=u.shared.isTrainApp?t:"pages/home/homepage?toUrl=".concat(encodeURIComponent("/".concat(t)));return{title:"button"==e.from&&"right"===e.target.id?"VIP抢票这里竟然免费了！推荐你也试试":"我正在激活VIP抢票特权，你也可以领",bu:"train",path:r,imageUrl:this.data.RightsInfo&&1==this.data.RightsInfo.Type?"https://images3.c-ctrip.com/train/app/827/qiangpiao/xcx/xcx_fm_xinke.png":"https://images3.c-ctrip.com/train/app/827/qiangpiao/xcx/xcx_fm_students.png"}},myAuthorize:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=e.success,n=e.reject,a=void 0===n?function(e){wx.j("eiy"),e||(e={}),e.param&&"object"===t(e.param)||(e.param={}),e.callback&&"function"==typeof e.callback||(e.callback=function(){}),s.cwx.user.login(e)}:n;wx.j("aBe"),s.cwx.user.login({param:{},callback:function(e){return wx.j("v41"),"0"===e.ReturnCode?r():a()}})},checkUserInfo:function(){wx.j("tT7");var e=d.default.getDeferred(),t=f.TrainActStore.getAttr("USERINFO");return t&&t.openid==s.cwx.cwx_mkt.openid&&this.setData({userInfo:t}),e.promise},toRightDetailPage:function(e){wx.j("vCw");var t=e.currentTarget.dataset.url;t&&(t.indexOf("https")>-1?this.navigateTo({url:"../webview/webview",data:{url:t}}):this.navigateTo({url:t}))},goBack:function(){wx.j("Ld2"),s.cwx.navigateBack()},scrollMove:function(e){wx.j("Qix"),console.log(e),e.detail.scrollTop>60?this.setData({scollMove:!0}):this.setData({scollMove:!1})},onPullDownRefresh:function(){this.onShowLoginCb().then(wx.stopPullDownRefresh).catch(wx.stopPullDownRefresh)},noop:function(){},showCouponDoc:function(){wx.j("Ukr"),this.setData({showType:"couponDialog"})},assistActivateButton:function(e){var t=this;return a(n().mark((function r(){var a,s;return n().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(wx.j("OaL"),d.default.ubtTrace("c_trn_c_10650047418",{bizKey:"vipRightNewAssistActivate",userType:t.data.usertype}),console.log("assistActivateButton"),1!=(a=e.currentTarget.dataset.bindtype)){r.next=11;break}return r.next=7,t.getWecomEntranceAlreadyAdd();case 7:s=r.sent,t.data.userInfo&&!s?(t.setData({showWecom:!0}),d.default.ubtTrace("s_trn_c_trace_10650047418",{bizKey:"WecomAddFriendExposure",userType:t.data.usertype}),console.log("showwecom style")):t.doAssist(),r.next=12;break;case 11:3==a&&t.getUserProfileAndAssist();case 12:case"end":return r.stop()}}),r)})))()},onClickGoToTrainActivity:function(e){var t;wx.j("E8G");var r=(null==e||null===(t=e.currentTarget)||void 0===t?void 0:t.dataset).rightInfo;3===(null==r?void 0:r.Type)&&this.navigateTo({url:r.JumpUrl})},getWecomEntranceAlreadyAdd:function(){var e=this;return a(n().mark((function t(){var r,a,i;return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.j("oI8"),d.default.showLoading(),t.prev=2,t.next=5,(0,c.getConfigByKeysPromise)({keys:["wechat-activation-config"]});case 5:if(1==(r=t.sent).resultCode){t.next=8;break}throw"配置获取失败";case 8:if(r.configs[0].data.wecomEntranceSwitch){t.next=12;break}return d.default.hideLoading(),t.abrupt("return",!0);case 12:return a={entryId:"71e649ac9a2e48bea24ec41e66bc49ab",unionId:s.cwx.cwx_mkt.unionid},t.next=15,d.default.promisifyModel(o.getUserStatusOnTrainWechatEnterpriseModel)(a);case 15:if(1!==(i=t.sent).resultCode||i.alreadyAdd){t.next=24;break}return t.next=19,e.bindUserCommonPageTask();case 19:return t.next=21,e.generateWecomQRcode();case 21:if(!e.data.wecomQRCode){t.next=24;break}return d.default.hideLoading(),t.abrupt("return",!1);case 24:return d.default.hideLoading(),t.abrupt("return",!0);case 28:throw t.prev=28,t.t0=t.catch(2),d.default.hideLoading(),d.default.showToast("网络开小差，请稍后再试","none"),t.t0;case 33:case"end":return t.stop()}}),t,null,[[2,28]])})))()},generateWecomQRcode:function(){var e=this;return a(n().mark((function t(){var r,a;return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.j("hES"),r={entryId:"71e649ac9a2e48bea24ec41e66bc49ab",unionId:s.cwx.cwx_mkt.unionid},t.next=4,d.default.promisifyModel(o.qyGetGroupEntryQrCodeWithUidModel)(r);case 4:0===(a=t.sent).errcode&&e.setData({wecomQRCode:a.groupEntryActiveQrCode});case 6:case"end":return t.stop()}}),t)})))()},bindUserCommonPageTask:function(){var e=this;return a(n().mark((function t(){var r,a;return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.j("PfZ"),r={orderId:e.OrderNumber,activityType:"wecom",source:"vip_qiwei",unionId:s.cwx.cwx_mkt.unionid},t.next=4,d.default.promisifyModel(o.bindUserCommonPageTaskModel)(r);case 4:0===(a=t.sent).errcode&&e.setData({wecomQRCode:a.groupEntryActiveQrCode});case 6:case"end":return t.stop()}}),t)})))()},onTouchStart:function(){var e=this;wx.j("p41");var t=setTimeout((function(){wx.j("QVQ"),d.default.ubtTrace(222596,{PageId:10650047418,userType:e.data.usertype})}),800);return this.setData({timeOutEvent:t}),!1},onTouchEnd:function(){return wx.j("9Ry"),clearTimeout(this.data.timeOutEvent),!1},onTouchMove:function(){wx.j("MKD"),clearTimeout(this.data.timeOutEvent)}};(0,i.default)(g);
},{isPage:true,isComponent:true,currentFile:'pages/train/activation/index.js'});require("pages/train/activation/index.js");$gwx45_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_1 || [];
function gz$gwx45_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'unlimitQRCode'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_1=true;
var x=['./pages/train/addpasg/unlimitQRCode/unlimitQRCode.wxml','../../common/components/unlimitQRCode/unlimitQRCode.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_1_1()
var oJB=e_[x[0]].i
_ai(oJB,x[1],e_,x[0],1,1)
var fKB=_v()
_(r,fKB)
var cLB=_oz(z,0,e,s,gg)
var hMB=_gd(x[0],cLB,e_,d_)
if(hMB){
var oNB={}
var cur_globalf=gg.f
fKB.wxXCkey=3
hMB(oNB,oNB,fKB,gg)
gg.f=cur_globalf
}
else _w(cLB,x[0],2,14)
oJB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/addpasg/unlimitQRCode/unlimitQRCode.wxml'] = [$gwx45_XC_1, './pages/train/addpasg/unlimitQRCode/unlimitQRCode.wxml'];else __wxAppCode__['pages/train/addpasg/unlimitQRCode/unlimitQRCode.wxml'] = $gwx45_XC_1( './pages/train/addpasg/unlimitQRCode/unlimitQRCode.wxml' );
	;__wxRoute = "pages/train/addpasg/unlimitQRCode/unlimitQRCode";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/addpasg/unlimitQRCode/unlimitQRCode.js";define("pages/train/addpasg/unlimitQRCode/unlimitQRCode.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../common/TPage")),i=require("../../common/components/unlimitQRCode/unlimitQRCode"),r=Object.assign({},i.unlimitQRCode);r.pageId="10650009398",(0,e.default)(r);
},{isPage:true,isComponent:true,currentFile:'pages/train/addpasg/unlimitQRCode/unlimitQRCode.js'});require("pages/train/addpasg/unlimitQRCode/unlimitQRCode.js");$gwx45_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_2 || [];
function gz$gwx45_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'new-guest-received-pop '],[[2,'?:'],[[7],[3,'visible']],[1,'active'],[1,'']]])
Z([3,'y-bg'])
Z([[2,'>'],[[6],[[6],[[6],[[7],[3,'data']],[3,'RightInfoType2']],[3,'list']],[3,'length']],[1,0]])
Z([[2,'!'],[[7],[3,'unLoginShow']]])
Z(z[3])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_2=true;
var x=['./pages/train/common/components/NewCustomerRight/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_2_1()
var oPB=_n('view')
_rz(z,oPB,'class',0,e,s,gg)
var lQB=_n('view')
_rz(z,lQB,'class',1,e,s,gg)
var aRB=_v()
_(lQB,aRB)
if(_oz(z,2,e,s,gg)){aRB.wxVkey=1
var eTB=_v()
_(aRB,eTB)
if(_oz(z,3,e,s,gg)){eTB.wxVkey=1
}
eTB.wxXCkey=1
}
var tSB=_v()
_(lQB,tSB)
if(_oz(z,4,e,s,gg)){tSB.wxVkey=1
}
aRB.wxXCkey=1
tSB.wxXCkey=1
_(oPB,lQB)
var bUB=_n('slot')
_(oPB,bUB)
_(r,oPB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/common/components/NewCustomerRight/index.wxml'] = [$gwx45_XC_2, './pages/train/common/components/NewCustomerRight/index.wxml'];else __wxAppCode__['pages/train/common/components/NewCustomerRight/index.wxml'] = $gwx45_XC_2( './pages/train/common/components/NewCustomerRight/index.wxml' );
	__wxCodeSpace__.batchAddCompiledTemplate(function(G,R,D,Q,gdc,X,Y,Z,RG={}){var P=RG.P||function(a){return typeof a==='function'?a:()=>{}};return {'pages/train/common/components/NewCustomerRight/index':(()=>{var H={};var S;var I=(P)=>{if(!S)S=Object.assign({},H);return S[P]};H[""]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={"visible":new Array(2),"isFixed":new Array(1)},K=U===true,b=(C)=>{},f=(C)=>{},h=(C,T)=>{C||K||!!Z(U.data,"priceAmount")||undefined?T(Y(Y(X(D.data).priceAmount)+"元")):T()},g=(C,T,E)=>{C?T("送您 "):T();E("text",{},(N,C)=>{if(C)L(N,"p")},h);C?T(" 特权礼包，请笑纳"):T()},i,l,n=(C,T)=>{C?T("已领取"):T()},m=(C,T,E)=>{if(l===1){E("view",{},(N,C)=>{if(C)L(N,"tag")},n)}},p=(C,q,r,s,t,u,T,E)=>{var w=(C)=>{},y=(C,T)=>{C||K||Z(s,"Name")?T(Y(X(q).Name)):T()},z=(C,T)=>{C||K||Z(s,"Desc")?T(Y(X(q).Desc)):T()},x=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"title")},y);E("view",{},(N,C)=>{if(C)L(N,"desc")},z)},v=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"icon");if(C||K||!!Z(s,"IconUrl")||undefined)O(N,"src",X(q).IconUrl||"")},w);E("view",{},(N,C)=>{if(C)L(N,"text")},x)};E("view",{},(N,C)=>{if(C)L(N,"item")},v)},o=(C,T,E,B,F)=>{F(X(X(D.data).RightInfoType2).list||[],null,U?!!(Z(Z(U.data,"RightInfoType2"),"list")||Q.a([]))||undefined:undefined,null,p)},k=(C,T,E,B)=>{l=!D.unLoginShow?1:0;B(l,m);E("view",{},(N,C)=>{if(C)L(N,"list")},o)},q=(C)=>{},j=(C,T,E)=>{if(i===1){E("view",{},(N,C)=>{if(C)L(N,"cash-box")},k);E("image",{},(N,C)=>{if(C)L(N,"add");if(C)O(N,"src","https://images3.c-ctrip.com/train/2023-3/zengzhang/7yue/xinke/ic-add.png")},q)}},s,u=(C,T)=>{C?T("已领取"):T()},t=(C,T,E)=>{if(s===1){E("view",{},(N,C)=>{if(C)L(N,"tag")},u)}},w=(C,x,y,z,A0,B0,T,E)=>{var D0=(C)=>{},E0=(C,T)=>{C||K||Z(z,"Name")?T(Y(X(x).Name)):T()},F0=(C,T)=>{C||K||Z(z,"Desc")?T(Y(X(x).Desc)):T()},C0=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"icon");if(C||K||!!Z(z,"IconUrl")||undefined)O(N,"src",X(x).IconUrl||"")},D0);E("view",{},(N,C)=>{if(C)L(N,"title")},E0);E("view",{},(N,C)=>{if(C)L(N,"desc")},F0)};E("view",{},(N,C)=>{if(C)L(N,"item")},C0)},v=(C,T,E,B,F)=>{F(X(X(D.data).RightInfoType1).list||[],null,U?!!(Z(Z(U.data,"RightInfoType1"),"list")||Q.a([]))||undefined:undefined,null,w)},r=(C,T,E,B)=>{s=!D.unLoginShow?1:0;B(s,t);E("view",{},(N,C)=>{if(C)L(N,"list")},v)},e=(C,T,E,B)=>{E("image",{},(N,C)=>{if(C)L(N,"slogan");if(C)O(N,"src","https://images3.c-ctrip.com/train/2023-3/zengzhang/7yue/xinke/xinke.png")},f);E("text",{},(N,C)=>{if(C)L(N,"tit")},g);i=X(X(X(D.data).RightInfoType2).list).length>0?1:0;B(i,j);E("view",{},(N,C)=>{if(C)L(N,"box")},r)},d=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"y-bg")},e)},x=(C,T,E,B,F,S)=>{S("")},y=(C)=>{},c=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"y-box")},d);E("view",{},(N,C)=>{if(C)L(N,"r-bg")},x);E("text",{},(N,C)=>{if(C)L(N,"ifont-close");if(C)O(N,"bindtap","onClose")},y)},a=(C,T,E)=>{E("view",{},(N,C)=>{var $A=D.visible;var $B=D.isFixed;if(C||K||!!(U.visible||($A?undefined:undefined)||U.isFixed||($B?undefined:undefined))||undefined)L(N,"backmask "+Y($A?"active":"")+" "+Y($B?"":"backmask-absolute"));A["visible"][0]=A["isFixed"][0]=(D,E,T)=>{var $C=D.visible;var $D=D.isFixed;L(N,"backmask "+Y($C?"active":"")+" "+Y($D?"":"backmask-absolute"))};if(C)O(N,"bindtap","onClose")},b);E("view",{},(N,C)=>{var $A=D.visible;if(C||K||!!(U.visible||($A?undefined:undefined))||undefined)L(N,"new-guest-received-pop "+Y($A?"active":""));A["visible"][1]=(D,E,T)=>{var $B=D.visible;L(N,"new-guest-received-pop "+Y($B?"active":""))}},c)};;return {C:a,B:A}};return Object.assign(function(R){return H[R]},{_:H})})(),'pages/train/common/components/SwiperBanner/banner':(()=>{var H={};var S;var I=(P)=>{if(!S)S=Object.assign({},H);return S[P]};H[""]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={},K=U===true,b,f=(C,g,h,i,j,k,T,E)=>{var m=(C)=>{},l=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"img");if(C||K||Z(i,"imgURL"))O(N,"src",X(g).imgURL);if(C)O(N,"bindtap","swiperclick");if(C||K||i)R.d(N,"item",g)},m)};E("swiper-item",{},(N,C)=>{},l)},e=(C,T,E,B,F)=>{F(D._bannerItemList,"index",U?U._bannerItemList:undefined,[0,"_bannerItemList"],f)},d=(C,T,E)=>{E("swiper",{},(N,C)=>{if(C)L(N,"swiper");if(C||K||!!U.Height||undefined)R.y(N,"height:"+Y(D.Height)+"rpx;");if(C)O(N,"autoplay",true);if(C)O(N,"circular",true);if(C||K||U.interval)O(N,"interval",D.interval);if(C||K||U.duration)O(N,"duration",D.duration);if(C)O(N,"bindchange","swiperChange")},e)},c=(C,T,E)=>{if(b===1){E("view",{},(N,C)=>{if(C)L(N,"banner-outter");if(C||K||!!(U.Width||U.Height||U.Radius)||undefined)R.y(N,"width:"+Y(D.Width)+"rpx;height:"+Y(D.Height)+"rpx;border-radius:"+Y(D.Radius)+"px")},d)}},a=(C,T,E,B)=>{b=D._bannerItemList&&X(D._bannerItemList).length?1:0;B(b,c)};;return {C:a,B:A}};return Object.assign(function(R){return H[R]},{_:H})})(),'pages/train/robshare/SubscribeGuide/index':(()=>{var H={};var S;var I=(P)=>{if(!S)S=Object.assign({},H);return S[P]};H[""]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={"visible":new Array(2),"showVideo":new Array(1)},K=U===true,b=(C)=>{},c=(C)=>{},a=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"save-task-pop-shadow");if(C||K||U.visible)O(N,"wx-if",D.visible);A["visible"][0]=(D,E,T)=>{O(N,"wx-if",D.visible);E(N)}},b);E("view",{},(N,C)=>{if(C)L(N,"save-task-pop");if(C||K||!!(U.visible||U.showVideo)||undefined)O(N,"wx-if",D.visible&&D.showVideo);A["visible"][1]=A["showVideo"][0]=(D,E,T)=>{O(N,"wx-if",D.visible&&D.showVideo);E(N)}},c)};;return {C:a,B:A}};return Object.assign(function(R){return H[R]},{_:H})})(),'pages/train/robshare/loreal_bar/index':(()=>{var H={};var S;var I=(P)=>{if(!S)S=Object.assign({},H);return S[P]};H[""]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={"statusBarHeight":new Array(1),"leftWidth":new Array(1),"extClass":new Array(1),"background":new Array(1),"displayStyle":new Array(1),"innerPaddingRight":new Array(1),"navBarHeight":new Array(1),"color":new Array(1)},K=U===true,e,i=(C)=>{},h=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"weui-navigation-bar__button weui-navigation-bar__btn_goback")},i)},g=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"weui-navigation-bar__btn_goback_wrapper");if(C)O(N,"bindtap","back");if(C)O(N,"hover-class","weui-active");if(C)O(N,"aria-role","button");if(C)O(N,"aria-label","返回")},h)},f=(C,T,E,B,F,S)=>{if(e===1){E("view",{},(N,C)=>{if(C)L(N,"weui-navigation-bar__buttons")},g)}else{S("left")}},d=(C,T,E,B)=>{e=D.back?1:0;B(e,f)},k,n=(C)=>{},m=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"weui-loading");if(C||K||!!(Z(U.size,"width")||Z(U.size,"height"))||undefined)R.y(N,"width:"+Y(X(D.size).width)+"rpx;height:"+Y(X(D.size).height)+"rpx;");if(C)O(N,"aria-role","img");if(C)O(N,"aria-label","加载中")},n)},l=(C,T,E)=>{if(k===1){E("view",{},(N,C)=>{if(C)L(N,"weui-navigation-bar__loading");if(C)O(N,"aria-role","alert")},m)}},o,q=(C,T)=>{C||K||U.title?T(Y(D.title)):T()},p=(C,T,E,B,F,S)=>{if(o===1){E("text",{},(N,C)=>{},q)}else{S("center")}},j=(C,T,E,B)=>{k=D.loading?1:0;B(k,l);o=D.title?1:0;B(o,p)},r=(C,T,E,B,F,S)=>{S("right")},c=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"weui-navigation-bar__left");if(C||K||U.leftWidth)R.y(N,D.leftWidth);A["leftWidth"][0]=(D,E,T)=>{R.y(N,D.leftWidth)}},d);E("view",{},(N,C)=>{if(C)L(N,"weui-navigation-bar__center")},j);E("view",{},(N,C)=>{if(C)L(N,"weui-navigation-bar__right")},r)},b=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"weui-navigation-bar__inner");if(C||K||!!(U.statusBarHeight||U.navBarHeight||U.color||U.background||U.displayStyle||U.innerPaddingRight)||undefined)R.y(N,"padding-top: "+Y(D.statusBarHeight)+"px; height: "+Y(D.navBarHeight)+"px; color: "+Y(D.color)+"; background: "+Y(D.background)+"; "+Y(D.displayStyle)+"; "+Y(D.innerPaddingRight)+";");A["statusBarHeight"][0]=A["navBarHeight"][0]=A["color"][0]=A["background"][0]=A["displayStyle"][0]=A["innerPaddingRight"][0]=(D,E,T)=>{R.y(N,"padding-top: "+Y(D.statusBarHeight)+"px; height: "+Y(D.navBarHeight)+"px; color: "+Y(D.color)+"; background: "+Y(D.background)+"; "+Y(D.displayStyle)+"; "+Y(D.innerPaddingRight)+";")}},c)},a=(C,T,E)=>{E("view",{},(N,C)=>{if(C||K||!!U.extClass||undefined)L(N,"weui-navigation-bar "+Y(D.extClass));A["extClass"][0]=(D,E,T)=>{L(N,"weui-navigation-bar "+Y(D.extClass))}},b)};;return {C:a,B:A}};return Object.assign(function(R){return H[R]},{_:H})})(),'pages/train/robshare/robTaskModal/index':(()=>{var H={};var S;var I=(P)=>{if(!S)S=Object.assign({},H);return S[P]};H[""]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={},K=U===true,b,e,g=(C)=>{},f=(C,T,E)=>{if(e===1){E("view",{},(N,C)=>{var $A=!D.show;if(C||K||!!(U.show||($A?undefined:undefined))||undefined)L(N,"mkt-mask "+Y($A?"mkt-mask_hidden":""));if(C)O(N,"bindtap","close");if(C)O(N,"catchtouchmove","stopEvent")},g)}},h,k=(C,T,E,B,F,S)=>{S("")},j=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"mkt-dialog");if(C)O(N,"catchtap","stopEvent")},k)},i=(C,T,E)=>{if(h===1){E("view",{},(N,C)=>{if(C||K||!!U.extClass||undefined)L(N,"mkt-dialog__wrp "+Y(D.extClass));if(C)O(N,"bindtap","close")},j)}},d=(C,T,E,B)=>{e=D.mask&&D.show?1:0;B(e,f);h=D.show?1:0;B(h,i)},c=(C,T,E)=>{if(b===1){E("view",{},(N,C)=>{if(C)L(N,"mkt-skyline-wrap")},d)}},l,o,q=(C)=>{},p=(C,T,E)=>{if(o===1){E("view",{},(N,C)=>{var $A=!D.show;if(C||K||!!(U.show||($A?undefined:undefined))||undefined)L(N,"mkt-mask "+Y($A?"mkt-mask_hidden":""));if(C)O(N,"bindtap","close");if(C)O(N,"catchtouchmove","stopEvent")},q)}},r,u=(C,T,E,B,F,S)=>{S("")},t=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"mkt-dialog-2");if(C)O(N,"catchtap","stopEvent")},u)},s=(C,T,E)=>{if(r===1){E("view",{},(N,C)=>{if(C||K||!!U.extClass||undefined)L(N,"mkt-dialog__wrp "+Y(D.extClass));if(C)O(N,"bindtap","close")},t)}},n=(C,T,E,B)=>{o=D.mask&&D.show?1:0;B(o,p);r=D.show?1:0;B(r,s)},m=(C,T,E)=>{if(l===1){E("view",{},(N,C)=>{if(C)L(N,"mkt-skyline-wrap")},n)}},a=(C,T,E,B)=>{b=D.popupType==1?1:0;B(b,c);l=D.popupType==2?1:0;B(l,m)};;return {C:a,B:A}};return Object.assign(function(R){return H[R]},{_:H})})(),'pages/train/robshare/skyline':(()=>{var H={};var S;var I=(P)=>{if(!S)S=Object.assign({},(G["pages/train/common/components/favoriteModal/favoriteModal"]||{})._,(G["pages/train/common/components/StudentCard/studentcard"]||{})._,(G["pages/train/common/components/robCouponPop/robCouponPop"]||{})._,(G["pages/train/common/components/NewCustomerRight/newGuest.templates"]||{})._,(G["pages/train/common/components/NewCustomerRight/index"]||{})._,(G["pages/train/robshare/lostUserPop/lostUserPop"]||{})._,H);return S[P]};H[""]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={"skylineBarBackground":new Array(1),"newGuestReceivedPopData":new Array(1),"subVideoSource":new Array(1),"subscribeGuideFlag":new Array(1),"ruleDesc":new Array(1),"showTaskRulePanel":new Array(1)},K=U===true,b=(C)=>{},d,g=(C)=>{},h,j=(C)=>{},k=(C)=>{},i=(C,T,E)=>{if(h===1){E("image",{},(N,C)=>{if(C)L(N,"img-bg");if(C||K||!!Z(U.themeConfig,"popHdSrc")||undefined)O(N,"src",X(D.themeConfig).popHdSrc||"")},j)}else{E("image",{},(N,C)=>{if(C)L(N,"img-bg");if(C)O(N,"src","http://pic.c-ctrip.com/train/wechat/robshare/pop-jiasu-box.png")},k)}},l,p=(C,T)=>{var $A=D.isSuperVip||D.OrderUserIsSuperMember;var $B=D.curPkgIdx;var $C=D.curPkgIdx;C||K||!!(U.isSuperVip||U.OrderUserIsSuperMember||($A?!!(U.curPkgIdx||Z(U.accePackages,$B))||undefined:!!(U.curPkgIdx||Z(U.accePackages,$C))||undefined))||undefined?T(Y("\n                 "+Y($A?X(D.accePackages)[$B]*4:X(D.accePackages)[$C]*2)+"\n             ")):T()},o=(C,T,E)=>{C?T("\n             翻倍成功，帮好友获得\n             "):T();E("text",{},(N,C)=>{if(C)L(N,"tgold")},p);C?T("\n             个助力包\n         "):T()},s,u=(C)=>{},v=(C)=>{},t=(C,T,E)=>{if(s===1){E("image",{},(N,C)=>{if(C)L(N,"img-choujiang");if(C||K||!!Z(U.themeConfig,"marqueeSrc")||undefined)O(N,"src",X(D.themeConfig).marqueeSrc||"")},u)}else{E("image",{},(N,C)=>{if(C)L(N,"img-choujiang");if(C)O(N,"src","http://pic.c-ctrip.com/train/wechat/robshare/pop-jiasu-choujiang.png")},v)}},x,z=(C)=>{},A0=(C)=>{},y=(C,T,E)=>{if(x===1){E("image",{},(N,C)=>{if(C)L(N,"img-vip");if(C)O(N,"src","http://pic.c-ctrip.com/train/wechat/robshare/pop-jiasu-fanbei-card.png")},z)}else{E("image",{},(N,C)=>{if(C)L(N,"img-vip");if(C)O(N,"src","https://images3.c-ctrip.com/train/2021/xiaochengxu/8.35/pop-jiasu-fanbei-card-2@3x.png")},A0)}},w=(C,T,E,B)=>{x=D.isSuperVip||D.OrderUserIsSuperMember?1:0;B(x,y)},r=(C,T,E,B)=>{s=X(D.themeConfig).open&&D.isInActivityTime?1:0;B(s,t);E("view",{},(N,C)=>{if(C)L(N,"jiasu-fanbei-suc")},w)},q=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"jiasu-tunetable-block-vip")},r)},n=(C,T,E,B,F,S,J)=>{E("view",{},(N,C)=>{if(C)L(N,"jiasu-tunetxt")},o);J(q)},C0,E0=(C,T)=>{var $A=D.newFeatureFlag;C||K||!!(U.newFeatureFlag||($A?undefined:undefined))||undefined?T(Y("\n             - 正在帮TA抽取"+Y($A?"火箭":"助力包")+" -\n         ")):T()},D0=(C,T,E)=>{if(C0===1){E("view",{},(N,C)=>{if(C)L(N,"jiasu-tunetxt")},E0)}},F0,I0,L0=(C,T)=>{var $A=D.curPkgIdx;C||K||!!U.curPkgIdx||Z(U.accePackages,$A)?T(Y(X(D.accePackages)[$A])):T()},K0=(C,T,E)=>{C?T("\n                 恭喜！帮好友获得"):T();E("span",{},(N,C)=>{if(C)L(N,"tgold")},L0);var $A=D.newFeatureFlag;C||K||!!(U.newFeatureFlag||($A?undefined:undefined))||undefined?T(Y("个"+Y($A?"火箭":"助力包")+"\n             ")):T()},M0=(C,T)=>{var $A=D.newFeatureFlag;C||K||!!(U.newFeatureFlag||($A?undefined:undefined))||undefined?T(Y("很遗憾，您没有抽中"+Y($A?"火箭":"助力包"))):T()},J0=(C,T,E)=>{if(I0===1){E("text",{},(N,C)=>{if(C)R.y(N,"color:#fff;margin-top:-28rpx;")},K0)}else{E("text",{},(N,C)=>{if(C)R.y(N,"color:#fff;margin-top:-28rpx;")},M0)}},H0=(C,T,E,B)=>{var $A=D.curPkgIdx;I0=X(D.accePackages)[$A]!=="0"?1:0;B(I0,J0)},G0=(C,T,E)=>{if(F0===1){E("view",{},(N,C)=>{if(C)L(N,"jiasu-tunetxt")},H0)}},N0,Q0,S0=(C)=>{},T0=(C)=>{},R0=(C,T,E)=>{if(Q0===1){E("image",{},(N,C)=>{if(C)L(N,"img-choujiang");if(C||K||!!Z(U.themeConfig,"marqueeSrc")||undefined)O(N,"src",X(D.themeConfig).marqueeSrc||"")},S0)}else{E("image",{},(N,C)=>{if(C)L(N,"img-choujiang");if(C)O(N,"src","http://pic.c-ctrip.com/train/wechat/robshare/pop-jiasu-choujiang.png")},T0)}},V0=(C,W0,X0,Y0,Z0,a0,T,E)=>{var d0,f0=(C)=>{},g0=(C)=>{},e0=(C,T,E)=>{if(d0===1){E("image",{},(N,C)=>{if(C)L(N,"img-item");if(C||K||!!Z(U.themeConfig,"itemSrc")||undefined)O(N,"src",X(D.themeConfig).itemSrc||"")},f0)}else{E("image",{},(N,C)=>{if(C)L(N,"img-item");if(C)O(N,"src","http://pic.c-ctrip.com/train/wechat/robshare/pop-jiasu-choujiang-default.png")},g0)}},i0=(C,T)=>{C||K||!!Y0||undefined?T(Y(Y(W0)+"个")):T()},h0=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"strong")},i0)},j0=(C,T)=>{C?T("助力包"):T()},c0=(C,T,E,B)=>{d0=X(D.themeConfig).open&&D.isInActivityTime?1:0;B(d0,e0);E("view",{},(N,C)=>{if(C)L(N,"tit")},h0);E("view",{},(N,C)=>{if(C)L(N,"txt")},j0)},m0=(C,T)=>{C||K||!!Y0||undefined?T(Y(Y(W0)+"个")):T()},l0=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"strong")},m0)},n0=(C,T)=>{C?T("助力包"):T()},k0=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tit")},l0);E("view",{},(N,C)=>{if(C)L(N,"txt")},n0)},b0=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"overturn-item")},c0);E("view",{},(N,C)=>{if(C)L(N,"overturn-item")},k0)};E("view",{},(N,C)=>{var $A=X0===D.curPkgIdx;var $B=X(D.lottery).isRunning;var $C=!X(D.lottery).isRunning&&X0===D.curPkgIdx;if(C||K||!!(Z0||U.curPkgIdx||($A?undefined:undefined)||Z(U.lottery,"isRunning")||($B?undefined:undefined)||Z(U.lottery,"isRunning")||Z0||U.curPkgIdx||($C?undefined:undefined))||undefined)L(N,"item overturn "+Y($A?"cur":"")+" "+Y($B?"":"end")+" "+Y($C?"active":""));var $D=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime||($D?Z(U.themeConfig,"fontColor"):undefined))||undefined)R.y(N,"color:"+Y($D?X(D.themeConfig).fontColor:"#fff"))},b0)},U0=(C,T,E,B,F)=>{F(D.accePackages||[],"index",U?!!(U.accePackages||Q.a([]))||undefined:undefined,null,V0)},P0=(C,T,E,B)=>{Q0=X(D.themeConfig).open&&D.isInActivityTime?1:0;B(Q0,R0);E("view",{},(N,C)=>{},U0)},X0,Z0=(C)=>{},a0=(C)=>{},Y0=(C,T,E)=>{if(X0===1){E("image",{},(N,C)=>{if(C)L(N,"img-choujiang");if(C||K||!!Z(U.themeConfig,"marqueeSrc")||undefined)O(N,"src",X(D.themeConfig).marqueeSrc||"")},Z0)}else{E("image",{},(N,C)=>{if(C)L(N,"img-choujiang");if(C)O(N,"src","http://pic.c-ctrip.com/train/wechat/robshare/pop-jiasu-choujiang.png")},a0)}},c0=(C,d0,e0,f0,g0,h0,T,E,B)=>{var i0,l0,n0=(C)=>{},o0=(C)=>{},m0=(C,T,E)=>{if(l0===1){E("image",{},(N,C)=>{if(C)L(N,"img-item");if(C||K||!!Z(U.themeConfig,"itemSrc")||undefined)O(N,"src",X(D.themeConfig).itemSrc||"")},n0)}else{E("image",{},(N,C)=>{if(C)L(N,"img-item");if(C)O(N,"src","http://pic.c-ctrip.com/train/wechat/robshare/pop-jiasu-choujiang-default.png")},o0)}},q0=(C,T)=>{C||K||!!f0||undefined?T(Y(Y(d0)+"个")):T()},p0=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"strong")},q0)},r0=(C,T)=>{var $A=D.newFeatureFlag;C||K||!!U.newFeatureFlag||($A?undefined:undefined)?T(Y($A?"火箭":"助力包")):T()},k0=(C,T,E,B)=>{l0=X(D.themeConfig).open&&D.isInActivityTime?1:0;B(l0,m0);E("view",{},(N,C)=>{if(C)L(N,"tit")},p0);E("view",{},(N,C)=>{if(C)L(N,"txt")},r0)},j0=(C,T,E)=>{if(i0===1){E("view",{},(N,C)=>{var $A=e0==D.curPkgIdx;var $B=X(D.lottery).isRunning;if(C||K||!!(g0||U.curPkgIdx||($A?undefined:undefined)||Z(U.lottery,"isRunning")||($B?undefined:undefined))||undefined)L(N,"item "+Y($A?"cur":"")+" "+Y($B?"":"end"));var $C=X(D.themeConfig).open&&D.isInActivityTime;var $D=X(D.themeConfig).open&&X(D.themeConfig).curSrc&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime||($C?Z(U.themeConfig,"fontColor"):undefined)||Z(U.themeConfig,"open")||Z(U.themeConfig,"curSrc")||U.isInActivityTime||($D?Z(U.themeConfig,"curSrc"):undefined))||undefined)R.y(N,"color:"+Y($C?X(D.themeConfig).fontColor:"#fff")+";background-image:url("+Y($D?X(D.themeConfig).curSrc:"http://pic.c-ctrip.com/train/wechat/robshare/pop-jiasu-choujiang-cur.png")+");")},k0)}};i0=!D.isSuperVip&&!D.OrderUserIsSuperMember?1:0;B(i0,j0)},b0=(C,T,E,B,F)=>{F(D.accePackages||[],"index",U?!!(U.accePackages||Q.a([]))||undefined:undefined,null,c0)},W0=(C,T,E,B)=>{X0=X(D.themeConfig).open&&D.isInActivityTime?1:0;B(X0,Y0);E("view",{},(N,C)=>{if(C)L(N,"jiasu-tunetable-item-flex")},b0)},O0=(C,T,E)=>{if(N0===1){E("view",{},(N,C)=>{if(C)L(N,"jiasu-tunetable-block-vip")},P0)}else{E("view",{},(N,C)=>{if(C)L(N,"jiasu-tunetable-block")},W0)}},B0=(C,T,E,B)=>{C0=X(D.lottery).isRunning?1:0;B(C0,D0);F0=!X(D.lottery).isRunning&&(!X(D.lottery).hasResult||!(D.isSuperVip||D.OrderUserIsSuperMember))?1:0;B(F0,G0);N0=D.isSuperVip||D.OrderUserIsSuperMember?1:0;B(N0,O0)},m=(C,T,E)=>{if(l===1){E("view",{},(N,C)=>{if(C)L(N,"jiasu-pop-bd")},n)}else{E("view",{},(N,C)=>{if(C)L(N,"jiasu-pop-bd")},B0)}},f=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"beam")},g);h=X(D.themeConfig).open&&D.isInActivityTime?1:0;B(h,i);var $A=D.curPkgIdx;l=(D.isSuperVip||D.OrderUserIsSuperMember)&&X(D.lottery).hasResult&&X(D.accePackages)[$A]!=="0"?1:0;B(l,m)},e=(C,T,E)=>{if(d===1){E("view",{},(N,C)=>{if(C)L(N,"jiasu-pop-box")},f)}},d0,g0=(C)=>{},f0=(C,T,E)=>{E("button",{},(N,C)=>{if(C)L(N,"jiasu-mask");if(C)O(N,"formType","submit");if(C)O(N,"bindtap","empty");if(C)R.i(N,"c_train_wx_robsharenew_hidebackdrop")},g0)},e0=(C,T,E)=>{if(d0===1){E("form",{},(N,C)=>{if(C)L(N,"jiasu-mask-wrap");if(C)O(N,"bindsubmit","hideBackdropSubmit");if(C)O(N,"report-submit","true")},f0)}},h0,m0,o0=(C)=>{},p0=(C)=>{},n0=(C,T,E)=>{if(m0===1){E("image",{},(N,C)=>{if(C)L(N,"img-bg");if(C||K||!!Z(U.themeConfig,"popHdSrc")||undefined)O(N,"src",X(D.themeConfig).popHdSrc||"")},o0)}else{E("image",{},(N,C)=>{if(C)L(N,"img-bg");if(C||K||undefined)O(N,"src","http://pic.c-ctrip.com/train/wechat/robshare/pop-jiasu-box.png?v=23011220")},p0)}},r0,u0=(C)=>{},v0,z0,B1=(C,T)=>{var $A=D.curPkgIdx;C||K||!!(U.curPkgIdx||Z(U.accePackages,$A)||U.GrabAccelNumber)||undefined?T(Y(Y(X(D.accePackages)[$A]*2||D.GrabAccelNumber)+"个")):T()},C1=(C,T)=>{var $A=D.curPkgIdx;C||K||!!(U.curPkgIdx||Z(U.accePackages,$A)||U.GrabAccelNumber)||undefined?T(Y(Y(X(D.accePackages)[$A]||D.GrabAccelNumber)+"个")):T()},A1=(C,T,E)=>{if(z0===1){E("span",{},(N,C)=>{if(C)L(N,"tblue")},B1)}else{E("span",{},(N,C)=>{if(C)L(N,"tblue")},C1)}},y0=(C,T,E,B)=>{C?T("您的好友已获得"):T();z0=D.isSuperVip||D.OrderUserIsSuperMember?1:0;B(z0,A1);var $A=D.newFeatureFlag;C||K||!!U.newFeatureFlag||($A?undefined:undefined)?T(Y($A?"火箭":"助力包")):T()},x0=(C,T,E)=>{E("text",{},(N,C)=>{},y0)},D1=(C,T)=>{var $A=D.newFeatureFlag;C||K||!!(U.newFeatureFlag||($A?undefined:undefined))||undefined?T(Y("很遗憾，没有抽中"+Y($A?"火箭":"助力包"))):T()},w0=(C,T,E)=>{if(v0===1){E("view",{},(N,C)=>{if(C)L(N,"tit")},x0)}else{E("view",{},(N,C)=>{if(C)L(N,"tit")},D1)}},F1,H1=(C,T)=>{C?T("确定"):T()},I1=(C,T)=>{C?T("确定"):T()},G1=(C,T,E)=>{if(F1===1){E("button",{},(N,C)=>{if(C)L(N,"btn-blue");if(C||K||!!(Z(U.themeConfig,"btnSrc")||Z(U.themeConfig,"couponColor"))||undefined)R.y(N,"background-image:url("+Y(X(D.themeConfig).btnSrc)+");color:"+Y(X(D.themeConfig).couponColor));if(C)O(N,"catchtap","hideSuccessPkg");if(C)R.d(N,"type","end")},H1)}else{E("button",{},(N,C)=>{if(C)L(N,"btn-blue");if(C)R.y(N,"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/pop-jiasu-btn.png);color:#fff");if(C)O(N,"catchtap","hideSuccessPkg");if(C)R.d(N,"type","end")},I1)}},E1=(C,T,E,B)=>{F1=X(D.themeConfig).open&&D.isInActivityTime?1:0;B(F1,G1)},J1,M1=(C,T)=>{C?T("感谢助力送你1个携程积分盒 >"):T()},L1=(C,T,E)=>{E("text",{},(N,C)=>{},M1)},K1=(C,T,E)=>{if(J1===1){E("view",{},(N,C)=>{if(C)L(N,"jiasu-result-jifen");if(C)R.y(N,"position:relative");if(C)O(N,"bindtap","goJifenIndexPage");if(C)R.d(N,"type","2")},L1)}},N1,Q1=(C,T)=>{C||K||!!U.CouponDesc||undefined?T(Y("感谢助力送你一张"+Y(D.CouponDesc))):T()},P1=(C,T,E)=>{E("text",{},(N,C)=>{},Q1)},O1=(C,T,E)=>{if(N1===1){E("view",{},(N,C)=>{if(C)L(N,"gc")},P1)}},t0=(C,T,E,B)=>{E("view",{},(N,C)=>{var $B=D.curPkgIdx;var $A=X(D.accePackages)[$B]!=="0";if(C||K||!!(U.curPkgIdx||Z(U.accePackages,$B)||($A?undefined:undefined))||undefined)L(N,"slogan "+Y($A?"suc":"fail"));var $C=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime)||($C?!!Z(U.themeConfig,"sloganImg")||undefined:undefined))R.y(N,$C?"background-image: url("+X(D.themeConfig).sloganImg+");":"")},u0);var $A=D.curPkgIdx;v0=X(D.accePackages)[$A]!=="0"?1:0;B(v0,w0);E("view",{},(N,C)=>{if(C)R.y(N,"height:130rpx;")},E1);J1=!D.hideJifenFlag?1:0;B(J1,K1);N1=D.CouponDesc&&D.hideJifenFlag?1:0;B(N1,O1)},s0=(C,T,E)=>{if(r0===1){E("view",{},(N,C)=>{if(C)L(N,"cont status")},t0)}},q0=(C,T,E,B)=>{r0=D.showMask==="success-pkg"?1:0;B(r0,s0)},l0=(C,T,E,B)=>{m0=X(D.themeConfig).open&&D.isInActivityTime?1:0;B(m0,n0);E("view",{},(N,C)=>{if(C)L(N,"jiasu-result-bd")},q0)},k0=(C,T,E)=>{E("view",{},(N,C)=>{var $A=D.CouponDesc;var $B=D.isNationalActivityOpen;if(C||K||!!(U.CouponDesc||($A?undefined:undefined)||U.isNationalActivityOpen||($B?undefined:undefined))||undefined)L(N,"pop-jiasu-result "+Y($A?"pop-end":"")+" "+Y($B?"chunyun":""))},l0)},j0=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"pop-mid-box")},k0)},i0=(C,T,E)=>{if(h0===1){E("view",{},(N,C)=>{if(C)L(N,"pop-mid");if(C)O(N,"bindtap","hideBackdrop")},j0)}},R1,U1=(C)=>{},W1=(C)=>{},X1=(C,T)=>{C||K||!!U.GrabAccelNumber||undefined?T(Y("您的好友已获得"+Y(D.GrabAccelNumber)+"个助力包")):T()},V1=(C,T,E)=>{E("image",{},(N,C)=>{if(C)O(N,"mode","aspectFit");if(C)O(N,"src","https://images3.c-ctrip.com/train/activity/20230724-ctrip-PointBlindBox/img-zlcg.png")},W1);E("text",{},(N,C)=>{},X1)},Z1=(C)=>{},b1=(C)=>{},a1=(C,T,E)=>{E("image",{},(N,C)=>{if(C)O(N,"mode","aspectFit");if(C)O(N,"src","https://images3.c-ctrip.com/train/activity/20230724-ctrip-PointBlindBox/img-bts.png")},b1)},c1=(C,T)=>{C?T("0元火车游全新体验 下一站「 远方 」"):T()},Y1=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"logo")},Z1);E("view",{},(N,C)=>{if(C)L(N,"tit")},a1);E("view",{},(N,C)=>{if(C)L(N,"txt")},c1)},f1=(C,g1,h1,i1,j1,k1,T,E)=>{var o1=(C)=>{},q1=(C)=>{},r1=(C,T)=>{var $A=g1;C||K||!!i1||Z(Z(U.blindBoxCityList,$A),"CityName")?T(Y(X(X(D.blindBoxCityList)[$A]).CityName)):T()},s1=(C,T)=>{var $A=g1;C||K||!!i1||Z(Z(U.blindBoxCityList,$A),"Desc")?T(Y(X(X(D.blindBoxCityList)[$A]).Desc)):T()},p1=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"img");var $A=g1;if(C||K||!!(i1||Z(Z(U.blindBoxCityList,$A),"BgColor"))||undefined)O(N,"src",X(X(D.blindBoxCityList)[$A]).BgColor||"")},q1);E("view",{},(N,C)=>{if(C)L(N,"tit")},r1);E("view",{},(N,C)=>{if(C)L(N,"txt")},s1)},n1=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"img");var $A=g1;if(C||K||!!(i1||Z(Z(U.blindBoxCityList,$A),"Image"))||undefined)O(N,"src",X(X(D.blindBoxCityList)[$A]).Image||"")},o1);E("view",{},(N,C)=>{if(C)L(N,"tag")},p1)},u1=(C)=>{},w1=(C)=>{},x1=(C,T)=>{var $A=g1+1;C||K||!!i1||Z(Z(U.blindBoxCityList,$A),"CityName")?T(Y(X(X(D.blindBoxCityList)[$A]).CityName)):T()},y1=(C,T)=>{var $A=g1+1;C||K||!!i1||Z(Z(U.blindBoxCityList,$A),"Desc")?T(Y(X(X(D.blindBoxCityList)[$A]).Desc)):T()},v1=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"img");var $A=g1+1;if(C||K||!!(i1||Z(Z(U.blindBoxCityList,$A),"BgColor"))||undefined)O(N,"src",X(X(D.blindBoxCityList)[$A]).BgColor||"")},w1);E("view",{},(N,C)=>{if(C)L(N,"tit")},x1);E("view",{},(N,C)=>{if(C)L(N,"txt")},y1)},t1=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"img");var $A=g1+1;if(C||K||!!(i1||Z(Z(U.blindBoxCityList,$A),"Image"))||undefined)O(N,"src",X(X(D.blindBoxCityList)[$A]).Image||"")},u1);E("view",{},(N,C)=>{if(C)L(N,"tag")},v1)},A2=(C)=>{},C2=(C)=>{},D2=(C,T)=>{var $A=g1+2;C||K||!!i1||Z(Z(U.blindBoxCityList,$A),"CityName")?T(Y(X(X(D.blindBoxCityList)[$A]).CityName)):T()},E2=(C,T)=>{var $A=g1+2;C||K||!!i1||Z(Z(U.blindBoxCityList,$A),"Desc")?T(Y(X(X(D.blindBoxCityList)[$A]).Desc)):T()},B2=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"img");var $A=g1+2;if(C||K||!!(i1||Z(Z(U.blindBoxCityList,$A),"BgColor"))||undefined)O(N,"src",X(X(D.blindBoxCityList)[$A]).BgColor||"")},C2);E("view",{},(N,C)=>{if(C)L(N,"tit")},D2);E("view",{},(N,C)=>{if(C)L(N,"txt")},E2)},z1=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"img");var $A=g1+2;if(C||K||!!(i1||Z(Z(U.blindBoxCityList,$A),"Image"))||undefined)O(N,"src",X(X(D.blindBoxCityList)[$A]).Image||"")},A2);E("view",{},(N,C)=>{if(C)L(N,"tag")},B2)},m1=(C,T,E)=>{E("li",{},(N,C)=>{},n1);E("li",{},(N,C)=>{},t1);E("li",{},(N,C)=>{},z1)},l1=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"pop-lottery-city-swiper-item-wrap")},m1)};E("swiper-item",{},(N,C)=>{},l1)},e1=(C,T,E,B,F)=>{F([0,3,6],"index",U?Q.a([]):undefined,null,f1)},d1=(C,T,E)=>{E("swiper",{},(N,C)=>{if(C)L(N,"pop-lottery-city-swiper-container");if(C)O(N,"autoplay",true);if(C)O(N,"circular",true);if(C||K||undefined)O(N,"interval",1500);if(C||K||undefined)O(N,"duration",500);if(C)O(N,"next-margin","-8px")},e1)},j1=(C)=>{},i1=(C,T,E)=>{E("image",{},(N,C)=>{if(C)O(N,"mode","aspectFit");if(C)O(N,"src","https://images3.c-ctrip.com/train/activity/20230724-ctrip-PointBlindBox/img-an.png")},j1)},k1=(C)=>{},h1=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tit")},i1);E("text",{},(N,C)=>{if(C)L(N,"icon-light")},k1)},l1=(C,T)=>{C?T("12306积分兑免费车票"):T()},g1=(C,T,E)=>{E("button",{},(N,C)=>{if(C)L(N,"btn-submit");if(C)O(N,"bindtap","onClickBlindBoxJumpBtn")},h1);E("view",{},(N,C)=>{if(C)L(N,"tag")},l1)},m1=(C)=>{},T1=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"blind-box-background")},U1);E("view",{},(N,C)=>{if(C)L(N,"assist-info")},V1);E("view",{},(N,C)=>{if(C)L(N,"pop-mid-hd")},Y1);E("ul",{},(N,C)=>{if(C)L(N,"pop-lottery-city")},d1);E("view",{},(N,C)=>{if(C)L(N,"pop-mid-botm")},g1);E("text",{},(N,C)=>{if(C)L(N,"icon-closed");if(C)O(N,"bindtap","hideBackdrop")},m1)},S1=(C,T,E)=>{if(R1===1){E("view",{},(N,C)=>{if(C)L(N,"pop-mid pop-lottery")},T1)}},n1,q1=(C)=>{},s1=(C)=>{},t1=(C,T)=>{C||K||!!U.GrabAccelNumber||undefined?T(Y("您的好友已获得"+Y(D.GrabAccelNumber)+"个助力包")):T()},r1=(C,T,E)=>{E("image",{},(N,C)=>{if(C)O(N,"mode","aspectFit");if(C)O(N,"src","https://images3.c-ctrip.com/train/activity/20230724-ctrip-PointBlindBox/img-zlcg.png")},s1);E("text",{},(N,C)=>{},t1)},u1=(C)=>{},v1=(C)=>{},p1=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"special-arm-background")},q1);E("view",{},(N,C)=>{if(C)L(N,"assist-info");if(C)R.y(N,"width:330px;")},r1);E("view",{},(N,C)=>{if(C)L(N,"special-arm-btn");if(C)O(N,"bindtap","onClickSpecialArmJumpBtn")},u1);E("text",{},(N,C)=>{if(C)L(N,"icon-closed");if(C)O(N,"bindtap","hideBackdrop")},v1)},o1=(C,T,E)=>{if(n1===1){E("view",{},(N,C)=>{if(C)L(N,"pop-mid pop-lottery");if(C)R.y(N,"width:330px;height:379px;")},p1)}},w1,z1=(C)=>{},B2=(C)=>{},C2=(C,T)=>{C||K||!!U.GrabAccelNumber||undefined?T(Y("您的好友已获得"+Y(D.GrabAccelNumber)+"个助力包")):T()},A2=(C,T,E)=>{E("image",{},(N,C)=>{if(C)O(N,"mode","aspectFit");if(C)O(N,"src","https://images3.c-ctrip.com/train/activity/20230724-ctrip-PointBlindBox/img-zlcg.png")},B2);E("text",{},(N,C)=>{},C2)},D2=(C)=>{},E2=(C)=>{},y1=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"replace-seat-background")},z1);E("view",{},(N,C)=>{if(C)L(N,"assist-info")},A2);E("view",{},(N,C)=>{if(C)L(N,"replace-seat-btn");if(C)O(N,"bindtap","onClickReplaceSeatJumpBtn")},D2);E("text",{},(N,C)=>{if(C)L(N,"icon-closed");if(C)O(N,"bindtap","hideBackdrop")},E2)},x1=(C,T,E)=>{if(w1===1){E("view",{},(N,C)=>{if(C)L(N,"pop-mid pop-lottery");if(C)R.y(N,"height:384.5px;")},y1)}},F2,H2,I2=(C,T,E,B,F,S,J)=>{var $A=I(H2);if(H2&&$A)$A(R,C,{lostUserPopType:"robshare",lostUserPopDetail:D.lostUserPopDetail,GrabAccelNumber:D.GrabAccelNumber},K||(U?{lostUserPopDetail:U.lostUserPopDetail,GrabAccelNumber:U.GrabAccelNumber}:Object.create(null))).C(C,T,E,B,F,S,J)},G2=(C,T,E,B,F,S,J)=>{if(F2===1){H2="lostUserPop";B(H2,I2)}},J2,N2,P2=(C)=>{},Q2=(C)=>{},O2=(C,T,E)=>{if(N2===1){E("image",{},(N,C)=>{if(C)L(N,"img-bg");if(C||K||!!Z(U.themeConfig,"popCouponHdSrc")||undefined)O(N,"src",X(D.themeConfig).popCouponHdSrc||"")},P2)}else{E("image",{},(N,C)=>{if(C)L(N,"img-bg");if(C||K||undefined)O(N,"src","http://pic.c-ctrip.com/train/wechat/robshare/pop-jiasu-box.png?v=23011220")},Q2)}},S2=(C,T)=>{var $A=D.isSuperVip||D.OrderUserIsSuperMember;var $B=D.curPkgIdx;var $C=D.curPkgIdx;C||K||!!(U.isSuperVip||U.OrderUserIsSuperMember||($A?!!(U.curPkgIdx||Z(U.accePackages,$B))||undefined:!!U.curPkgIdx||Z(U.accePackages,$C)))||undefined?T(Y("好友获得"+Y($A?X(D.accePackages)[$B]*2:X(D.accePackages)[$C])+"个助力包，您的奖励可翻倍")):T()},V2=(C,W2,X2,Y2,Z2,a2,T,E,B)=>{var b2,e2=(C,T)=>{C||K||Z(Y2,"Price")?T(Y(X(W2).Price)):T()},d2=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"s")},e2);C?T("元"):T()},f2=(C,T)=>{C||K||Z(Y2,"Tittle")?T(Y(X(W2).Tittle)):T()},c2=(C,T,E)=>{if(b2===1){E("view",{},(N,C)=>{if(C)L(N,"t")},d2);E("view",{},(N,C)=>{if(C)L(N,"x")},f2)}};b2=X(W2).SubType==1?1:0;B(b2,c2)},U2=(C,T,E,B,F)=>{F(D.couponItemList||[],null,U?!!(U.couponItemList||Q.a([]))||undefined:undefined,null,V2)},W2=(C,T)=>{C?T("面额翻倍"):T()},Y2=(C,Z2,a2,b2,c2,d2,T,E,B)=>{var e2,h2=(C,T)=>{C||K||Z(b2,"Price")?T(Y(X(Z2).Price)):T()},g2=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"s")},h2);C?T("元"):T()},i2=(C,T)=>{C||K||Z(b2,"Tittle")?T(Y(X(Z2).Tittle)):T()},f2=(C,T,E)=>{if(e2===1){E("view",{},(N,C)=>{if(C)L(N,"t")},g2);E("view",{},(N,C)=>{if(C)L(N,"x")},i2)}};e2=X(Z2).SubType==2?1:0;B(e2,f2)},X2=(C,T,E,B,F)=>{F(D.couponItemList||[],null,U?!!(U.couponItemList||Q.a([]))||undefined:undefined,null,Y2)},T2=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"item star");var $A=X(D.themeConfig).couponSrc;if(C||K||!!(Z(U.themeConfig,"couponSrc")||($A?Z(U.themeConfig,"couponSrc"):undefined))||undefined)R.y(N,"background-image:url("+Y($A?X(D.themeConfig).couponSrc:"https://pic.c-ctrip.com/train/wechat/robshare/pop-fanbei-star.png")+");")},U2);E("view",{},(N,C)=>{if(C)L(N,"mid")},W2);E("view",{},(N,C)=>{if(C)L(N,"item end")},X2)},Z2,b2=(C,T)=>{C?T("分享立即翻倍"):T()},c2=(C,T)=>{C?T("分享立即翻倍"):T()},a2=(C,T,E)=>{if(Z2===1){E("button",{},(N,C)=>{if(C)L(N,"btn-blue");if(C||K||!!(Z(U.themeConfig,"btnSrc")||Z(U.themeConfig,"couponColor"))||undefined)R.y(N,"background-image:url("+Y(X(D.themeConfig).btnSrc)+");color:"+Y(X(D.themeConfig).couponColor));var $A=D.hideShareFlag===1;if(C||K||!!U.hideShareFlag||($A?undefined:undefined))O(N,"open-type",$A?"":"share");if(C)O(N,"catchtap","saveAndShowPost");if(C)O(N,"hover-class","btn-hotel-share_hover");if(C)R.d(N,"share","double");if(C)R.d(N,"ubtKey","c_train_wx_robshare_recievecoupon_double")},b2)}else{E("button",{},(N,C)=>{if(C)L(N,"btn-blue");if(C)R.y(N,"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/pop-jiasu-btn.png);color:#fff");var $A=D.hideShareFlag===1;if(C||K||!!U.hideShareFlag||($A?undefined:undefined))O(N,"open-type",$A?"":"share");if(C)O(N,"catchtap","saveAndShowPost");if(C)O(N,"hover-class","btn-hotel-share_hover");if(C)R.d(N,"share","double");if(C)R.d(N,"ubtKey","c_train_wx_robshare_recievecoupon_double")},c2)}},R2=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"tit")},S2);E("view",{},(N,C)=>{if(C)L(N,"jiasu-fanbei-bd")},T2);Z2=X(D.themeConfig).open&&D.isInActivityTime?1:0;B(Z2,a2)},d2=(C)=>{},M2=(C,T,E,B)=>{N2=X(D.themeConfig).open&&D.isInActivityTime?1:0;B(N2,O2);E("view",{},(N,C)=>{if(C)L(N,"jiasu-fanbei-box")},R2);E("text",{},(N,C)=>{if(C)L(N,"ifont-closed");if(C)O(N,"catchtap","receiveAndSubcribe");if(C)R.d(N,"subtype","1");if(C)R.d(N,"activitycode","9103c8c82514f39d8360c7430c4ee557");if(C)R.d(N,"ubtKey","c_train_wx_robshare_recievecoupon_single")},d2)},L2=(C,T,E)=>{E("view",{},(N,C)=>{var $A=D.isNationalActivityOpen;if(C||K||!!(U.isNationalActivityOpen||($A?undefined:undefined))||undefined)L(N,"pop-jiasu-result "+Y($A?"chunyun":""))},M2)},K2=(C,T,E)=>{if(J2===1){E("view",{},(N,C)=>{if(C)L(N,"pop-mid")},L2)}},e2,k2=(C,T)=>{C?T("助力还未成功"):T()},l2=(C)=>{},j2=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"add-qiwei-status")},k2);E("image",{},(N,C)=>{if(C)L(N,"add-qiwei-blue-title");if(C)O(N,"src","https://images3.c-ctrip.com/train/2024/zengzhang/3yue/majiaxiaochengxu/tit_jiucha.png")},l2)},n2,p2=(C)=>{},o2=(C,T,E)=>{if(n2===1){E("image",{},(N,C)=>{if(C)L(N,"add-qiwei-qr-code");if(C||K||U.qiweiQRCode)O(N,"src",D.qiweiQRCode);if(C)O(N,"show-menu-by-longpress",true)},p2)}},m2=(C,T,E,B)=>{n2=D.showQiweiQRCode?1:0;B(n2,o2)},q2=(C,T)=>{C?T("长按添加企微，即可助力成功"):T()},s2=(C)=>{},r2=(C,T,E)=>{C?T("\n                添加未通过？点我更换二维码\n                "):T();E("image",{},(N,C)=>{if(C)L(N,"icon-right-arrow");if(C)O(N,"src","https://images3.c-ctrip.com/train/2024/zengzhang/3yue/majiaxiaochengxu/ic_arrow.png")},s2)},i2=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"left-top-title")},j2);E("view",{},(N,C)=>{if(C)L(N,"add-qiwei-qr-code-box")},m2);E("view",{},(N,C)=>{if(C)L(N,"add-qiwei-bottom-desc")},q2);E("view",{},(N,C)=>{if(C)L(N,"add-qiwei-bottom-tip");if(C)O(N,"bindtap","generateQiweiQRcode")},r2)},t2=(C)=>{},h2=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"pop-add-qiwei add-qiwei-assist")},i2);E("image",{},(N,C)=>{if(C)L(N,"add-qiwei-icon-close");if(C)O(N,"bindtap","hideAddQiwei");if(C)O(N,"src","https://images3.c-ctrip.com/train/2024/zengzhang/3yue/majiaxiaochengxu/ic_close.png")},t2)},g2=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"pop-add-qiwei-content")},h2)},f2=(C,T,E)=>{if(e2===1){E("view",{},(N,C)=>{if(C)L(N,"pop-add-qiwei-box")},g2)}},u2,A3=(C,T)=>{C?T("助力成功"):T()},B3=(C)=>{},z2=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"add-qiwei-status")},A3);E("image",{},(N,C)=>{if(C)L(N,"add-qiwei-blue-title after-success-blue-title");if(C)O(N,"src","https://images3.c-ctrip.com/train/2024/zengzhang/3yue/majiaxiaochengxu/tit_changan.png")},B3)},D3,F3=(C)=>{},E3=(C,T,E)=>{if(D3===1){E("image",{},(N,C)=>{if(C)L(N,"add-qiwei-qr-code");if(C||K||U.qiweiQRCode)O(N,"src",D.qiweiQRCode);if(C)O(N,"show-menu-by-longpress",true)},F3)}},C3=(C,T,E,B)=>{D3=D.showQiweiQRCode?1:0;B(D3,E3)},G3=(C,T)=>{C?T("长按添加小助手"):T()},I3=(C)=>{},H3=(C,T,E)=>{C?T("\n                添加未通过？点我更换二维码\n                "):T();E("image",{},(N,C)=>{if(C)L(N,"icon-right-arrow");if(C)O(N,"src","https://images3.c-ctrip.com/train/2024/zengzhang/3yue/majiaxiaochengxu/ic_arrow.png")},I3)},y2=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"left-top-title")},z2);E("view",{},(N,C)=>{if(C)L(N,"add-qiwei-qr-code-box after-success-qr-code-box")},C3);E("view",{},(N,C)=>{if(C)L(N,"add-qiwei-bottom-desc")},G3);E("view",{},(N,C)=>{if(C)L(N,"add-qiwei-bottom-tip");if(C)O(N,"bindtap","generateQiweiQRcode")},H3)},J3=(C)=>{},x2=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"pop-add-qiwei add-qiwei-assist after-success-add-qiwei")},y2);E("image",{},(N,C)=>{if(C)L(N,"add-qiwei-icon-close");if(C)O(N,"bindtap","hideAddQiwei");if(C)O(N,"src","https://images3.c-ctrip.com/train/2024/zengzhang/3yue/majiaxiaochengxu/ic_close.png")},J3)},w2=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"pop-add-qiwei-content")},x2)},v2=(C,T,E)=>{if(u2===1){E("view",{},(N,C)=>{if(C)L(N,"pop-add-qiwei-box")},w2)}},K3,P3=(C)=>{},R3=(C,T)=>{C?T("去视频号下方互动即可助力"):T()},Q3=(C,T,E)=>{E("view",{},(N,C)=>{},R3)},S3=(C,T)=>{C?T("去助力"):T()},O3=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"pop-like-video-img")},P3);E("view",{},(N,C)=>{if(C)L(N,"pop-like-video-desc")},Q3);E("view",{},(N,C)=>{if(C)L(N,"pop-like-video-btn");if(C)O(N,"bindtap","likeVideoAssist")},S3)},T3=(C)=>{},N3=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"pop-like-video")},O3);E("view",{},(N,C)=>{if(C)L(N,"ifont-close");if(C)O(N,"bindtap","hideLikeVideoModal")},T3)},M3=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"pop-like-video-content")},N3)},L3=(C,T,E)=>{if(K3===1){E("view",{},(N,C)=>{if(C)L(N,"pop-like-video-box")},M3)}},U3,X3=(C,T)=>{C?T("您已经助力过了哦~"):T()},Z3=(C)=>{},a3=(C,T)=>{C?T("求帮忙转发，我只差一点就能抢到票了"):T()},Y3=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"avatar");if(C||K||!!U.selfAvatar||undefined)R.y(N,"background: url("+Y(D.selfAvatar||"https://images3.c-ctrip.com/train/dulujie/img_photo_default@3x.png")+") no-repeat;background-size: 100% 100%;")},Z3);E("view",{},(N,C)=>{if(C)L(N,"tips")},a3)},b3=(C,T)=>{C?T("转发到好友群，抢票成功率更高哦~"):T()},c3=(C)=>{},d3=(C)=>{},W3=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"hd")},X3);E("view",{},(N,C)=>{if(C)L(N,"bd");if(C)R.y(N,"position:absolute;")},Y3);E("view",{},(N,C)=>{if(C)L(N,"txt")},b3);E("button",{},(N,C)=>{if(C)L(N,"btn");var $A=X(D.themeConfig).open&&D.isInActivityTime&&X(D.themeConfig).secondShareBtnImg;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime||Z(U.themeConfig,"secondShareBtnImg"))||($A?!!Z(U.themeConfig,"secondShareBtnImg")||undefined:undefined))R.y(N,$A?"background-image: url("+X(D.themeConfig).secondShareBtnImg+")":"");var $B=D.hideShareFlag===1;if(C||K||!!U.hideShareFlag||($B?undefined:undefined))O(N,"open-type",$B?"":"share");if(C)O(N,"catchtap","saveAndShowPost");if(C)R.d(N,"ubtKey","train_grab_noacccsharebtn")},c3);E("text",{},(N,C)=>{if(C)L(N,"ifont-closed");if(C)O(N,"bindtap","hideBackdrop")},d3)},V3=(C,T,E)=>{if(U3===1){E("view",{},(N,C)=>{if(C)L(N,"pop-share-guide");var $A=X(D.themeConfig).open&&D.isInActivityTime&&X(D.themeConfig).secondShareSrc;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime||Z(U.themeConfig,"secondShareSrc")||($A?Z(U.themeConfig,"secondShareSrc"):undefined))||undefined)R.y(N,"background-image:url("+Y($A?X(D.themeConfig).secondShareSrc:"https://images3.c-ctrip.com/train/dulujie/bg1@3x.png")+")")},W3)}},h3=(C)=>{},i3=(C,T)=>{C?T("活动规则"):T()},g3=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"ifont-closed-line")},h3);E("text",{},(N,C)=>{if(C)L(N,"ruleCard-main-title")},i3)},k3=(C,l3,m3,n3,o3,p3,T,E)=>{var q3=(C,T)=>{C||K||n3?T(Y(l3)):T()};E("view",{},(N,C)=>{if(C)L(N,"ruleCard-main-item")},q3)},j3=(C,T,E,B,F)=>{F(D.reshareRuleList||[],null,U?!!(U.reshareRuleList||Q.a([]))||undefined:undefined,null,k3)},f3=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"ruleCard-main-head")},g3);E("view",{},(N,C)=>{if(C)L(N,"ruleCard-main-body scroll")},j3)},e3=(C,T,E)=>{E("view",{},(N,C)=>{var $A=D.showMask==="reshareRule";if(C||K||!!(U.showMask||($A?undefined:undefined))||undefined)L(N,"ruleCard-main pop-botm "+Y($A?"active":""))},f3)},l3,o3=(C,T)=>{C?T("购票权益礼包"):T()},q3=(C,T)=>{C?T("元"):T()},p3=(C,T,E)=>{C||K||Z(U.newCustomerRightInfo,"OriginPrice")?T(Y(X(D.newCustomerRightInfo).OriginPrice)):T();E("span",{},(N,C)=>{},q3)},r3=(C)=>{},s3=(C)=>{},n3=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tit")},o3);E("text",{},(N,C)=>{if(C)L(N,"price")},p3);E("button",{},(N,C)=>{if(C)O(N,"bindtap","loginAndReceiveRights")},r3);E("text",{},(N,C)=>{if(C)L(N,"ifont-closed");if(C)O(N,"bindtap","hideBackdrop")},s3)},m3=(C,T,E)=>{if(l3===1){E("view",{},(N,C)=>{if(C)L(N,"pop-xinke-bag")},n3)}},u3,w3=(C,T)=>{C?T("我知道了"):T()},v3=(C,T,E)=>{if(u3===1){E("button",{},(N,C)=>{if(C)L(N,"r-bg-btn-submit");if(C)O(N,"bindtap","onClickGoToBuyTicket")},w3)}},t3=(C,T,E,B)=>{u3=D.showMask==="newGuestRightPop"?1:0;B(u3,v3)},x3,B4=(C)=>{},A4=(C,T,E)=>{E("image",{},(N,C)=>{if(C||K||!!U.robSharePic||undefined)O(N,"src",D.robSharePic||"");if(C)O(N,"mode","widthFix")},B4)},C4,E4=(C,T)=>{C?T("图片已保存至手机，快去分享吧"):T()},D4=(C,T,E)=>{if(C4===1){E("view",{},(N,C)=>{if(C)L(N,"info")},E4)}},F4=(C)=>{},z3=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"pop-share-qrcode-bd")},A4);C4=D.showMask!=="showShareImageWithoutSave"?1:0;B(C4,D4);E("text",{},(N,C)=>{if(C)L(N,"ifont-closed");var $A=D.showMask==="showShareImageWithoutSave";if(C||K||!!U.showMask||($A?undefined:undefined))R.y(N,$A?"bottom: -60rpx;":"");if(C)O(N,"bindtap","hideShareImage")},F4)},y3=(C,T,E)=>{if(x3===1){E("view",{},(N,C)=>{if(C)L(N,"pop-share-qrcode")},z3)}},G4=(C)=>{},H4=(C)=>{},I4,L4=(C)=>{},N4=(C,T)=>{C?T("高峰期火车购票提醒"):T()},O4=(C,T)=>{C?T("及时获取火车购票动态，出行无忧"):T()},M4=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tit")},N4);E("view",{},(N,C)=>{if(C)L(N,"txt")},O4)},P4=(C,T)=>{C?T("一键开启"):T()},Q4=(C)=>{},K4=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"subs-icon");if(C)O(N,"src","https://images3.c-ctrip.com/train/2021/xiaochengxu/8.37.4/xiaoxidingyue/xiaoxi_bar_lingdang@3x.png")},L4);E("view",{},(N,C)=>{if(C)L(N,"cont")},M4);E("button",{},(N,C)=>{if(C)L(N,"subs-btn");if(C)O(N,"bindtap","onClickSubscribeTicket")},P4);E("text",{},(N,C)=>{if(C)L(N,"ifont-closed-line");if(C)O(N,"bindtap","hideSubscribeTemp")},Q4)},J4=(C,T,E)=>{if(I4===1){E("view",{},(N,C)=>{if(C)L(N,"subscribe-box");var $A=D.isIphoneX;if(C||K||!!(U.isIphoneX||($A?undefined:undefined))||undefined)R.y(N,"padding-bottom: "+Y($A?"34rpx":0))},K4)}},S4,V4=(C)=>{},W4=(C)=>{},U4=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"loading-circle")},V4);E("view",{},(N,C)=>{if(C)L(N,"loading-light")},W4)},T4=(C,T,E)=>{if(S4===1){E("view",{},(N,C)=>{if(C)L(N,"loading-box")},U4)}},Y4,c4,e4=(C,T)=>{C?T("助力积分"):T()},d4=(C,T,E)=>{if(c4===1){E("view",{},(N,C)=>{if(C)L(N,"jifen-link");if(C)O(N,"bindtap","goJifenIndexPage");if(C)R.d(N,"type","1")},e4)}},f4,h4=(C)=>{},i4=(C)=>{},g4=(C,T,E)=>{if(f4===1){E("image",{},(N,C)=>{if(C)L(N,"top-img");if(C||K||Z(U.themeConfig,"topSrc"))O(N,"src",X(D.themeConfig).topSrc);if(C)O(N,"mode","widthFix")},h4)}else{E("image",{},(N,C)=>{if(C)L(N,"top-img");if(C)O(N,"src","https://pic.c-ctrip.com/train/wechat/robshare/top-bg-jiasu.png");if(C)O(N,"mode","widthFix")},i4)}},j4=(C)=>{},l4,o4=(C,T)=>{C||K||U.ArriveStation?T(Y(D.ArriveStation)):T()},n4=(C,T,E)=>{C?T("开往"):T();E("span",{},(N,C)=>{if(C)L(N,"city")},o4);C?T("的火车票"):T()},m4=(C,T,E)=>{if(l4===1){E("text",{},(N,C)=>{if(C)L(N,"l")},n4)}},p4=(C)=>{},k4=(C,T,E,B)=>{l4=D.ArriveStation?1:0;B(l4,m4);E("view",{},(N,C)=>{},p4)},b4=(C,T,E,B)=>{c4=!D.hideJifenFlag?1:0;B(c4,d4);f4=X(D.themeConfig).open&&D.isInActivityTime?1:0;B(f4,g4);E("view",{},(N,C)=>{var $A=D.isAccelerating;var $B=D.acceOver;var $C=D.accePeopleCountLimted;if(C||K||!!(U.isAccelerating||($A?undefined:!!U.acceOver||($B?undefined:!!U.accePeopleCountLimted||($C?undefined:undefined))))||undefined)L(N,"jiasu-slogan "+Y($A?"help":$B?"finish":$C?"finish-4p":"suc"))},j4);E("view",{},(N,C)=>{if(C)L(N,"jiasu-tick")},k4)},q4,u4=(C)=>{},v4=(C)=>{},x4=(C,T)=>{C?T("候补购票"):T()},y4=(C,T)=>{C?T("余票监控"):T()},w4=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"item")},x4);E("view",{},(N,C)=>{if(C)L(N,"item")},y4)},t4=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"img-std")},u4);E("text",{},(N,C)=>{if(C)L(N,"ifont-qus");if(C)O(N,"bindtap","showHBIntro")},v4);E("span",{},(N,C)=>{if(C)L(N,"rbox")},w4)},A5=(C,T)=>{C||K||!!U.SpeedLevelName||undefined?T(Y("当前速度："+Y(D.SpeedLevelName))):T()},C5,E5,H5,J5=(C,T)=>{C?T("\n                                帮TA分享\n                            "):T()},I5=(C,T,E)=>{if(H5===1){E("button",{},(N,C)=>{if(C)L(N,"btn-help");if(C)O(N,"hover-class","btn-help_hover");if(C)O(N,"bindtap","empty");if(C)O(N,"form-type","submit");if(C)R.d(N,"ubtKey","c_train_wx_robsharenew_share");if(C)R.i(N,"share-btn")},J5)}},G5=(C,T,E,B)=>{H5=D.isCtripApp&&!D.isSubOrder?1:0;B(H5,I5)},K5=(C,T)=>{C?T("\n                            帮TA分享\n                        "):T()},F5=(C,T,E)=>{if(E5===1){E("form",{},(N,C)=>{if(C)O(N,"bindsubmit","showShareMenuSubmit");if(C)O(N,"report-submit","true")},G5)}else{E("button",{},(N,C)=>{if(C)L(N,"btn-help");if(C)O(N,"hover-class","btn-help_hover");if(C)O(N,"catchtap","saveAndShowPost");var $A=D.hideShareFlag===1;if(C||K||!!U.hideShareFlag||($A?undefined:undefined))O(N,"open-type",$A?"":"share");if(C)R.d(N,"ubtKey","c_train_wx_robsharenew_share");if(C)R.d(N,"share","more")},K5)}},D5=(C,T,E,B)=>{if(C5===1){E5=D.isCtripApp&&!D.isSubOrder?1:0;B(E5,F5)}},B5=(C,T,E,B)=>{C5=!(D.isAccelerating&&D.acceState==0)&&D.canShare&&D.isAccelerating&&D.LightningLevel<5?1:0;B(C5,D5)},z4=(C,T,E,B,F,S,J)=>{E("text",{},(N,C)=>{},A5);J(B5)},M5,P5=(C,T)=>{C||K||!!Z(U.skylineNextLevel,"colorTextOfNextLevel")||undefined?T(Y(" "+Y(X(D.skylineNextLevel).colorTextOfNextLevel))):T()},O5=(C,T,E)=>{C||K||Z(U.skylineNextLevel,"prevTextOfNextLevel")?T(Y(X(D.skylineNextLevel).prevTextOfNextLevel)):T();E("span",{},(N,C)=>{if(C||K||!!Z(U.skylineNextLevel,"colorOfNextLevel")||undefined)R.y(N,"color:"+Y(X(D.skylineNextLevel).colorOfNextLevel))},P5);C||K||Z(U.skylineNextLevel,"nextTextOfNextLevel")?T(Y(X(D.skylineNextLevel).nextTextOfNextLevel)):T()},Q5=(C,T)=>{C||K||U.nextLevel?T(Y(D.nextLevel)):T()},N5=(C,T,E)=>{if(M5===1){E("text",{},(N,C)=>{},O5)}else{E("text",{},(N,C)=>{},Q5)}},L5=(C,T,E,B)=>{M5=D.canRichText&&D.skylineNextLevel?1:0;B(M5,N5)},T5=(C,U5,V5,W5,X5,Y5,T,E)=>{var Z5=(C,T)=>{C||K||!!W5||undefined?T(Y("\n                        "+Y(U5)+"\n                    ")):T()};E("view",{},(N,C)=>{var $A=V5+1==D.LightningLevel;if(C||K||!!(X5||U.LightningLevel||($A?undefined:undefined))||undefined)L(N,"item "+Y($A?"current":""))},Z5)},S5=(C,T,E,B,F)=>{F(["低速","快速","高速","极速","光速","VIP"],"index",U?Q.a([]):undefined,null,T5)},W5=(C)=>{},V5=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"item-background");if(C||K||U.progressIconStyle)R.y(N,D.progressIconStyle)},W5)},U5=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"item");var $A=D.LightningLevel-1;if(C||K||!!(U.LightningLevel||Z(Q.a([]),$A))||undefined)R.y(N,"background-size: 100% 100%;width:"+Y(X(["4%","20%","40%","60%","80%","97.5%"])[$A]))},V5)},R5=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"qp-speed-stage")},S5);E("view",{},(N,C)=>{var $A=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime||($A?undefined:undefined))||undefined)L(N,"qp-speed-line "+Y($A?"qp-speed-line-chunyun":""))},U5)},Y5=(C,T)=>{C||K||U.SpeedLevelName?T(Y(D.SpeedLevelName)):T()},a5,d5=(C,T)=>{C||K||!!Z(U.skylineNextLevel,"colorTextOfNextLevel")||undefined?T(Y(" "+Y(X(D.skylineNextLevel).colorTextOfNextLevel))):T()},c5=(C,T,E)=>{C||K||Z(U.skylineNextLevel,"prevTextOfNextLevel")?T(Y(X(D.skylineNextLevel).prevTextOfNextLevel)):T();E("span",{},(N,C)=>{if(C||K||!!Z(U.skylineNextLevel,"colorOfNextLevel")||undefined)R.y(N,"color:"+Y(X(D.skylineNextLevel).colorOfNextLevel))},d5);C||K||Z(U.skylineNextLevel,"nextTextOfNextLevel")?T(Y(X(D.skylineNextLevel).nextTextOfNextLevel)):T()},e5=(C,T)=>{C||K||U.nextLevel?T(Y(D.nextLevel)):T()},b5=(C,T,E)=>{if(a5===1){E("text",{},(N,C)=>{},c5)}else{E("text",{},(N,C)=>{},e5)}},Z5=(C,T,E,B)=>{a5=D.canRichText&&D.skylineNextLevel?1:0;B(a5,b5)},X5=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tit")},Y5);E("view",{},(N,C)=>{if(C)L(N,"txt")},Z5)},f5,h5=(C,T)=>{C||K||!!U.UnableSpeedReason||undefined?T(Y("\n                "+Y(D.UnableSpeedReason)+"\n            ")):T()},g5=(C,T,E)=>{if(f5===1){E("view",{},(N,C)=>{if(C)L(N,"txt-warn")},h5)}},i5,k5=(C,T)=>{C?T("\n                助力达到上限\n            "):T()},j5=(C,T,E)=>{if(i5===1){E("view",{},(N,C)=>{if(C)L(N,"txt-warn");if(C)R.y(N,"color: #666666;")},k5)}},m5,q5,t5=(C,T)=>{C?T("\n                                一键去点赞帮TA助力\n                            "):T()},u5,w5=(C,T)=>{C?T("助力再送携程积分"):T()},v5=(C,T,E)=>{if(u5===1){E("text",{},(N,C)=>{if(C)L(N,"tag-jifen")},w5)}},s5=(C,T,E,B)=>{E("button",{},(N,C)=>{var $A=D.isNationalActivityOpen;if(C||K||!!(U.isNationalActivityOpen||($A?undefined:undefined))||undefined)L(N,"btn-go "+Y($A?"btn-guoqing":""));var $B=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime)||($B?Z(U.themeConfig,"btnStyle"):undefined))R.y(N,$B?X(D.themeConfig).btnStyle:"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/btn-go-default.png);");if(C)O(N,"hover-class","btn-go_hover");if(C)O(N,"form-type","submit");if(C)O(N,"bindtap","likeVideoAssist");if(C)R.i(N,"c_train_wx_robsharenew_acce")},t5);u5=!D.hideJifenFlag?1:0;B(u5,v5)},y5,A6,C6=(C,T)=>{C?T("\n                                    一键帮TA助力\n                                "):T()},D6=(C,T)=>{C?T("\n                                    一键帮TA助力\n                                "):T()},E6=(C,T)=>{C?T("\n                                    一键帮TA助力\n                                "):T()},B6=(C,T,E)=>{if(A6===1){E("button",{},(N,C)=>{var $A=D.isNationalActivityOpen;if(C||K||!!(U.isNationalActivityOpen||($A?undefined:undefined))||undefined)L(N,"btn-go "+Y($A?"btn-guoqing":""));var $B=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime)||($B?Z(U.themeConfig,"btnStyle"):undefined))R.y(N,$B?X(D.themeConfig).btnStyle:"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/btn-go-default.png);");if(C)O(N,"hover-class","btn-go_hover");if(C)O(N,"form-type","submit");if(C)O(N,"bindtap","acce");if(C)R.i(N,"c_train_wx_robsharenew_acce")},C6)}else if(A6===2){E("button",{},(N,C)=>{var $A=D.isNationalActivityOpen;if(C||K||!!(U.isNationalActivityOpen||($A?undefined:undefined))||undefined)L(N,"btn-go "+Y($A?"btn-guoqing":""));var $B=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime)||($B?Z(U.themeConfig,"btnStyle"):undefined))R.y(N,$B?X(D.themeConfig).btnStyle:"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/btn-go-default.png);");if(C)O(N,"hover-class","btn-go_hover");if(C)O(N,"form-type","submit");if(C)O(N,"bindtap","getUserProfileAndAcce");if(C)R.i(N,"c_train_wx_robsharenew_acce")},D6)}else{E("button",{},(N,C)=>{var $A=D.isNationalActivityOpen;if(C||K||!!(U.isNationalActivityOpen||($A?undefined:undefined))||undefined)L(N,"btn-go "+Y($A?"btn-guoqing":""));var $B=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime)||($B?Z(U.themeConfig,"btnStyle"):undefined))R.y(N,$B?X(D.themeConfig).btnStyle:"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/btn-go-default.png);");if(C)O(N,"hover-class","btn-go_hover");if(C)O(N,"form-type","submit");if(C)O(N,"bindtap","empty");if(C)O(N,"open-type","getUserInfo");if(C)O(N,"bindgetuserinfo","getUserInfoAndAcce");if(C)R.i(N,"c_train_wx_robsharenew_acce")},E6)}},F6=(C,T)=>{C?T("\n                                    一键帮TA助力\n                                "):T()},z5=(C,T,E,B)=>{if(y5===1){A6=D.userInfo?1:D.canIUseGetUserProfile?2:0;B(A6,B6)}else{E("button",{},(N,C)=>{var $A=D.isNationalActivityOpen;if(C||K||!!(U.isNationalActivityOpen||($A?undefined:undefined))||undefined)L(N,"btn-go "+Y($A?"btn-guoqing":""));var $B=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime)||($B?Z(U.themeConfig,"btnStyle"):undefined))R.y(N,$B?X(D.themeConfig).btnStyle:"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/btn-go-default.png);");if(C)O(N,"hover-class","btn-go_hover");if(C)O(N,"form-type","submit");if(C)O(N,"bindtap","getUserPhoneAndAcce");if(C)R.i(N,"c_train_wx_robsharenew_acce")},F6)}},G6,I6=(C,T)=>{C?T("助力再送携程积分"):T()},H6=(C,T,E)=>{if(G6===1){E("text",{},(N,C)=>{if(C)L(N,"tag-jifen")},I6)}},x5=(C,T,E,B)=>{y5=D.isLogin?1:0;B(y5,z5);G6=!D.hideJifenFlag?1:0;B(G6,H6)},K6,M6,O6=(C,T)=>{C?T("\n                                    一键添加企微帮TA助力\n                                "):T()},P6=(C,T)=>{C?T("\n                                    一键添加企微帮TA助力\n                                "):T()},Q6=(C,T)=>{C?T("\n                                    一键添加企微帮TA助力\n                                "):T()},N6=(C,T,E)=>{if(M6===1){E("button",{},(N,C)=>{var $A=D.isNationalActivityOpen;if(C||K||!!(U.isNationalActivityOpen||($A?undefined:undefined))||undefined)L(N,"btn-go "+Y($A?"btn-guoqing":""));var $B=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime)||($B?Z(U.themeConfig,"btnStyle"):undefined))R.y(N,$B?X(D.themeConfig).btnStyle:"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/btn-go-default.png);");if(C)O(N,"hover-class","btn-go_hover");if(C)O(N,"form-type","submit");if(C)O(N,"bindtap","addQiweiAssist");if(C)R.i(N,"c_train_wx_robsharenew_acce")},O6)}else if(M6===2){E("button",{},(N,C)=>{var $A=D.isNationalActivityOpen;if(C||K||!!(U.isNationalActivityOpen||($A?undefined:undefined))||undefined)L(N,"btn-go "+Y($A?"btn-guoqing":""));var $B=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime)||($B?Z(U.themeConfig,"btnStyle"):undefined))R.y(N,$B?X(D.themeConfig).btnStyle:"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/btn-go-default.png);");if(C)O(N,"hover-class","btn-go_hover");if(C)O(N,"form-type","submit");if(C)O(N,"bindtap","getUserInfoAndAddQiweiAssist");if(C)R.i(N,"c_train_wx_robsharenew_acce")},P6)}else{E("button",{},(N,C)=>{var $A=D.isNationalActivityOpen;if(C||K||!!(U.isNationalActivityOpen||($A?undefined:undefined))||undefined)L(N,"btn-go "+Y($A?"btn-guoqing":""));var $B=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime)||($B?Z(U.themeConfig,"btnStyle"):undefined))R.y(N,$B?X(D.themeConfig).btnStyle:"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/btn-go-default.png);");if(C)O(N,"hover-class","btn-go_hover");if(C)O(N,"form-type","submit");if(C)O(N,"bindtap","empty");if(C)O(N,"open-type","getUserInfo");if(C)O(N,"bindgetuserinfo","getUserInfoAndAddQiweiAssist");if(C)R.i(N,"c_train_wx_robsharenew_acce")},Q6)}},R6=(C,T)=>{C?T("\n                                    一键帮TA助力\n                                "):T()},L6=(C,T,E,B)=>{if(K6===1){M6=D.userInfo?1:D.canIUseGetUserProfile?2:0;B(M6,N6)}else{E("button",{},(N,C)=>{var $A=D.isNationalActivityOpen;if(C||K||!!(U.isNationalActivityOpen||($A?undefined:undefined))||undefined)L(N,"btn-go "+Y($A?"btn-guoqing":""));var $B=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime)||($B?Z(U.themeConfig,"btnStyle"):undefined))R.y(N,$B?X(D.themeConfig).btnStyle:"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/btn-go-default.png);");if(C)O(N,"hover-class","btn-go_hover");if(C)O(N,"form-type","submit");if(C)O(N,"bindtap","getUserPhoneAndAcce");if(C)R.i(N,"c_train_wx_robsharenew_acce")},R6)}},S6,U6=(C,T)=>{C?T("助力再送携程积分"):T()},T6=(C,T,E)=>{if(S6===1){E("text",{},(N,C)=>{if(C)L(N,"tag-jifen")},U6)}},J6=(C,T,E,B)=>{K6=D.isLogin?1:0;B(K6,L6);S6=!D.hideJifenFlag?1:0;B(S6,T6)},W6,Y6,a6=(C,T)=>{C?T("\n                                    一键超级助力\n                                "):T()},b6=(C,T)=>{C?T("\n                                    一键超级助力\n                                "):T()},c6=(C,T)=>{C?T("\n                                    一键超级助力\n                                "):T()},Z6=(C,T,E)=>{if(Y6===1){E("button",{},(N,C)=>{if(C)L(N,"btn-vip");if(C)O(N,"hover-class","btn-vip_hover");if(C)O(N,"form-type","submit");if(C)O(N,"bindtap","acce");if(C)R.d(N,"ubtKey","c_train_wx_robshare_super_double");if(C)R.i(N,"c_train_wx_robsharenew_acce")},a6)}else if(Y6===2){E("button",{},(N,C)=>{if(C)L(N,"btn-vip");if(C)O(N,"hover-class","btn-vip_hover");if(C)O(N,"form-type","submit");if(C)O(N,"bindtap","getUserProfileAndAcce");if(C)R.d(N,"ubtKey","c_train_wx_robshare_super_double");if(C)R.i(N,"c_train_wx_robsharenew_acce")},b6)}else{E("button",{},(N,C)=>{if(C)L(N,"btn-vip");if(C)O(N,"hover-class","btn-vip_hover");if(C)O(N,"form-type","submit");if(C)O(N,"bindtap","empty");if(C)O(N,"open-type","getUserInfo");if(C)O(N,"bindgetuserinfo","getUserInfoAndAcce");if(C)R.d(N,"ubtKey","c_train_wx_robshare_super_double");if(C)R.i(N,"c_train_wx_robsharenew_acce")},c6)}},d6=(C,T)=>{C?T("助力包翻倍"):T()},e6=(C,T)=>{C?T("\n                                    一键超级助力\n                                "):T()},f6=(C,T)=>{C?T("助力包翻倍"):T()},X6=(C,T,E,B)=>{if(W6===1){Y6=D.userInfo?1:D.canIUseGetUserProfile?2:0;B(Y6,Z6);E("text",{},(N,C)=>{if(C)L(N,"tag-vip")},d6)}else{E("button",{},(N,C)=>{if(C)L(N,"btn-vip");if(C)O(N,"hover-class","btn-vip_hover");if(C)O(N,"form-type","submit");if(C)O(N,"bindtap","getUserPhoneAndAcce");if(C)R.d(N,"ubtKey","c_train_wx_robshare_super_double");if(C)R.i(N,"c_train_wx_robsharenew_acce")},e6);E("text",{},(N,C)=>{if(C)L(N,"tag-vip")},f6)}},V6=(C,T,E,B)=>{W6=D.isLogin?1:0;B(W6,X6)},r5=(C,T,E)=>{if(q5===1){E("view",{},(N,C)=>{if(C)L(N,"jiasu-btn")},s5)}else if(q5===2){E("view",{},(N,C)=>{if(C)L(N,"jiasu-btn")},x5)}else if(q5===3){E("view",{},(N,C)=>{if(C)L(N,"jiasu-btn")},J6)}else{E("view",{},(N,C)=>{if(C)L(N,"jiasu-btn-vip")},V6)}},p5=(C,T,E,B)=>{q5=!D.isSuperVip&&!D.OrderUserIsSuperMember&&D.sceneType==="K"&&(D.isAccelerating&&D.acceState==0&&D.sceneTypeIsShow||!D.isLogin)?1:!D.isSuperVip&&!D.OrderUserIsSuperMember&&(D.alreadyAddQiwei||D.addQiweiStreamAb==="A"||!X(D.addQiweiConfig).open||D.sceneType!=="L")?2:D.isTrainApp&&!D.isSuperVip&&!D.OrderUserIsSuperMember&&D.addQiweiStreamAb==="B"&&X(D.addQiweiConfig).open&&!D.alreadyAddQiwei&&D.sceneType==="L"?3:0;B(q5,r5)},o5=(C,T,E,B,F,S,J)=>{J(p5)},g6,k6=(C,T)=>{C||K||Z(U.lostUserPopDetail,"Price")?T(Y(X(D.lostUserPopDetail).Price)):T()},l6=(C)=>{},m6=(C)=>{},j6=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"price")},k6);E("image",{},(N,C)=>{if(C)O(N,"src","https://images3.c-ctrip.com/train/2023-3/zengzhang/sept/zhuli/wenan-liushi.png")},l6);E("view",{},(N,C)=>{if(C)L(N,"ifont-qus");if(C)O(N,"bindtap","toDetailPage");if(C||K||Z(U.lostUserPopDetail,"RuleUrl"))R.d(N,"url",X(D.lostUserPopDetail).RuleUrl)},m6)},p6=(C,q6,r6,s6,t6,u6,T,E)=>{var w6=(C)=>{},x6=(C,T)=>{C||K||Z(s6,"Title")?T(Y(X(q6).Title)):T()},y6=(C,T)=>{C||K||Z(s6,"SubTitle")?T(Y(X(q6).SubTitle)):T()},v6=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"icon");if(C||K||!!Z(s6,"Icon")||undefined)O(N,"src",X(q6).Icon||"")},w6);E("view",{},(N,C)=>{if(C)L(N,"title")},x6);E("view",{},(N,C)=>{if(C)L(N,"desc")},y6)};E("view",{},(N,C)=>{if(C)L(N,"gain-afass-item")},v6)},o6=(C,T,E,B,F)=>{F(X(D.lostUserPopDetail).EntranceGiftList||[],null,U?!!(Z(U.lostUserPopDetail,"EntranceGiftList")||Q.a([]))||undefined:undefined,null,p6)},n6=(C,T,E)=>{E("view",{},(N,C)=>{var $A=X(X(D.lostUserPopDetail).EntranceGiftList).length<4;if(C||K||!!(Z(Z(U.lostUserPopDetail,"EntranceGiftList"),"length")||($A?undefined:undefined))||undefined)L(N,"gain-afass-item-list "+Y($A?"gain-afass-flex":""))},o6)},i6=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tit")},j6);E("scroll-view",{},(N,C)=>{if(C)L(N,"gain-afass-list");if(C)O(N,"type","list");if(C)O(N,"scroll-x",true);if(C||K||undefined)O(N,"show-scrollbar",false)},n6)},h6=(C,T,E)=>{if(g6===1){E("view",{},(N,C)=>{if(C)L(N,"gain-afass gain-afass-loss")},i6)}},q6,u6=(C,T)=>{C||K||Z(U.newCustomerRightInfoAfterAssist,"OriginPrice")?T(Y(X(D.newCustomerRightInfoAfterAssist).OriginPrice)):T()},v6=(C)=>{},w6=(C)=>{},t6=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"price")},u6);E("image",{},(N,C)=>{if(C)O(N,"src","https://images3.c-ctrip.com/train/2023-3/zengzhang/sept/zhuli/wenan-xinke.png")},v6);E("view",{},(N,C)=>{if(C)L(N,"ifont-qus");if(C)O(N,"bindtap","toDetailPage");if(C||K||Z(U.newCustomerRightInfoAfterAssist,"JumpUrl"))R.d(N,"url",X(D.newCustomerRightInfoAfterAssist).JumpUrl)},w6)},z6=(C,A7,B7,C7,D7,E7,T,E)=>{var G7=(C)=>{},H7=(C,T)=>{C||K||Z(C7,"Name")?T(Y(X(A7).Name)):T()},I7=(C,T)=>{C||K||Z(C7,"Desc")?T(Y(X(A7).Desc)):T()},F7=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"icon");if(C||K||!!Z(C7,"IconUrl")||undefined)O(N,"src",X(A7).IconUrl||"")},G7);E("view",{},(N,C)=>{if(C)L(N,"title")},H7);E("view",{},(N,C)=>{if(C)L(N,"desc")},I7)};E("view",{},(N,C)=>{if(C)L(N,"gain-afass-item")},F7)},y6=(C,T,E,B,F)=>{F(X(D.newCustomerRightInfoAfterAssist).RightList||[],null,U?!!(Z(U.newCustomerRightInfoAfterAssist,"RightList")||Q.a([]))||undefined:undefined,null,z6)},x6=(C,T,E)=>{E("view",{},(N,C)=>{var $A=X(X(D.newCustomerRightInfoAfterAssist).RightList).length<4;if(C||K||!!(Z(Z(U.newCustomerRightInfoAfterAssist,"RightList"),"length")||($A?undefined:undefined))||undefined)L(N,"gain-afass-item-list "+Y($A?"gain-afass-flex":""))},y6)},s6=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tit")},t6);E("scroll-view",{},(N,C)=>{if(C)L(N,"gain-afass-list");if(C)O(N,"type","list");if(C)O(N,"scroll-x",true);if(C||K||undefined)O(N,"show-scrollbar",false)},x6)},r6=(C,T,E)=>{if(q6===1){E("view",{},(N,C)=>{if(C)L(N,"gain-afass gain-afass-new")},s6)}},D7=(C,T)=>{C?T("\n                                    去购票\n                                    "):T()},E7,G7=(C,T)=>{var $A=0;C||K||!!Z(Z(U.couponItemListCashBack,$A),"Price")||undefined?T(Y("返"+Y(X(X(D.couponItemListCashBack)[$A]).Price)+"元现金")):T()},F7=(C,T,E)=>{if(E7===1){E("view",{},(N,C)=>{if(C)L(N,"cashback-tag")},G7)}},C7=(C,T,E,B)=>{E("button",{},(N,C)=>{if(C)L(N,"btn-go");var $A=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime)||($A?Z(U.themeConfig,"btnStyle"):undefined))R.y(N,$A?X(D.themeConfig).btnStyle:"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/btn-go-default.png);");if(C)O(N,"hover-class","btn-go_hover");if(C)O(N,"bindtap","empty");if(C)O(N,"form-type","submit");if(C)R.i(N,"c_train_wx_robsharenew_gohome_mp")},D7);E7=X(D.couponItemListCashBack).length?1:0;B(E7,F7)},B7=(C,T,E)=>{E("view",{},(N,C)=>{},C7)},H7,K7,M7=(C,T)=>{C?T("分享至好友群,购票成功率更高"):T()},N7=(C,T)=>{C?T("分享至好友/群，享携程积分奖励"):T()},L7=(C,T,E)=>{if(K7===1){E("text",{},(N,C)=>{},M7)}else{E("text",{},(N,C)=>{},N7)}},J7=(C,T,E,B)=>{C?T("\n                            邀请好友为TA助力\n                            "):T();K7=D.hideJifenFlag?1:0;B(K7,L7)},I7=(C,T,E)=>{if(H7===1){E("button",{},(N,C)=>{if(C)L(N,"btn-line-go");if(C)R.y(N,"padding:12rpx 0 24rpx");if(C)O(N,"hover-class","btn-go_hover");if(C)O(N,"catchtap","onClickReshare");if(C)O(N,"form-type","submit");var $A=D.hideShareFlag===1;if(C||K||!!U.hideShareFlag||($A?undefined:undefined))O(N,"open-type",$A?"":"share");if(C)R.d(N,"ubtKey","inviteFriendAssistClick");if(C)R.i(N,"c_train_wx_robsharenew_share")},J7)}},A7=(C,T,E,B)=>{E("form",{},(N,C)=>{if(C)O(N,"bindsubmit","buyTicketSubmit");if(C)O(N,"report-submit","true")},B7);H7=D.hideShareInRobshare===0?1:0;B(H7,I7)},n5=(C,T,E,B)=>{if(m5===1){E("form",{},(N,C)=>{if(C)O(N,"bindsubmit","acceSubmit");if(C)O(N,"report-submit","true")},o5)}else{g6=X(D.lostUserPopDetail).ShowLostUserRight?1:0;B(g6,h6);q6=X(D.newCustomerRightInfoAfterAssist).IsHaveRights?1:0;B(q6,r6);E("view",{},(N,C)=>{if(C)L(N,"jiasu-btn-line")},A7)}},l5=(C,T,E,B)=>{m5=D.isAccelerating&&D.acceState==0?1:0;B(m5,n5)},s4=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"qp-shuangtongdao")},t4);E("view",{},(N,C)=>{if(C)L(N,"tit");if(C)O(N,"hidden",true)},z4);E("view",{},(N,C)=>{if(C)L(N,"txt");if(C)O(N,"hidden",true)},L5);E("view",{},(N,C)=>{if(C)L(N,"qp-speed")},R5);E("view",{},(N,C)=>{if(C)L(N,"qp-hd")},X5);f5=D.UnableSpeedReason&&D.acceState!==0?1:0;B(f5,g5);i5=D.isAssistLimit&&!(D.UnableSpeedReason&&D.acceState!==0)?1:0;B(i5,j5);E("view",{},(N,C)=>{if(C)L(N,"jiasu-btn-box")},l5)},P7,R7=(C,T)=>{C?T("好友已成功抢到票，快去试试携程抢票吧~"):T()},Q7=(C,T,E)=>{if(P7===1){E("view",{},(N,C)=>{if(C)L(N,"suc")},R7)}},S7,U7=(C,T)=>{C?T("抢票已结束，快去试试携程抢票吧~"):T()},V7=(C,T)=>{C?T("抢票好友助力已结束，快试试携程抢票吧~"):T()},T7=(C,T,E)=>{if(S7===1){E("view",{},(N,C)=>{if(C)L(N,"done")},U7)}else if(S7===2){E("view",{},(N,C)=>{if(C)L(N,"done")},V7)}},Y7,b7=(C,T)=>{C?T("\n                            去购票\n                            "):T()},c7,e7=(C,T)=>{var $A=0;C||K||!!Z(Z(U.couponItemListCashBack,$A),"Price")||undefined?T(Y("返"+Y(X(X(D.couponItemListCashBack)[$A]).Price)+"元现金")):T()},d7=(C,T,E)=>{if(c7===1){E("view",{},(N,C)=>{if(C)L(N,"cashback-tag")},e7)}},a7=(C,T,E,B)=>{E("button",{},(N,C)=>{if(C)L(N,"btn-go");var $A=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime)||($A?Z(U.themeConfig,"btnStyle"):undefined))R.y(N,$A?X(D.themeConfig).btnStyle:"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/btn-go-default.png);");if(C)O(N,"hover-class","btn-go_hover");if(C)O(N,"bindtap","empty");if(C)O(N,"form-type","submit");if(C)O(N,"open-type","launchApp");if(C||K||U.launchAPPUrl)O(N,"app-parameter",D.launchAPPUrl);if(C)O(N,"binderror","launchAppError");if(C)R.i(N,"c_train_wx_robsharenew_gohome_app")},b7);c7=X(D.couponItemListCashBack).length?1:0;B(c7,d7)},g7=(C,T)=>{C?T("\n                            去购票\n                            "):T()},h7,j7=(C,T)=>{var $A=0;C||K||!!Z(Z(U.couponItemListCashBack,$A),"Price")||undefined?T(Y("返"+Y(X(X(D.couponItemListCashBack)[$A]).Price)+"元现金")):T()},i7=(C,T,E)=>{if(h7===1){E("view",{},(N,C)=>{if(C)L(N,"cashback-tag")},j7)}},f7=(C,T,E,B)=>{E("button",{},(N,C)=>{if(C)L(N,"btn-go");var $A=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime)||($A?Z(U.themeConfig,"btnStyle"):undefined))R.y(N,$A?X(D.themeConfig).btnStyle:"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/btn-go-default.png);");if(C)O(N,"hover-class","btn-go_hover");if(C)O(N,"bindtap","empty");if(C)O(N,"form-type","submit");if(C)R.i(N,"c_train_wx_robsharenew_gohome_mp")},g7);h7=X(D.couponItemListCashBack).length?1:0;B(h7,i7)},Z7=(C,T,E)=>{if(Y7===1){E("view",{},(N,C)=>{},a7)}else{E("view",{},(N,C)=>{},f7)}},X7=(C,T,E,B)=>{Y7=D.fromApp&&X(D.abtest).launchAppAbTest==="B"&&!D.isCtripNew?1:0;B(Y7,Z7)},W7=(C,T,E)=>{E("form",{},(N,C)=>{if(C)O(N,"bindsubmit","buyTicketSubmit");if(C)O(N,"report-submit","true")},X7)},O7=(C,T,E,B)=>{P7=D.acceSuccess?1:0;B(P7,Q7);S7=D.acceOver?1:D.accePeopleCountLimted?2:0;B(S7,T7);E("view",{},(N,C)=>{if(C)L(N,"jiasu-btn-line")},W7)},r4=(C,T,E)=>{if(q4===1){E("view",{},(N,C)=>{if(C)L(N,"qp-white");if(C)R.i(N,"qp-white")},s4)}else{E("view",{},(N,C)=>{if(C)L(N,"qp-white finish");if(C)R.i(N,"qp-white-finish")},O7)}},a4=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"jiasu-top-box")},b4);q4=D.isAccelerating?1:0;B(q4,r4)},m7,o7=(C)=>{},p7=(C)=>{},n7=(C,T,E)=>{if(m7===1){E("image",{},(N,C)=>{if(C)L(N,"top-img");if(C||K||!!Z(U.themeConfig,"topSrc")||undefined)O(N,"src",X(D.themeConfig).topSrc||"");if(C)O(N,"mode","widthFix")},o7)}else{E("image",{},(N,C)=>{if(C)L(N,"top-img");if(C)O(N,"src","https://pic.c-ctrip.com/train/wechat/robshare/top-bg-chaoren.png");if(C)O(N,"mode","widthFix")},p7)}},r7=(C)=>{},q7=(C,T,E)=>{E("view",{},(N,C)=>{var $A=D.isAccelerating;var $B=D.acceOver;if(C||K||!!(U.isAccelerating||($A?undefined:!!U.acceOver||($B?undefined:undefined)))||undefined)L(N,"tit "+Y($A?"help":$B?"finish":"suc"))},r7)},t7,w7=(C,T)=>{C||K||U.ArriveStation?T(Y(D.ArriveStation)):T()},v7=(C,T,E)=>{C?T("开往"):T();E("span",{},(N,C)=>{if(C)L(N,"city")},w7);C?T("的火车票"):T()},u7=(C,T,E)=>{if(t7===1){E("text",{},(N,C)=>{if(C)L(N,"l")},v7)}},x7=(C)=>{},s7=(C,T,E,B)=>{t7=D.ArriveStation?1:0;B(t7,u7);E("view",{},(N,C)=>{},x7)},l7=(C,T,E,B)=>{m7=X(D.themeConfig).open&&D.isInActivityTime?1:0;B(m7,n7);E("view",{},(N,C)=>{if(C)L(N,"jiasu-slogan")},q7);E("view",{},(N,C)=>{if(C)L(N,"jiasu-tick")},s7)},y7,D8=(C,T)=>{var $A=0;C||K||!!Z(Z(U.robDescList,$A),"title")||undefined?T(Y(X(X(D.robDescList)[$A]).title||"火力超人正在帮我买票")):T()},E8=(C,T)=>{var $A=0;C||K||!!Z(Z(U.robDescList,$A),"desc")||undefined?T(Y(X(X(D.robDescList)[$A]).desc||"给火力超人送火箭，可提升火力等级")):T()},C8=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tit")},D8);E("view",{},(N,C)=>{if(C)L(N,"txt")},E8)},B8=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"cont")},C8)},H8=(C)=>{},G8=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"line");var $A=D.currentLevel-1;if(C||K||!!(U.currentLevel||Z(Q.a([]),$A))||undefined)R.y(N,"width:"+Y(X(["4%","30%","50%","73%","100%"])[$A]))},H8)},J8=(C,K8,L8,M8,N8,O8,T,E)=>{var P8=(C,T)=>{C||K||!!Z(M8,"levelName")||undefined?T(Y("\n                        "+Y(X(K8).levelName)+"\n                    ")):T()};E("view",{},(N,C)=>{var $A=X(K8).Current;if(C||K||!!(Z(M8,"Current")||($A?undefined:undefined))||undefined)L(N,"item "+Y($A?"cur":""))},P8)},K8,M8=(C,T)=>{C||K||!!U.UnableSpeedReason||undefined?T(Y("\n                            "+Y(D.UnableSpeedReason)+"\n                        ")):T()},L8=(C,T,E)=>{if(K8===1){E("view",{},(N,C)=>{if(C)L(N,"txt-warn")},M8)}},I8=(C,T,E,B,F)=>{F(D.trainRangeList||[],null,U?!!(U.trainRangeList||Q.a([]))||undefined:undefined,null,J8);K8=D.UnableSpeedReason?1:0;B(K8,L8)},N8=(C,T)=>{C||K||!!U.acceleratePackageText||undefined?T(Y("\n                    "+Y(D.acceleratePackageText)+"\n                ")):T()},P8,S8,U8,W8,Y8=(C,T)=>{C?T("\n                                    一键支援火力\n                                "):T()},Z8=(C,T)=>{C?T("\n                                    一键支援火力\n                                "):T()},a8=(C,T)=>{C?T("\n                                    一键支援火力\n                                "):T()},X8=(C,T,E)=>{if(W8===1){E("button",{},(N,C)=>{if(C)L(N,"btn-orage");var $A=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime)||($A?Z(U.themeConfig,"btnStyle"):undefined))R.y(N,$A?X(D.themeConfig).btnStyle:"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/btn-go-default.png);");if(C)O(N,"form-type","submit");if(C)O(N,"bindtap","acce");if(C)R.i(N,"c_train_wx_robsharenew_acce")},Y8)}else if(W8===2){E("button",{},(N,C)=>{if(C)L(N,"btn-orage");var $A=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime)||($A?Z(U.themeConfig,"btnStyle"):undefined))R.y(N,$A?X(D.themeConfig).btnStyle:"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/btn-go-default.png);");if(C)O(N,"form-type","submit");if(C)O(N,"bindtap","getUserProfileAndAcce");if(C)R.i(N,"c_train_wx_robsharenew_acce")},Z8)}else{E("button",{},(N,C)=>{if(C)L(N,"btn-orage");var $A=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime)||($A?Z(U.themeConfig,"btnStyle"):undefined))R.y(N,$A?X(D.themeConfig).btnStyle:"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/btn-go-default.png);");if(C)O(N,"form-type","submit");if(C)O(N,"bindtap","empty");if(C)O(N,"open-type","getUserInfo");if(C)O(N,"bindgetuserinfo","getUserInfoAndAcce");if(C)R.i(N,"c_train_wx_robsharenew_acce")},a8)}},b8=(C,T)=>{C?T("\n                                    一键支援火力\n                                "):T()},V8=(C,T,E,B)=>{if(U8===1){W8=D.userInfo?1:D.canIUseGetUserProfile?2:0;B(W8,X8)}else{E("button",{},(N,C)=>{if(C)L(N,"btn-orage");var $A=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime)||($A?Z(U.themeConfig,"btnStyle"):undefined))R.y(N,$A?X(D.themeConfig).btnStyle:"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/btn-go-default.png);");if(C)O(N,"form-type","submit");if(C)O(N,"bindtap","getUserPhoneAndAcce");if(C)R.i(N,"c_train_wx_robsharenew_acce")},b8)}},c8,e8=(C,T)=>{C?T("\n                                一键支援火力\n                            "):T()},f8=(C,T)=>{C?T("\n                                一键支援火力\n                            "):T()},d8=(C,T,E)=>{if(c8===1){E("button",{},(N,C)=>{if(C)L(N,"btn-orage");var $A=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime)||($A?Z(U.themeConfig,"btnStyle"):undefined))R.y(N,$A?X(D.themeConfig).btnStyle:"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/btn-go-default.png);");if(C)O(N,"form-type","submit");if(C)O(N,"bindtap","getUserProfileAndAcce");if(C)R.i(N,"c_train_wx_robsharenew_acce")},e8)}else{E("button",{},(N,C)=>{if(C)L(N,"btn-orage");var $A=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime)||($A?Z(U.themeConfig,"btnStyle"):undefined))R.y(N,$A?X(D.themeConfig).btnStyle:"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/btn-go-default.png);");if(C)O(N,"form-type","submit");if(C)O(N,"bindtap","empty");if(C)O(N,"open-type","getUserInfo");if(C)O(N,"bindgetuserinfo","getUserInfoAndAcce");if(C)R.i(N,"c_train_wx_robsharenew_acce")},f8)}},T8=(C,T,E,B)=>{if(S8===1){U8=D.isLogin?1:0;B(U8,V8)}else{c8=D.canIUseGetUserProfile?1:0;B(c8,d8)}},R8=(C,T,E,B)=>{S8=X(D.abtest).acceAbTest=="B"?1:0;B(S8,T8)},h8,k8,m8=(C,T)=>{C||K||U.wxDiscountTag?T(Y(D.wxDiscountTag)):T()},l8=(C,T,E)=>{if(k8===1){E("text",{},(N,C)=>{if(C)L(N,"tag")},m8)}},j8=(C,T,E,B)=>{C?T("\n                                    我也要买票\n                                    "):T();k8=D.wxDiscountTag?1:0;B(k8,l8)},o8,q8=(C,T)=>{C||K||U.wxDiscountTag?T(Y(D.wxDiscountTag)):T()},p8=(C,T,E)=>{if(o8===1){E("text",{},(N,C)=>{if(C)L(N,"tag")},q8)}},n8=(C,T,E,B)=>{C?T("\n                                    我也要买票\n                                    "):T();o8=D.wxDiscountTag?1:0;B(o8,p8)},i8=(C,T,E)=>{if(h8===1){E("button",{},(N,C)=>{if(C)L(N,"btn-orage");var $A=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime)||($A?Z(U.themeConfig,"btnStyle"):undefined))R.y(N,$A?X(D.themeConfig).btnStyle:"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/btn-go-default.png);");if(C)O(N,"bindtap","empty");if(C)O(N,"form-type","submit");if(C)O(N,"open-type","launchApp");if(C||K||U.launchAPPUrl)O(N,"app-parameter",D.launchAPPUrl);if(C)O(N,"binderror","launchAppError");if(C)R.i(N,"c_train_wx_robsharenew_gohome_app")},j8)}else{E("button",{},(N,C)=>{if(C)L(N,"btn-orage");var $A=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime)||($A?Z(U.themeConfig,"btnStyle"):undefined))R.y(N,$A?X(D.themeConfig).btnStyle:"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/btn-go-default.png);");if(C)O(N,"bindtap","empty");if(C)O(N,"form-type","submit");if(C)R.i(N,"c_train_wx_robsharenew_gohome_mp")},n8)}},g8=(C,T,E,B)=>{h8=D.fromApp&&X(D.abtest).launchAppAbTest==="B"&&!D.isCtripNew?1:0;B(h8,i8)},r8=(C,T)=>{C?T("\n                            邀请其他人支援火力\n                        "):T()},Q8=(C,T,E)=>{if(P8===1){E("form",{},(N,C)=>{if(C)O(N,"bindsubmit","acceSubmit");if(C)O(N,"report-submit","true")},R8)}else{E("form",{},(N,C)=>{if(C)O(N,"bindsubmit","buyTicketSubmit");if(C)O(N,"report-submit","true")},g8);E("button",{},(N,C)=>{if(C)L(N,"btn-blue mt20");if(C)O(N,"bindtap","showShareMenu");if(C)O(N,"form-type","submit");if(C)R.i(N,"c_train_wx_robsharenew_gohome_mp")},r8)}},O8=(C,T,E,B)=>{P8=D.isAccelerating&&D.acceState==0?1:0;B(P8,Q8)},F8=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"jiasu-line")},G8);E("view",{},(N,C)=>{if(C)L(N,"jiasu-label")},I8);E("view",{},(N,C)=>{if(C)L(N,"jiasu-txt")},N8);E("view",{},(N,C)=>{if(C)L(N,"jiasu-btnbox")},O8)},A8=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"jiasu-hd")},B8);E("view",{},(N,C)=>{if(C)L(N,"jiasu-bd")},F8)},t8,w8=(C,T)=>{var $A=1;C||K||!!Z(Z(U.robDescList,$A),"title")||undefined?T(Y(X(X(D.robDescList)[$A]).title||"火力超人已成功帮忙买到票")):T()},x8=(C,T)=>{var $A=1;C||K||!!Z(Z(U.robDescList,$A),"title")||undefined?T(Y(X(X(D.robDescList)[$A]).title||"有火力超人帮忙，买票更容易")):T()},v8=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tit")},w8);E("view",{},(N,C)=>{if(C)L(N,"txt")},x8)},u8=(C,T,E)=>{if(t8===1){E("view",{},(N,C)=>{if(C)L(N,"finish-bd")},v8)}},y8,B9=(C,T)=>{var $A=2;C||K||!!Z(Z(U.robDescList,$A),"title")||undefined?T(Y(X(X(D.robDescList)[$A]).title||"火力超人-你的买票小助手")):T()},C9=(C,T)=>{var $A=2;C||K||!!Z(Z(U.robDescList,$A),"title")||undefined?T(Y(X(X(D.robDescList)[$A]).title||"有超人帮忙，买票更容易~")):T()},A9=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tit")},B9);E("view",{},(N,C)=>{if(C)L(N,"txt")},C9)},z8=(C,T,E)=>{if(y8===1){E("view",{},(N,C)=>{if(C)L(N,"finish-bd")},A9)}},F9,I9,K9=(C,T)=>{C||K||U.wxDiscountTag?T(Y(D.wxDiscountTag)):T()},J9=(C,T,E)=>{if(I9===1){E("text",{},(N,C)=>{if(C)L(N,"tag")},K9)}},H9=(C,T,E,B)=>{C?T("\n                            去购票\n                            "):T();I9=D.wxDiscountTag?1:0;B(I9,J9)},L9=(C,T)=>{C?T("\n                            去购票\n                            "):T()},G9=(C,T,E)=>{if(F9===1){E("button",{},(N,C)=>{if(C)L(N,"btn-orage");var $A=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime)||($A?Z(U.themeConfig,"btnStyle"):undefined))R.y(N,$A?X(D.themeConfig).btnStyle:"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/btn-go-default.png);");if(C)O(N,"bindtap","empty");if(C)O(N,"form-type","submit");if(C)O(N,"open-type","launchApp");if(C||K||U.launchAPPUrl)O(N,"app-parameter",D.launchAPPUrl);if(C)O(N,"binderror","launchAppError");if(C)R.i(N,"c_train_wx_robsharenew_gohome_app")},H9)}else{E("button",{},(N,C)=>{if(C)L(N,"btn-orage");var $A=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime)||($A?Z(U.themeConfig,"btnStyle"):undefined))R.y(N,$A?X(D.themeConfig).btnStyle:"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/btn-go-default.png);");if(C)O(N,"bindtap","empty");if(C)O(N,"form-type","submit");if(C)R.i(N,"c_train_wx_robsharenew_gohome_mp")},L9)}},E9=(C,T,E,B)=>{F9=D.fromApp&&X(D.abtest).launchAppAbTest==="B"&&!D.isCtripNew?1:0;B(F9,G9)},D9=(C,T,E)=>{E("form",{},(N,C)=>{if(C)O(N,"bindsubmit","buyTicketSubmit");if(C)O(N,"report-submit","true")},E9)},s8=(C,T,E,B)=>{t8=D.acceSuccess?1:0;B(t8,u8);y8=D.acceOver?1:0;B(y8,z8);E("view",{},(N,C)=>{if(C)L(N,"jiasu-btnbox")},D9)},z7=(C,T,E)=>{if(y7===1){E("view",{},(N,C)=>{if(C)L(N,"white-box jiasu-box")},A8)}else{E("view",{},(N,C)=>{if(C)L(N,"white-box finish-box suc")},s8)}},k7=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"jiasu-top-box")},l7);y7=D.isAccelerating?1:0;B(y7,z7)},Z4=(C,T,E)=>{if(Y4===1){E("view",{},(N,C)=>{if(C)L(N,"preFeat")},a4)}else{E("view",{},(N,C)=>{if(C)L(N,"newfeat")},k7)}},M9,P9,S9,W9=(C)=>{},X9=(C)=>{},Y9=(C)=>{},Z9,d9=(C)=>{},e9,g9=(C)=>{},f9=(C,T,E)=>{if(e9===1){E("image",{},(N,C)=>{if(C)L(N,"skyline-calendar-title2");if(C||K||U.calendarTitle2)O(N,"src",D.calendarTitle2);if(C)O(N,"mode","heightFix")},g9)}},h9,j9=(C,T)=>{C||K||U.daysDiff?T(Y(D.daysDiff)):T()},i9=(C,T,E)=>{if(h9===1){E("text",{},(N,C)=>{if(C)L(N,"skyline-calendar-day number-zx2");if(C||K||!!Z(U.calendarConfig,"dayTextColor")||undefined)R.y(N,"color: "+Y(X(D.calendarConfig).dayTextColor))},j9)}},k9=(C)=>{},c9=(C,T,E,B)=>{E("image",{},(N,C)=>{if(C)L(N,"skyline-calendar-title1");if(C||K||U.calendarTitle1)O(N,"src",D.calendarTitle1);if(C)O(N,"mode","heightFix")},d9);e9=D.calendarTitle2?1:0;B(e9,f9);h9=D.countdownFlag?1:0;B(h9,i9);E("image",{},(N,C)=>{if(C)L(N,"skyline-calendar-title3");if(C||K||U.calendarTitle3)O(N,"src",D.calendarTitle3)},k9)},l9=(C,T)=>{C||K||Z(U.calendarConfig,"mainText")?T(Y(X(D.calendarConfig).mainText)):T()},m9=(C,T)=>{C?T("今日已开售"):T()},o9=(C,T)=>{C||K||Z(U.buyDate,"month")?T(Y(X(D.buyDate).month)):T()},n9=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"skyline-calendar-month-text");if(C||K||!!Z(U.calendarConfig,"innerTextColor")||undefined)R.y(N,"color:"+Y(X(D.calendarConfig).innerTextColor))},o9)},p9=(C,T)=>{C?T("月"):T()},r9=(C,T)=>{C||K||Z(U.buyDate,"day")?T(Y(X(D.buyDate).day)):T()},q9=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"skyline-calendar-day-text");if(C||K||!!Z(U.calendarConfig,"innerTextColor")||undefined)R.y(N,"color:"+Y(X(D.calendarConfig).innerTextColor))},r9)},s9=(C,T)=>{C?T("日火车票"):T()},b9=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"skyline-calendar-title-box")},c9);E("text",{},(N,C)=>{if(C)L(N,"skyline-calendar-lunbo");if(C||K||!!Z(U.calendarConfig,"lunboColor")||undefined)R.y(N,"color:"+Y(X(D.calendarConfig).lunboColor))},l9);E("text",{},(N,C)=>{if(C)L(N,"skyline-calendar-text1");if(C||K||!!Z(U.calendarConfig,"textColor")||undefined)R.y(N,"color: "+Y(X(D.calendarConfig).textColor))},m9);E("view",{},(N,C)=>{if(C)L(N,"skyline-calendar-month-box");if(C||K||!!Z(U.calendarConfig,"monthBoxColor")||undefined)R.y(N,"background: "+Y(X(D.calendarConfig).monthBoxColor))},n9);E("text",{},(N,C)=>{if(C)L(N,"skyline-calendar-month");if(C||K||!!Z(U.calendarConfig,"textColor")||undefined)R.y(N,"color: "+Y(X(D.calendarConfig).textColor))},p9);E("view",{},(N,C)=>{if(C)L(N,"skyline-calendar-day-box");if(C||K||!!Z(U.calendarConfig,"dayBoxColor")||undefined)R.y(N,"background: "+Y(X(D.calendarConfig).dayBoxColor))},q9);E("text",{},(N,C)=>{if(C)L(N,"skyline-calendar-text2");if(C||K||!!Z(U.calendarConfig,"textColor")||undefined)R.y(N,"color: "+Y(X(D.calendarConfig).textColor))},s9)},v9=(C)=>{},w9,y9=(C)=>{},x9=(C,T,E)=>{if(w9===1){E("image",{},(N,C)=>{if(C)L(N,"skyline-calendar-title2");if(C||K||U.calendarTitle2)O(N,"src",D.calendarTitle2);if(C)O(N,"mode","heightFix")},y9)}},z9=(C)=>{},u9=(C,T,E,B)=>{E("image",{},(N,C)=>{if(C)L(N,"skyline-calendar-title1");if(C||K||U.calendarTitle1)O(N,"src",D.calendarTitle1);if(C)O(N,"mode","heightFix")},v9);w9=D.calendarTitle2?1:0;B(w9,x9);E("image",{},(N,C)=>{if(C)L(N,"skyline-calendar-title3");if(C||K||U.calendarTitle3)O(N,"src",D.calendarTitle3)},z9)},AA=(C,T)=>{C||K||!!(Z(U.buyDate,"month")||Z(U.buyDate,"day"))||undefined?T(Y("今日开售"+Y(X(D.buyDate).month)+"月"+Y(X(D.buyDate).day)+"日火车票")):T()},BA=(C,T)=>{C||K||Z(U.calendarConfig,"bottomText")?T(Y(X(D.calendarConfig).bottomText)):T()},t9=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"skyline-calendar-title-box")},u9);E("text",{},(N,C)=>{if(C)L(N,"skyline-calendar-lunbo");if(C||K||!!Z(U.calendarConfig,"lunboColor")||undefined)R.y(N,"color:"+Y(X(D.calendarConfig).lunboColor))},AA);E("text",{},(N,C)=>{if(C)L(N,"skyline-calendar-text1");if(C||K||!!Z(U.calendarConfig,"textColor")||undefined)R.y(N,"color: "+Y(X(D.calendarConfig).textColor))},BA)},a9=(C,T,E)=>{if(Z9===1){E("view",{},(N,C)=>{},b9)}else{E("view",{},(N,C)=>{},t9)}},DA,FA=(C)=>{},EA=(C,T,E)=>{if(DA===1){E("image",{},(N,C)=>{if(C)L(N,"skyline-sell-tag skyline-sell-btn-tag");if(C||K||Z(U.calendarConfig,"sellTag"))O(N,"src",X(D.calendarConfig).sellTag);if(C)O(N,"mode","heightFix")},FA)}},GA=(C,T)=>{var $A=D.sellFlag;C||K||!!U.sellFlag||($A?Z(U.calendarConfig,"afterBtn"):Z(U.calendarConfig,"beforeBtn"))?T(Y($A?X(D.calendarConfig).afterBtn:X(D.calendarConfig).beforeBtn)):T()},CA=(C,T,E,B)=>{DA=!!X(D.calendarConfig).sellTag&&D.showHolidayTag?1:0;B(DA,EA);E("text",{},(N,C)=>{if(C)L(N,"skyline-calendar-btn-text");if(C||K||!!Z(U.calendarConfig,"btnTextColor")||undefined)R.y(N,"color:"+Y(X(D.calendarConfig).btnTextColor))},GA)},V9=(C,T,E,B)=>{E("image",{},(N,C)=>{if(C)L(N,"skyline-calendar-icon");if(C||K||Z(U.calendarConfig,"calendarIcon"))O(N,"src",X(D.calendarConfig).calendarIcon)},W9);E("image",{},(N,C)=>{if(C)L(N,"skyline-calendar-line");if(C||K||Z(U.calendarConfig,"calendarLine"))O(N,"src",X(D.calendarConfig).calendarLine)},X9);E("image",{},(N,C)=>{if(C)L(N,"skyline-calendar-bg");if(C||K||Z(U.calendarConfig,"calendarBg"))O(N,"src",X(D.calendarConfig).calendarBg)},Y9);Z9=!D.sellFlag?1:0;B(Z9,a9);E("view",{},(N,C)=>{if(C)L(N,"skyline-calendar-btn");if(C||K||!!Z(U.calendarConfig,"calendarBtnBg")||undefined)R.y(N,"background: "+Y(X(D.calendarConfig).calendarBtnBg));if(C)R.v(N,"tap","onClickCalendarBtn",!1,!1,!1,!1)},CA)},U9=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"skyline-calendar-container")},V9)},T9=(C,T,E)=>{if(S9===1){E("view",{},(N,C)=>{if(C)L(N,"calendar")},U9)}},R9=(C,T,E,B)=>{S9=X(D.calendarConfig).open?1:0;B(S9,T9)},Q9=(C,T,E)=>{if(P9===1){E("swiper-item",{},(N,C)=>{},R9)}},HA,LA=(C)=>{},KA=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"jiasu-adimg");if(C||K||!!Z(U.themeConfig,"bannerImg")||undefined)O(N,"src",X(D.themeConfig).bannerImg||"");if(C)O(N,"bindtap","adClick");if(C||K||Z(U.themeConfig,"bannerUrl"))R.d(N,"url",X(D.themeConfig).bannerUrl);if(C)R.d(N,"ubtKey","c_train_wx_robsharenew_ad")},LA)},JA=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"jiasu-ad")},KA)},IA=(C,T,E)=>{if(HA===1){E("swiper-item",{},(N,C)=>{},JA)}},MA,RA=(C)=>{},UA=(C)=>{},VA=(C,T)=>{C||K||Z(U.shipinhaoBannerConfig,"awardCount")?T(Y(X(D.shipinhaoBannerConfig).awardCount)):T()},WA=(C)=>{},TA=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"shipinhao-banner-title-1");if(C||K||Z(U.shipinhaoBannerConfig,"title_1"))O(N,"src",X(D.shipinhaoBannerConfig).title_1)},UA);E("view",{},(N,C)=>{if(C)L(N,"shipinhao-award-count")},VA);E("image",{},(N,C)=>{if(C)L(N,"shipinhao-banner-title-2");if(C||K||Z(U.shipinhaoBannerConfig,"title_2"))O(N,"src",X(D.shipinhaoBannerConfig).title_2)},WA)},XA=(C,T)=>{C||K||Z(U.shipinhaoBannerConfig,"bottomDesc")?T(Y(X(D.shipinhaoBannerConfig).bottomDesc)):T()},SA=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"shipinhao-banner-title")},TA);E("view",{},(N,C)=>{if(C)L(N,"shipinhao-banner-bottom-desc")},XA)},ZA=(C,T)=>{C||K||Z(U.shipinhaoBannerConfig,"btnText")?T(Y(X(D.shipinhaoBannerConfig).btnText)):T()},YA=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"shipinhao-banner-btn");if(C)R.v(N,"tap","goIndexToGetShipinhaoAward",!1,!1,!1,!1)},ZA)},QA=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"shipinhao-banner-bg");if(C||K||Z(U.shipinhaoBannerConfig,"backgroundImg"))O(N,"src",X(D.shipinhaoBannerConfig).backgroundImg)},RA);E("view",{},(N,C)=>{if(C)L(N,"shipinhao-banner-content-left")},SA);E("view",{},(N,C)=>{if(C)L(N,"shipinhao-banner-content-right")},YA)},PA=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"shipinhao-banner-content")},QA)},OA=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"shipinhao-banner-container")},PA)},NA=(C,T,E)=>{if(MA===1){E("swiper-item",{},(N,C)=>{},OA)}},O9=(C,T,E,B)=>{P9=X(D.calendarConfig).open?1:0;B(P9,Q9);HA=D.isInActivityTime&&D.themeConfig&&X(D.themeConfig).open&&X(D.themeConfig).bannerImg?1:0;B(HA,IA);MA=X(D.shipinhaoBannerConfig).open&&D.sceneType==="F"?1:0;B(MA,NA)},N9=(C,T,E)=>{if(M9===1){E("swiper",{},(N,C)=>{if(C)R.y(N,"margin: 24rpx auto 0;width: 686rpx;height: 174rpx;box-shadow: 0 4rpx 32rpx rgba(6,34,130,.12);border-radius: 6px;overflow:hidden;");if(C)O(N,"autoplay",true);if(C)O(N,"circular",true);if(C||K||undefined)O(N,"interval",3000);if(C||K||undefined)O(N,"duration",500)},O9)}},aA,fA=(C,gA,hA,iA,jA,kA,T,E)=>{var mA=(C)=>{},nA,qA=(C)=>{},rA=(C,T)=>{C||K||Z(iA,"tag")?T(Y(X(gA).tag)):T()},pA=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"frag");if(C)O(N,"src","https://images3.c-ctrip.com/train/2023-3/app-jiaocha/8.66/cjmdyh/img_jiao.png")},qA);E("view",{},(N,C)=>{if(C)L(N,"tit")},rA)},oA=(C,T,E)=>{if(nA===1){E("view",{},(N,C)=>{if(C)L(N,"toolbar-tag")},pA)}},sA,uA=(C)=>{},tA=(C,T,E)=>{if(sA===1){E("view",{},(N,C)=>{if(C)L(N,"point")},uA)}},vA=(C,T)=>{C||K||Z(iA,"name")?T(Y(X(gA).name)):T()},lA=(C,T,E,B)=>{E("image",{},(N,C)=>{if(C)L(N,"toolbar-img");if(C||K||!!Z(iA,"icon")||undefined)O(N,"src",X(gA).icon||"")},mA);nA=X(gA).tag?1:0;B(nA,oA);sA=X(gA).point?1:0;B(sA,tA);E("view",{},(N,C)=>{if(C)L(N,"toolbar-name")},vA)};E("view",{},(N,C)=>{if(C)L(N,"toolbar-item");if(C)O(N,"bindtap","onClickTools");if(C||K||jA)R.d(N,"index",hA)},lA)},eA=(C,T,E,B,F)=>{F(X(D.toolbarAfterAssist).toolsConfig||[],null,U?!!(Z(U.toolbarAfterAssist,"toolsConfig")||Q.a([]))||undefined:undefined,null,fA)},dA=(C,T,E)=>{E("view",{},(N,C)=>{var $A=X(X(D.toolbarAfterAssist).toolsConfig).length>=5;if(C||K||!!(Z(Z(U.toolbarAfterAssist,"toolsConfig"),"length")||($A?undefined:undefined))||undefined)L(N,"toolbar-item-list "+Y($A?"":"toolbar-item-list-flex"))},eA)},cA=(C,T,E)=>{E("scroll-view",{},(N,C)=>{if(C)L(N,"toolbar-list");if(C)R.y(N,"height:112rpx");if(C)O(N,"type","list");if(C)O(N,"scroll-x",true);if(C||K||undefined)O(N,"show-scrollbar",false)},dA)},bA=(C,T,E)=>{if(aA===1){E("view",{},(N,C)=>{if(C)L(N,"toolbar-after-assist")},cA)}},gA,kA=(C,T)=>{C?T("邀请好友奖励福利"):T()},mA=(C)=>{},lA=(C,T,E)=>{C?T("查看规则"):T();E("text",{},(N,C)=>{if(C)L(N,"ifont-arr")},mA)},jA=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tit")},kA);E("view",{},(N,C)=>{if(C)L(N,"detail-btn");if(C)O(N,"bindtap","onClickReshareRuleBtn")},lA)},oA=(C,pA,qA,rA,sA,tA,T,E)=>{var wA,yA=(C,T)=>{C||K||!!Z(rA,"Tag")||undefined?T(Y("\n                            "+Y(X(pA).Tag)+"\n                        ")):T()},xA=(C,T,E)=>{if(wA===1){E("view",{},(N,C)=>{if(C)L(N,"ticket-tips")},yA)}},AB=(C,T)=>{C||K||Z(rA,"Price")?T(Y(X(pA).Price)):T()},BB=(C,T)=>{C||K||Z(rA,"Unit")?T(Y(X(pA).Unit)):T()},zA=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"num")},AB);E("text",{},(N,C)=>{},BB)},CB=(C,T)=>{C||K||!!Z(rA,"Title")||undefined?T(Y("\n                            "+Y(X(pA).Title)+"\n                        ")):T()},vA=(C,T,E,B)=>{wA=X(pA).Tag?1:0;B(wA,xA);E("view",{},(N,C)=>{if(C)L(N,"ticket-price")},zA);E("view",{},(N,C)=>{if(C)L(N,"ticket-name")},CB)},DB,FB=(C)=>{},EB=(C,T,E)=>{if(DB===1){E("view",{},(N,C)=>{if(C)L(N,"ticket-stamp")},FB)}},uA=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"ticket-detail")},vA);DB=X(pA).Status===2?1:0;B(DB,EB)};E("view",{},(N,C)=>{var $A=X(pA).Status===2;if(C||K||!!(Z(rA,"Status")||($A?undefined:undefined))||undefined)L(N,"ticket-box "+Y($A?"gray":""))},uA)},nA=(C,T,E,B,F)=>{F(X(D.reshareInfo).RewardList||[],null,U?!!(Z(U.reshareInfo,"RewardList")||Q.a([]))||undefined:undefined,null,oA)},sA=(C)=>{},tA=(C)=>{},rA=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"progress-stick orange");if(C||K||!!Z(U.reshareInfo,"progressPercent")||undefined)R.y(N,"width:"+Y(X(D.reshareInfo).progressPercent)+"%")},sA);E("view",{},(N,C)=>{if(C)L(N,"progress-stick");if(C||K||!!Z(U.reshareInfo,"progressPercent")||undefined)R.y(N,"width:calc(100% - "+Y(X(D.reshareInfo).progressPercent)+"%)")},tA)},uA=(C,vA,wA,xA,yA,zA,T,E)=>{var DB=(C)=>{},CB=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"progress-target-dot")},DB)},BB=(C,T,E)=>{E("view",{},(N,C)=>{var $A=X(vA).Status===1;if(C||K||!!(Z(xA,"Status")||($A?undefined:undefined))||undefined)L(N,"progress-target-dot-back "+Y($A?"":"orange"))},CB)},EB=(C,T)=>{C||K||!!Z(xA,"ReceiveRewardFriendCount")||undefined?T(Y("`\n                            邀请"+Y(X(vA).ReceiveRewardFriendCount)+"人\n                        ")):T()},AB=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"progress-target-dot-wrapper")},BB);E("view",{},(N,C)=>{if(C)L(N,"progress-target-desc")},EB)};E("view",{},(N,C)=>{if(C)L(N,"progress-target-box")},AB)},qA=(C,T,E,B,F)=>{E("view",{},(N,C)=>{if(C)L(N,"progress-stick-container")},rA);F(X(D.reshareInfo).RewardList||[],null,U?!!(Z(U.reshareInfo,"RewardList")||Q.a([]))||undefined:undefined,null,uA)},pA=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"progress-target")},qA)},iA=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"title-bar")},jA);E("view",{},(N,C)=>{if(C)L(N,"ticket-box-container")},nA);E("view",{},(N,C)=>{if(C)L(N,"invite-progress")},pA)},hA=(C,T,E)=>{if(gA===1){E("view",{},(N,C)=>{if(C)L(N,"activity-box wx-reshare")},iA)}},vA,yA,AB=(C)=>{},zA=(C,T,E)=>{if(yA===1){E("taskList",{},(N,C)=>{if(C||K||undefined)O(N,"useSkyline",true);if(C||K||U.orderData)O(N,"orderData",D.orderData);if(C||K||U.moreAssistTaskChannel)O(N,"channelCodeStr",D.moreAssistTaskChannel);if(C||K||U.moreAssistTaskTempid)O(N,"tempid",D.moreAssistTaskTempid);if(C||K||U.moreAssistTaskCompid)O(N,"compid",D.moreAssistTaskCompid);if(C)R.v(N,"getTaskList","getMoreAssistTaskList",!1,!1,!1,!1);if(C)R.v(N,"userAcceptPrize","userAcceptMoreAssistTaskPrize",!1,!1,!1,!1)},AB)}},xA=(C,T,E,B)=>{yA=D.moreAssistTaskChannel?1:0;B(yA,zA)},wA=(C,T,E)=>{if(vA===1){E("view",{},(N,C)=>{if(C)L(N,"assist-task-container assist-task-container-connct")},xA)}},DB=(C)=>{},EB=(C,T)=>{C?T("任务说明"):T()},HB=(C,T)=>{C||K||U.ruleDesc?T(Y(D.ruleDesc),(N)=>{A["ruleDesc"][0]=(D,E,T)=>{T(N,Y(D.ruleDesc))}}):T()},GB=(C,T,E)=>{E("text",{},(N,C)=>{},HB)},FB=(C,T,E)=>{E("view",{},(N,C)=>{},GB)},CB=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"train_rule__close");if(C)O(N,"src","https://images3.c-ctrip.com/train/2022/app/8.55/zengzhang/zhuli/close-btn2.png");if(C)R.v(N,"tap","handleCloseRule",!1,!1,!1,!1)},DB);E("view",{},(N,C)=>{if(C)L(N,"train_rule__title")},EB);E("view",{},(N,C)=>{if(C)L(N,"train_rule__tips")},FB)},BB=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"train_rule")},CB)},IB,NB=(C,T)=>{C||K||!!Z(U.newCustomerRightInfo,"OriginPrice")||undefined?T(Y("￥"+Y(X(D.newCustomerRightInfo).OriginPrice)+"权益大礼包待领取")):T()},OB=(C,T)=>{C?T("新客专享三大购票特权"):T()},MB=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tit")},NB);E("view",{},(N,C)=>{if(C)L(N,"txt")},OB)},PB,RB=(C,T)=>{C?T("限时免费领取"):T()},SB=(C,T)=>{C?T("限时免费领取"):T()},QB=(C,T,E)=>{if(PB===1){E("button",{},(N,C)=>{if(C)L(N,"btn-get");if(C)O(N,"bindtap","loginAndReceiveRights");if(C)R.d(N,"fixed","1");var $A=X(D.couponListWillCashBack).length&&D.newCustomerRightInfo;var $B=!D.newCustomerRightInfo;if(C||K||!!(Z(U.couponListWillCashBack,"length")||U.newCustomerRightInfo)||($A?undefined:!!U.newCustomerRightInfo||($B?undefined:undefined)))R.d(N,"ubtKey",$A?"train_grab_hpnebiecashbtn":$B?"train_grab_hpcashbtn":"train_grab_hpnewbiebtn")},RB)}else{E("button",{},(N,C)=>{if(C)L(N,"btn-get");if(C)O(N,"bindtap","onClickGoToBuyTicket");if(C)R.d(N,"fixed","1");var $A=X(D.couponListWillCashBack).length&&D.newCustomerRightInfo;var $B=!D.newCustomerRightInfo;if(C||K||!!(Z(U.couponListWillCashBack,"length")||U.newCustomerRightInfo)||($A?undefined:!!U.newCustomerRightInfo||($B?undefined:undefined)))R.d(N,"ubtKey",$A?"train_grab_hpnebiecashbtn":$B?"train_grab_hpcashbtn":"train_grab_hpnewbiebtn")},SB)}},LB=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"cont-wrap")},MB);PB=!D.isLogin?1:0;B(PB,QB)},WB=(C,XB,YB,ZB,aB,bB,T,E)=>{var dB=(C)=>{},fB=(C,T)=>{C||K||Z(ZB,"Name")?T(Y(X(XB).Name)):T()},gB=(C,T)=>{C||K||Z(ZB,"Desc")?T(Y(X(XB).Desc)):T()},eB=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"name")},fB);E("view",{},(N,C)=>{if(C)L(N,"desc")},gB)},cB=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"icon");if(C||K||!!Z(ZB,"IconUrl")||undefined)O(N,"src",X(XB).IconUrl||"");if(C)O(N,"mode","widthFix")},dB);E("view",{},(N,C)=>{if(C)L(N,"txt-wrap")},eB)};E("view",{},(N,C)=>{if(C)L(N,"item");if(C)O(N,"bindtap","toDetailPage");if(C||K||Z(ZB,"JumpUrl"))R.d(N,"url",X(XB).JumpUrl)},cB)},VB=(C,T,E,B,F)=>{F(X(D.newCustomerRightInfo).RightList||[],null,U?!!(Z(U.newCustomerRightInfo,"RightList")||Q.a([]))||undefined:undefined,null,WB)},UB=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"item-wrap")},VB)},TB=(C,T,E)=>{E("view",{},(N,C)=>{var $A=X(X(D.newCustomerRightInfo).RightList).length===3;if(C||K||!!Z(Z(U.newCustomerRightInfo,"RightList"),"length")||($A?undefined:undefined))L(N,$A?"newcustomer newcustomer-wrap3":"newcustomer")},UB)},KB=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"gifts-temp-hd")},LB);E("scroll-view",{},(N,C)=>{if(C)L(N,"gifts-temp-bd");if(C)O(N,"type","list");if(C)O(N,"scroll-x",true);if(C||K||undefined)O(N,"show-scrollbar",false);if(C||K||undefined)O(N,"clip",true)},TB)},JB=(C,T,E)=>{if(IB===1){E("view",{},(N,C)=>{if(C)L(N,"gifts-temp")},KB)}},XB,ZB=(C)=>{},cB=(C,T)=>{C||K||Z(U.robCalendar,"subTitle")?T(Y(X(D.robCalendar).subTitle)):T()},eB=(C)=>{},dB=(C,T,E)=>{C||K||Z(U.robCalendar,"buttonName")?T(Y(X(D.robCalendar).buttonName)):T();E("view",{},(N,C)=>{if(C)L(N,"ifont-arr")},eB)},bB=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tit")},cB);E("view",{},(N,C)=>{if(C)L(N,"sub")},dB)},hB=(C)=>{},kB=(C,T)=>{C||K||Z(U.robCalendar,"month")?T(Y(X(D.robCalendar).month)):T()},lB=(C,T)=>{C||K||Z(U.robCalendar,"day")?T(Y(X(D.robCalendar).day)):T()},jB=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"m")},kB);C?T("\n                        月\n                        "):T();E("view",{},(N,C)=>{if(C)L(N,"m")},lB);C?T("\n                        日\n                    "):T()},iB=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"date")},jB)},gB=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"img");if(C||K||!!Z(U.robCalendar,"leftImg1")||undefined)O(N,"src",X(D.robCalendar).leftImg1||"");if(C)O(N,"mode","heightFix")},hB);E("view",{},(N,C)=>{if(C)L(N,"cont-box")},iB)},nB=(C)=>{},pB,sB=(C,T)=>{var $A=0;C||K||Z(Z(U.robCalendar,"descList"),$A)?T(Y(X(X(D.robCalendar).descList)[$A])):T()},tB=(C,T)=>{var $A=1;C||K||Z(Z(U.robCalendar,"descList"),$A)?T(Y(X(X(D.robCalendar).descList)[$A])):T()},rB=(C,T,E)=>{E("text",{},(N,C)=>{var $A=D.calendarDescTrigger;if(C||K||!!(U.calendarDescTrigger||($A?undefined:undefined))||undefined)L(N,"calendar-desc "+Y($A?"show":"fade"))},sB);E("text",{},(N,C)=>{var $A=D.calendarDescTrigger;if(C||K||!!(U.calendarDescTrigger||($A?undefined:undefined))||undefined)L(N,"calendar-desc "+Y($A?"fade":"show"))},tB)},uB=(C,T)=>{C||K||!!Z(U.robCalendar,"activityCenterDesc")||undefined?T(Y("\n                        "+Y(X(D.robCalendar).activityCenterDesc)+"\n                    ")):T()},qB=(C,T,E)=>{if(pB===1){E("view",{},(N,C)=>{if(C)L(N,"txt")},rB)}else{E("view",{},(N,C)=>{if(C)L(N,"txt")},uB)}},oB=(C,T,E,B)=>{pB=X(D.robCalendar).showDescList?1:0;B(pB,qB)},mB=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"img2");if(C||K||!!Z(U.robCalendar,"rightImg1")||undefined)O(N,"src",X(D.robCalendar).rightImg1||"");if(C)O(N,"mode","heightFix")},nB);E("view",{},(N,C)=>{if(C)L(N,"cont-box")},oB)},fB=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"cont")},gB);E("view",{},(N,C)=>{if(C)L(N,"cont");if(C)R.d(N,"anchor","activityCenter")},mB)},aB=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"hd")},bB);E("view",{},(N,C)=>{if(C)L(N,"bd")},fB)},YB=(C,T,E)=>{if(XB===1){E("view",{},(N,C)=>{if(C)L(N,"calendar");if(C)R.v(N,"tap","goCalendarPage",!1,!1,!1,!1)},ZB)}else if(XB===2){E("view",{},(N,C)=>{if(C)L(N,"calendar-new");if(C)R.v(N,"tap","goCalendarPage",!1,!1,!1,!1)},aB)}},vB,zB=(C,T)=>{C||K||Z(U.reduceCoupon,"Tag")?T(Y(X(D.reduceCoupon).Tag)):T()},yB=(C,T,E)=>{C||K||!!Z(U.reduceCoupon,"Title")||undefined?T(Y("\n            "+Y(X(D.reduceCoupon).Title)+"\n            ")):T();E("view",{},(N,C)=>{if(C)L(N,"sub")},zB)},CC=(C)=>{},EC=(C,T)=>{C||K||Z(U.reduceCoupon,"SubTitle")?T(Y(X(D.reduceCoupon).SubTitle)):T()},GC=(C,T)=>{C||K||Z(U.reduceCoupon,"SalePrice")?T(Y(X(D.reduceCoupon).SalePrice)):T()},HC=(C,T)=>{C||K||!!Z(U.reduceCoupon,"DeletePrice")||undefined?T(Y("￥"+Y(X(D.reduceCoupon).DeletePrice))):T()},FC=(C,T,E)=>{C?T("￥"):T();E("view",{},(N,C)=>{if(C)L(N,"b")},GC);E("text",{},(N,C)=>{},HC)},DC=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"sub")},EC);E("view",{},(N,C)=>{if(C)L(N,"price")},FC)},BC=(C,T,E)=>{E("image",{},(N,C)=>{if(C||K||!!Z(U.reduceCoupon,"IconUrl")||undefined)O(N,"src",X(D.reduceCoupon).IconUrl||"https://images3.c-ctrip.com/train/2022/app/8.47/zengzhang/wechat_qpzlyhxklc/ic_taocan_hb.png")},CC);E("view",{},(N,C)=>{if(C)L(N,"text")},DC)},JC=(C,T)=>{C||K||Z(U.reduceCoupon,"Remark")?T(Y(X(D.reduceCoupon).Remark)):T()},KC=(C,T)=>{C||K||Z(U.reduceCoupon,"ButtonName")?T(Y(X(D.reduceCoupon).ButtonName)):T()},IC=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tag")},JC);E("button",{},(N,C)=>{if(C)R.v(N,"tap","toReduceCouponPage",!1,!1,!1,!1)},KC)},AC=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"desc")},BC);E("view",{},(N,C)=>{if(C)L(N,"btn")},IC)},xB=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tit")},yB);E("view",{},(N,C)=>{if(C)L(N,"cont")},AC)},wB=(C,T,E)=>{if(vB===1){E("view",{},(N,C)=>{if(C)L(N,"reduce-coupon")},xB)}},LC,OC=(C,T)=>{C?T("好友助力榜"):T()},QC=(C,RC,SC,TC,UC,VC,T,E)=>{var XC=(C)=>{},WC=(C,T,E)=>{E("image",{},(N,C)=>{if(C)O(N,"src","https://dimg04.c-ctrip.com/images/Z80o180000013ulo9C34A.jpg")},XC)};E("view",{},(N,C)=>{if(C)L(N,"item")},WC)},PC=(C,T,E,B,F)=>{F(D.friendList||[],null,U?!!(U.friendList||Q.a([]))||undefined:undefined,null,QC)},NC=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tit")},OC);E("view",{},(N,C)=>{if(C)L(N,"jiaus-friend-bd")},PC)},MC=(C,T,E)=>{if(LC===1){E("view",{},(N,C)=>{if(C)L(N,"jiaus-friend");if(C)R.i(N,"friendList")},NC)}},RC,UC=(C,T)=>{C?T("好友助力榜"):T()},WC=(C,XC,YC,ZC,aC,bC,T,E)=>{var dC=(C)=>{},cC=(C,T,E)=>{E("image",{},(N,C)=>{if(C)O(N,"src","https://dimg04.c-ctrip.com/images/Z80o180000013ulo9C34A.jpg")},dC)};E("view",{},(N,C)=>{if(C)L(N,"item")},cC)},VC=(C,T,E,B,F)=>{F(D.assistedFriendsList||[],null,U?!!(U.assistedFriendsList||Q.a([]))||undefined:undefined,null,WC)},TC=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tit")},UC);E("view",{},(N,C)=>{if(C)L(N,"jiaus-friend-bd")},VC)},SC=(C,T,E)=>{if(RC===1){E("view",{},(N,C)=>{if(C)L(N,"jiaus-friend");if(C)R.i(N,"friendList")},TC)}},XC,aC=(C,T)=>{C?T("好友助力榜"):T()},cC,eC=(C,fC,gC,hC,iC,jC,T,E)=>{var lC=(C,T)=>{C||K||!!iC||undefined?T(Y(gC+1)):T()},mC,pC=(C)=>{},qC=(C)=>{},oC=(C,T,E)=>{E("icon",{},(N,C)=>{if(C)L(N,"icon-crown")},pC);E("image",{},(N,C)=>{var $A=fC;if(C||K||!!hC||($A?!!Z(hC,"PassagePhotoUrl")||undefined:undefined))O(N,"src",$A?X(fC).PassagePhotoUrl||"https://images3.c-ctrip.com/train/wechat/2018zhuli/img-avatar.png":"")},qC)},sC=(C)=>{},rC=(C,T,E)=>{E("image",{},(N,C)=>{var $A=fC;if(C||K||!!hC||($A?!!Z(hC,"PassagePhotoUrl")||undefined:undefined))O(N,"src",$A?X(fC).PassagePhotoUrl||"https://images3.c-ctrip.com/train/wechat/2018zhuli/img-avatar.png":"")},sC)},nC=(C,T,E)=>{if(mC===1){E("view",{},(N,C)=>{if(C||K||!!iC||undefined)L(N,"avatar num"+Y(gC+1))},oC)}else{E("view",{},(N,C)=>{if(C)L(N,"avatar")},rC)}},uC=(C,T)=>{C||K||!!(Z(hC,"NickName")||Z(hC,"PassageName"))||undefined?T(Y(X(fC).NickName||X(fC).PassageName||"携程用户")):T()},vC=(C,T)=>{C||K||Z(hC,"PassageTag")?T(Y(X(fC).PassageTag)):T()},tC=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"name")},uC);E("view",{},(N,C)=>{if(C)L(N,"supmeb")},vC)},xC=(C,T)=>{C||K||Z(hC,"FlowPacket")?T(Y(X(fC).FlowPacket)):T()},wC=(C,T,E)=>{E("text",{},(N,C)=>{},xC);C?T("份"):T()},kC=(C,T,E,B)=>{E("view",{},(N,C)=>{var $A=gC<3;if(C||K||!!(iC||($A?undefined:undefined))||undefined)L(N,"num "+Y($A?"tgold":""))},lC);mC=gC<3?1:0;B(mC,nC);E("view",{},(N,C)=>{if(C)L(N,"cont")},tC);E("view",{},(N,C)=>{var $A=X(fC).PassageTag==="超级会员";if(C||K||!!(Z(hC,"PassageTag")||($A?undefined:undefined))||undefined)L(N,"achieve "+Y($A?"tgold":""))},wC)};E("view",{},(N,C)=>{if(C)L(N,"item")},kC)},dC=(C,T,E,B,F)=>{if(cC===1){F(D.friendList||[],"index",U?!!(U.friendList||Q.a([]))||undefined:undefined,null,eC)}},fC,hC=(C,iC,jC,kC,lC,mC,T,E)=>{var oC=(C,T)=>{C||K||!!lC||undefined?T(Y(jC+1)):T()},pC,sC=(C)=>{},tC=(C)=>{},rC=(C,T,E)=>{E("icon",{},(N,C)=>{if(C)L(N,"icon-crown")},sC);E("image",{},(N,C)=>{var $A=iC;if(C||K||!!kC||($A?!!Z(kC,"photoUrl")||undefined:undefined))O(N,"src",$A?X(iC).photoUrl||"https://images3.c-ctrip.com/train/wechat/2018zhuli/img-avatar.png":"")},tC)},vC=(C)=>{},uC=(C,T,E)=>{E("image",{},(N,C)=>{var $A=iC;if(C||K||!!kC||($A?!!Z(kC,"photoUrl")||undefined:undefined))O(N,"src",$A?X(iC).photoUrl||"https://images3.c-ctrip.com/train/wechat/2018zhuli/img-avatar.png":"")},vC)},qC=(C,T,E)=>{if(pC===1){E("view",{},(N,C)=>{if(C||K||!!lC||undefined)L(N,"avatar num"+Y(jC+1))},rC)}else{E("view",{},(N,C)=>{if(C)L(N,"avatar")},uC)}},xC=(C,T)=>{C||K||!!(Z(kC,"NickName")||Z(kC,"PassageName"))||undefined?T(Y(X(iC).NickName||X(iC).PassageName||"携程用户")):T()},yC,AD=(C,T)=>{C||K||Z(kC,"Tag")?T(Y(X(iC).Tag)):T()},zC=(C,T,E)=>{if(yC===1){E("view",{},(N,C)=>{if(C)L(N,"supmeb")},AD)}},wC=(C,T,E,B)=>{E("text",{},(N,C)=>{if(C)L(N,"name")},xC);yC=X(iC).Tag?1:0;B(yC,zC)},BD,ED=(C,T)=>{C||K||Z(kC,"assistedNum")?T(Y(X(iC).assistedNum)):T()},DD=(C,T,E)=>{E("text",{},(N,C)=>{},ED);C?T("\n                        个\n                    "):T()},CD=(C,T,E)=>{if(BD===1){E("view",{},(N,C)=>{if(C)L(N,"achieve")},DD)}},nC=(C,T,E,B)=>{E("view",{},(N,C)=>{var $A=jC<3;if(C||K||!!(lC||($A?undefined:undefined))||undefined)L(N,"num "+Y($A?"tgold":""))},oC);pC=jC<3?1:0;B(pC,qC);E("view",{},(N,C)=>{if(C)L(N,"cont")},wC);BD=X(iC).assistedNum?1:0;B(BD,CD)};E("view",{},(N,C)=>{if(C)L(N,"item")},nC)},gC=(C,T,E,B,F)=>{if(fC===1){F(D.assistedFriendsList||[],"index",U?!!(U.assistedFriendsList||Q.a([]))||undefined:undefined,null,hC)}},bC=(C,T,E,B)=>{cC=!D.newFeatureFlag?1:0;B(cC,dC);fC=D.newFeatureFlag?1:0;B(fC,gC)},iC=(C)=>{},ZC=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tit")},aC);E("view",{},(N,C)=>{if(C)L(N,"pop-friend-bd")},bC);E("icon",{},(N,C)=>{if(C)L(N,"icon-closed");if(C)O(N,"bindtap","hideAllFriendList")},iC)},YC=(C,T,E)=>{if(XC===1){E("view",{},(N,C)=>{if(C)L(N,"pop-full pop-friend-box")},ZC)}},jC,lC,mC=(C,T,E,B,F,S,J)=>{var $A=I(lC);if(lC&&$A)$A(R,C,{studentCardInfo:D.studentCardInfo,from:"robshare"},K||(U?{studentCardInfo:U.studentCardInfo}:Object.create(null))).C(C,T,E,B,F,S,J)},kC=(C,T,E,B,F,S,J)=>{if(jC===1){lC="student-card";B(lC,mC)}},nC,qC=(C)=>{},tC=(C,T)=>{var $A=0;C||K||!!Z(Z(U.couponItemListCashBack,$A),"Price")||undefined?T(Y("您有"+Y(X(X(D.couponItemListCashBack)[$A]).Price)+"元现金")):T()},sC=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"price")},tC);C?T("待领取"):T()},uC=(C,T)=>{C?T("出行成功后自动到账携程钱包"):T()},rC=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tit")},sC);E("view",{},(N,C)=>{if(C)L(N,"txt")},uC)},vC=(C,T)=>{C?T("购票并提现"):T()},pC=(C,T,E)=>{E("icon",{},(N,C)=>{if(C)L(N,"icon-cashback")},qC);E("view",{},(N,C)=>{if(C)L(N,"cont")},rC);E("button",{},(N,C)=>{if(C)L(N,"btn-cashback");if(C)O(N,"bindtap","toHomePage");if(C)R.d(N,"ubtKey","train_grab_hpcashusebtn")},vC)},oC=(C,T,E)=>{if(nC===1){E("view",{},(N,C)=>{if(C)L(N,"cashback-coupon")},pC)}},wC,AD=(C)=>{},zC=(C,T,E)=>{E("swiper-banner",{},(N,C)=>{if(C)O(N,"Width","690");if(C)O(N,"Height","181");if(C)O(N,"Radius","6");if(C||K||U.bannerItemList)O(N,"bannerItemList",D.bannerItemList);if(C||K||U.arrivedCitys)O(N,"arrivedCity",D.arrivedCitys);if(C||K||U.arrivedStations)O(N,"arrivedStation",D.arrivedStations);if(C)O(N,"clickUbtKey","208068");if(C)O(N,"exposureUbtKey","208067");if(C)O(N,"pageId","10320655842")},AD)},yC=(C,T,E)=>{E("view",{},(N,C)=>{if(C)R.y(N,"margin:0 30rpx 24rpx")},zC)},xC=(C,T,E)=>{if(wC===1){E("view",{},(N,C)=>{if(C)R.y(N,"margin-top: 24rpx")},yC)}},BD,ED=(C,T)=>{C?T("在微信订旅行，用携程小程序就够了"):T()},GD=(C,HD,ID,JD,KD,LD,T,E)=>{var ND=(C)=>{},OD=(C,T)=>{C||K||Z(JD,"buName")?T(Y(X(HD).buName)):T()},PD,RD=(C,T)=>{C||K||Z(JD,"tagDesc")?T(Y(X(HD).tagDesc)):T()},QD=(C,T,E)=>{if(PD===1){E("view",{},(N,C)=>{if(C)L(N,"tag")},RD)}},MD=(C,T,E,B)=>{E("image",{},(N,C)=>{if(C||K||!!Z(JD,"icon")||undefined)O(N,"src",X(HD).icon||"")},ND);E("view",{},(N,C)=>{if(C)L(N,"txt")},OD);PD=X(HD).tagDesc?1:0;B(PD,QD)};E("view",{},(N,C)=>{if(C)L(N,"item");if(C)O(N,"catchtap","goBu");if(C||K||Z(JD,"url"))R.d(N,"url",X(HD).url);if(C||K||!!Z(JD,"buName")||undefined)R.d(N,"ubtKey","c_train_wx_robshare_bulist_"+Y(X(HD).buName));if(C||K||Z(JD,"buName"))R.d(N,"buName",X(HD).buName)},MD)},FD=(C,T,E,B,F)=>{F(D.buList||[],"index",U?!!(U.buList||Q.a([]))||undefined:undefined,null,GD)},DD=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tit");if(C)O(N,"bindtap","goCHome");if(C)R.d(N,"ubtKey","c_train_wx_robshare_bulist_home")},ED);E("view",{},(N,C)=>{if(C)L(N,"jiasu-gongge-bd")},FD)},CD=(C,T,E)=>{if(BD===1){E("view",{},(N,C)=>{if(C)L(N,"jiasu-gongge")},DD)}},HD,LD=(C,T)=>{C?T("我的优惠券"):T()},MD=(C,T)=>{C?T("立即使用"):T()},KD=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"cont")},LD);E("button",{},(N,C)=>{if(C)L(N,"btn-used");if(C)O(N,"bindtap","goCHome")},MD)},OD=(C,PD,QD,RD,SD,TD,T,E)=>{var VD=(C,T)=>{C||K||Z(RD,"BuName")?T(Y(X(PD).BuName)):T()},XD=(C,T)=>{C||K||Z(RD,"Tittle")?T(Y(X(PD).Tittle)):T()},YD=(C,T)=>{C||K||Z(RD,"SubTittle")?T(Y(X(PD).SubTittle)):T()},WD=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tit")},XD);E("view",{},(N,C)=>{if(C)L(N,"txt")},YD)},aD=(C,T)=>{C||K||Z(RD,"Price")?T(Y(X(PD).Price)):T()},bD=(C,T)=>{C?T("去使用"):T()},ZD=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"price")},aD);E("button",{},(N,C)=>{if(C)L(N,"btn-used")},bD)},UD=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tag")},VD);E("view",{},(N,C)=>{if(C)L(N,"cont")},WD);E("view",{},(N,C)=>{if(C)L(N,"rbox")},ZD)};E("view",{},(N,C)=>{if(C)L(N,"item");if(C)O(N,"catchtap","goBu");if(C||K||Z(RD,"JumpUrl"))R.d(N,"url",X(PD).JumpUrl);if(C||K||!!Z(RD,"buName")||undefined)R.d(N,"ubtKey","c_train_wx_robshare_coupon_"+Y(X(PD).buName))},UD)},ND=(C,T,E,B,F)=>{F(D.couponListShow||[],null,U?!!(U.couponListShow||Q.a([]))||undefined:undefined,null,OD)},PD,SD=(C)=>{},RD=(C,T,E)=>{C?T("查看全部"):T();E("text",{},(N,C)=>{if(C)L(N,"ifont-arr")},SD)},QD=(C,T,E)=>{if(PD===1){E("view",{},(N,C)=>{if(C)L(N,"jiasu-coupon-more");if(C)O(N,"bindtap","showAllCoupon")},RD)}},JD=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"jiasu-coupon-hd")},KD);E("view",{},(N,C)=>{if(C)L(N,"jiasu-coupon-bd")},ND);PD=X(D.couponList).length>4&&X(D.couponList).length!==X(D.couponListShow).length?1:0;B(PD,QD)},ID=(C,T,E)=>{if(HD===1){E("view",{},(N,C)=>{if(C)L(N,"jiasu-coupon");if(C)R.i(N,"jiasu-coupon")},JD)}},TD,WD=(C,T)=>{C?T("活动规则"):T()},XD=(C,YD,ZD,aD,bD,cD,T,E)=>{var dD=(C,T)=>{C||K||aD?T(Y(YD)):T()};E("view",{},(N,C)=>{if(C)L(N,"item")},dD)},VD=(C,T,E,B,F)=>{E("view",{},(N,C)=>{if(C)L(N,"tit")},WD);F(D.ruleListSceneType||[],null,U?!!(U.ruleListSceneType||Q.a([]))||undefined:undefined,null,XD)},UD=(C,T,E)=>{if(TD===1){E("view",{},(N,C)=>{if(C)L(N,"rule-box")},VD)}},YD,bD=(C,T)=>{C?T("活动规则"):T()},cD=(C,dD,eD,fD,gD,hD,T,E)=>{var iD=(C,T)=>{C||K||fD?T(Y(dD)):T()};E("view",{},(N,C)=>{if(C)L(N,"item")},iD)},aD=(C,T,E,B,F)=>{E("view",{},(N,C)=>{if(C)L(N,"tit")},bD);F(D.newruleList||[],null,U?!!(U.newruleList||Q.a([]))||undefined:undefined,null,cD)},ZD=(C,T,E)=>{if(YD===1){E("view",{},(N,C)=>{if(C)L(N,"rule-box")},aD)}},dD,gD=(C)=>{},fD=(C,T,E)=>{E("image",{},(N,C)=>{if(C||K||!!U.bottomBannerImg||undefined)O(N,"src",D.bottomBannerImg||"");if(C)O(N,"mode","widthFix")},gD)},eD=(C,T,E)=>{if(dD===1){E("view",{},(N,C)=>{if(C)L(N,"banner-box");var $A=D.isAccelerating&&D.acceState==0&&D.calanderHandle;if(C||K||!!(U.isAccelerating||U.acceState||U.calanderHandle)||($A?undefined:undefined))R.y(N,$A?"padding-bottom: 160rpx":"");if(C)O(N,"bindtap","toBottomBanner")},fD)}},hD,jD=(C)=>{},iD=(C,T,E)=>{if(hD===1){E("view",{},(N,C)=>{if(C)L(N,"fixed-collect");if(C)O(N,"bindtap","showGuide");if(C)R.i(N,"c_train_wx_robshare_collect")},jD)}},kD,pD=(C)=>{},oD=(C,T,E)=>{E("button",{},(N,C)=>{if(C)L(N,"btn-gos");if(C||K||!!Z(U.activityConfig,"btnBg")||undefined)R.y(N,"background-image: url("+Y(X(D.activityConfig).btnBg)+")")},pD)},nD=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"pop-genadv");if(C||K||!!Z(U.activityConfig,"popBg")||undefined)R.y(N,"background-image: url("+Y(X(D.activityConfig).popBg)+")");if(C)O(N,"bindtap","activityBtnHandler");if(C||K||!!Z(U.activityConfig,"key")||undefined)R.d(N,"ubtKey","c_wx_train_robshare_activity_"+Y(X(D.activityConfig).key))},oD)},mD=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"pop-mid-box")},nD)},lD=(C,T,E)=>{if(kD===1){E("view",{},(N,C)=>{if(C)L(N,"pop-mid");if(C)O(N,"catchtap","hideBackdrop")},mD)}},qD,tD=(C,T)=>{C?T("帮TA找更多人助力"):T()},wD=(C)=>{},xD=(C,T)=>{C?T("分享到朋友圈"):T()},vD=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"icon icon-circle")},wD);E("text",{},(N,C)=>{if(C)L(N,"")},xD)},AE=(C,T)=>{C?T("share"):T()},zD=(C,T,E)=>{E("button",{},(N,C)=>{if(C)L(N,"btn-share");if(C)O(N,"catchtap","saveAndShowPost");var $A=D.hideShareFlag===1;if(C||K||!!U.hideShareFlag||($A?undefined:undefined))O(N,"open-type",$A?"":"share");if(C)R.i(N,"c_train_wx_robsharenew_share_icon")},AE)},BE=(C,T)=>{C?T("分享到微信"):T()},yD=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"icon icon-wechart")},zD);E("text",{},(N,C)=>{if(C)L(N,"")},BE)},DE=(C)=>{},EE=(C,T)=>{C?T("面对面扫一扫"):T()},CE=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"icon icon-qrcode")},DE);E("text",{},(N,C)=>{if(C)L(N,"")},EE)},uD=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"item");if(C)O(N,"bindtap","showPost");if(C)R.i(N,"c_train_wx_robsharenew_sharefriends_icon")},vD);E("view",{},(N,C)=>{if(C)L(N,"item")},yD);E("view",{},(N,C)=>{if(C)L(N,"item");if(C)O(N,"bindtap","showPost");if(C)R.i(N,"c_train_wx_robsharenew_shareface_icon")},CE)},FE=(C,T)=>{C?T("取消"):T()},sD=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tit")},tD);E("view",{},(N,C)=>{if(C)L(N,"share-box")},uD);E("button",{},(N,C)=>{if(C)L(N,"btn-cancel");if(C)O(N,"hover-class","btn-cancel_hover");if(C)O(N,"bindtap","hideBackdrop")},FE)},rD=(C,T,E)=>{if(qD===1){E("view",{},(N,C)=>{if(C)L(N,"pop-foot-friend")},sD)}},GE,JE=(C)=>{},KE=(C,T)=>{C?T("保存抢票神器"):T()},IE=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"jiasu-post");if(C||K||!!U.sharePic||undefined)O(N,"src",D.sharePic||"")},JE);E("button",{},(N,C)=>{if(C)L(N,"btn btn-primary btn-post");if(C)O(N,"hover-class","btn-primary_hover");if(C)O(N,"bindtap","savePost");if(C||K||U.sharePic)R.d(N,"url",D.sharePic);if(C)R.i(N,"c_train_wx_robshare_savepost")},KE)},HE=(C,T,E)=>{if(GE===1){E("view",{},(N,C)=>{if(C)L(N,"jiasu-pop-box")},IE)}},LE,PE,RE=(C)=>{},SE=(C)=>{},QE=(C,T,E)=>{if(PE===1){E("image",{},(N,C)=>{if(C)L(N,"img-bg");if(C||K||!!Z(U.themeConfig,"popHdSrc")||undefined)O(N,"src",X(D.themeConfig).popHdSrc||"")},RE)}else{E("image",{},(N,C)=>{if(C)L(N,"img-bg");if(C||K||undefined)O(N,"src","http://pic.c-ctrip.com/train/wechat/robshare/pop-jiasu-box.png?v=23011220")},SE)}},UE=(C)=>{},VE=(C,T)=>{C?T("是否告知您的好友你是谁？"):T()},WE,YE=(C,T)=>{C?T("告诉TA"):T()},ZE=(C,T)=>{C?T("告诉TA"):T()},XE=(C,T,E)=>{if(WE===1){E("button",{},(N,C)=>{if(C)L(N,"btn-blue");var $A=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime||($A?Z(U.themeConfig,"btnSrc"):undefined))||undefined)R.y(N,"background-image:url("+Y($A?X(D.themeConfig).btnSrc:"http://pic.c-ctrip.com/train/wechat/robshare/pop-jiasu-btn.png")+");color:#fff");if(C)O(N,"hover-class","btn-hotel-share_hover");if(C)O(N,"catchtap","getUserProfileAndAcce")},YE)}else{E("button",{},(N,C)=>{if(C)L(N,"btn-blue");var $A=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime||($A?Z(U.themeConfig,"btnSrc"):undefined))||undefined)R.y(N,"background-image:url("+Y($A?X(D.themeConfig).btnSrc:"http://pic.c-ctrip.com/train/wechat/robshare/pop-jiasu-btn.png")+");color:#fff");if(C)O(N,"hover-class","btn-hotel-share_hover");if(C)O(N,"catchtap","empty");if(C)O(N,"open-type","getUserInfo");if(C)O(N,"bindgetuserinfo","getUserInfoAndAcce")},ZE)}},TE=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"tit-liuming")},UE);E("view",{},(N,C)=>{if(C)L(N,"txt")},VE);WE=D.canIUseGetUserProfile?1:0;B(WE,XE)},OE=(C,T,E,B)=>{PE=X(D.themeConfig).open&&D.isInActivityTime?1:0;B(PE,QE);E("view",{},(N,C)=>{if(C)L(N,"jiasu-result-bd")},TE)},NE=(C,T,E)=>{E("view",{},(N,C)=>{var $A=D.isNationalActivityOpen;if(C||K||!!(U.isNationalActivityOpen||($A?undefined:undefined))||undefined)L(N,"pop-jiasu-result "+Y($A?"chunyun":""))},OE)},ME=(C,T,E)=>{if(LE===1){E("view",{},(N,C)=>{if(C)L(N,"pop-mid");if(C)O(N,"bindtap","hideBackdrop")},NE)}},X4=(C,T,E,B)=>{Y4=!D.newFeatureFlag?1:0;B(Y4,Z4);M9=X(D.calendarConfig).open||D.isInActivityTime&&D.themeConfig&&X(D.themeConfig).open&&X(D.themeConfig).bannerImg||X(D.shipinhaoBannerConfig).open&&D.sceneType==="F"?1:0;B(M9,N9);aA=D.isLogin&&!(D.isAccelerating&&D.acceState==0)&&X(D.toolbarAfterAssist).isToolsShow&&X(D.toolbarAfterAssist).toolsConfig&&X(X(D.toolbarAfterAssist).toolsConfig).length?1:0;B(aA,bA);gA=D.reshareInfo?1:0;B(gA,hA);vA=!D.moreAssistTaskNotShow&&!D.isChangeOrderFlag&&D.isLogin&&!D.closeAssistTaskContainer?1:0;B(vA,wA);E("taskModal",{},(N,C)=>{if(C||K||U.showTaskRulePanel)O(N,"show",D.showTaskRulePanel);A["showTaskRulePanel"][0]=(D,E,T)=>{O(N,"show",D.showTaskRulePanel);E(N)};if(C||K||undefined)O(N,"popupType",2);if(C||K||undefined)O(N,"maskClosable",true);if(C)R.v(N,"close","handleCloseRule",!1,!1,!1,!1)},BB);IB=!D.hideNewUserSwiper&&(!D.isLogin||D.canReceiveNewUserRights)?1:0;B(IB,JB);XB=X(D.robCalendar).open&&X(D.robCalendar).show&&!X(D.robCalendar).newBanner?1:X(D.robCalendar).open&&X(D.robCalendar).show&&X(D.robCalendar).newBanner?2:0;B(XB,YB);vB=D.reduceCoupon&&X(D.reduceCoupon).Status==0&&X(D.abtest).productAb=="B"?1:0;B(vB,wB);LC=X(D.friendList).length&&!D.newFeatureFlag?1:0;B(LC,MC);RC=X(D.assistedFriendsList).length&&D.newFeatureFlag?1:0;B(RC,SC);XC=false&&D.showType==="allFriendList"?1:0;B(XC,YC);jC=D.studentCardInfo&&!(D.isAccelerating&&D.acceState==0)?1:0;B(jC,kC);var $A=0;nC=X(X(D.couponItemListCashBack)[$A]).IsSend&&!D.newCustomerRightInfo&&!(D.isAccelerating&&D.acceState==0)?1:0;B(nC,oC);wC=X(D.bannerItemList).length&&X(D.arrivedCitys).length&&X(D.arrivedStations).length?1:0;B(wC,xC);BD=D.buList?1:0;B(BD,CD);HD=X(D.couponList).length?1:0;B(HD,ID);TD=X(D.ruleListSceneType).length&&!D.newFeatureFlag?1:0;B(TD,UD);YD=X(D.newruleList).length&&D.newFeatureFlag?1:0;B(YD,ZD);dD=D.bottomBannerHandle&&D.bottomBannerUrl?1:0;B(dD,eD);hD=D.acceState!==0&&!D.hasCollected&&D.collectFlag?1:0;B(hD,iD);kD=D.showMask==="acitivityPop"?1:0;B(kD,lD);qD=D.showMask==="share"?1:0;B(qD,rD);GE=D.showMask==="post"?1:0;B(GE,HE);LE=D.showMask=="getInfoPop"?1:0;B(LE,ME)},aE,cE,dE=(C,T,E,B,F,S,J)=>{var $A=I(cE);if(cE&&$A)$A(R,C,"",Object.create(null)).C(C,T,E,B,F,S,J)},bE=(C,T,E,B,F,S,J)=>{if(aE===1){cE="favoriteModal";B(cE,dE)}},eE,jE=(C)=>{},kE=(C)=>{},lE=(C)=>{},mE,pE,sE=(C,T)=>{C?T(" 助力成功！"):T()},tE=(C,T)=>{C?T("\n                    已为好友增加"):T()},uE,wE=(C,T)=>{var $A=D.curPkgIdx;C||K||!!(U.curPkgIdx||Z(U.accePackages,$A)||U.GrabAccelNumber)||undefined?T(Y(Y(X(D.accePackages)[$A]*2||D.GrabAccelNumber)+"个")):T()},xE=(C,T)=>{var $A=D.curPkgIdx;C||K||!!(U.curPkgIdx||Z(U.accePackages,$A)||U.GrabAccelNumber)||undefined?T(Y(Y(X(D.accePackages)[$A]||D.GrabAccelNumber)+"个")):T()},vE=(C,T,E)=>{if(uE===1){E("text",{},(N,C)=>{if(C)L(N,"tblue")},wE)}else{E("text",{},(N,C)=>{if(C)L(N,"tblue")},xE)}},rE=(C,T,E,B)=>{E("text",{},(N,C)=>{if(C)L(N,"super-subtit")},sE);E("text",{},(N,C)=>{},tE);uE=D.isSuperVip||D.OrderUserIsSuperMember?1:0;B(uE,vE);var $A=D.newFeatureFlag;C||K||!!U.newFeatureFlag||($A?undefined:undefined)?T(Y($A?"火箭":"助力包")):T()},zE=(C,T)=>{var $A=D.newFeatureFlag;C||K||!!(U.newFeatureFlag||($A?undefined:undefined))||undefined?T(Y(" 很遗憾，没有抽中"+Y($A?"火箭":"助力包"))):T()},yE=(C,T,E)=>{E("text",{},(N,C)=>{},zE)},qE=(C,T,E)=>{if(pE===1){E("view",{},(N,C)=>{if(C)L(N,"tit")},rE)}else{E("view",{},(N,C)=>{if(C)L(N,"tit")},yE)}},oE=(C,T,E,B)=>{var $A=D.curPkgIdx;pE=X(D.accePackages)[$A]!=="0"?1:0;B(pE,qE)},nE=(C,T,E)=>{if(mE===1){E("view",{},(N,C)=>{if(C)L(N,"jiasu-super-txt")},oE)}},iE=(C,T,E,B)=>{E("image",{},(N,C)=>{if(C)L(N,"img-top");if(C||K||undefined)O(N,"src","https://images3.c-ctrip.com/train/2023/zengzhang/v8.60/zhuli/img-top.png")},jE);E("image",{},(N,C)=>{if(C)L(N,"img-middle");if(C||K||!!Z(U.superPowerInfo,"imgUrl")||undefined)O(N,"src",X(D.superPowerInfo).imgUrl||"")},kE);E("button",{},(N,C)=>{if(C)L(N,"img-botm");var $A=D.hideShareFlag===1;if(C||K||!!U.hideShareFlag||($A?undefined:undefined))O(N,"open-type",$A?"":"share");if(C)O(N,"catchtap","saveAndShowPost");if(C)R.d(N,"share","superpower")},lE);mE=D.showMask==="success-pkg"?1:0;B(mE,nE)},hE=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"pop-jiasu-super-box")},iE)},gE=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"pop-mid-box ")},hE)},fE=(C,T,E)=>{if(eE===1){E("view",{},(N,C)=>{if(C)L(N,"pop-mid");if(C)O(N,"bindtap","hideBackdrop")},gE)}},AF,CF=(C)=>{},BF=(C,T,E)=>{if(AF===1){E("view",{},(N,C)=>{if(C)L(N,"jiasu-mask")},CF)}},DF,HF,JF=(C)=>{},KF=(C)=>{},IF=(C,T,E)=>{if(HF===1){E("image",{},(N,C)=>{if(C)L(N,"img-bg");if(C||K||!!Z(U.themeConfig,"popHdSrc")||undefined)O(N,"src",X(D.themeConfig).popHdSrc||"")},JF)}else{E("image",{},(N,C)=>{if(C)L(N,"img-bg");if(C||K||undefined)O(N,"src","http://pic.c-ctrip.com/train/wechat/robshare/pop-xuesheng.png")},KF)}},NF=(C,OF,PF,QF,RF,SF,T,E)=>{var VF=(C,T)=>{C||K||Z(QF,"Price")?T(Y(X(OF).Price)):T()},UF=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"strong")},VF);C?T("元"):T()},YF=(C,T)=>{C||K||!!Z(QF,"Tag")||undefined?T(Y(X(OF).Tag||"学生专享")):T()},XF=(C,T,E)=>{C||K||Z(QF,"Tittle")?T(Y(X(OF).Tittle)):T();E("text",{},(N,C)=>{if(C)L(N,"tag");if(C)R.y(N,"background:#0086F6")},YF)},ZF=(C,T)=>{C||K||Z(QF,"SubTittle")?T(Y(X(OF).SubTittle)):T()},WF=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"strong");if(C)R.y(N,"color:#0086F6")},XF);E("view",{},(N,C)=>{if(C)L(N,"s")},ZF)},TF=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"lbox");if(C)R.y(N,"color:#0086F6")},UF);E("view",{},(N,C)=>{if(C)L(N,"cont")},WF)};E("view",{},(N,C)=>{if(C)L(N,"item");if(C)R.y(N,"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/pop-coupon2.png)")},TF)},MF=(C,T,E,B,F)=>{F(D.couponListWillStu||[],null,U?!!(U.couponListWillStu||Q.a([]))||undefined:undefined,null,NF)},OF=(C)=>{},PF=(C,T)=>{C?T("开心收下"):T()},LF=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"jiasu-coupon-list")},MF);E("view",{},(N,C)=>{if(C)L(N,"jiasu-coupon-after");if(C)R.y(N,"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/pop-xuesheng-after.png)")},OF);E("button",{},(N,C)=>{if(C)L(N,"btn-blue");if(C)R.y(N,"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/pop-jiasu-btn.png);color:#fff");if(C)O(N,"hover-class","btn-hotel-share_hover");if(C)O(N,"bindtap","recieveNewCoupon");if(C)R.d(N,"subtype","0");if(C)R.d(N,"activitycode","e10adc3949ba59abbe56e057f20f883e")},PF)},QF=(C)=>{},GF=(C,T,E,B)=>{HF=X(D.themeConfig).open&&D.isInActivityTime?1:0;B(HF,IF);E("view",{},(N,C)=>{if(C)L(N,"jiasu-coupon-box")},LF);E("text",{},(N,C)=>{if(C)L(N,"ifont-closed");if(C)O(N,"bindtap","hideSuccessPkg")},QF)},FF=(C,T,E)=>{E("view",{},(N,C)=>{var $A=D.isNationalActivityOpen;if(C||K||!!(U.isNationalActivityOpen||($A?undefined:undefined))||undefined)L(N,"pop-jiasu-result "+Y($A?"chunyun":""))},GF)},EF=(C,T,E)=>{if(DF===1){E("view",{},(N,C)=>{if(C)L(N,"pop-mid")},FF)}},RF,WF=(C,T)=>{C?T("元"):T()},VF=(C,T,E)=>{C||K||!!Z(U.newCustomerRightInfo,"OriginPrice")||undefined?T(Y("\n                "+Y(X(D.newCustomerRightInfo).OriginPrice))):T();E("view",{},(N,C)=>{if(C)L(N,"yuan")},WF)},XF=(C,T)=>{var $A=0;C||K||Z(Z(Z(U.newCustomerRightInfo,"RightList"),$A),"desc1")?T(Y(X(X(X(D.newCustomerRightInfo).RightList)[$A]).desc1)):T()},YF,bF=(C)=>{},aF=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"img")},bF)},dF=(C)=>{},cF=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"img")},dF)},ZF=(C,T,E)=>{if(YF===1){E("button",{},(N,C)=>{if(C)L(N,"btn");if(C)O(N,"bindtap","loginAndReceiveRights")},aF)}else{E("button",{},(N,C)=>{if(C)L(N,"btn");if(C)R.v(N,"tap","goNewCustomerPage",!1,!1,!1,!1)},cF)}},UF=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"price")},VF);E("view",{},(N,C)=>{if(C)L(N,"sub")},XF);YF=!D.isLogin?1:0;B(YF,ZF)},eF=(C)=>{},TF=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"box")},UF);E("view",{},(N,C)=>{if(C)L(N,"ifont-closed");if(C)O(N,"bindtap","hideBackdrop")},eF)},SF=(C,T,E)=>{if(RF===1){E("view",{},(N,C)=>{if(C)L(N,"pop-xinke-ab")},TF)}},fF,iF=(C,T)=>{var $A=D.curPkgIdx;C||K||!!(U.curPkgIdx||Z(U.accePackages,$A))||undefined?T(Y("好友已获得"+Y(X(D.accePackages)[$A])+"份助力包")):T()},kF,nF=(C,T)=>{var $A=0;C||K||Z(Z(U.couponItemListCashBack,$A),"Price")?T(Y(X(X(D.couponItemListCashBack)[$A]).Price)):T()},mF=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"price")},nF)},lF=(C,T,E)=>{if(kF===1){E("view",{},(N,C)=>{var $A=!D.newCustomerRightInfo;if(C||K||!!(U.newCustomerRightInfo||($A?undefined:undefined))||undefined)L(N,"item fanxian "+Y($A?"widen":""))},mF)}},oF,rF=(C,T)=>{C||K||Z(U.newCustomerRightInfo,"OriginPrice")?T(Y(X(D.newCustomerRightInfo).OriginPrice)):T()},qF=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"price")},rF)},pF=(C,T,E)=>{if(oF===1){E("view",{},(N,C)=>{if(C)L(N,"item xinke")},qF)}},jF=(C,T,E,B)=>{kF=X(D.couponItemListCashBack).length?1:0;B(kF,lF);oF=D.newCustomerRightInfo?1:0;B(oF,pF)},tF=(C)=>{},sF=(C,T,E)=>{var $B=0;var $A=X(X(D.couponItemListCashBack)[$B]).IsSend&&!D.newCustomerRightInfo;C||K||!!(Z(Z(U.couponItemListCashBack,$B),"IsSend")||U.newCustomerRightInfo)||($A?undefined:undefined)?T(Y($A?"购票并提现":"立即领取")):T();E("text",{},(N,C)=>{if(C)L(N,"ifont-triangle")},tF)},uF=(C)=>{},hF=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"txt")},iF);E("view",{},(N,C)=>{var $A=!D.newCustomerRightInfo;if(C||K||!!(U.newCustomerRightInfo||($A?undefined:undefined))||undefined)L(N,"bd "+Y($A?"widen":""))},jF);E("button",{},(N,C)=>{var $A=!D.newCustomerRightInfo;if(C||K||!!(U.newCustomerRightInfo||($A?undefined:undefined))||undefined)L(N,"btn breathe "+Y($A?"widen":""));if(C)O(N,"bindtap","receiveCombineGifts");var $B=0;if(C||K||Z(Z(U.couponItemListCashBack,$B),"IsSend"))R.d(N,"issend",X(X(D.couponItemListCashBack)[$B]).IsSend);var $C=D.newCustomerRightInfo&&X(D.couponListWillCashBack).length;var $D=D.newCustomerRightInfo&&!X(D.couponItemListCashBack).length;var $E=!D.newCustomerRightInfo&&X(D.couponListWillCashBack).length;if(C||K||!!(U.newCustomerRightInfo||Z(U.couponListWillCashBack,"length"))||($C?undefined:!!(U.newCustomerRightInfo||Z(U.couponItemListCashBack,"length"))||($D?undefined:!!(U.newCustomerRightInfo||Z(U.couponListWillCashBack,"length"))||($E?undefined:undefined))))R.d(N,"ubtKey",$C?"train_grab_nebiecashbtn":$D?"train_grab_newbiebtn":$E?"train_grab_cashbtn":"train_grab_cashusebtn")},sF);E("text",{},(N,C)=>{if(C)L(N,"ifont-closed");if(C)O(N,"bindtap","hideSuccessPkg");if(C)R.d(N,"type","end")},uF)},gF=(C,T,E)=>{if(fF===1){E("view",{},(N,C)=>{if(C)L(N,"pop-fanxian-xinke")},hF)}},vF,zF=(C)=>{},AG,CG=(C,T)=>{C?T("我已在携程抢票成功，感谢支持"):T()},DG=(C,T)=>{C?T("我已无需助力，感谢支持"):T()},EG=(C,T)=>{C?T("您已无法帮我助力，感谢支持"):T()},BG=(C,T,E)=>{if(AG===1){E("view",{},(N,C)=>{if(C)L(N,"txt")},CG)}else if(AG===2){E("view",{},(N,C)=>{if(C)L(N,"txt")},DG)}else{E("view",{},(N,C)=>{if(C)L(N,"txt")},EG)}},yF=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"avatar");if(C||K||!!U.selfAvatar||undefined)R.y(N,"background: url("+Y(D.selfAvatar||"https://images3.c-ctrip.com/train/dulujie/img_photo_default@3x.png")+") no-repeat;background-size: 100% 100%;")},zF);AG=D.acceSuccess?1:!D.isAccelerating?2:0;B(AG,BG)},HG=(C,T)=>{var $A=0;C||K||Z(Z(U.couponItemListCashBack,$A),"Price")?T(Y(X(X(D.couponItemListCashBack)[$A]).Price)):T()},GG=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"price")},HG)},FG=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"item fanxian widen")},GG)},IG=(C,T)=>{C?T("立即提现"):T()},JG=(C)=>{},xF=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"dialog-hd")},yF);E("view",{},(N,C)=>{if(C)L(N,"bd");if(C)R.y(N,"margin-top: 378rpx;")},FG);E("button",{},(N,C)=>{if(C)L(N,"btn breathe widen");if(C)O(N,"bindtap","receiveCombineGifts");if(C)R.d(N,"ubtKey","train_grab_noacccsharebtn")},IG);E("text",{},(N,C)=>{if(C)L(N,"ifont-closed");if(C)O(N,"bindtap","hideBackdrop")},JG)},wF=(C,T,E)=>{if(vF===1){E("view",{},(N,C)=>{if(C)L(N,"pop-fanxian-xinke new")},xF)}},KG,MG,NG=(C,T,E,B,F,S,J)=>{var $A=I(MG);if(MG&&$A)$A(R,C,{taskRwardInfo:D.taskRwardInfo,showMask:D.showMask},K||(U?{taskRwardInfo:U.taskRwardInfo,showMask:U.showMask}:Object.create(null))).C(C,T,E,B,F,S,J)},LG=(C,T,E,B,F,S,J)=>{if(KG===1){MG="rob-coupon-pop";B(MG,NG)}},OG,QG,RG=(C,T,E,B,F,S,J)=>{var $A=I(QG);if(QG&&$A)$A(R,C,{taskRwardInfo:D.taskRwardInfo,taskCountDownText:D.taskCountDownText,showMask:D.showMask},K||(U?{taskRwardInfo:U.taskRwardInfo,taskCountDownText:U.taskCountDownText,showMask:U.showMask}:Object.create(null))).C(C,T,E,B,F,S,J)},PG=(C,T,E,B,F,S,J)=>{if(OG===1){QG="rob-coupon-pop";B(QG,RG)}},SG,WG=(C)=>{},XG=(C,T)=>{C?T("已为您的好友助力成功"):T()},aG=(C)=>{},bG=(C,T)=>{C||K||!!Z(U.redBookAssistPackage,"couponNum")||undefined?T(Y(Y(X(D.redBookAssistPackage).couponNum)+"个助力包")):T()},ZG=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"kuaisu");if(C)O(N,"src","https://images3.c-ctrip.com/train/2022/app/8.47/zengzhang/xiaochengxu_zhulirenwu/icon_sudu.png")},aG);E("text",{},(N,C)=>{if(C)L(N,"speed")},bG)},dG=(C)=>{},eG=(C,T)=>{C||K||!!Z(U.redBookAssistPackage,"Price")||undefined?T(Y("省下￥"+Y(X(D.redBookAssistPackage).Price))):T()},cG=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"sheng");if(C)O(N,"src","https://images3.c-ctrip.com/train/2022/app/8.47/zengzhang/xiaochengxu_zhulirenwu/icon_yuan.png")},dG);E("text",{},(N,C)=>{},eG)},YG=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tag-container tag-left")},ZG);E("view",{},(N,C)=>{if(C)L(N,"tag-container tag-right")},cG)},fG=(C,T)=>{C?T("我知道了"):T()},VG=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"task-reward-background")},WG);E("view",{},(N,C)=>{if(C)L(N,"task-reward-title")},XG);E("view",{},(N,C)=>{if(C)L(N,"task-reward-tags")},YG);E("button",{},(N,C)=>{if(C)L(N,"task-reward-btn");if(C)O(N,"bindtap","onClickHideTaskPop")},fG)},UG=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"pop-mid-box")},VG)},TG=(C,T,E)=>{if(SG===1){E("view",{},(N,C)=>{if(C)L(N,"pop-mid task-reward-pop")},UG)}},gG,iG=(C)=>{},kG=(C,T)=>{C?T("先领券后下单更优惠"):T()},mG=(C,T)=>{C?T("元"):T()},lG=(C,T,E)=>{C?T("?"):T();E("text",{},(N,C)=>{},mG)},nG=(C)=>{},oG=(C)=>{},jG=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tit")},kG);E("view",{},(N,C)=>{if(C)L(N,"price")},lG);E("button",{},(N,C)=>{if(C)O(N,"bindtap","onClickLoginAndReceive")},nG);E("text",{},(N,C)=>{if(C)L(N,"ifont-closed-line");if(C)O(N,"bindtap","hideBackdrop")},oG)},hG=(C,T,E)=>{if(gG===1){E("view",{},(N,C)=>{if(C)L(N,"backmask active")},iG);E("view",{},(N,C)=>{if(C)L(N,"pop-xinke-bag")},jG)}},R4=(C,T,E,B)=>{S4=D.showLoading?1:0;B(S4,T4);E("view",{},(N,C)=>{var $A=D.showMask;var $B=X(D.themeConfig).chunyun;if(C||K||!!(U.showMask||($A?undefined:undefined)||Z(U.themeConfig,"chunyun")||($B?undefined:undefined))||undefined)L(N,"new "+Y($A?"fixbg":"")+" "+Y($B?"chunyun":""));var $C=(!D.isAccelerating||D.acceState!==0)&&D.isLogin&&!D.hasSubscribedTicket&&D.subscribeTicketToggle&&D.isShowSubsribeTemp;if(C||K||!!(U.isAccelerating||U.acceState||U.isLogin||U.hasSubscribedTicket||U.subscribeTicketToggle||U.isShowSubsribeTemp||($C?undefined:undefined))||undefined)R.y(N,"padding-bottom: "+Y($C?"100rpx":0)+";")},X4);aE=D.showMask==="guide"?1:0;B(aE,bE);eE=X(D.lottery).hasResult&&D.showMask==="success-pkg"&&D.isShowSuperPowerLottery?1:0;B(eE,fE);AF=D.showMask=="couponStu"?1:0;B(AF,BF);DF=D.showMask=="couponStu"?1:0;B(DF,EF);RF=D.showMask=="newCustomerPopAb"?1:0;B(RF,SF);fF=D.showMask=="combineGifts"?1:0;B(fF,gF);vF=D.showMask=="cashbackGuide"?1:0;B(vF,wF);KG=D.showMask==="assistTaskSucceed"?1:0;B(KG,LG);OG=D.showMask==="assistTaskReceived"?1:0;B(OG,PG);SG=D.showMask==="redBookAssistSucceed"?1:0;B(SG,TG);gG=D.showMask==="newGuestRightUpPop"?1:0;B(gG,hG)},c=(C,T,E,B)=>{d=D.showMask==="lottery"?1:0;B(d,e);d0=D.showMask&&D.showMask!=="ticketPop"?1:0;B(d0,e0);h0=X(D.lottery).hasResult&&D.showMask==="success-pkg"&&!D.isShowSuperPowerLottery?1:0;B(h0,i0);R1=D.showMask==="blind-box-assist-pop"?1:0;B(R1,S1);n1=D.showMask==="special-arm-assist-pop"?1:0;B(n1,o1);w1=D.showMask==="replace-seat-assist-pop"?1:0;B(w1,x1);F2=D.showMask==="lost-user-assist-pop"?1:0;B(F2,G2);J2=D.showMask=="coupon"?1:0;B(J2,K2);e2=D.showMask==="addQiweiAssist"?1:0;B(e2,f2);u2=D.showMask==="addQiweiAfterAssistSuccess"?1:0;B(u2,v2);K3=D.showMask==="showLikeVideoModal"?1:0;B(K3,L3);U3=D.showMask=="shareGuide"&&D.assistTaskStatus!==5&&!D.needPopClose?1:0;B(U3,V3);E("view",{},(N,C)=>{var $A=D.showMask==="reshareRule";if(C||K||!!(U.showMask||($A?undefined:undefined))||undefined)L(N,"ruleCard backmask "+Y($A?"active":""));if(C)O(N,"bindtap","hideBackdrop")},e3);l3=D.showMask=="newCustmerRightUnPop"?1:0;B(l3,m3);E("newGuestPop",{},(N,C)=>{if(C||K||!!U.showMask||undefined)O(N,"visible",D.showMask==="newGuestRightPop");if(C||K||!!(U.newGuestReceivedPopData||U.newCustomerRightInfo)||undefined)O(N,"data",D.newGuestReceivedPopData||D.newCustomerRightInfo);A["newGuestReceivedPopData"][0]=(D,E,T)=>{O(N,"data",D.newGuestReceivedPopData||D.newCustomerRightInfo);E(N)};if(C||K||undefined)O(N,"isFixed",false);if(C)R.v(N,"close","hideNewGuestRightPopBackDrop",!1,!1,!1,!1)},t3);x3=D.showMask==="showShareImage"||D.showMask==="showShareImageWithoutSave"?1:0;B(x3,y3);E("view",{},(N,C)=>{if(C)L(N,"view-check");if(C)O(N,"bindanimationend","viewReadyHandle")},G4);E("subscribeGuide",{},(N,C)=>{if(C||K||U.subscribeGuideFlag)O(N,"visible",D.subscribeGuideFlag);A["subscribeGuideFlag"][0]=(D,E,T)=>{O(N,"visible",D.subscribeGuideFlag);E(N)};if(C||K||U.subVideoSource)O(N,"videoSrc",D.subVideoSource);A["subVideoSource"][0]=(D,E,T)=>{O(N,"videoSrc",D.subVideoSource);E(N)}},H4);I4=D.isLogin&&!D.hasSubscribedTicket&&D.subscribeTicketToggle&&D.isShowSubsribeTemp&&D.showOneTagToOpen?1:0;B(I4,J4);E("scroll-view",{},(N,C)=>{if(C)R.y(N,"display: flex; flex-direction: column; flex: 1; width: 100%; overflow: auto;");if(C)O(N,"scroll-y",true);if(C)O(N,"type","list");if(C||K||undefined)O(N,"show-scrollbar",false);if(C)O(N,"bindtap","onClickWindow")},R4)},a=(C,T,E)=>{E("skyline_bar",{},(N,C)=>{if(C)O(N,"back",true);if(C)O(N,"title","携程抢票");if(C||K||U.skylineBarBackground)O(N,"background",D.skylineBarBackground);A["skylineBarBackground"][0]=(D,E,T)=>{O(N,"background",D.skylineBarBackground);E(N)};if(C)O(N,"color","#fff");if(C)R.v(N,"lefttap","goCHome",!1,!1,!1,!1)},b);E("view",{},(N,C)=>{if(C)L(N,"scroll-wrap")},c)};;return {C:a,B:A}};return Object.assign(function(R){return H[R]},{_:H})})(),}});;__wxRoute = "pages/train/common/components/NewCustomerRight/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/common/components/NewCustomerRight/index.js";define("pages/train/common/components/NewCustomerRight/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{visible:{type:Boolean},data:{type:Object},unLoginShow:{type:Boolean},isFixed:{type:Boolean,value:!0}},methods:{onClose:function(){wx.j("VCM"),this.triggerEvent("close")}}});
},{isPage:false,isComponent:true,currentFile:'pages/train/common/components/NewCustomerRight/index.js'});require("pages/train/common/components/NewCustomerRight/index.js");;__wxRoute = "pages/train/common/components/SwiperBanner/banner";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/common/components/SwiperBanner/banner.js";define("pages/train/common/components/SwiperBanner/banner.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../../../cwx/cwx.js");Component({properties:{arrivedCity:{type:Array},arrivedStation:{type:Array},pageId:{type:String},bannerItemList:{type:Array},Width:{type:String},Height:{type:String},Radius:{type:String},clickUbtKey:{type:String},exposureUbtKey:{type:String}},data:{interval:3e3,duration:1e3,_bannerItemList:[],isInit:!0},observers:{"bannerItemList,arrivedStation,arrivedCity":function(e,t,r){wx.j("3EI"),e.length&&t.length&&r.length&&this.setData({_bannerItemList:this.filtList(e)})}},methods:{filtList:function(){wx.j("eas");var t=this.properties.arrivedStation,r=this.properties.arrivedCity,i=this.properties.bannerItemList.filter((function(e){wx.j("Pzm");var i=+new Date;if(!(+new Date(e.beginTime||null)<i&&i<+new Date(e.endTime||null)))return!1;if(e.showAllArea)return!0;var a=e.arrivedStation.filter((function(e){return t.includes(e)})),n=e.arrivedCity.filter((function(e){return r.includes(e)}));return a.length>0||(n.length>0||void 0)}));return this.data.isInit&&i.length&&(this.setData({isInit:!1}),e.cwx.getCurrentPage().ubtTrace(this.properties.exposureUbtKey,{pageId:this.properties.pageId,index:0,data:i[0].pageData})),i},swiperclick:function(t){wx.j("mXr");var r=t.currentTarget.dataset.item,i=r.redirectType,a=r.linkObj,n=r.pageData;if(e.cwx.getCurrentPage()&&e.cwx.getCurrentPage().ubtTrace(this.properties.clickUbtKey,{pageId:this.properties.pageId,pageData:n}),"h5"===i||"innerMini"===i){var s=a.url,p=void 0===s?"":s;if(!p)return;e.cwx.navigateTo({url:p,data:{url:p},callback:function(){}})}else if("outerMini"===i){var u=a.appId,g=a.url;if(!g||!u)return;e.cwx.navigateToMiniProgram({appId:u,path:g,envVersion:"release",success:function(){}})}},swiperChange:function(t){wx.j("wwZ");var r=t.detail.current,i=this.data._bannerItemList[r].pageData;e.cwx.getCurrentPage()&&e.cwx.getCurrentPage().ubtTrace(this.properties.exposureUbtKey,{pageId:this.properties.pageId,index:r,data:i})}}});
},{isPage:false,isComponent:true,currentFile:'pages/train/common/components/SwiperBanner/banner.js'});require("pages/train/common/components/SwiperBanner/banner.js");;__wxRoute = "pages/train/robshare/SubscribeGuide/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/robshare/SubscribeGuide/index.js";define("pages/train/robshare/SubscribeGuide/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator");require("../../../../cwx/cwx");Component({properties:{videoSrc:{type:String,value:"https://images3.c-ctrip.com/train/2023-3/zengzhang/sept/dingyue/%E8%AE%A2%E9%98%85%E5%AF%BC%E5%87%BA_2.mp4"},visible:{type:Boolean,value:!1}},data:{showClass:"",showVideo:!1},lifetimes:{},observers:{visible:function(e){var t=this;wx.j("mGH"),e?(this.showVideoFn(),setTimeout((function(){wx.j("Cc9"),t.setData({showClass:"body-show"})}),300)):this.setData({showClass:""})}},methods:{showVideoFn:function(){var s=this;return t(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:wx.j("wzu"),s.setData({showVideo:!0});case 3:case"end":return e.stop()}}),t)})))()}}});
},{isPage:false,isComponent:true,currentFile:'pages/train/robshare/SubscribeGuide/index.js'});require("pages/train/robshare/SubscribeGuide/index.js");;__wxRoute = "pages/train/robshare/loreal_bar/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/robshare/loreal_bar/index.js";define("pages/train/robshare/loreal_bar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({options:{multipleSlots:!0,addGlobalClass:!0},properties:{extClass:{type:String,value:""},title:{type:String,value:""},background:{type:String,value:"#FFFFFF"},color:{type:String,value:""},back:{type:Boolean,value:!0},loading:{type:Boolean,value:!1},animated:{type:Boolean,value:!0},show:{type:Boolean,value:!0},delta:{type:Number,value:1},backUrl:{type:String}},data:{displayStyle:""},attached:function(){var t=this,e=wx.getMenuButtonBoundingClientRect();wx.getSystemInfo({success:function(a){wx.j("Tfe"),t.setData({statusBarHeight:a.statusBarHeight,innerPaddingRight:"padding-right:".concat(a.windowWidth-e.left,"px"),leftWidth:"width:".concat(a.windowWidth-e.left,"px"),navBarHeight:e.bottom+e.top-a.statusBarHeight})}})},methods:{back:function(){wx.j("NOP"),this.triggerEvent("lefttap",{})}}});
},{isPage:false,isComponent:true,currentFile:'pages/train/robshare/loreal_bar/index.js'});require("pages/train/robshare/loreal_bar/index.js");;__wxRoute = "pages/train/robshare/robTaskModal/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/robshare/robTaskModal/index.js";define("pages/train/robshare/robTaskModal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({options:{addGlobalClass:!0},properties:{popupType:{type:Number,value:1},extClass:{type:String,value:""},maskClosable:{type:Boolean,value:!0},mask:{type:Boolean,value:!0},show:{type:Boolean,value:!1}},methods:{close:function(){wx.j("6FC"),this.data.maskClosable&&this.triggerEvent("close",{},{})},stopEvent:function(){}}});
},{isPage:false,isComponent:true,currentFile:'pages/train/robshare/robTaskModal/index.js'});require("pages/train/robshare/robTaskModal/index.js");;__wxRoute = "pages/train/robshare/skyline";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/robshare/skyline.js";define("pages/train/robshare/skyline.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;require("../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../@babel/runtime/helpers/defineProperty"),n=require("../../../@babel/runtime/helpers/slicedToArray"),r=require("../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../@babel/runtime/helpers/asyncToGenerator"),s=require("../../../cwx/cwx"),o=e(require("../common/TPage")),c=require("../common/model"),u=e(require("../common/cDate")),d=e(require("../common/util")),l=require("../common/common"),h=require("../common/store"),p=require("../common/components/buMap/buMap"),g=require("../common/components/NewCustomerRight/newcustomerMixin"),f=require("../common/components/Subscribe/Subscribe"),w=require("../common/trainConfig"),b=require("../utils/utils"),x=e(require("../common/components/StudentCard/studentcard")),m=e(require("../common/components/robCouponPop/robCouponPop")),v=1,T=2,C=3,k=4,A=5,S=6,y=7,_=9,I="9103c8c82514f39d8360c7430c4ee557",D="6555CA309B08FE79C5FAA7F97C9DC891",j=[{id:"DhLBZPFtgtvI3UxDslMDKqOczWUUW2m_euc2ujHV0S4",videoSrc:"https://images3.c-ctrip.com/train/2023-3/zengzhang/sept/dingyue/%E8%AE%A2%E9%98%85%E5%AF%BC%E5%87%BA_2.mp4"},{id:"F3HaACHAEbOpFkpTQIr65zjhjlCX3hY4IMqPLePVIpY",videoSrc:"https://images3.c-ctrip.com/train/2023-3/zengzhang/sept/dingyue/%E8%AE%A2%E9%98%85%E5%AF%BC%E5%87%BA-%E4%BC%98%E6%83%A0%E8%BF%87%E6%9C%9F%E6%8F%90%E9%86%92.mp4"},{id:"VpOfhossUQuSqtd9nISbYtxvVsM3z-45ZgFF3PU0a9Q",videoSrc:"https://images3.c-ctrip.com/train/2023-3/zengzhang/sept/dingyue/%E8%AE%A2%E9%98%85%E5%AF%BC%E5%87%BA-%E8%8E%B7%E5%BE%97%E5%A5%96%E5%8A%B1%E9%80%9A%E7%9F%A5.mp4"},{id:"_eKHfuBUthFg4Eqtp9BERfz-V9YeJtxVKenuNMgdYPM",videoSrc:"https://images3.c-ctrip.com/train/2023-3/zengzhang/sept/dingyue/%E8%AE%A2%E9%98%85%E5%AF%BC%E5%87%BA-%E7%81%AB%E8%BD%A6%E7%A5%A8%E8%B4%AD%E7%A5%A8%E6%8F%90%E9%86%92.mp4"},{id:"BsQ-j76DZe4wkyVw-3qnZ-U2qwGCH9ugw-xyuBIwbXs",videoSrc:"https://images3.c-ctrip.com/train/2023-3/zengzhang/sept/dingyue/%E8%AE%A2%E9%98%85%E5%AF%BC%E5%87%BA-%E4%BC%98%E6%83%A0%E8%BF%87%E6%9C%9F%E6%8F%90%E9%86%92.mp4"}],P={checkPerformance:!0,pageId:w.shared.pageIds.robshare.pageId,data:{assistTaskList:[],hideNewUserSwiper:!1,didShow:!1,robSharePic:"",hideShareFlag:0,hideShareInRobshare:0,hideJifenFlag:!0,showShareImage:!1,calendarDescTrigger:!1,taskCountDownText:"",assistTaskInterval:null,newFeatureFlag:!1,acceState:0,isAccelerating:!1,assistState:!1,initAcceState:!0,totalBag:0,friendList:[],ArriveStation:"",TrainNum:"",SpeedLevelName:"",LightningLevel:0,nextLevel:"",skylineNextLevel:null,isSuperVip:!1,accePackages:null,curPkgIdx:"",lottery:{isRunning:!1,hasResult:!1},showMask:"",showCoupon:!1,canRichText:d.default.canIUse("rich-text"),canShare:d.default.canIUse("button.open-type.share"),getCouponAfterLogin:!1,sharePic:"",isCtripApp:w.shared.isCtripApp,isSubOrder:!1,couponCount:0,couponProfitDesc:"",showRobshareAd:!1,isGetDouble:!1,GrabTicketStatus:"",UnableSpeedReason:"",isForceGroup:!1,themeConfig:{open:!1},bannerImg:"",bannerUrl:"",isShowAd:!1,topImg:"http://images3.c-ctrip.com/train/wechat/jiasu/top-bg-blue.png",topImgHeight:360,canAddMiniapp:d.default.canAddMiniapp(),hasCollected:h.TrainActStore.getAttr("HASCOLLECTED"),OrderUserIsSuperMember:!1,isNationalActivityOpen:!1,isCtripNew:!1,isLogin:!1,showLoading:!0,fromApp:!1,launchAPPUrl:"",launchAppAbTest:"",abtest:{},dateCanBuy:(new u.default).addDay(29).format("n月j日"),dateCanRob:(new u.default).addDay(92).format("n月j日"),month:(new u.default).format("n月"),day:(new u.default).format("j"),ticketActivityInfo:{},nowStamp:"",curTimeIndex:"",ticketTimeDiff:"",timeContent:"",stopFlag:!1,openedTime:"",ticketHandle:!0,piggyHandle:!0,duration:10,overDay:!1,piggyCount:0,bottomBannerHandle:"",bottomBannerImg:"",bottomBannerUrl:"",calanderHandle:!0,userInfo:"",mobileToken:"",userBindedPhoneNumber:"",activityConfig:null,couponItemList:[],couponListWill:[],couponList:[],couponListShow:[],robDescList:[],showGrabfestival:!1,ruleUrl:"",newCustomerRightInfo:null,hasSubscribedTicket:!0,hasSubscribedRouteNotify:!0,isShowSubsribeTemp:!0,IsReceiveGiftPack:!1,arrivedCitys:[],arrivedStations:[],CouponDesc:"",GrabAccelNumber:0,assistAbVersion:"",taskRwardInfo:null,externalTaskInfo:null,taskInfo:null,assistTaskStatus:0,preSaleData:{},userCouponFromType:7,newUserFlag:0,hasShareGuideShow:!1,reshareInfo:null,superPowerInfo:{},speedTaskAbVersion:"A",showVideo:!1,canReceiveNewUserRights:!1,needPopClose:!1,blindBoxCityList:[],toolbarAfterAssist:{},toolbarTagAfterAssist:{},newCustomerRightInfoAfterAssist:{},lostUserPopDetail:{},isAssistLimit:!1,subscribeGuideFlag:!1,subVideoSource:"",reshareRuleList:[],ruleListSceneType:[],calendarConfig:{},shipinhaoBannerConfig:{},buyDate:{},daysDiff:0,sellFlag:!1,countdownFlag:!1,calendarTitle1:"",calendarTitle2:"",calendarTitle3:"",showHolidayTag:!0,redirectToWithoutSkylineUrl:"",skylineBarBackground:"#2884FF",showOneTagToOpen:!1,addQiweiConfig:{},alreadyAddQiwei:!0,qiweiQRCode:"",showQiweiQRCode:!1,addQiweiStreamAb:"A",sceneType:"A",isTrainApp:w.shared.isTrainApp,sceneTypeStatus:0,sceneTypeIsShow:!1,fromLogin:!1,showLikeVideoModal:!0,ctripAppShareAssistConfigData:{},progressIconStyle:"",isInActivityTime:!1},onLoad:function(e){var t=this;return i(r().mark((function a(){var n;return r().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if("windows"!==(n=wx.getSystemInfoSync().platform)&&"mac"!==n){a.next=4;break}return wx.showModal({title:"提示",content:"请使用手机打开小程序进行助力",showCancel:!1,success:function(e){wx.j("I17"),e.confirm&&wx.exitMiniProgram()}}),a.abrupt("return");case 4:return t.setData({redirectToWithoutSkylineUrl:"/pages/train/robshare/robshare?".concat(Object.keys(e).reduce((function(t,a){return wx.j("WYQ"),t+"&"+a+"="+e[a]}),""))}),d.default.ubtFuxiTrace("GCWAssistMainPage_CalendarEntrance_exposure",{PageId:t.pageId}),t.getTrainWxShareConfig(),t.getCtripAppShareAssistConfig(),t.getQconfigCalendar(),w.shared.isTrainApp&&(t.getShipinhaoBannerConfig(),t.getAddQiweiConfig(),t.getAddQiweiEnter()),Promise.prototype.finally||(Promise.prototype.finally=function(e){return wx.j("WmP"),this.then((function(t){return Promise.resolve(e()).then((function(){return t}))}),(function(t){return Promise.resolve(e()).then((function(){throw wx.j("72N"),t}))}))}),console.log(e,"robshare options"),wx.getUserProfile&&t.setData({canIUseGetUserProfile:!0}),t.orderNumber=d.default.convertBlank(e.oid),t.avatarUrl=decodeURIComponent(e.avatar||""),t.subOrderId=d.default.convertBlank(e.subOrderId||e.suborderid),t.acceImm=!!d.default.convertBlank(e.acce),t.stuFlag=1==e.stuFlag,t.ref=e.ref||"",t.source=e.source,t.assistType=e.type,t.shareUserShareKey=decodeURIComponent(e.shareUserShareKey),t.shareKey=decodeURIComponent(e.shareKey),t.assistSource=e.assistSource||"",t.finderUserName=e.finderUserName||"",t.videoFeedId=decodeURIComponent(e.videoFeedId||""),t.videoBackgroundImageUrl=decodeURIComponent(e.backgroundImageUrl||""),t.guideImgUrl=decodeURIComponent(e.guideImgUrl||""),6==e.newUserFlag&&t.setData({userCouponFromType:15}),t.subOrderId&&t.setData({isSubOrder:!0}),t.openIdPromise=d.default.getOpenId().then((function(e){return wx.j("QGb"),t.OpenId=e,e||t.robTrace({code:C}),e})).catch((function(e){wx.j("Tjr"),t.robTrace({code:k,err:e})})),a.next=31,t.initHideJifenFlag();case 31:return(0,b.alertMetric)("ctrip_train_assist_exposure",{sceneType:t.data.sceneType,assistExposure:"1"}),t.subOrderId&&(t.initPromise=t.ShareGrab()),s.cwx.user.isLogin()&&s.cwx.user.checkLoginStatusFromServer(function(){var e=i(r().mark((function e(a){return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:wx.j("PeC"),a?t.setData({isLogin:!0}):s.cwx.user.logout((function(){wx.j("X17"),t.setData({isLogin:!1})}));case 2:case"end":return e.stop()}}),e)})));return function(t){return e.apply(this,arguments)}}()),(0,l.GetShareImgNew)().then((function(e){wx.j("kFq");var a=JSON.parse(e);t.shareImgs=a})).catch((function(e){wx.j("Exz"),console.log(e)})),t.setData({isIOS:d.default.isIOS(),isAndroid:d.default.isAndroid(),isIphoneX:d.default.isIphoneX(),hasCollected:h.TrainActStore.getAttr("HASCOLLECTED"),newFeatureFlag:1==e.newFeatureFlag}),1036!=s.cwx.scene&&1069!=s.cwx.scene||t.setData({fromApp:!0,launchAPPUrl:"ctrip://wireless/train_inquire?allianceid=263382&sid=1464973&utmSource=wxappRobshare&needguid=1&guidtype=qdhzxcxhc"}),console.log("TRN: 是否可以添加到小程序: "+t.data.canAddMiniapp),a.next=40,t.getAbTest();case 40:t.getSuperMemberInfo(),t.getBannerItemList(),t.getCollectConfig(),t.getActivityConfig(),t.getBottomBannerConfig(),t.getRuleConfig(),t.getBuList(),t.getHBUrlConfig(),t.getThemeOldConfig(),t.getReshareRuleList(),t.getMoreShareQconfig(),t.getToolbarAfterAssistQconfig(),t.getSuperPowerLotteryConfig(),t.getPreSaleDays().then(t.getQconfig),t.data.newFeatureFlag&&(t.getRobDescConfig(),t.getThemeNewConfig()),t.handleSubIds(["_eKHfuBUthFg4Eqtp9BERfz-V9YeJtxVKenuNMgdYPM"],[{id:"_eKHfuBUthFg4Eqtp9BERfz-V9YeJtxVKenuNMgdYPM"}],!0),d.default.ubtTrace("s_trn_c_trace_".concat(w.shared.pageIds.robshare.pageId),{exposureType:"pv",bizKey:"assistGrabVisitfrom",scene:"".concat(e.allianceid,"&").concat(e.sid)}),t.sendFuxiTraceLog("TCWIndependentAssist_exposure"),t.data.initAcceState&&(!t.data.alreadyAddQiwei&&t.data.addQiweiConfig.open&&"B"===t.data.addQiweiStreamAb&&t.data.isLogin&&"L"===t.data.sceneType?t.sendFuxiTraceLog("TCWIndependentAssist_clickaddqw_exposure"):t.sendFuxiTraceLog("TCWIndependentAssist_clickassist_exposure"));case 59:case"end":return a.stop()}}),a)})))()},onHide:function(){clearInterval(this.ticketTimer)},onShow:function(){var e=this;return i(r().mark((function t(){var a;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:console.log("shareOnShow",e.shareTriggered),"addQiweiAssist"!==e.data.showMask&&"addQiweiAfterAssistSuccess"!==e.data.showMask||e.setData({showMask:""}),e.shareTriggered=0,a=e,e.openIdPromise.then((function(){return wx.j("tTn"),e.data.getCouponAfterLogin&&(e.setData({getCouponAfterLogin:!1}),s.cwx.user.isLogin()&&e.getCoupon()),e.initPromise?e.initPromise.then(e.getAcceList).then(e.RecallPackageDetail).then(i(r().mark((function t(){var n,i,o,c,u,h,p;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(wx.j("ECM"),console.log("订单状态和用户是否可以助力状态",e.data.isAccelerating,e.data.acceState),n=e.data,i=n.isAccelerating,o=n.LightningLevel,c=n.acceState,u=n.isLogin,h=n.abtest,p=n.assistState,e.setData({initAcceState:!c&&i}),!s.cwx.user.isLogin()){t.next=18;break}g.newcustomerMixin.getNewCustomerRights(a,e.data.userCouponFromType).then(g.newcustomerMixin.checkCanReceiveNewCustomerRight).then((function(){return wx.j("LFp"),g.newcustomerMixin.receiveNewCustomerRight(e.data.userCouponFromType)})).then((function(t){wx.j("QwC"),e.setData({canReceiveNewUserRights:!0}),e.data.hideNewUserSwiper||e.sendFuxiTraceLog("TCWIndependentAssist_NewLostModule_exposure");var a=e.data.newCustomerRightInfo,n=a.AbValue;a.RightList;if(n&&"a"!=n||d.default.ubtTrace("s_trn_c_trace_10320655842",{exposureType:"normal",bizKey:"oldFixedNewcustExposure",version:n}),(!i||0!=c||e.data.loginBtnClick)&&null!=t&&t.IsReceiveSuccess){var r=(0,b.formatNewGuestPopData)(t);e.setData({newGuestReceivedPopData:r,showMask:"newGuestRightPop",canReceiveNewUserRights:!1}),d.default.ubtTrace("s_trn_c_trace_10320655842",{bizKey:"newCustmerRightPop",exposureType:"popup",version:n,scene:2}),e.ubtTrace("train_grab_noaccnewbie",!(i&&0==c&&u)),e.ubtTrace("train_grab_hpnewbieent",!(!e.data.newCustomerRightInfo||i&&0==c))}})).catch((function(t){wx.j("qbp"),e.data.loginBtnClick&&d.default.showToast("不符合新客领取条件","none"),console.log("报错",t)})).finally((function(){wx.j("Q7X");var t=e.data.newCustomerRightInfo||{},a=t.AbValue,n=t.RightList;null!=n&&n.length&&"a"!==a&&d.default.ubtTrace("s_trn_c_trace_10320655842",{exposureType:"normal",bizKey:"newFixedNewcustExposure",version:a}),!e.data.didShow&&o<5&&i&&0!==p&&!e.data.hasShareGuideShow&&!e.data.showMask&&0===e.data.hideShareInRobshare&&(e.setData({showMask:"shareGuide",hasShareGuideShow:!0}),e.ubtTrace("train_grab_noacccshare",!0),e.ubtTraceAdapter("s_trn_c_trace_10320655842",{exposureType:"popup",bizKey:"assistPopupExposure",status:1},!0),e.sendFuxiTraceLog("TCWIndependentAssist_TwiceShare_exposure")),e.setData({didShow:!0}),e.showNewOrLostRightsInfoAfterAssist()})),e.initSuscribeTicketStatus(),e.getReduceCouponInfo(),e.setData({isLogin:!0}),e.checkHasBindMobile().then(e.checkUserInfo),e.getCouponList();try{e.getNewCouponList(I)}catch(e){console.log("try catch",e)}return(0,l.ctripNewGuestStepPromise)({}).then((function(t){wx.j("E28"),1==t.RetCode&&e.setData({isCtripNew:t.IsCtripNewGuest})})),e.stuFlag&&x.default.methods.getStudentRightsInfo(1,a=e).then((function(){wx.j("iPY"),e.ubtTrace("train_grab_hpstudent",!(!e.data.studentCardInfo||e.data.isAccelerating&&0==e.data.acceState))})),t.next=16,e.bindUidOrderIdOnTrainAccountAssist();case 16:t.next=21;break;case 18:e.setData({isLogin:!1}),e.sendFuxiTraceLog("TCWIndependentAssist_NewLostModule_exposure"),g.newcustomerMixin.getNewCustomerRights(a,e.data.userCouponFromType).then((function(){wx.j("7DJ");var t=e.data.newCustomerRightInfo,a=t.AbValue,n=t.RightList;i&&0==c||(e.setData({showMask:"newCustmerRightUnPop"}),d.default.ubtTrace("s_trn_c_trace_10320655842",{bizKey:"awaitTakePopupExposure",exposureType:"popup",version:a,scene:2})),d.default.ubtTrace("s_trn_c_trace_10320655842",{exposureType:"normal",bizKey:"oldFixedNewcustExposure",version:a}),null!=n&&n.length&&"a"!==a&&d.default.ubtTrace("s_trn_c_trace_10320655842",{exposureType:"normal",bizKey:"newFixedNewcustExposure",version:a}),e.ubtTrace("train_grab_noaccnewbie",!(i&&0==c&&u)),e.ubtTrace("train_grab_hpnewbieent",!(!e.data.newCustomerRightInfo||i&&0==c))}));case 21:"B"==(null==h?void 0:h.cashbackAbTest)&&e.getCashBackCouponList(D),e.ubtTraceAdapter("s_trn_c_trace_10320655842",{exposureType:"normal",bizKey:"pageviewExposure",zhuliStatus:i||2!=c?1:0,zhuliLevel:o,loginStatus:s.cwx.user.isLogin()?1:0,zhuliCase:e.getBoostedStatus()?1:0,orderid:e.orderNumber,version:e.data.assistAbVersion,pageStyle:"b",visitSource:{gongzhonghao_zhuban:1,masterUidTwice:3,alreadyAddEnterpriseTwice:4,pageShowMaxTimesTwice:5,alreadyAddEnterprise:6,pageShowMaxTimes:8}[e.source]}),!e.data.newFeatureFlag&&e.data.isAccelerating&&0!==e.data.acceState&&d.default.ubtTrace("s_trn_c_trace_10320655842",{bizKey:"inviteFriendAssistExposure",exposureType:"normal"}),"K"===e.data.sceneType&&e.data.showLikeVideoModal&&(e.data.isAccelerating&&0==e.data.acceState&&e.data.sceneTypeIsShow&&!e.data.fromLogin||!s.cwx.user.isLogin())&&(e.setData({showMask:"showLikeVideoModal"}),e.sendFuxiTraceLog("grabShareWXPage_vedioAssistPop_exposure",{PageId:e.pageId}),(0,b.alertMetric)("ctrip_train_duliban_assist_shipinhao_modal",{showShipinhaoAssistModal:"1"}));case 25:case"end":return t.stop()}}),t)})))):e.getAcceList().then(e.RecallPackageDetail).then(i(r().mark((function t(){var n,i,o,c,u,h,p;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(wx.j("uiy"),console.log("订单状态和用户是否可以助力状态",e.data.isAccelerating,e.data.acceState),n=e.data,i=n.isAccelerating,o=n.LightningLevel,c=n.acceState,u=n.isLogin,h=n.abtest,p=n.assistState,e.setData({initAcceState:!c&&i}),!s.cwx.user.isLogin()){t.next=18;break}g.newcustomerMixin.getNewCustomerRights(a,e.data.userCouponFromType).then(g.newcustomerMixin.checkCanReceiveNewCustomerRight).then((function(){return wx.j("SUz"),g.newcustomerMixin.receiveNewCustomerRight(e.data.userCouponFromType)})).then((function(t){wx.j("v4F"),e.setData({canReceiveNewUserRights:!0}),e.data.hideNewUserSwiper||e.sendFuxiTraceLog("TCWIndependentAssist_NewLostModule_exposure");var a=e.data.newCustomerRightInfo||{},n=a.AbValue;a.RightList;if(n&&"a"!=n||d.default.ubtTrace("s_trn_c_trace_10320655842",{exposureType:"normal",bizKey:"oldFixedNewcustExposure",version:n}),(!i||0!=c||e.data.loginBtnClick)&&null!=t&&t.IsReceiveSuccess){var r=(0,b.formatNewGuestPopData)(t);e.setData({newGuestReceivedPopData:r,showMask:"newGuestRightPop",canReceiveNewUserRights:!1}),d.default.ubtTrace("s_trn_c_trace_10320655842",{bizKey:"newCustmerRightPop",exposureType:"popup",version:n,scene:2}),e.ubtTrace("train_grab_noaccnewbie",!(i&&0==c&&u)),e.ubtTrace("train_grab_hpnewbieent",!(!e.data.newCustomerRightInfo||i&&0==c))}})).catch((function(t){wx.j("T8d"),e.data.loginBtnClick&&d.default.showToast("不符合新客领取条件","none"),console.log("报错",t)})).finally((function(){wx.j("Mvz");var t=e.data.newCustomerRightInfo||{},a=t.AbValue,n=t.RightList;null!=n&&n.length&&"a"!==a&&d.default.ubtTrace("s_trn_c_trace_10320655842",{exposureType:"normal",bizKey:"newFixedNewcustExposure",version:a}),!e.data.didShow&&o<5&&i&&0!==p&&!e.data.hasShareGuideShow&&!e.data.showMask&&0===e.data.hideShareInRobshare&&(e.setData({showMask:"shareGuide",hasShareGuideShow:!0}),e.ubtTrace("train_grab_noacccshare",!0),e.ubtTraceAdapter("s_trn_c_trace_10320655842",{exposureType:"popup",bizKey:"assistPopupExposure",status:1},!0),e.sendFuxiTraceLog("TCWIndependentAssist_TwiceShare_exposure")),e.setData({didShow:!0}),e.showNewOrLostRightsInfoAfterAssist()})),e.initSuscribeTicketStatus(),e.getReduceCouponInfo(),e.setData({isLogin:!0}),e.checkHasBindMobile().then(e.checkUserInfo),e.getCouponList();try{e.getNewCouponList(I)}catch(e){console.log("try catch",e)}return(0,l.ctripNewGuestStepPromise)({}).then((function(t){wx.j("H06"),1==t.RetCode&&e.setData({isCtripNew:t.IsCtripNewGuest})})),e.stuFlag&&x.default.methods.getStudentRightsInfo(1,a=e).then((function(){wx.j("A2n"),e.ubtTrace("train_grab_hpstudent",!(!e.data.studentCardInfo||e.data.isAccelerating&&0==e.data.acceState))})),t.next=16,e.bindUidOrderIdOnTrainAccountAssist();case 16:t.next=21;break;case 18:e.setData({isLogin:!1}),e.sendFuxiTraceLog("TCWIndependentAssist_NewLostModule_exposure"),g.newcustomerMixin.getNewCustomerRights(a,e.data.userCouponFromType).then((function(){wx.j("ADc");var t=e.data.newCustomerRightInfo,a=t.AbValue,n=t.RightList;i&&0==c||(e.setData({showMask:"newCustmerRightUnPop"}),d.default.ubtTrace("s_trn_c_trace_10320655842",{bizKey:"awaitTakePopupExposure",exposureType:"popup",version:a,scene:2})),d.default.ubtTrace("s_trn_c_trace_10320655842",{exposureType:"normal",bizKey:"oldFixedNewcustExposure",version:a}),null!=n&&n.length&&"a"!==a&&d.default.ubtTrace("s_trn_c_trace_10320655842",{exposureType:"normal",bizKey:"newFixedNewcustExposure",version:a}),e.ubtTrace("train_grab_noaccnewbie",!(i&&0==c&&u)),e.ubtTrace("train_grab_hpnewbieent",!(!e.data.newCustomerRightInfo||i&&0==c))}));case 21:"B"==(null==h?void 0:h.cashbackAbTest)&&e.getCashBackCouponList(D),e.ubtTraceAdapter("s_trn_c_trace_10320655842",{exposureType:"normal",bizKey:"pageviewExposure",zhuliStatus:i||2!=c?1:0,zhuliLevel:o,loginStatus:s.cwx.user.isLogin()?1:0,zhuliCase:e.getBoostedStatus()?1:0,orderid:e.orderNumber,version:e.data.assistAbVersion,pageStyle:"b",visitSource:{gongzhonghao_zhuban:1,masterUidTwice:3,alreadyAddEnterpriseTwice:4,pageShowMaxTimesTwice:5,alreadyAddEnterprise:6,pageShowMaxTimes:8}[e.source]}),!e.data.newFeatureFlag&&e.data.isAccelerating&&0!==e.data.acceState&&d.default.ubtTrace("s_trn_c_trace_10320655842",{bizKey:"inviteFriendAssistExposure",exposureType:"normal"}),"K"===e.data.sceneType&&e.data.showLikeVideoModal&&(e.data.isAccelerating&&0==e.data.acceState&&e.data.sceneTypeIsShow&&!e.data.fromLogin||!s.cwx.user.isLogin())&&(e.setData({showMask:"showLikeVideoModal"}),e.sendFuxiTraceLog("grabShareWXPage_vedioAssistPop_exposure",{PageId:e.pageId}));case 25:case"end":return t.stop()}}),t)}))))})),e.shareCb(),e.getTrainSuperPowerUnlockInfoFunc();case 7:case"end":return t.stop()}}),t)})))()},onUnload:function(){clearTimeout(this.timeoutId),clearInterval(this.ticketTimer),clearInterval(this.calendarTimer)},goIndexToGetShipinhaoAward:function(){wx.j("JPi"),s.cwx.reLaunch({url:"/pages/trainAuto/index/index?source=wecom_apphome1&channel=shipinhao"})},getQconfigCalendar:function(){var e=this;return i(r().mark((function t(){var a,n,i;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.j("8UN"),t.next=3,(0,l.getConfigByKeysPromise)({keys:["2025-mini-duli-spring-calendar-entrance"]});case 3:if(1===(null==(n=t.sent)?void 0:n.resultCode)){t.next=6;break}throw n.resultMessage;case 6:i=null==n||null===(a=n.configs[0])||void 0===a?void 0:a.data,e.setData({calendarConfig:i}),e.getCalendarDate(i);case 9:case"end":return t.stop()}}),t)})))()},getCalendarDate:function(e){wx.j("SZT");var t=new Date,a=new Date((null==e?void 0:e.saleDate)||"2025-01-14"),n=new Date(t.getTime()+12096e5);if(t>new Date((null==e?void 0:e.tagShowDate)||"2025-01-29")&&this.setData({showHolidayTag:!1}),this.setData({buyDate:{month:n.getMonth()+1<10?"0"+(n.getMonth()+1):n.getMonth()+1,day:n.getDate()<10?"0"+n.getDate():n.getDate()}}),t<a){var r=Math.abs(a.getTime()-t.getTime()),i=Math.ceil(r/864e5);this.setData({daysDiff:i})}else{var s=Math.abs(a.getTime()-t.getTime()),o=Math.floor(s/864e5);this.setData({daysDiff:o}),this.setData({sellFlag:!0})}var c=new Date(null==e?void 0:e.timePoint[0]),u=new Date(null==e?void 0:e.timePoint[1]),d=new Date(null==e?void 0:e.timePoint[2]);if(t<c)this.setData({calendarTitle1:null==e?void 0:e.calendarTitle1[0]}),this.setData({calendarTitle3:null==e?void 0:e.calendarTitle3[0]});else if(t<=u)this.setData({calendarTitle1:null==e?void 0:e.calendarTitle1[1]}),this.setData({calendarTitle2:null==e?void 0:e.calendarTitle2}),this.setData({calendarTitle3:null==e?void 0:e.calendarTitle3[1]}),this.setData({countdownFlag:!0});else if(t<d){var l=t.getTime()-u.getTime(),h=Math.ceil(l/864e5);this.setData({calendarTitle1:null==e?void 0:e.calendarTitle1[h]}),this.setData({calendarTitle2:null==e?void 0:e.calendarTitle2}),this.setData({calendarTitle3:null==e?void 0:e.calendarTitle3[2]})}else this.setData({calendarTitle1:null==e?void 0:e.calendarTitle1[10]}),this.setData({calendarTitle2:null==e?void 0:e.calendarTitle2}),this.setData({calendarTitle3:null==e?void 0:e.calendarTitle3[3]})},getShipinhaoBannerConfig:function(){var e=this;return i(r().mark((function t(){var a,n,i;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.j("5pq"),t.next=3,(0,l.getConfigByKeysPromise)({keys:["mini-app-shipinhao-banner-config"]});case 3:if(1===(null==(n=t.sent)?void 0:n.resultCode)){t.next=6;break}throw n.resultMessage;case 6:i=null==n||null===(a=n.configs[0])||void 0===a?void 0:a.data,e.setData({shipinhaoBannerConfig:i});case 8:case"end":return t.stop()}}),t)})))()},getAddQiweiConfig:function(){var e=this;return i(r().mark((function t(){var a,n,i;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.j("qB2"),t.next=3,(0,l.getConfigByKeysPromise)({keys:["mini-app-enterprise-wechat-config"]});case 3:if(1===(null==(n=t.sent)?void 0:n.resultCode)){t.next=6;break}throw n.resultMessage;case 6:i=null==n||null===(a=n.configs[0])||void 0===a?void 0:a.data,e.setData({addQiweiConfig:i}),s.cwx.user.isLogin()&&e.getIsAlreadyAddQiwei(i);case 9:case"end":return t.stop()}}),t)})))()},getIsAlreadyAddQiwei:function(e){var t=this;return i(r().mark((function a(){var n;return r().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(wx.j("Jfs"),d.default.showLoading(),e.open){a.next=6;break}return d.default.hideLoading(),t.setData({alreadyAddQiwei:!0}),a.abrupt("return");case 6:return a.prev=6,a.next=9,(0,l.qyUserWithWechatFriend)({});case 9:if(1!==(n=a.sent).RetCode||n.IsAddReady){a.next=16;break}return t.setData({alreadyAddQiwei:!1}),a.next=14,t.generateQiweiQRcode();case 14:a.next=17;break;case 16:t.setData({alreadyAddQiwei:!0});case 17:d.default.hideLoading(),a.next=25;break;case 20:throw a.prev=20,a.t0=a.catch(6),d.default.hideLoading(),d.default.showToast("网络开小差，请稍后再试","none"),err;case 25:case"end":return a.stop()}}),a,null,[[6,20]])})))()},generateQiweiQRcode:function(){var e=this;return i(r().mark((function t(){var a,n;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.j("AxS"),a={entryId:e.data.addQiweiConfig.entryId,unionId:s.cwx.cwx_mkt.unionid},t.next=4,d.default.promisifyModel(c.qyGetGroupEntryQrCodeWithUidModel)(a);case 4:0===(n=t.sent).errcode&&(e.setData({qiweiQRCode:n.groupEntryActiveQrCode,showQiweiQRCode:!1}),setTimeout((function(){wx.j("AZK"),e.setData({showQiweiQRCode:!0})})));case 6:case"end":return t.stop()}}),t)})))()},onClickCalendarBtn:function(){var e=this;return i(r().mark((function t(){var a;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:wx.j("1uC"),d.default.ubtFuxiTrace("TCWFrontPage_CalendarEntrance_click",{PageId:e.pageId}),"https://m.ctrip.com/webapp/train/yun/ctrip-calendar?isHideNavBar=YES&source=xcxsy&needSocket=act_train&socketObserverKey=add_phone_calendar&mp=1",a="/pages/trainActivity/twebview/index?url=".concat(encodeURIComponent("https://m.ctrip.com/webapp/train/yun/ctrip-calendar?isHideNavBar=YES&source=xcxsy&needSocket=act_train&socketObserverKey=add_phone_calendar&mp=1")),e.navigateTo({url:a});case 5:case"end":return t.stop()}}),t)})))()},initSuscribeTicketStatus:function(){var e=this;return i(r().mark((function t(){var a,i,s,o,c,u,d,h,p,g;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(wx.j("dBx"),w.shared.isCtripApp){t.next=3;break}return t.abrupt("return");case 3:return i=e.data.initAcceState?6:10,t.next=6,(0,l.ConfigInfoPromise)({ConfigKey:"train_wx_subscribeticket"});case 6:return s=t.sent,o=[{id:"_eKHfuBUthFg4Eqtp9BERfz-V9YeJtxVKenuNMgdYPM",FromType:2,ActivityCode:"CtripBuyTicketForBISend"},{id:"F3HaACHAEbOpFkpTQIr65zjhjlCX3hY4IMqPLePVIpY",FromType:6,ActivityCode:"DueReminder"},{id:"DhLBZPFtgtvI3UxDslMDKqOczWUUW2m_euc2ujHV0S4",FromType:3,ActivityCode:"CtripLineStatusAlert"},{id:"VpOfhossUQuSqtd9nISbYtxvVsM3z-45ZgFF3PU0a9Q",FromType:i,ActivityCode:"ReceiveBonus"}],t.next=10,f.subscribeMixin.checkSubscribeStatus(o);case 10:null!=(c=t.sent)&&c.length&&(u=n(c,4),d=u[0],h=u[1],p=u[2],g=u[3],e.setData({hasSubscribedTicket:d.status,hasSubscribedRouteNotify:p.status,hasSubscribedBonus:g.status,hasSubscribedExpire:h.status})),e.setData({subscribeTicketToggle:1==(null==s||null===(a=s.ConfigInfo)||void 0===a?void 0:a.Content)});case 13:case"end":return t.stop()}}),t)})))()},getAbTest:function(){var e=this;wx.j("3zH");return Promise.all([{key:"181022_tra_back",name:"launchAppAbTest"},{key:"190408_tra_jszh",name:"acceAbTest"},{key:"200818_TRN_JSXFX",name:"cashbackAbTest"},{key:"220127_TRN_sub",name:"subscribeAb"},{key:"220322_TRN_yhq",name:"productAb"},{key:"220322_TRN_QPZL",name:"assistTest"},{key:"220601_TRN_act",name:"travelTaskAb"},{key:"230418_TRN_renwu",name:"taskComponentAb"},{key:"230824_TRN_bag",name:"newBagAfterAssistAb"}].map((function(e){return n=(t=e).key,r=t.name,new Promise((function(e){wx.j("7b8"),s.cwx.ABTestingManager.valueForKeyAsync(n,(function(t){return e(a({},r,t))}))}));var t,n,r}))).then((function(a){wx.j("4Gb");var n=a.reduce((function(e,a){return t(t({},e),a)}),{});e.setData({abtest:n}),console.log("异步获取 ab 实验组",n)}))},getAccePkgList:function(e){var t=this;return i(r().mark((function a(){var n,i,s;return r().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return wx.j("jMd"),n={ChannelName:"WX",HelpNumber:e,GrabSpeedTest:t.data.speedTaskAbVersion},a.next=4,d.default.promisifyModel(c.GetAcceleratePackageListInfoModel)(n);case 4:if(i=a.sent,a.prev=5,i&&i.AccePackageTable){a.next=9;break}return d.default.showModal({m:"领取失败，请重试"}),a.abrupt("return");case 9:(s=[]).push(i.AccePackageTable.PackageTable_A),s.push(i.AccePackageTable.PackageTable_B),s.push(i.AccePackageTable.PackageTable_C),s.push(i.AccePackageTable.PackageTable_F),s.push(i.AccePackageTable.PackageTable_E),s.push(i.AccePackageTable.PackageTable_D),t.setData({accePackages:s}),a.next=24;break;case 19:a.prev=19,a.t0=a.catch(5),d.default.showToast("出错了..即将自动跳转","none"),t.robTrace({code:A,err:a.t0}),setTimeout(d.default.goToHomepage,2500);case 24:case"end":return a.stop()}}),a,null,[[5,19]])})))()},launchAppError:function(e){wx.j("5IE"),console.log(e.detail.errMsg),this.setData({fromApp:!1})},getAcceList:function(e){var t=this;wx.j("edP"),this.data.showLoading,this.data.newFeatureFlag&&(this.getNewRobLevelDetail(),this.getNewRobFriendList());var a=d.default.getDeferred(),n={OrderNumber:this.orderNumber,ChangeOrderNumber:this.subOrderId,OpenId:this.getOpenId(),IsAlternativeChannel:this.data.newFeatureFlag};return(0,l.RobTicketShareInfoModel)(n,function(){var e=i(r().mark((function e(n){var i,o,c,u,h,p,g,f,w,b,x,m,v,T,C,k,A,y,_,I,D,j,P,L,M;return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(wx.j("bMe"),t.setData({showLoading:!1}),d.default.isAuthValid(n)){e.next=5;break}return s.cwx.user.login({callback:function(e){wx.j("EBB"),e.ReturnCode}}),e.abrupt("return",!1);case 5:if(0==n.RetCode){o=(null==n?void 0:n.SharedInfo)||[],c=0,o.forEach((function(e){wx.j("y2P"),c+=e.FlowPacket})),u=null==o||null===(i=o.find((function(e){return e.IsSelf})))||void 0===i?void 0:i.PassagePhotoUrl,h="",p=null;try{g=n.SpeedLevelDesc,h=n.SpeedLevelDesc.replace(/<font[\s]+color=([^>]*)>([^<]*)<\/font>/gi,t.data.canRichText?"<span style='color:$1;'>$2</span>":"$2"),t.data.canRichText&&/<font[\s]+color=([^>]*)>([^<]*)<\/font>/gi.exec(g)&&((p={}).colorOfNextLevel=/<font[\s]+color=([^>]*)>([^<]*)<\/font>/gi.exec(g)[1],p.colorTextOfNextLevel=/<font[\s]+color=([^>]*)>([^<]*)<\/font>/gi.exec(g)[2],p.prevTextOfNextLevel=g.split(g.match(/<font[\s]+color=([^>]*)>([^<]*)<\/font>/gi))[0].trim(),p.nextTextOfNextLevel=g.split(g.match(/<font[\s]+color=([^>]*)>([^<]*)<\/font>/gi))[1].trim())}catch(e){console.log(e)}f=n.ArriveStation,w=void 0===f?"":f,b=n.TrainNum,x=void 0===b?"":b,m=n.GrabTicketStatus,v=n.SpeedLevelName,T=n.LightningLevel,C=n.UpPacketNum,k=void 0===C?0:C,A=n.DepartureStation,y=void 0===A?"":A,_=n.IsStudentTicket,I=void 0!==_&&_,D=n.OrderUserIsSuperMember,j=n.UnableSpeedReason,P=n.IsSelf,L=n.TaskAbVersion,t.setData({speedTaskAbVersion:(null==L?void 0:L.toUpperCase())||"A",IsSelf:P,selfAvatar:u,totalBag:c,friendList:o.slice(0,4),acceState:n.IsShared||0,assistState:n.AssistState||0,isAssistLimit:n.IsLimit||!1,ArriveStation:w,TrainNum:x,GrabTicketStatus:m,SpeedLevelName:v,LightningLevel:T,isAccelerating:"正在抢票"===m,acceSuccess:"抢票成功"===m,acceOver:"已取消抢票"===m,accePeopleCountLimted:"抢票人数达到上限"===m,UpPacketNum:k,nextLevel:h,skylineNextLevel:p,DepartureStation:y,IsStudentTicket:I,isChangeOrderFlag:!!t.subOrderId,UnableSpeedReason:j,OrderUserIsSuperMember:D&&!t.data.newFeatureFlag}),t.data.IsSelf?(console.log("orderNumber-self",t.orderNumber),t.setData({moreAssistTaskCompid:"224012",moreAssistTaskTempid:"task_trn_wechat_qp_1",moreAssistTaskChannel:"7E4OJFW60Z",orderData:{secondId:t.orderNumber,secondType:1}})):(console.log("orderNumber-noself",t.orderNumber),t.setData({moreAssistTaskCompid:"223995",moreAssistTaskTempid:"task_trn_wechat_qp_b",moreAssistTaskChannel:"7E4OJFW60Z",orderData:{secondId:t.orderNumber,secondType:1}})),t.friendHelpEntrance(),t.ubtTrace("train_grabacc_maxspeed",5==t.data.LightningLevel),t.ubtTrace("train_grabacc_grabend",t.data.acceSuccess),t.ubtTrace("train_grabacc_cantacc",!(t.data.isAccelerating&&0==t.data.acceState)),setTimeout((function(){var e,a;wx.j("849"),s.cwx.user.isLogin()&&(!t.data.isAccelerating||0!=t.data.acceState)&&t.data.toolbarAfterAssist.isToolsShow&&null!==(e=t.data.toolbarAfterAssist)&&void 0!==e&&null!==(a=e.toolsConfig)&&void 0!==a&&a.length&&d.default.ubtFuxiTrace("GCWAssistMainPage_ToolModule_exposure",{PageId:t.pageId})}),2e3),a.resolve()}else 1==n.RetCode?(t.retryTimes>1?(t.acceImm=!1,d.default.showToast("出错了..即将自动跳转","none"),t.setData({acceState:-1}),setTimeout(d.default.goToHomepage,2500)):(t.retryTimes?t.retryTimes++:t.retryTimes=1,M={OrderNumber:t.orderNumber,ChangeOrderNumber:t.subOrderId},(0,l.ShareGrabModel)(M,(function(){}),(function(e){wx.j("48K"),t.robTrace({code:S,err:e})}),(function(){wx.j("nUc"),setTimeout((function(){wx.j("cFk"),t.getAcceList()}),1e3)}))),a.reject()):(t.acceImm=!1,d.default.showToast("出错了..即将自动跳转","none"),t.setData({acceState:-1}),setTimeout(d.default.goToHomepage,2500),a.reject());case 6:case"end":return e.stop()}}),e)})));return function(t){return e.apply(this,arguments)}}(),(function(e){wx.j("wUk"),t.setData({showLoading:!1}),t.acceImm=!1,t.robTrace({code:y,err:e}),a.reject()}),(function(){})),a.promise},getNewRobLevelDetail:function(){var e=this;wx.j("O3b");var t={subordernumber:this.subOrderId,ordernumber:this.orderNumber,channel:"ctripwx"};(0,c.TrainGetGrabNewAccelerateInfoModel)(t,(function(t){if(wx.j("hBc"),1==t.retCode){var a=t.wxDiscountTag,n=t.wxDiscountDesc,r=t.trainRangeList,i=void 0===r?[]:r,s=t.currentLevel,o=void 0===s?0:s,c=t.acceleratePackageText;i.forEach((function(e){wx.j("znD"),e.Current=e.level==o})),e.setData({wxDiscountTag:a,wxDiscountDesc:n,trainRangeList:i,currentLevel:o,acceleratePackageText:c})}else d.default.showModal({m:"系统错误"})}))},getNewRobFriendList:function(){var e=this;wx.j("jet");var t={subordernumber:this.subOrderId,ordernumber:this.orderNumber,channel:"ctripwx"};(0,c.TrainGetGrabNewAccelerateFriendListModel)(t,(function(t){if(wx.j("QSl"),1==t.retCode){var a=t.assistedFriendsList,n=void 0===a?[]:a;e.setData({assistedFriendsList:n.slice(0,4)})}else d.default.showModal({m:"系统错误"})}))},buyTicketSubmit:function(e){wx.j("r3o"),d.default.ubtTrace("c_trn_c_10320655842",{bizKey:"toBuyTicket"}),this.sendFuxiTraceLog("TCWIndependentAssist_BuyButton_click"),(0,l.saveUserFormID)(e.detail.formId),this.buyTicket()},buyTicket:function(){wx.j("Bds"),this.toHomePage()},toHomePage:function(){if(wx.j("KJv"),w.shared.isTrainApp)s.cwx.reLaunch({url:"/pages/trainAuto/index/index?allianceid=263382&sid=712744&savetohome=1"});else{this.navigateTo({url:"/pages/train/index/index?allianceid=263382&sid=712744&savetohome=1"})}},onClickReceiveGifts:function(){wx.j("9ox");var e,t,a=this.data.couponListWillCashBack,n=a&&a.length;(this.setData({newCustomerRightInfo:null}),w.shared.isTrainApp)?s.cwx.reLaunch({url:n?"/pages/trainAuto/index/index?subType=".concat(this.data.couponListWillCashBack[0].SubType,"&activityCode=").concat(D,"&cashamount=").concat(null===(e=this.data.couponListWillCashBack[0])||void 0===e?void 0:e.Price):"/pages/trainAuto/index/index?OrderSource=TRA_GrabBoost_Guide_NewGuest_CreateOrder"}):this.navigateTo({url:n?"../index/index?subType=".concat(this.data.couponListWillCashBack[0].SubType,"&activityCode=").concat(D,"&cashamount=").concat(null===(t=this.data.couponListWillCashBack[0])||void 0===t?void 0:t.Price):"../index/index?OrderSource=TRA_GrabBoost_Guide_NewGuest_CreateOrder"})},receiveCombineGifts:function(e){wx.j("uiW");var t,a,n,r,i=(e.currentTarget&&e.currentTarget.dataset).issend;(this.setData({newCustomerRightInfo:null}),w.shared.isTrainApp)?s.cwx.reLaunch({url:i?"/pages/trainAuto/index/index":"/pages/trainAuto/index/index?subType=".concat(null===(t=this.data.couponListWillCashBack[0])||void 0===t?void 0:t.SubType,"&activityCode=").concat(D,"&cashamount=").concat(null===(a=this.data.couponListWillCashBack[0])||void 0===a?void 0:a.Price)}):this.navigateTo({url:i?"../index/index?":"../index/index?subType=".concat(null===(n=this.data.couponListWillCashBack[0])||void 0===n?void 0:n.SubType,"&activityCode=").concat(D,"&cashamount=").concat(null===(r=this.data.couponListWillCashBack[0])||void 0===r?void 0:r.Price)})},getCoupon:function(){var e=this;wx.j("6OT");var t=this,a=function(){wx.j("gVa"),t.setData({getCouponAfterLogin:!0}),s.cwx.user.login({callback:function(){}})};if(s.cwx.user.isLogin()){var n={partner:"Ctrip.Train",mobile:"",formId:w.shared.isCtripApp&&this.acceFormId||"",activityCode:this.data.isGetDouble?2007:2006},r=function(){wx.j("4aa"),t.setData({showMask:"get-fail"})};d.default.showLoading(),h.TrainActStore.getAttr(!h.TrainActStore.setAttr("YOUGETCOUPON",!0))||(0,c.AcquireActivityCouponModel)(n,(function(t){if(wx.j("vh6"),!d.default.isAuthValid(t))return s.cwx.user.logout((function(){wx.j("rvE"),console.log("TRN get coupon auth invalid, logout")})),void a();1==t.resultCode?(d.default.showToast("领取成功"),h.TrainActStore.setAttr("YOUGETCOUPON",!0),e.getAcceList()):400==t.resultCode||406==t.resultCode?(h.TrainActStore.setAttr("YOUGETCOUPON",!0),d.default.showToast("您已领取过抢票券")):r()}),(function(t){wx.j("90x"),r(),e.robTrace({code:T,err:t})}),(function(){}))}else a()},onShareAppMessage:function(e){var t,a,n,r,i,s,o,c,u=this.data.ArriveStation,l=this.data,h=l.sceneType,p=l.ctripAppShareAssistConfigData,g=!1;e&&"button"===e.from&&(g=e.target.dataset.type);if(e&&"button"===e.from){var f=e.target.dataset.share;if("more"===f&&d.default.shareTrace({c:2,msg:"help share"}),"double"==f&&(this.shareFlag=!0),"superpower"==f){var x="https://m.ctrip.com/webapp/train/activity/ctrip-train-super-power/lottery?shareKey=".concat(this.data.superPowerInfo.shareKey,"&powerType=").concat(this.data.superPowerInfo.powerType,"&titleBgColor=99D3FF&titleColor=ffffff");return{bu:"train",title:"分享给你购票超能力小知识",path:'pages/train/shareWebView/shareWebView?data={"url":"'.concat(encodeURIComponent(x),'","hideShare":true}'),imageUrl:"https://images3.c-ctrip.com/train/2022/app/8.59/zhuliucheng/chaonengliplus/img-ckmj-new.png"}}}3===(null===(t=this.data.reshareInfo)||void 0===t?void 0:t.Type)&&(n=null===(s=this.data.reshareInfo)||void 0===s?void 0:s.Type,r=encodeURIComponent(null===(o=this.data.reshareInfo)||void 0===o?void 0:o.ShareKey),i=encodeURIComponent(null===(c=this.data.reshareInfo)||void 0===c?void 0:c.ShareUserShareKey));var m=this.finderUserName,v=this.videoFeedId,T=this.videoBackgroundImageUrl,C=this.guideImgUrl,k=this.orderNumber,A=this.subOrderId,S=this.assistSource,y=w.shared.isTrainApp?"F"===h||"G"===h||"H"===h||"L"===h:"A"===h||"B"===h||"C"===h;return(0,b.alertMetric)("ctrip_train_assist_share_button_click",{sceneType:h,shareButtonClick:"1"}),d.default.getRobShareObj({ArriveStation:u,oid:k,subOrderId:A,avatar:encodeURIComponent(this.avatarUrl||""),shareImgs:this.shareImgs,aid:g?y?"4534902":"263382":"3825094",sid:g?y?"61585497":"1367549":"21793907",newFeatureFlag:Number(this.data.newFeatureFlag),filterType:"time",stuFlag:Number(this.stuFlag),sharePath:"shipinhao"===S?"/pages/trainActivity/videoNumMidPage/index?type=1&needBind=1":this.data.closeEnterpriseMoreShare?"/pages/train/robshare/skyline":"/pages/trainActivity/robshareMidPage/index",ref:1,type:n,shareKey:r,shareUserShareKey:i,webviewUrl:"",assistSource:S,finderUserName:m,videoFeedId:v,videoBackgroundImageUrl:T,guideImgUrl:C,shareCardImgUrl:null===(a=p[h])||void 0===a?void 0:a.imageUrl})},shareCb:function(){wx.j("Ksn"),this.shareFlag&&(this.shareFlag=!1,this.recieveNewCoupon())},calculateAcceleratePkg:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.acceFormId;wx.j("8zK");var t=w.shared.isCtripApp?this.ref?"mini_ref_zhuban":"mini_zhuban":"L"===this.data.sceneType?this.ref?"mini_wechat_ref_duliban":"mini_wechat_duliban":"K"===this.data.sceneType?this.ref?"mini_shipinhao_like_ref_duliban":"mini_shipinhao_like_duliban":"F"===this.data.sceneType?this.ref?"mini_shipinhao_ref_duliban":"mini_shipinhao_duliban":this.ref?"mini_ref_duliban":"mini_duliban";this.source&&(t=["masterUidTwice","alreadyAddEnterpriseTwice","pageShowMaxTimesTwice"].includes(this.source)?w.shared.isCtripApp?"mini_ref_zhuban":"L"===this.data.sceneType?"mini_wechat_ref_duliban":"K"===this.data.sceneType?"mini_shipinhao_like_ref_duliban":"F"===this.data.sceneType?"mini_shipinhao_ref_duliban":"mini_ref_duliban":this.source);var a={ChannelName:"WX",OrderNum:this.orderNumber,ChangeOrderNumber:this.subOrderId,PassageName:this.data.userInfo?this.data.userInfo.nickName:"",PassagePhotoUrl:this.data.userInfo?this.data.userInfo.avatarUrl:"",UserId:this.getOpenId(),MobilePhone:this.data.userBindedPhoneNumber,MobileToken:this.data.mobileToken,FormId:w.shared.isCtripApp&&e||"",VersionFlag:1,IsRocketPack:this.data.newFeatureFlag,source:t};return d.default.promisifyModel(l.CalculateAcceleratePackageModel)(a)},acceWithNoLottery:function(){var e=arguments,t=this;return i(r().mark((function a(){var n,o,u,l;return r().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(n=e.length>0&&void 0!==e[0]?e[0]:t.acceFormId,wx.j("4bn"),d.default.showLoading(),o=t.data,o.sceneType,o.sceneTypeIsShow,u=o.isAccelerating,l=o.acceState,!(2==t.assistType||3==t.assistType&&t.shareUserShareKey&&t.shareUserShareKey)){a.next=7;break}return a.next=7,t.friendHelp(+t.assistType);case 7:t.calculateAcceleratePkg(n).then(function(){var e=i(r().mark((function e(a){var n;return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:wx.j("Avc");try{(0,c.bindUidAndUnionidModel)({Unionid:s.cwx.cwx_mkt.unionid},(function(e){wx.j("7hE"),console.log("bindinfo",e)}))}catch(e){console.log("binderr",e)}return e.next=4,t.getAccePkgList(a.GrabAccelNumber);case 4:if(d.default.hideLoading(),1==a.ResultCode?s.cwx.sendUbtByPage.ubtMetric({name:"237218",value:1,tag:{status:"success"}}):s.cwx.sendUbtByPage.ubtMetric({name:"237218",value:1,tag:{status:"failure"}}),1!=a.ResultCode){e.next=42;break}e.t0=a.Table_Num,e.next="A"===e.t0||"a"===e.t0?10:"B"===e.t0||"b"===e.t0?12:"C"===e.t0||"c"===e.t0?14:"D"===e.t0||"d"===e.t0?16:"E"===e.t0||"e"===e.t0?18:"F"===e.t0||"f"===e.t0?20:22;break;case 10:return n=0,e.abrupt("break",24);case 12:return n=1,e.abrupt("break",24);case 14:return n=2,e.abrupt("break",24);case 16:return n=5,e.abrupt("break",24);case 18:return n=4,e.abrupt("break",24);case 20:return n=3,e.abrupt("break",24);case 22:return n=-1,e.abrupt("break",24);case 24:if(-1!==n){e.next=29;break}return d.default.showModal({m:"助力失败，请重试"}),t.getAcceList(),t.assistResultMetric("failure","助力包列表获取出错"),e.abrupt("return");case 29:t.assistResultMetric(),t.setData({travelTaskAssistShow:!0}),t.sendFuxiTraceLog("TCWIndependentAssist_Float_exposure"),t.setData({lottery:{isRunning:!1,hasResult:!0}}),t.setBoostedStatus(),t.getAcceList(),t.showNewOrLostRightsInfoAfterAssist(),d.default.ubtFuxiTrace("GCWAssistMainPage_GCWAssistSuccPage_exposure",{PageId:t.pageId,ActivityId:1,AbtestGroup:t.data.abtest.newBagAfterAssistAb}),t.getCouponList(),t.getReduceCouponInfo(),t.setTimeout(i(r().mark((function e(){var n,i,s,o,c,h,p,g;return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(wx.j("is8"),!((t.data.newCustomerRightInfo||null!==(n=t.data.couponItemListCashBack)&&void 0!==n&&n.length)&&t.data.canReceiveNewUserRights&&t.data.newGuestReceivedPopData)){e.next=18;break}if(!t.data.newCustomerRightInfo||null!==(i=t.data.couponListWillCashBack)&&void 0!==i&&i.length){e.next=14;break}if(s=t.data.newCustomerRightInfo,o=s.AbValue,null!=(c=s.RightList)&&c.length){e.next=6;break}return e.abrupt("return");case 6:t.setData({newGuestReceivedPopData:newGuestReceivedPopData,showMask:"newGuestRightPop",canReceiveNewUserRights:!1}),d.default.ubtTrace("s_trn_c_trace_10320655842",{bizKey:"newCustmerRightPop",exposureType:"popup",version:o,scene:2}),t.ubtTrace("train_grab_noaccnewbie",!(u&&0==l&&isLogin)),t.ubtTrace("train_grab_hpnewbieent",!(!t.data.newCustomerRightInfo||u&&0==l)),d.default.ubtTrace("s_trn_c_trace_10320655842",{bizKey:"newCustmerRightPop",exposureType:"popup",version:o,scene:1}),t.ubtTrace("train_grab_newbiepop",!0),e.next=16;break;case 14:t.setData({showMask:"combineGifts"});try{t.data.newCustomerRightInfo&&null!==(h=t.data.couponListWillCashBack)&&void 0!==h&&h.length&&t.ubtTrace("train_grab_nebiecashpop",!0),null!==(p=t.data.couponListWillCashBack)&&void 0!==p&&p.length||t.ubtTrace("train_grab_cashusepop",!0),!t.data.newCustomerRightInfo&&null!==(g=t.data.couponListWillCashBack)&&void 0!==g&&g.length&&t.ubtTrace("train_grab_cashpop",!0)}catch(e){}case 16:e.next=21;break;case 18:return t.setData({GrabAccelNumber:a.GrabAccelNumber,CouponDesc:a.CouponDesc}),e.next=21,t.assistAlertPopHandler();case 21:case"end":return e.stop()}}),e)}))),t.data.isSuperVip||t.data.OrderUserIsSuperMember?3800:1800),e.next=43;break;case 42:302==a.ResultCode?(t.assistResultMetric("failure","抢票已结束"),d.default.showModal({m:"抢票已结束"}),t.setData({travelTaskAssistShow:!0}),t.getAcceList()):400==a.ResultCode?(t.assistResultMetric("failure","助力次数已达上限"),d.default.showModal({m:a&&a.Message||"每人每天可帮好友助力次数有限，您已达到上限，明天再来帮忙吧！",confirmText:"我知道了"}),t.setData({travelTaskAssistShow:!0}),t.getAcceList()):401==a.ResultCode?(t.assistResultMetric("failure","重复助力"),d.default.showModal({m:"您已经为这个订单加过速啦"}),t.setData({travelTaskAssistShow:!0}),t.getAcceList()):(t.assistResultMetric("failure","获取订单详情失败"),d.default.showModal({m:a&&a.Message||"服务器开小差了，请重试"}),t.getAcceList());case 43:case"end":return e.stop()}}),e)})));return function(t){return e.apply(this,arguments)}}()).catch((function(e){wx.j("yYw"),d.default.hideLoading(),t.robTrace({code:v,err:e})}));case 8:case"end":return a.stop()}}),a)})))()},openLottery:function(){var e=arguments,t=this;return i(r().mark((function a(){var n,o;return r().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(n=e.length>0&&void 0!==e[0]?e[0]:t.acceFormId,o=e.length>1&&void 0!==e[1]&&e[1],wx.j("rsP"),d.default.showLoading(),!(2==t.assistType||3==t.assistType&&t.shareUserShareKey&&t.shareUserShareKey)){a.next=7;break}return a.next=7,t.friendHelp(+t.assistType);case 7:if(!o){a.next=10;break}return a.next=10,t.getIsAlreadyAddQiwei(t.data.addQiweiConfig);case 10:t.calculateAcceleratePkg(n).then(function(){var e=i(r().mark((function e(a){var n;return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:wx.j("afj");try{(0,c.bindUidAndUnionidModel)({Unionid:s.cwx.cwx_mkt.unionid},(function(e){wx.j("Yo6"),console.log("bindinfo",e)}))}catch(e){console.log("binderr",e)}return e.next=4,t.getAccePkgList(a.GrabAccelNumber);case 4:if(d.default.hideLoading(),1==a.ResultCode?s.cwx.sendUbtByPage.ubtMetric({name:"237218",value:1,tag:{status:"success"}}):s.cwx.sendUbtByPage.ubtMetric({name:"237218",value:1,tag:{status:"failure"}}),1!=a.ResultCode){e.next=36;break}e.t0=a.Table_Num,e.next="A"===e.t0||"a"===e.t0?10:"B"===e.t0||"b"===e.t0?12:"C"===e.t0||"c"===e.t0?14:"D"===e.t0||"d"===e.t0?16:"E"===e.t0||"e"===e.t0?18:"F"===e.t0||"f"===e.t0?20:22;break;case 10:return n=0,e.abrupt("break",24);case 12:return n=1,e.abrupt("break",24);case 14:return n=2,e.abrupt("break",24);case 16:return n=5,e.abrupt("break",24);case 18:return n=4,e.abrupt("break",24);case 20:return n=3,e.abrupt("break",24);case 22:return n=-1,e.abrupt("break",24);case 24:if(-1!==n){e.next=29;break}return d.default.showModal({m:"助力失败，请重试"}),t.getAcceList(),t.assistResultMetric("failure","助力包列表获取出错"),e.abrupt("return");case 29:t.assistResultMetric(),t.setData({travelTaskAssistShow:!0}),t.setData({showMask:"lottery"}),t.sendFuxiTraceLog("TCWIndependentAssist_Float_exposure"),t.startLottery(n).then((function(){wx.j("fpw"),s.cwx.user.isLogin()?(t.setBoostedStatus(),t.getAcceList(),t.showNewOrLostRightsInfoAfterAssist(),d.default.ubtFuxiTrace("GCWAssistMainPage_GCWAssistSuccPage_exposure",{PageId:t.pageId,ActivityId:1,AbtestGroup:t.data.abtest.newBagAfterAssistAb}),t.getCouponList(),t.getReduceCouponInfo(),t.setTimeout(i(r().mark((function e(){var n,i,s,c,u,l,h,p;return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(wx.j("07s"),!o||!t.data.addQiweiConfig.open||t.data.alreadyAddQiwei||"B"!==t.data.addQiweiStreamAb||"L"!==t.data.sceneType){e.next=5;break}t.addQiweiAfterAssistSuccess(),e.next=25;break;case 5:if(!((t.data.newCustomerRightInfo||null!==(n=t.data.couponItemListCashBack)&&void 0!==n&&n.length)&&t.data.canReceiveNewUserRights&&t.data.newGuestReceivedPopData)){e.next=22;break}if(!t.data.newCustomerRightInfo||null!==(i=t.data.couponListWillCashBack)&&void 0!==i&&i.length){e.next=18;break}if(s=t.data.newCustomerRightInfo,c=s.AbValue,null!=(u=s.RightList)&&u.length){e.next=10;break}return e.abrupt("return");case 10:t.setData({newGuestReceivedPopData:newGuestReceivedPopData,showMask:"newGuestRightPop",canReceiveNewUserRights:!1}),d.default.ubtTrace("s_trn_c_trace_10320655842",{bizKey:"newCustmerRightPop",exposureType:"popup",version:c,scene:2}),t.ubtTrace("train_grab_noaccnewbie",!(isAccelerating&&0==acceState&&isLogin)),t.ubtTrace("train_grab_hpnewbieent",!(!t.data.newCustomerRightInfo||isAccelerating&&0==acceState)),d.default.ubtTrace("s_trn_c_trace_10320655842",{bizKey:"newCustmerRightPop",exposureType:"popup",version:c,scene:1}),t.ubtTrace("train_grab_newbiepop",!0),e.next=20;break;case 18:t.setData({showMask:"combineGifts"});try{t.data.newCustomerRightInfo&&null!==(l=t.data.couponListWillCashBack)&&void 0!==l&&l.length&&t.ubtTrace("train_grab_nebiecashpop",!0),null!==(h=t.data.couponListWillCashBack)&&void 0!==h&&h.length||t.ubtTrace("train_grab_cashusepop",!0),!t.data.newCustomerRightInfo&&null!==(p=t.data.couponListWillCashBack)&&void 0!==p&&p.length&&t.ubtTrace("train_grab_cashpop",!0)}catch(e){}case 20:e.next=25;break;case 22:return t.setData({GrabAccelNumber:a.GrabAccelNumber,CouponDesc:a.CouponDesc}),e.next=25,t.assistAlertPopHandler();case 25:case"end":return e.stop()}}),e)}))),t.data.isSuperVip||t.data.OrderUserIsSuperMember?3800:1800)):t.setTimeout((function(){wx.j("R1f"),t.getAcceList(),t.setData({showMask:""})}),2e3)})),e.next=37;break;case 36:302==a.ResultCode?(t.assistResultMetric("failure","抢票已结束"),d.default.showModal({m:"抢票已结束"}),t.setData({travelTaskAssistShow:!0}),t.getAcceList()):400==a.ResultCode?(t.assistResultMetric("failure","助力次数已达上限"),d.default.showModal({m:a&&a.Message||"每人每天可帮好友助力次数有限，您已达到上限，明天再来帮忙吧！",confirmText:"我知道了"}),t.setData({travelTaskAssistShow:!0}),t.getAcceList()):405==a.ResultCode?(t.assistResultMetric("failure","助力人数已达到上限"),d.default.showModal({m:a&&a.Message||"当前订单助力人数已达到上限啦",confirmText:"我知道了"}),t.setData({isAssistLimit:!0,acceState:2}),t.getAcceList()):401==a.ResultCode?(t.assistResultMetric("failure","重复助力"),d.default.showModal({m:"您已经为这个订单加过速啦"}),t.setData({travelTaskAssistShow:!0}),t.getAcceList()):(t.assistResultMetric("failure","获取订单详情失败"),d.default.showModal({m:a&&a.Message||"服务器开小差了，请重试"}),t.getAcceList());case 37:case"end":return e.stop()}}),e)})));return function(t){return e.apply(this,arguments)}}()).catch((function(e){wx.j("XAN"),d.default.hideLoading(),t.robTrace({code:v,err:e})}));case 11:case"end":return a.stop()}}),a)})))()},startLottery:function(e){wx.j("pFd");var t=d.default.getDeferred(),a=this,n=1e4,r=0,i=this.data.accePackages.length;return this.setData({curPkgIdx:-1,lottery:{isRunning:!0}}),function i(){wx.j("q3M"),setTimeout((function(){wx.j("dxd"),0==r?n=1:r<10?function(){wx.j("TUd"),n<50&&(n+=2);s()}():r<30?(wx.j("yd8"),s()):(wx.j("A0P"),n>10?(n-=2,s()):e===a.data.curPkgIdx?(a.setData({lottery:{isRunning:!1}}),setTimeout((function(){wx.j("5fU"),a.setData({lottery:{hasResult:!0}}),a.ubtTraceAdapter("s_trn_c_trace_10320655842",{exposureType:"popup",bizKey:"assistPopupExposure",status:0},!0)}),800),t.resolve()):s()),r++,a.data.lottery.isRunning&&i()}),1e3/n)}(),t.promise;function s(){wx.j("R3R"),a.setData({curPkgIdx:(a.data.curPkgIdx+1)%i})}},newCustomerGoHome:function(){wx.j("9kV");d.default.goTrainHome("OrderSource=TRA_GrabBoost_Guide_NewGuest_CreateOrder")},onClickSubscirbeAndtoTrainHome:function(e){var t=this;return i(r().mark((function a(){var n,i,s;return r().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(wx.j("n12"),n=e.target.dataset.fixed,i=t.data.newCustomerRightInfo,s=(void 0===i?{}:i).AbValue,n?d.default.ubtTrace("c_trn_c_10320655842",{bizKey:"oldFixedNewcustClick",version:s}):d.default.ubtTrace("c_trn_c_10320655842",{bizKey:"rewardTakenClick",version:s,scene:t.getBoostedStatus()?1:2}),a.prev=4,n){a.next=8;break}return a.next=8,t.checkNeedSubscribe();case 8:a.next=13;break;case 10:a.prev=10,a.t0=a.catch(4),console.log("未订阅",a.t0);case 13:t.newCustomerGoHome(),t.hideBackdrop();case 15:case"end":return a.stop()}}),a,null,[[4,10]])})))()},hideBackDrop:function(){wx.j("KVN"),this.hideBackdrop()},onClickLostUserRuleBtn:function(e){wx.j("zTe");var t=e.currentTarget.dataset.url;this.navigateTo({url:"/pages/trainActivity/twebview/index?url=".concat(encodeURIComponent(t))})},hideBackdrop:function(){wx.j("n4a");var e=this.data.showMask,t=this.data.isGetDouble;"blind-box-assist-pop"===e&&d.default.ubtTrace("c_trn_c_10320655842",{bizKey:"popupCloseButton",scene:7}),"lost-user-assist-pop"===e&&d.default.ubtFuxiTrace("GCWAssistMainPage_SuccAssistPopup_click",{PageId:this.pageId,ActivityId:3}),"assistTaskReceived"!==e&&(this.data.lottery.isRunning||["lottery"].indexOf(e)>-1||("friend-get"!==e||t||this.getCoupon(),"success-pkg"!==e&&"coupon"!==e?(("acitivityPop"===e||"success-pkg"===e&&!this.data.activityConfig)&&setTimeout(this.scrollToItem,200),"getInfoPop"!=e?("newCustmerRightUnPop"==e&&d.default.ubtTrace("c_trn_c_10320655842",{bizKey:"awaitTakePopupClose"}),this.setData({showMask:""})):this.openLottery()):this.hideSuccessPkg()))},hideSuccessPkg:function(e){var t,a;wx.j("UyG");var n=null==e||null===(t=e.currentTarget)||void 0===t||null===(a=t.dataset)||void 0===a?void 0:a.type;this.hasShownSubscribe||"end"!=n||this.checkNeedSubscribe(),"combineGifts"!=this.data.showMask||this.hasShownSubscribe||this.checkNeedSubscribe(),this.data.activityConfig&&this.data.showMask?(this.setData({showMask:"acitivityPop"}),d.default.ubtTrace("s_trn_c_trace_10320655842",{exposureType:"popup",bizKey:"grabAdExposure",scene:this.data.activityConfig.key})):this.data.showMask&&(this.setData({showMask:""}),setTimeout(this.scrollToItem,200)),this.ubtTraceAdapter("s_trn_c_trace_10320655842",{exposureType:"popup",bizKey:"assistPopupConfirm"})},empty:function(){},acceSubmit:function(e){wx.j("J3E"),this.acceFormId=e.detail.formId},showAllFriendList:function(){wx.j("Msb"),this.setData({showType:"allFriendList"})},hideAllFriendList:function(){wx.j("JJB"),this.setData({showType:""})},getGrabTicketAward:function(){wx.j("cVQ"),this.getCoupon()},showGuide:function(){wx.j("a2T"),this.setData({showMask:"guide"}),h.TrainActStore.setAttr("clickCollectedIcon",!0)},hideGuide:function(){wx.j("8lE"),this.setData({showMask:""})},showPost:function(){var e=this;wx.j("Ki1");var t=this,a=function(){wx.j("SJ0"),t.setData({showMask:"post"})};if(t.data.sharePic)a();else{d.default.showLoading();var n={ShareKey:this.orderNumber,RequestId:this.getOpenId(),ReqTime:""+(new Date).getTime(),Partner:"ctrip",FromStation:this.data.DepartureStation,ToStation:this.data.ArriveStation,PassagePhotoUrl:this.avatarUrl||"",channel:w.shared.channel};(0,c.GetShareImgModel)(n,(function(t){wx.j("6nI"),d.default.hideLoading(),t.ImgUrl?(e.setData({sharePic:t.ImgUrl}),a()):d.default.showModal({m:"生成图片失败，请稍后再试"})}),(function(){wx.j("cvM"),d.default.hideLoading(),d.default.showModal({m:"生成图片失败，请稍后再试"})}))}},savePost:function(e){wx.j("WFN");var t=this,a=e.currentTarget.dataset.url||"";s.cwx.downloadFile({url:a,success:function(e){wx.j("qVG"),console.log("*********** 下载海报图片 - 成功 ************"),console.log(e),t.setData({downloadTempPath:e.tempFilePath}),t.saveSharePic()},fail:function(e){wx.j("F2F"),console.log("*********** 下载海报图片 - 失败 ************"),console.log(e),d.default.showModal({m:"图片下载失败，错误信息： "+e.errMsg})}})},saveSharePic:function(){wx.j("pi2");var e=this;wx.saveImageToPhotosAlbum&&s._.isFunction(wx.saveImageToPhotosAlbum)?wx.saveImageToPhotosAlbum({filePath:e.data.downloadTempPath,success:function(t){wx.j("BrF"),console.log("*********** 保存海报图片 - 成功 ************"),console.log(t),d.default.showModal({m:"已保存到相册系统"}),e.hideBackdrop()},fail:function(t){wx.j("l0G"),console.log("*********** 保存海报图片 - 失败 ************"),console.log(t),e.reopenAuth()}}):wx.showModal({title:"提示",content:"客户端版本较低，暂不支持保存图片至相册系统，建议截图保存，或升级后重试",showCancel:!1,success:function(){}})},reopenAuth:function(){wx.j("NR1");var e=this,t=!1;wx.getSetting({success:function(a){wx.j("liE"),null==(t=a.authSetting["scope.writePhotosAlbum"])?(console.log("*************** 相册授权undefined *****************"),e.hideBackdrop()):0==t?(console.log("*************** 相册未授权 *****************"),wx.showModal({title:"提示",content:"相册系统未授权，请重新授权并保存图片",success:function(t){wx.j("Wsw"),t.confirm?wx.openSetting({success:function(t){wx.j("Qy3"),t.authSetting["scope.writePhotosAlbum"]?(console.log("*************** 相册重新授权 - 成功 *****************"),e.saveSharePic()):(console.log("*************** 相册重新授权 - 失败 *****************"),e.hideBackdrop())}}):e.hideBackdrop()}})):(console.log("*************** 相册已授权 *****************"),e.saveSharePic())}})},showShareMenuSubmit:function(e){wx.j("zMb"),(0,l.saveUserFormID)(e.detail.formId),this.showShareMenu()},showShareMenu:function(){wx.j("5kc"),this.setData({showMask:"share"})},getCouponList:function(){var e=this;wx.j("wWC");var t=[];(0,c.CouponListModel)({ProductLineID:13,ChannelName:"WX"},(function(a){if(wx.j("w0C"),a.CouponList&&a.CouponList.length){t=a.CouponList;var n=0,r="";t.forEach((function(e){wx.j("RyE"),n=n>e.DeductionAmount?n:e.DeductionAmount})),+n>0&&(r="享".concat(t.length>1?"最高立减":"").concat(n,"元优惠")),e.setData({couponCount:t.length,couponProfitDesc:r})}}),(function(){}),(function(){}))},getNewCouponList:function(e){var t=this;wx.j("L6a");var a={ActivityCode:e,Channel:"wx",MobilePhone:this.data.userBindedPhoneNumber||""};(0,c.GetActivityCouponInfoModel)(a,(function(e){if(wx.j("s5M"),e&&e.CouponItemList){var a=e.CouponItemList,n=a.filter((function(e){return e.IsSend})),r=a.filter((function(e){return!e.IsSend})),i=n.slice(0,4);t.setData({couponItemList:a,couponList:n,couponListWill:r,couponListShow:i})}}))},friendHelpEntrance:function(){var e=this;wx.j("mI8");var t={FromType:3,Ordernumber:this.orderNumber};(0,c.FriendHelpEntrance)(t,(function(t){var a,n;if(wx.j("FCJ"),1===t.RetCode&&t.FriendHelpList&&!((null===(a=t.FriendHelpList)||void 0===a?void 0:a.length)<=0)){t.FriendHelpList[0].RewardList.map((function(e){return wx.j("iVV"),e.ReceiveRewardFriendCount}));var r=null===(n=t.FriendHelpList)||void 0===n?void 0:n[0],i={0:0,1:0,2:50,3:75,4:100}[t.FriendHelpList[0].HasHelpFriendCount];r.progressPercent=i,!e.data.newFeatureFlag&&e.data.isAccelerating&&0!==e.data.acceState&&!e.data.IsSelf&&e.data.LightningLevel<5&&(d.default.ubtTrace("s_trn_c_trace_10320655842",{bizKey:"doubleShareExposure",exposureType:"normal"}),e.setData({reshareInfo:r}))}}))},getCashBackCouponList:function(e){var t=this;wx.j("2dr");var a={ActivityCode:e,Channel:"wx",MobilePhone:this.data.userBindedPhoneNumber||""};(0,c.GetActivityCouponInfoModel)(a,(function(e){if(wx.j("Gnn"),e&&e.CouponItemList){var a=e.CouponItemList,n=a.filter((function(e){return e.IsSend})),r=a.filter((function(e){return!e.IsSend}));t.setData({couponItemListCashBack:a,couponListCashBack:n,couponListWillCashBack:r}),t.data.isAccelerating&&0==t.data.acceState||!t.data.couponItemListCashBack[0].IsSend||(t.setData({showMask:"cashbackGuide"}),t.ubtTrace("train_grab_noacccashback",!0))}}))},receiveAndSubcribe:function(e){var t=this;return i(r().mark((function a(){return r().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:wx.j("JRx"),t.hasShownSubscribe||t.checkNeedSubscribe(),t.recieveNewCoupon(e);case 3:case"end":return a.stop()}}),a)})))()},recieveNewCoupon:function(e){var t=this;wx.j("jVd"),d.default.showLoading();var a=e&&e.target?e.target.dataset.subtype:"2",n=e&&e.target?e.target.dataset.activitycode:"9103c8c82514f39d8360c7430c4ee557",r={SubType:a,ActivityCode:n,Channel:"wx",MobilePhone:this.data.userBindedPhoneNumber||""};(0,c.ActivitySendCouponModel)(r,(function(e){wx.j("M4k"),t.hideSuccessPkg(),1==e.RetCode?(d.default.showToast("优惠券领取成功","none"),t.getNewCouponList(n.double)):d.default.showToast("领取失败","none")}),(function(){wx.j("iTN"),t.hideSuccessPkg(),d.default.showToast("领取失败","none")}))},getOpenId:function(){return wx.j("Wve"),this.OpenId||s.cwx.cwx_mkt.openid},showAllCoupon:function(){wx.j("Syw"),this.setData({couponListShow:this.data.couponList})},robTrace:function(e){var t=e.code,a=void 0===t?0:t,n=e.err,r=void 0===n?"":n;wx.j("oeR");var i={code:a,e:L(r)};this.ubtTrace(101520,i)},showAllRecords:function(){wx.j("O4w"),this.setData({isShowAll:!this.data.isShowAll})},setTimeout:function(e){function t(){return e.apply(this,arguments)}return t.toString=function(){return e.toString()},t}((function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:function(){},t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0;wx.j("w39");var a=d.default.getDeferred(),n=function(){wx.j("wjq"),e(),a.resolve()};return this.timeoutId=setTimeout(n,t),a.promise})),setTimeoutFn:function(){for(var e=this,t=arguments.length,a=new Array(t),n=0;n<t;n++)a[n]=arguments[n];return wx.j("EEF"),function(){wx.j("kEP"),e.setTimeout.apply(e,a)}},hideBackdropSubmit:function(e){wx.j("J1b"),(0,l.saveUserFormID)(e.detail.formId),this.hideBackdrop()},doubleSubmit:function(e){wx.j("dN9"),(0,l.saveUserFormID)(e.detail.formId)},retrySubmit:function(e){wx.j("XOt"),(0,l.saveUserFormID)(e.detail.formId),this.getCoupon()},okSubmit:function(e){wx.j("hHl"),(0,l.saveUserFormID)(e.detail.formId),this.setData({showMask:""}),this.scrollToItem()},shareForAwards:function(){var e=this;wx.j("TaV"),d.default.shareTrace({c:1,msg:"double success"}),this.setTimeout((function(){wx.j("MIh"),e.setData({isGetDouble:!0})}),500)},getfiveSubmit:function(e){wx.j("pPJ"),(0,l.saveUserFormID)(e.detail.formId),this.getCoupon()},scrollToItem:function(){if(wx.j("0kS"),s.cwx.pageScrollTo&&s.cwx.createSelectorQuery){var e=wx.createSelectorQuery();e.select("#friendList").boundingClientRect(),e.exec((function(e){wx.j("JJr"),e[0]&&wx.pageScrollTo({scrollTop:e[0].top-200})}))}},adClick:function(e){wx.j("FQK");var t=e.currentTarget.dataset.url;if(t){if(-1!==t.indexOf("appId")){var a=new RegExp("(^|&)appId=([^&]*)(&|$)","i"),n=t.match(a),r=unescape(n[2]);s.cwx.navigateToMiniProgram({appId:r,path:t,envVersion:"release",success:function(){}})}else s.cwx.navigateTo({url:t});console.log("---------------- navigateTo",t)}},ShareGrab:function(){wx.j("p0L");var e={OrderNumber:this.orderNumber,ChangeOrderNumber:this.subOrderId};return(0,l.ShareGrabPromise)(e)},likeVideoAssist:function(e){var a=this;return i(r().mark((function n(){var o,c,u,l;return r().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(wx.j("1kU"),a.assistButtonClickMetric(),"showLikeVideoModal"===a.data.showMask&&a.sendFuxiTraceLog("grabShareWXPage_vedioAssistPop_click",{PageId:a.pageId}),o=a.finderUserName,c=a.videoFeedId,u=function(){wx.j("ofg"),console.log("gotovideoChannel"),wx.openChannelsActivity?wx.openChannelsActivity({finderUserName:o,feedId:c,success:function(e){wx.j("3x1"),console.log("打开成功",e),a.assistButtonClickMetric(),a.setData({showMask:""}),a.acceWithNoLottery()},fail:function(e){wx.j("FfI"),console.log("打开失败",e)}}):d.default.showToast("微信小程序版本过低，不支持展示视频号视频～","none")},l=function(){var n=i(r().mark((function n(){var i,o,c=arguments;return r().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(i=!(c.length>0&&void 0!==c[0])||c[0],wx.j("got"),!a.data.userInfo){n.next=16;break}return n.prev=3,n.next=6,a.checkNeedSubscribe();case 6:n.next=11;break;case 8:n.prev=8,n.t0=n.catch(3),console.log("没订阅",n.t0);case 11:a.sendFuxiTraceLog("TCWIndependentAssist_clickassist_click"),a.ubtTraceAdapter("c_trn_c_10320655842",{bizKey:"assistClick"},!0),i?u():a.acceWithNoLottery(),n.next=17;break;case 16:a.data.canIUseGetUserProfile?(o=null==e?void 0:e.detail.userInfo,a.setData({userInfo:o}),a.sendFuxiTraceLog("TCWIndependentAssist_clickassist_click"),a.ubtTraceAdapter("c_trn_c_10320655842",{bizKey:"assistClick"},!0),i?u():a.acceWithNoLottery()):(a.sendFuxiTraceLog("TCWIndependentAssist_clickassist_click"),a.ubtTraceAdapter("c_trn_c_10320655842",{bizKey:"assistClick"},!0),wx.getUserProfile({desc:"用于完善会员资料",success:function(e){wx.j("mtj"),a.setData({userInfo:e.userInfo}),h.TrainActStore.setAttr("USERINFO",t(t({},e.userInfo),{},{openid:s.cwx.cwx_mkt.openid})),i?u():a.acceWithNoLottery()},fail:function(e){wx.j("uXJ"),console.error(e),i?u():a.acceWithNoLottery()}}));case 17:case"end":return n.stop()}}),n,null,[[3,8]])})));return function(){return n.apply(this,arguments)}}(),s.cwx.user.isLogin()){n.next=9;break}return s.cwx.user.login({callback:function(){var e=i(r().mark((function e(){var t,n,i,o,c;return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.j("ucR"),e.next=3,a.initHideJifenFlag();case 3:s.cwx.user.isLogin()&&(t=a.data,n=t.sceneType,i=t.sceneTypeIsShow,o=t.isAccelerating,c=t.acceState,l("K"===n&&o&&0==c&&i),a.setData({showMask:"",fromLogin:!0}));case 4:case"end":return e.stop()}}),e)})));return function(){return e.apply(this,arguments)}}()}),n.abrupt("return");case 9:l();case 10:case"end":return n.stop()}}),n)})))()},acce:function(){var e=this;return i(r().mark((function t(){return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.j("pPr"),e.assistButtonClickMetric(),t.prev=2,t.next=5,e.checkNeedSubscribe();case 5:t.next=10;break;case 7:t.prev=7,t.t0=t.catch(2),console.log("没订阅",t.t0);case 10:e.openLottery(),e.sendFuxiTraceLog("TCWIndependentAssist_clickassist_click"),e.ubtTraceAdapter("c_trn_c_10320655842",{bizKey:"assistClick"},!0);case 13:case"end":return t.stop()}}),t,null,[[2,7]])})))()},getUserInfoAndAcce:function(e){wx.j("Vkc"),this.assistButtonClickMetric();var t=e.detail.userInfo;this.setData({userInfo:t}),this.openLottery(),this.sendFuxiTraceLog("TCWIndependentAssist_clickassist_click"),this.ubtTraceAdapter("c_trn_c_10320655842",{bizKey:"assistClick"},!0)},getUserProfileAndAcce:function(){var e=this;wx.j("vuU"),this.assistButtonClickMetric(),this.sendFuxiTraceLog("TCWIndependentAssist_clickassist_click"),this.ubtTraceAdapter("c_trn_c_10320655842",{bizKey:"assistClick"},!0),wx.getUserProfile({desc:"用于完善会员资料",success:function(a){wx.j("lQV"),e.setData({userInfo:a.userInfo}),h.TrainActStore.setAttr("USERINFO",t(t({},a.userInfo),{},{openid:s.cwx.cwx_mkt.openid})),e.openLottery()},fail:function(t){wx.j("Dqc"),console.error(t),e.openLottery()}})},getUserPhoneAndAcce:function(e){var t=this;wx.j("MKK"),this.assistButtonClickMetric();var a=this;this.ctripLogin().then((function(){var e;wx.j("YgN"),t.checkHasBindMobile().then(t.checkUserInfo).then(t.checkNeedGetUserInfo).catch(t.checkNeedGetUserInfo),t.getNewCouponList(I),"B"==(null===(e=t.data.abtest)||void 0===e?void 0:e.cashbackAbTest)&&t.getCashBackCouponList(D),t.stuFlag&&x.default.methods.getStudentRightsInfo(1,a=t).then((function(){wx.j("imO"),t.ubtTrace("train_grab_hpstudent",!(!t.data.studentCardInfo||t.data.isAccelerating&&0==t.data.acceState))})),g.newcustomerMixin.getNewCustomerRights(a,t.data.userCouponFromType).then(g.newcustomerMixin.checkCanReceiveNewCustomerRight).then((function(){return wx.j("EQU"),g.newcustomerMixin.receiveNewCustomerRight(t.data.userCouponFromType)})).then((function(){wx.j("z43"),t.setData({canReceiveNewUserRights:!0}),t.data.hideNewUserSwiper||t.sendFuxiTraceLog("TCWIndependentAssist_NewLostModule_exposure"),t.ubtTrace("train_grab_hpnewbieent",!(!t.data.newCustomerRightInfo||t.data.isAccelerating&&0==t.data.acceState))})).catch((function(e){return e})),t.initSuscribeTicketStatus()})).catch((function(){wx.j("1kK"),d.default.hideLoading()})),this.sendFuxiTraceLog("TCWIndependentAssist_clickassist_click"),this.ubtTraceAdapter("c_trn_c_10320655842",{bizKey:"assistClick"},!0)},getAddQiweiEnter:function(){var e=this;return i(r().mark((function t(){return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.j("pnw"),t.abrupt("return",d.default.promisifyModel(c.getUserStreamingByCid)({abKey:"mini-app-ctrip-train-account-assist/add_enterprise_wechat"}).then((function(t){var a=t.streamingType;wx.j("CHR"),e.setData({addQiweiStreamAb:a})})).catch((function(e){wx.j("gfr"),console.log("助力入口分流报错",JSON.string(e))})));case 2:case"end":return t.stop()}}),t)})))()},addQiweiAssist:function(){wx.j("1el"),this.assistButtonClickMetric(),this.sendFuxiTraceLog("TCWIndependentAssist_clickaddqw_click"),!this.data.alreadyAddQiwei&&this.data.addQiweiConfig.open&&"B"===this.data.addQiweiStreamAb&&"L"===this.data.sceneType&&(this.setData({showMask:"addQiweiAssist"}),this.sendFuxiTraceLog("TCWIndependentAssist_AddqwFloat_exposure"),this.wechatEnterpriseModalExpousreMetric())},getUserProfileAndAddQiweiAssist:function(){var e=this;wx.j("tXm"),this.assistButtonClickMetric(),this.sendFuxiTraceLog("TCWIndependentAssist_clickaddqw_click"),wx.getUserProfile({desc:"用于完善会员资料",success:function(a){wx.j("U9Y"),e.setData({userInfo:a.userInfo}),h.TrainActStore.setAttr("USERINFO",t(t({},a.userInfo),{},{openid:s.cwx.cwx_mkt.openid})),e.addQiweiAssist()},fail:function(t){wx.j("16i"),console.error(t),e.addQiweiAssist()}})},getUserInfoAndAddQiweiAssist:function(e){wx.j("oJJ"),this.assistButtonClickMetric(),this.sendFuxiTraceLog("TCWIndependentAssist_clickaddqw_click");var t=e.detail.userInfo;this.setData({userInfo:t}),this.addQiweiAssist()},addQiweiAfterAssistSuccess:function(){wx.j("42P"),this.assistButtonClickMetric(),this.setData({showMask:"addQiweiAfterAssistSuccess"}),this.wechatEnterpriseModalExpousreMetric(),this.sendFuxiTraceLog("TCWIndependentAssist_SuccessAssistqw_exposure"),this.sendFuxiTraceLog("TCWIndependentAssist_SuccessAssistPage_exposure")},hideAddQiwei:function(){wx.j("k0M"),this.setData({showMask:""})},hideLikeVideoModal:function(){wx.j("2Ip"),this.setData({showMask:"",showLikeVideoModal:!1})},loginAndReceiveRights:function(e){var t=this;wx.j("BB2");e.target.dataset.fixed;var a=this.data.newCustomerRightInfo||{};a.AbValue,a.RightList;this.setData({showMask:"",loginBtnClick:!0}),this.ctripLogin().then((function(){wx.j("qzr"),t.setData({isLogin:!0,hideNewUserSwiper:!0})}))},checkNeedSubscribe:function(){var e=this;return i(r().mark((function t(){var a,n,s,o,c,u;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.j("cCk"),a=e.data,n=a.hasSubscribedTicket,s=a.subscribeTicketToggle,o=a.hasSubscribedRouteNotify,c=a.hasSubscribedBonus,u=a.hasSubscribedExpire,t.abrupt("return",new Promise(function(){var t=i(r().mark((function t(a,i){var l,h;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(wx.j("pbB"),s&&w.shared.isCtripApp){t.next=3;break}return t.abrupt("return",a());case 3:if(!(n&&o&&c&&u)){t.next=5;break}return t.abrupt("return",a());case 5:return l=[{id:"_eKHfuBUthFg4Eqtp9BERfz-V9YeJtxVKenuNMgdYPM",FromType:2,ActivityCode:"CtripBuyTicketForBISend",status:n},{id:"F3HaACHAEbOpFkpTQIr65zjhjlCX3hY4IMqPLePVIpY",FromType:6,ActivityCode:"DueReminder",status:u}],console.log("是否会添加奖励通知",e.data.IsSelf,e.data.abtest.subscribeAb),e.data.initAcceState||"B"==e.data.abtest.subscribeAb||l.push({id:"VpOfhossUQuSqtd9nISbYtxvVsM3z-45ZgFF3PU0a9Q",FromType:10,ActivityCode:"ReceiveBonus",status:c}),e.data.initAcceState&&!e.data.IsSelf&&l.push({id:"VpOfhossUQuSqtd9nISbYtxvVsM3z-45ZgFF3PU0a9Q",FromType:6,ActivityCode:"ReceiveBonus",status:c}),h=l.map((function(e){return e.id})),t.next=12,e.handleSubIds(h,l);case 12:f.subscribeMixin.requestSubscribe(l,{OpenID:e.getOpenId(),OrderNumber:e.orderNumber}).then((function(t){var n=t.subIds,r=t.errMsg;if(wx.j("zpR"),e.hasShownSubscribe=!0,e.setData({subscribeGuideFlag:!1}),r)return d.default.ubtTrace("c_trn_c_10320655842",{bizKey:"subscribeClick",result:0,templateid:[]}),i();n.includes("_eKHfuBUthFg4Eqtp9BERfz-V9YeJtxVKenuNMgdYPM")&&e.setData({isShowSubsribeTemp:!1}),d.default.showToast("订阅成功","none"),d.default.ubtTrace("c_trn_c_10320655842",{bizKey:"subscribeClick",result:1,templateid:n}),e.initSuscribeTicketStatus(),a()})).catch((function(t){wx.j("1Mf"),e.setData({subscribeGuideFlag:!1}),i()}));case 13:case"end":return t.stop()}}),t)})));return function(e,a){return t.apply(this,arguments)}}()));case 3:case"end":return t.stop()}}),t)})))()},checkNeedGetUserInfo:function(){var e=this;return i(r().mark((function t(){return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.j("mAw"),t.next=3,e.initHideJifenFlag();case 3:w.shared.isTrainApp?e.openLottery(e.acceFormId,!0):e.openLottery();case 4:case"end":return t.stop()}}),t)})))()},onClickSubscribeTicket:function(){var e=this;return i(r().mark((function t(){var a,n;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.j("YqM"),a=[{id:"_eKHfuBUthFg4Eqtp9BERfz-V9YeJtxVKenuNMgdYPM",FromType:2,ActivityCode:"CtripBuyTicketForBISend"}],t.next=4,f.subscribeMixin.checkSubscribeStatus(a);case 4:return n=t.sent,t.next=7,e.handleSubIds(["_eKHfuBUthFg4Eqtp9BERfz-V9YeJtxVKenuNMgdYPM"],n);case 7:f.subscribeMixin.requestSubscribe(n,{OpenID:e.getOpenId()}).then((function(t){var a=t.errMsg;wx.j("JSW"),e.setData({subscribeGuideFlag:!1}),a?e.ubtDevTrace("subscribeerr",a):e.setData({isShowSubsribeTemp:!1})})).catch((function(t){wx.j("X32"),e.setData({subscribeGuideFlag:!1}),d.default.showToast("订阅失败，请稍后重试","none")}));case 8:case"end":return t.stop()}}),t)})))()},getSuperMemberInfo:function(){var e=this;wx.j("8tE");var t=d.default.getDeferred();return(0,c.CheckIsOpenSuperMemberModel)({},(function(t){wx.j("yzL"),e.setData({isSuperVip:t.IsSupermember&&!e.data.newFeatureFlag})}),(function(t){wx.j("5O3"),e.robTrace({code:_,err:t})}),(function(){wx.j("2VF"),t.resolve()})),t.promise},getCollectConfig:function(){var e=this;return wx.j("qXr"),(0,l.setConfigSwitchAsyncPromise)("train_wx_collect_toggle").then((function(t){var a=n(t,1)[0];wx.j("3tF"),e.setData({collectFlag:a})}))},getThemeConfig:function(){var e=this;return wx.j("PxF"),(0,l.getConfigInfoJSON)("train_wx_robshare_theme_20190620").then((function(t){if(wx.j("O4E"),t.open){var a=t.beginTime,n=t.endTime,r=+new Date;+new Date(a)<r&&r<+new Date(n)&&(e.setData({themeConfig:{open:t.open,topSrc:t.topSrc,popHdSrc:t.popHdSrc,btnStyle:t.btnStyle||"background-image:url(https://pic.c-ctrip.com/train/wechat/robshare/2019chunyun/btn-big.png);box-shadow: 0 12rpx 24rpx rgba(246,59,46,.2)"}}),d.default.setNavigationBarColor({backgroundColor:t.navColor,frontColor:t.frontColor}))}})).catch((function(){}))},updateStyle:function(e){wx.j("DMg");var t=this.isWithRangeTime(e.beginTime,e.endTime),a=e.open&&t?"background-image: url('".concat(e.progressIcon,"'); width: 40rpx;height: 40rpx;top:-10rpx"):"";this.setData({progressIconStyle:a})},isWithRangeTime:function(e,t){wx.j("v4R");var a=+new Date,n=+new Date(e),r=+new Date(t);return console.log("isInActivityTime",a>=n&&a<=r),a>=n&&a<=r&&(this.setData({isInActivityTime:!0}),!0)},getThemeOldConfig:function(){var e=this;return wx.j("sWg"),(0,l.getConfigInfoJSON)("train_wx_robshare_theme_20191226").then((function(t){wx.j("OpK");var a=+new Date,n=t.find((function(e){return+new Date(e.beginTime)<a&&a<+new Date(e.endTime)}));n&&(e.setData({themeConfig:n}),e.setData({skylineBarBackground:n.navColor}),e.updateStyle(n))})).catch((function(){}))},getThemeNewConfig:function(){var e=this;return wx.j("pIy"),(0,l.getConfigInfoJSON)("train_wx_robshare_theme_new_20191226").then((function(t){wx.j("g8E");var a=+new Date,n=t.find((function(e){return+new Date(e.beginTime)<a&&a<+new Date(e.endTime)}));n&&(e.setData({themeConfig:{open:!!n.open,topSrc:n.topSrc||"https://pic.c-ctrip.com/train/wechat/robshare/top-bg-jiasu.png",popHdSrc:n.popHdSrc||"http://pic.c-ctrip.com/train/wechat/robshare/pop-jiasu-box.png",marqueeSrc:n.marqueeSrc||"http://pic.c-ctrip.com/train/wechat/robshare/2019chunyun/pop-jiasu-choujiang.png",itemSrc:n.itemSrc||"http://pic.c-ctrip.com/train/wechat/robshare/2019chunyun/pop-jiasu-choujiang-default.png",fontColor:n.fontColor||"#FFEB9D",couponColor:n.couponColor||"#FFEB9D",btnSrc:n.btnSrc||"http://pic.c-ctrip.com/train/wechat/robshare/pop-jiasu-btn.png",tagSrc:n.tagSrc||"http://pic.c-ctrip.com/train/wechat/robshare/pop-coupon-new.png",btnStyle:n.btnStyle||"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/btn-go-default.png);",secondShareSrc:n.secondShareSrc||"https://images3.c-ctrip.com/train/dulujie/bg1@3x.png",curSrc:n.secondShareSrc||"http://pic.c-ctrip.com/train/wechat/robshare/pop-jiasu-choujiang-cur.png",bannerImg:n.bannerImg||""}}),e.setData({skylineBarBackground:n.navColor}))})).catch((function(){}))},getBannerItemList:function(){var e=this;wx.j("GUo");(0,l.ConfigInfoPromise)({ConfigKey:"train_wx_robshare_bannerlist_new"}).then((function(t){wx.j("jjR");var a=JSON.parse(t.ConfigInfo.Content);e.setData({bannerItemList:a})})).catch((function(e){wx.j("sW1"),console.log(e)}))},getReshareRuleList:function(){var e=this;wx.j("WcW");(0,l.ConfigInfoPromise)({ConfigKey:"ctrip-robshare-reshare"}).then((function(t){wx.j("70V");var a=JSON.parse(t.ConfigInfo.Content);e.setData({reshareRuleList:a.ruleList})})).catch((function(e){wx.j("K1o"),console.log(e)}))},getArrivedStationAndCity:function(){var e=this;wx.j("6U2");try{var t=[this.data.ArriveStation],a=[];this.setData({arrivedStations:[].concat(t)}),(0,c.TrainStationModel)({},(function(n){if(wx.j("msQ"),n.TrainStationsInfo){var r=n.TrainStationsInfo;t.forEach((function(e){wx.j("9WU"),r.forEach((function(t){wx.j("JbS"),t.StationName==e&&a.push(t.CityName)}))}))}e.setData({arrivedCitys:[].concat(a)})}))}catch(e){console.log("报错信息",e)}},noop:function(){wx.j("0GA"),d.default.ubtTrace("c_trn_c_10320655842",{bizKey:"haveAssistedPopupClick",exposureType:"normal"})},toDetailPage:function(e){wx.j("4jl");var t=e.currentTarget.dataset.url;d.default.jumpToUrl(t)},getBottomBannerConfig:function(){var e=this;wx.j("Sr1");return(0,l.ConfigInfoPromise)({ConfigKey:"train_wx_robshare_banner_bot"}).then((function(t){wx.j("klT"),e.setData({bottomBannerHandle:JSON.parse(t.ConfigInfo.Content).open,bottomBannerImg:JSON.parse(t.ConfigInfo.Content).botBannerImg,bottomBannerUrl:JSON.parse(t.ConfigInfo.Content).url})})).catch((function(e){wx.j("uht"),console.log(e)}))},toBottomBanner:function(){var e=this;wx.j("Rya"),this.data.bottomBannerUrl?s.cwx.navigateTo({url:this.data.bottomBannerUrl}):this.getBottomBannerConfig().then((function(){wx.j("0GZ"),s.cwx.navigateTo({url:e.data.bottomBannerUrl})}))},checkHasBindMobile:function(){var e=this;if(wx.j("Fvc"),this.data.isLogin)return(0,l.getUserBindedPhoneNumber)().then((function(t){wx.j("2qH"),t&&e.setData({userBindedPhoneNumber:t})})).catch((function(e){wx.j("hAk"),console.log(e)}))},checkUserInfo:function(){wx.j("NHC");var e=d.default.getDeferred(),t=h.TrainActStore.getAttr("USERINFO");return t&&t.openid==s.cwx.cwx_mkt.openid&&this.setData({userInfo:t}),e.resolve(),e.promise},hideSubscribeTemp:function(){wx.j("nUV"),this.setData({isShowSubsribeTemp:!1})},activityBtnHandler:function(){wx.j("cEI"),d.default.ubtTrace("c_trn_c_10320655842",{bizKey:"grabAdClick",scene:this.data.activityConfig.key});var e=this.data.activityConfig.url;s.cwx.navigateTo({url:this.data.showGrabfestival&&this.data.grabfestivalFlag?"/pages/train/grabfestival/index":e}),this.hideBackdrop()},getActivityConfig:function(){var e=this;return wx.j("9rc"),(0,l.getConfigInfoJSON)("c_train_wx_robshare_activitypop_0420").then((function(t){wx.j("7Yu");var a=+new Date,n=t.activityConfig.find((function(e){wx.j("hHS");var t=new Date(e.beginTime),n=new Date(e.endTime);if(+t<a&&a<+n)return!0}));e.setData({activityConfig:n})})).catch((function(e){wx.j("gkl"),console.log(e)}))},getRobDescConfig:function(){var e=this;return wx.j("a4q"),(0,l.getConfigInfoJSON)("train_wx_robshare_robdescconfig").then((function(t){wx.j("knP"),e.setData({robDescList:t})}))},getTrainWxShareConfig:function(){var e=this;wx.j("f9g"),(0,l.getConfigInfoJSON)("train_wx_share_config").then((function(t){wx.j("92a"),t.hideSkyline&&s.cwx.redirectTo({url:e.data.redirectToWithoutSkylineUrl}),e.setData({hideShareFlag:null==t?void 0:t.hideShareFlag,hideShareInRobshare:(null==t?void 0:t.hideShareInRobshare)||0}),0===(t.hideShareInRobshare||0)?s.cwx.showShareMenu&&s.cwx.showShareMenu({withShareTicket:!0}):s.cwx.hideShareMenu()}))},getCtripAppShareAssistConfig:function(){var e=this;wx.j("bgy"),(0,l.getConfigInfoJSON)("ctrip_app_share_assist_config").then((function(t){wx.j("LQl"),e.setData({ctripAppShareAssistConfigData:t})}))},getRuleConfig:function(){var e=this;wx.j("HRO"),(0,l.getConfigInfoJSON)("train_wx_robshare_newruleconfig").then((function(t){wx.j("v3N"),e.setData({newruleList:t})})),(0,l.getConfigInfoJSON)("train_wx_robshare_ruleconfigs").then(function(){var t=i(r().mark((function t(a){var n,i,s,o,c,u,h,p;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.j("QCF"),"B"===e.data.speedTaskAbVersion?e.setData({ruleList:null==a?void 0:a.ruleListPerson}):e.setData({ruleList:null==a?void 0:a.ruleList}),n=d.default.parseQuery(a.ruleLinkBySceneType[e.data.sceneType].split("?")[1]),i=n.configId,t.next=5,(0,l.getHtmlConfigByKeys)({keys:[i]});case 5:s=t.sent,o=e,1===s.resultCode&&s.configs&&0!==s.configs.length&&(c=s.configs[0].htmlContent,u=/<p>(.*?)<\/p>/g,(h=c.match(u))&&h.length>1&&(p=h.map((function(e){return wx.j("jOB"),e.replace(/<[^>]+>/g,"").replace(/&nbsp;/g," ")})),o.setData({ruleListSceneType:p})));case 8:case"end":return t.stop()}}),t)})));return function(e){return t.apply(this,arguments)}}())},goBu:function(e){wx.j("2GI"),d.default.ubtTrace("c_trn_c_10320655842",{bizKey:"iconClick",type:e.currentTarget.dataset.buName}),p.buMapMixin.methods.goBu(e.currentTarget.dataset.url||e.currentTarget.dataset.JumpUrl)},saveAndShowPost:function(){wx.j("Mkf"),1===this.data.hideShareFlag?(1===this.data.hideShareFlag&&d.default.ubtTrace("c_trn_c_10320655842",{bizKey:"doubleSharePic"}),this.getRobShareImg().then(this.saveImageToAlbumHandle)):this.shareTriggered=new Date},getRobShareImg:function(){var e=this;wx.j("AnK"),d.default.showLoading();var t={ShareKey:this.orderNumber,FromStation:this.data.DepartureStation,ToStation:this.data.ArriveStation,PassagePhotoUrl:"",ChangeOrderNumber:this.subOrderId,PathSuffix:"&source=shareImg"};return(0,l.GetShareImgPromise)(t).then((function(t){wx.j("nMw"),e.setData({robSharePic:t.ImgUrl})})).catch((function(){throw wx.j("NuK"),d.default.showToast("生成图片失败","none")}))},saveImageToAlbumHandle:function(){wx.j("xxW");var e=this;d.default.hideLoading(),wx.getSetting({success:function(t){wx.j("Kwc"),t.authSetting["scope.writePhotosAlbum"]?e.downloadFile().then((function(t){return t&&e.doSaveImageToAlbum()})):wx.authorize({scope:"scope.writePhotosAlbum",success:function(){wx.j("xZ6"),e.downloadFile().then((function(t){return t&&e.doSaveImageToAlbum()}))},fail:function(){wx.j("kpY"),d.default.showToast("请点击右上角设置进行相册授权"),e.setData({hasRejectAlbum:!0})}})},fail:function(e){wx.j("oi4"),d.default.showToast("授权失败","none"),console.log(e)}})},downloadFile:function(){wx.j("HjY");var e=this;return new Promise((function(t,a){var n;wx.j("JPp"),s.cwx.downloadFile({url:e.data.robSharePic,success:(n=i(r().mark((function n(i){var o,c,u;return r().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(wx.j("AiP"),200!==i.statusCode){n.next=19;break}if(!i.tempFilePath){n.next=18;break}if(!e.data.useShowShareImageMenu){n.next=14;break}if(o=e.onShareAppMessage(),c=o,console.log(c),!o.promise){n.next=12;break}return n.next=10,o.promise;case 10:u=n.sent,c=u.path;case 12:return console.log(c),n.abrupt("return",s.cwx.showShareImageMenu({path:i.tempFilePath,needShowEntrance:!0,entrancePath:c,fail:function(){wx.j("yba"),t(!1)},success:function(){wx.j("l8N"),t(!1)}}));case 14:e.setData({tempFilePath:i.tempFilePath}),t(!0),n.next=19;break;case 18:a(i);case 19:case"end":return n.stop()}}),n)}))),function(e){return n.apply(this,arguments)}),fail:function(e){wx.j("c6p"),d.default.showToast(e.errMsg||"下载失败","none")}})}))},doSaveImageToAlbum:function(){wx.j("tGu");var e=this;wx.saveImageToPhotosAlbum({filePath:e.data.tempFilePath,success:function(){wx.j("H4y"),e.setData({showMask:"showShareImage"})},fail:function(t){wx.j("nPH"),e.setData({showMask:"showShareImageWithoutSave"})}})},hideShareImage:function(){wx.j("Phz"),this.setData({showMask:""})},getBuList:function(){var e=this;wx.j("cYm"),p.buMapMixin.methods.getBuList("train_wx_robshare_bulist").then((function(t){var a;(wx.j("NOW"),t&&t.open)&&(null===(a=t.buList)||void 0===a||a.forEach((function(e){wx.j("6aO"),d.default.ubtTrace("s_trn_c_trace_10320655842",{exposureType:"normal",bizKey:"iconExp",type:e.buName})})),e.setData({buList:t.buList}))}))},goCHome:function(){wx.j("AnR"),p.buMapMixin.methods.goCHome("allianceid=30613&sid=1941252")},getHBUrlConfig:function(){var e=this;wx.j("KY4"),(0,l.getConfigInfoJSON)("train_wx_ronshare_hbintro").then((function(t){wx.j("HUA"),e.setData({ruleUrl:t.url||"https://pages.ctrip.com/ztrip/document/pyy-hbp.html?autoawaken=close&popup=close&__ares_maxage=3m&from=banner"})})).catch((function(e){return console.log(e)}))},showHBIntro:function(){wx.j("83H"),this.navigateTo({url:"../webview/webview",data:{url:this.data.ruleUrl}})},getBoostedStatus:function(){wx.j("FSG");var e=s.cwx.getStorageSync("hasBoostedOrders"),t="".concat(this.orderNumber,"_").concat(this.getOpenId());return e&&e[t]},setBoostedStatus:function(){wx.j("I0z");var e="".concat(this.orderNumber,"_").concat(this.getOpenId()),n=s.cwx.getStorageSync("hasBoostedOrders");if(n){var r=t(t({},n),{},a({},e,!0));s.cwx.setStorageSync("hasBoostedOrders",r)}else s.cwx.setStorageSync("hasBoostedOrders",a({},e,!0))},getReduceCouponInfo:function(){var e=this;if(wx.j("OZg"),this.getBoostedStatus())return d.default.promisifyModel(c.ProductSaleRecommendModal)({FromType:3}).then((function(t){var a=t.ProductList;wx.j("D0e");var n=a.find((function(e){return 5==e.ProductType}));e.setData({reduceCoupon:n}),0==(null==n?void 0:n.Status)&&d.default.ubtTrace("s_trn_c_trace_10320655842",{exposureType:"normal",bizKey:"couponSaleEntranceExposure"})}))},toReduceCouponPage:function(){wx.j("NOU"),d.default.ubtTrace("c_trn_c_10320655842",{bizKey:"couponSaleEntranceClick"}),this.navigateTo({url:"/pages/train/webview/webview",data:{url:decodeURIComponent("".concat(this.data.reduceCoupon.JumpUrl,"&oid=").concat(this.orderNumber)),needLogin:!0},confirm:function(){wx.j("PFT"),this.getReduceCouponInfo()}})},toRecallPage:function(){var e=this;wx.j("3GO");var t=[1,2].includes(this.data.acceState)?1:0;this.navigateTo({url:"/pages/train/webview/webview",data:{url:decodeURIComponent("https://m.ctrip.com/webapp/train/activity/20210707-ctrip-callback-gift/"),needLogin:!0},callback:function(){wx.j("BXb"),e.data.IsReceiveGiftPack||e.RecallPackageDetail()}}),this.ubtTraceAdapter("c_trn_c_10320655842",{bizKey:"assistRewardClick",popupStatus:t,clickStatus:this.data.IsReceiveGiftPack?1:0})},RecallPackageDetail:function(){var e=this;return wx.j("boU"),d.default.promisifyModel(c.RecallPackageDetailModel)({}).then((function(t){var a=t.IsReceiveGiftPack;wx.j("YPH"),e.setData({IsReceiveGiftPack:a})}))},ubtTraceAdapter:function(e,a){var n=arguments.length>2&&void 0!==arguments[2]&&arguments[2];wx.j("qJf");var r=3;return this.data.isSuperVip&&(r=2),"assistPopupConfirm"===a.bizKey&&d.default.ubtFuxiTrace("GCWAssistMainPage_SuccAssistPopup_click",{PageId:this.pageId,ActivityId:4}),a=n?t(t({},a),{},{userType:r}):a,d.default.ubtTrace(e,a)},tapToFollowAcconut:function(){wx.j("Tgk"),s.cwx.navigateTo({url:'/pages/train/authorise/web/web?data={"url":"https%3A%2F%2Fm.ctrip.com%2Fwebapp%2Ftrain%2Factivity%2Fctrip-official-account-event%2F%3Fsource%3Dmini-robshare-banner"}'}),d.default.ubtTrace("c_trn_c_10320655842",{bizKey:"publicAccountCouponClick"}),d.default.ubtTrace("s_trn_c_trace_10320655842",{bizKey:"publicAccountCouponQR",exposureType:"normal"})},getMoreAssistTaskList:function(e){wx.j("7Vc");var t=e.detail.taskList;this.setData({assistTaskList:t}),console.log("moreTaskDetail",t),t.length||this.setData({moreAssistTaskNotShow:!0}),this.setData({moreAssistTaskInitComplete:!0})},userAcceptMoreAssistTaskPrize:function(e){wx.j("iUs"),this.getSuperMemberInfo(),this.getBannerItemList(),this.getBuList(),this.getAcceList()},getTaskAwardData:function(e){wx.j("RJW");var t=e.detail.taskAwardData;console.log(t.receivedCount),console.log(t.totalCount),console.log(t.remaindCount)},friendHelpTest:function(){wx.j("lxc"),this.friendHelp(3)},friendHelp:function(e){var t=this;return i(r().mark((function a(){var n,i;return r().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return wx.j("5tO"),n={NickName:t.data.userInfo?t.data.userInfo.nickName:"",PhotoUrl:t.data.userInfo?t.data.userInfo.avatarUrl:"",OrderNumber:t.orderNumber,Type:e},3===e&&(n.ShareUserShareKey=t.shareUserShareKey,n.ShareKey=t.shareKey),a.next=5,d.default.promisifyModel(c.FriendHelp)(n);case 5:if(1===(i=a.sent).RetCode||-2===i.RetCode){a.next=9;break}return d.default.showToast(i.Toast||"网络开小差，请稍后再试","none"),a.abrupt("return",Promise.reject());case 9:return a.abrupt("return",Promise.resolve());case 10:case"end":return a.stop()}}),a)})))()},onClickGoToTaskPage:function(){wx.j("QNV");var e=this.data.taskRwardInfo.JumpUrl;s.cwx.navigateTo({url:"/"===e[0]?e:"/"+e}),this.setData({showMask:"assistTaskReceived"})},onClickClearTaskBtn:function(){wx.j("mCA"),this.setData({showMask:"assistTaskSucceed"})},onClickHideTaskPop:function(){wx.j("UP2"),this.setData({showMask:""})},goNewCustomerPage:function(e){wx.j("lC4");var t,a=e.target.dataset.fixed,n=this.data.newCustomerRightInfo||{},r=n.JumpUrl,i=n.AbValue;a?(t=this.data.initAcceState?4:1,d.default.ubtTrace("c_trn_c_10320655842",{bizKey:"newFixedNewcustClick",version:i})):(t=this.getBoostedStatus()?2:3,d.default.ubtTrace("c_trn_c_10320655842",{bizKey:"awaitNewGiftPopupClick",version:i,scene:this.getBoostedStatus()?2:1})),this.navigateTo({url:"".concat(r,"?scene=").concat(t)}),this.hideBackdrop()},onClickLoginAndReceive:function(){var e=this;return i(r().mark((function t(){var a;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:wx.j("0KU"),d.default.ubtTrace("c_trn_c_10320655842",{bizKey:"rewardTakenClick",version:"b",scene:e.getBoostedStatus()?1:2}),a=function(){var t=i(r().mark((function t(){var a;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.j("Ywh"),a=!1,t.prev=2,t.next=5,g.newcustomerMixin.trainGetNewGuestInfo();case 5:a=!0,t.next=10;break;case 8:t.prev=8,t.t0=t.catch(2);case 10:if(a){t.next=14;break}return d.default.showToast("抱歉，仅限火车票新用户领取","none"),e.setData({showMask:""}),t.abrupt("return");case 14:return t.next=16,g.newcustomerMixin.getNewCustomerRights(e,e.data.userCouponFromType);case 16:if(!a){t.next=27;break}return t.next=19,g.newcustomerMixin.getUserNewCustomerRight(e,e.data.userCouponFromType);case 19:if(d.default.showLoading(),!e.data.newCustomerRightInfo.IsHaveRights||!e.data.newCustomerRightInfo.RightList.length){t.next=24;break}return d.default.hideLoading(),1===e.data.newCustomerRightInfo.RightType?e.setData({showMask:"newGuestRightPop",canReceiveNewUserRights:!1}):(e.setData({showMask:""}),d.default.showToast("对不起，暂无领取资格","none")),t.abrupt("return");case 24:return t.abrupt("return",g.newcustomerMixin.checkCanReceiveNewCustomerRight().then((function(){return g.newcustomerMixin.getNewCustomerRights(e,e.data.userCouponFromType)})).then((function(){return wx.j("yRT"),g.newcustomerMixin.receiveNewCustomerRight(e.data.userCouponFromType,rightType,{OpenId:s.cwx.cwx_mkt.openid||""})})).then((function(){wx.j("77U"),e.data.newCustomerRightInfo.RightList.length&&(d.default.hideLoading(),d.default.showToast("恭喜你，领取成功","none"),e.setData({showMask:"newGuestRightPop",canReceiveNewUserRights:!1}))})).catch((function(){wx.j("mol"),d.default.hideLoading(),d.default.showToast("抱歉，仅限火车票新用户领取","none"),e.setData({showMask:""})})));case 27:d.default.hideLoading(),d.default.showToast("抱歉，仅限火车票新用户领取","none"),e.setData({showMask:""});case 30:case"end":return t.stop()}}),t,null,[[2,8]])})));return function(){return t.apply(this,arguments)}}(),s.cwx.user.isLogin()?a():e.ctripLogin().then((function(){wx.j("gxy"),a()})).catch((function(){wx.j("myy"),d.default.hideLoading()}));case 4:case"end":return t.stop()}}),t)})))()},onClickGoToBuyTicket:function(){var e=this;return i(r().mark((function t(){var a,n;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.j("Zbz"),e.setData({loginBtnClick:!1}),n=[{id:"VpOfhossUQuSqtd9nISbYtxvVsM3z-45ZgFF3PU0a9Q",FromType:18,ActivityCode:"newGuestBuyTicket"},{id:"F3HaACHAEbOpFkpTQIr65zjhjlCX3hY4IMqPLePVIpY",FromType:18,ActivityCode:"newGuestBuyTicket"}],t.next=5,e.handleSubIds(["VpOfhossUQuSqtd9nISbYtxvVsM3z-45ZgFF3PU0a9Q","F3HaACHAEbOpFkpTQIr65zjhjlCX3hY4IMqPLePVIpY"],n);case 5:f.subscribeMixin.requestSubscribe(n,{OpenID:(null===(a=s.cwx.cwx_mkt)||void 0===a?void 0:a.openid)||""}).then((function(t){wx.j("AtR"),e.setData({subscribeGuideFlag:!1}),e.hideBackdrop(),s.cwx.navigateTo({url:w.shared.isTrainApp?"/pages/trainAuto/index/index":"/pages/train/index/index"})})).catch((function(t){return e.setData({subscribeGuideFlag:!1})}));case 6:case"end":return t.stop()}}),t)})))()},onClickGoToNewGuestActivity:function(e){wx.j("0og");var t=e.currentTarget.dataset.jumpurl;this.navigateTo({url:t})},ctripLogin:function(){return wx.j("0rI"),new Promise((function(e,t){wx.j("Koa"),s.cwx.user.login({callback:function(a){var n=this;wx.j("yJl"),0==a.ReturnCode?(h.TrainBookStore.setAttr("auth",s.cwx.user.auth),(0,l.getUserBindedPhoneNumber)().then((function(e){wx.j("3du"),e&&(n.userBindedMobile=e,n.setData({mobile:e}))})),this.setData({isLogin:!0}),e()):t()}})}))},checkPopHasShow:function(e){var t=!(arguments.length>1&&void 0!==arguments[1])||arguments[1];if(wx.j("rPv"),"newGuestRightUpPop"===e){var a=h.TrainActStore.getAttr("ROBSHARELASTVIEWDATE")||"",n=(new u.default).format("Y-m-d");n!==a&&(h.TrainActStore.setAttr(e.toUpperCase(),null),h.TrainActStore.setAttr("ROBSHARELASTVIEWDATE",n))}return!(!h.TrainActStore.getAttr(e.toUpperCase())||!h.TrainActStore.getAttr(e.toUpperCase()).oids.includes(this.orderNumber))||(t&&this.setData({showMask:e}),this.setStorageOids(e.toUpperCase()),!1)},setStorageOids:function(e){wx.j("XPv");var t=h.TrainActStore.getAttr(e)?h.TrainActStore.getAttr(e).oids:[];t.push(this.orderNumber),t=Array.from(new Set(t)),h.TrainActStore.setAttr(e,{oids:t})},onClickReshare:function(e){var t=this;return i(r().mark((function a(){var n,i,s,o,c,u,l,p;return r().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(wx.j("w5a"),t.sendFuxiTraceLog("TCWIndependentAssist_InviteAssist_click"),1!==t.data.hideShareFlag){a.next=5;break}return t.saveAndShowPost(),a.abrupt("return");case 5:if(t.shareTriggered=new Date,s=[{id:"BsQ-j76DZe4wkyVw-3qnZ-U2qwGCH9ugw-xyuBIwbXs",FromType:17,ActivityCode:"SecondShareUser"},{id:"VpOfhossUQuSqtd9nISbYtxvVsM3z-45ZgFF3PU0a9Q",FromType:17,ActivityCode:"SecondShareUser"},{id:"F3HaACHAEbOpFkpTQIr65zjhjlCX3hY4IMqPLePVIpY",FromType:17,ActivityCode:"SecondShareUser"}],!(t.data.reshareInfo&&t.data.reshareInfo.HasHelpFriendCount<=t.data.reshareInfo.NeedHelpFriendCount)){a.next=13;break}if(h.TrainActStore.getAttr("reshare-has-subscribe")&&null!==(c=h.TrainActStore.getAttr("reshare-has-subscribe"))&&void 0!==c&&null!==(u=c.oids)&&void 0!==u&&u.includes(t.orderNumber)&&(null===(l=h.TrainActStore.getAttr("reshare-has-subscribe"))||void 0===l?void 0:l.openId)===t.getOpenId()){a.next=13;break}return p=["BsQ-j76DZe4wkyVw-3qnZ-U2qwGCH9ugw-xyuBIwbXs","VpOfhossUQuSqtd9nISbYtxvVsM3z-45ZgFF3PU0a9Q","F3HaACHAEbOpFkpTQIr65zjhjlCX3hY4IMqPLePVIpY"],a.next=12,t.handleSubIds(p,s);case 12:f.subscribeMixin.requestSubscribe(s,{OpenID:t.getOpenId(),OrderNumber:t.orderNumber}).then((function(e){var a=e.errMsg;if(wx.j("O7X"),t.setData({subscribeGuideFlag:!1}),a)return o=2,void d.default.showToast("订阅失败，请稍后重试","none");o=1,d.default.showToast("订阅成功","none");var n=h.TrainActStore.getAttr("reshare-has-subscribe")?h.TrainActStore.getAttr("reshare-has-subscribe").oids:[];n.push(t.orderNumber),n=Array.from(new Set(n)),h.TrainActStore.setAttr("reshare-has-subscribe",{oids:n,openId:t.getOpenId()})})).catch((function(e){wx.j("iaL"),t.setData({subscribeGuideFlag:!1}),o=2,d.default.showToast("订阅失败，请稍后重试","none")}));case 13:"inviteFriendAssistClick"===(null===(n=e.target)||void 0===n||null===(i=n.dataset)||void 0===i?void 0:i.ubtKey)&&d.default.ubtTrace("c_trn_c_10320655842",{bizKey:"inviteFriendAssistClick",exposureType:"normal",subResult:o});case 14:case"end":return a.stop()}}),a)})))()},onClickReshareRuleBtn:function(){wx.j("jsO"),this.setData({showMask:"reshareRule"})},setTaskNavigateCountDown:function(e){var t=this;wx.j("Ff9");var a=3;this.setData({taskCountDownText:"".concat(a,"秒后自动跳转")});var n=setInterval((function(){wx.j("Xmi"),0===a?(clearInterval(t.data.assistTaskInterval),t.setData({assistTaskInterval:null}),s.cwx.navigateTo({url:"/"===e[0]?e:"/"+e}),t.setData({showMask:""})):(a--,t.setData({taskCountDownText:"".concat(a,"秒后自动跳转")}))}),1e3);this.setData({assistTaskInterval:n})},getPreSaleDays:function(){var e=this;return i(r().mark((function t(){var a;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.j("vkK"),t.next=3,(0,l.getConfigInfoJSON)("sale-day-12306");case 3:a=t.sent,e.setData({preSaleData:a});case 5:case"end":return t.stop()}}),t)})))()},handleSubIds:function(e,t,a){var n=this;return i(r().mark((function i(){var s,o,c,u,d;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(wx.j("e6e"),!((s=t.filter((function(e){return!e.status}))).length>0)){r.next=13;break}return r.next=5,f.subscribeMixin.getNotLongSubIds(e);case 5:if(o=r.sent,!((c=s.filter((function(e){return o.includes(e.id)}))).length>0)){r.next=13;break}if(!a){r.next=11;break}return n.setData({showOneTagToOpen:!0}),r.abrupt("return");case 11:d=null===(u=j.find((function(e){return e.id===c[0].id})))||void 0===u?void 0:u.videoSrc,n.setData({subscribeGuideFlag:!0,subVideoSource:d});case 13:case"end":return r.stop()}}),i)})))()},getQconfig:function(){var e=this;return i(r().mark((function t(){var a,n,i,s,o;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.j("W3N"),a={keys:["jiasu-marketing-banner","wechat-mini-task-components-rule"]},t.next=4,d.default.promisifyModel(c.getConfigByKeysModel)(a);case 4:if(n=t.sent,i=n.resultCode,s=n.resultMessage,o=n.configs,1==i){t.next=10;break}throw new Error(s);case 10:o.forEach((function(t){var a=t.key,n=t.data;wx.j("xPg"),"jiasu-marketing-banner"==a&&(e.setData({robCalendar:n}),e.fillCalendarData()),"wechat-mini-task-components-rule"==a&&e.setData({ruleDesc:n.actCenterRule})}));case 11:case"end":return t.stop()}}),t)})))()},getMoreShareQconfig:function(){var e=this;wx.j("Bzp");(0,c.getConfigByKeysModel)({keys:["wechat_mini_grab_share"]},(function(t){wx.j("6xY");var a=t.resultCode,n=t.resultMessage,r=t.configs;if(1!=a)throw new Error(n);r.forEach((function(t){var a=t.key,n=t.data;wx.j("jkW"),"wechat_mini_grab_share"==a&&(e.setData({closeEnterpriseMoreShare:n[w.shared.traceChannel].closeEnterpriseMoreShare,closeAssistTaskContainer:n[w.shared.traceChannel].closeAssistTaskContainer,useShowShareImageMenu:n[w.shared.traceChannel].useShowShareImageMenu}),n[w.shared.traceChannel].closeRobSharePageShare&&s.cwx.hideShareMenu())}))}))},initSync12306OrderInfo:function(){var e=arguments;return i(r().mark((function t(){var a,n,i,o,c,u;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(a=e.length>0&&void 0!==e[0]&&e[0],wx.j("ZtQ"),n=h.TrainBookStore.get(),i=!!a||s.cwx.user.auth===n.auth,!(s.cwx.user.isLogin()&&n&&i)){t.next=22;break}if(t.prev=5,null!=(o=n.bind12306)&&o.name){t.next=9;break}throw"无12306账号";case 9:if(t.t0=n.mobile,t.t0){t.next=14;break}return t.next=13,(0,l.getUserBindedPhoneNumber)();case 13:t.t0=t.sent;case 14:return c=t.t0,u={channel:"WX",mobilePhone:c,userName12306:d.default.encodeAES(o.name),actionType:2},t.next=18,(0,l.Sync12306OrderInfoPromise)(u);case 18:t.next=22;break;case 20:t.prev=20,t.t1=t.catch(5);case 22:case"end":return t.stop()}}),t,null,[[5,20]])})))()},getToolbarAfterAssistQconfig:function(){var e=this;wx.j("PIg"),this.initSync12306OrderInfo();var t={keys:["robshare-toolbar-after-assist"]};(0,c.GetUserTag)({},(function(a){wx.j("EYr"),1===a.RetCode&&e.setData({toolbarTagAfterAssist:{houbuTag:a.UserTag>>1,syncTag:a.UserTag>>0}}),(0,c.getConfigByKeysModel)(t,(function(t){wx.j("NXi");var a=t.resultCode,n=t.resultMessage,r=t.configs;if(1!=a)throw new Error(n);r.forEach((function(t){var a=t.key,n=t.data;wx.j("6gG"),"robshare-toolbar-after-assist"==a&&(n.usertagSwitch&&n.toolsConfig.forEach((function(t){wx.j("6zs"),"ticketquery"===t.key&&e.data.toolbarTagAfterAssist.houbuTag&&(t.tag="测得准"),"online"===t.key&&e.data.toolbarTagAfterAssist.syncTag&&(t.tag="免费换")})),e.setData({toolbarAfterAssist:n}))}))}))}))},getSuperPowerLotteryConfig:function(){var e=this;wx.j("gTl");(0,c.getConfigByKeysModel)({keys:["ctrip-train-super-power-lottery"]},(function(t){wx.j("Msj");var a=t.resultCode,n=t.resultMessage,r=t.configs;if(1!=a)throw new Error(n);r.forEach((function(t){var a=t.key,n=t.data;wx.j("Ljt"),"ctrip-train-super-power-lottery"==a&&e.setData({isShowSuperPowerLottery:n.isOpen})}))}))},fillCalendarData:function(){var e,a;wx.j("U7W");var n=this.data,r=n.robCalendar,i=r.expireDateTime,s=r.holidayDateTime,o=r.beginDateTime,c=r.lunarList,l=n.preSaleData,h=(void 0===l?{preSaleDays:15}:l).preSaleDays,p=Date.now(),g=new Date(o).getTime(),f=new Date(i).getTime(),w=p>=g&&p<=f,b=new u.default(p).addDay(h-1).getTime(),x=new u.default(b).format("Y-m-d H:i:s"),m=new u.default(b).format("Y-m-d"),v=new Date(s).getTime(),T=Math.ceil((v-b)/864e5),C=function(e,t){if(wx.j("OU7"),null==e||!t)return"";var a,n="";if(e>0){var r;n=null==t||null===(r=t.preSellDayTitle)||void 0===r?void 0:r.replace(/\${(.+)\}/g,(function(){return e})),a=null==t?void 0:t.buttonName}else 0===e?(n=null==t?void 0:t.currSellDayTitle,a=null==t?void 0:t.currSellButtonName):(n=null==t?void 0:t.afterSellDayTitle,a=null==t?void 0:t.afterButtonName);return{title:n,buttonName:a}};this.setData({robCalendar:t(t({},this.data.robCalendar),{},{show:w,sellDateTime:x,holidayOffsetDay:T,lunar:c[m],buttonName:null===(e=C(T,this.data.robCalendar))||void 0===e?void 0:e.buttonName,subTitle:null===(a=C(T,this.data.robCalendar))||void 0===a?void 0:a.title,month:(new Date(b).getMonth()+1).toString().padStart(2,"0"),day:new Date(b).getDate().toString().padStart(2,"0")})}),this.setRobCalendarDesc(),w&&this.data.robCalendar.open&&d.default.ubtTrace("s_trn_c_trace_10320655842",{exposureType:"normal",bizKey:"calendarEnterExposure",userType:this.data.canReceiveNewUserRights?1:2})},setRobCalendarDesc:function(){var e=this;wx.j("7A6");var t=0;this.calendarTimer||(this.calendarTimer=setInterval((function(){wx.j("Qog"),e.setData({calendarDescTrigger:t%2==0}),++t>=e.data.robCalendar.descList.length&&(t=0)}),3e3))},goCalendarPage:function(e){var t,a;wx.j("99I"),d.default.ubtTrace("c_trn_c_10320655842",{bizKey:"calendarEnterClick",userType:this.data.canReceiveNewUserRights?1:2});var n=this.data.robCalendar.jumpUrlNew+(null!==(t=e.target.dataset)&&void 0!==t&&t.anchor?"&anchor=".concat(null===(a=e.target.dataset)||void 0===a?void 0:a.anchor):"");this.navigateTo({url:"/pages/trainActivity/twebview/index?url=".concat(encodeURIComponent(n),"&bgColor=2893FF&ftColor")})},getTrainSuperPowerUnlockInfoFunc:function(){var e=this;wx.j("Hlg"),(0,c.GetTrainSuperPowerUnlockInfo)({orderNumber:this.orderNumber},(function(a){wx.j("mWe"),console.log("GetTrainSuperPowerUnlockInfo",a),e.setData({superPowerInfo:t({shareKey:a.shareKey},a.expirencedPower)})}))},handleShowRule:function(){wx.j("uUy"),this.setData({showTaskRulePanel:!0}),console.log(this.data.showTaskRulePanel)},handleCloseRule:function(){wx.j("nWu"),this.setData({showTaskRulePanel:!1})},onClickWindow:function(){wx.j("7Er"),console.log("wndow click",new Date,this.shareTriggered),this.shareTriggered&&new Date-this.shareTriggered>500&&(this.shareTriggered=0,s.cwx.sendUbtByPage.ubtMetric({name:"train_tinyapp_shareerror_metric",value:1}))},hideNewGuestRightPopBackDrop:function(){wx.j("92M"),this.setData({showMask:"",loginBtnClick:!1})},showBlindBoxAssistPop:function(){var e=this;return i(r().mark((function t(){var a,n,i;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.j("F0e"),a={FromType:1,Channel:"WX"},n=[{BgColor:"https://images3.c-ctrip.com/train/activity/20230724-ctrip-PointBlindBox/img-guilvse.png",CityName:"隐藏款",Image:"https://images3.c-ctrip.com/train/activity/20230724-ctrip-PointBlindBox/img-yingcang1.png",Desc:"任意的目的地"},{BgColor:"https://images3.c-ctrip.com/train/activity/20230724-ctrip-PointBlindBox/img-fensess.png",CityName:"隐藏款",Image:"https://images3.c-ctrip.com/train/activity/20230724-ctrip-PointBlindBox/img-yingcang2.png",Desc:"任意的目的地"},{BgColor:"https://images3.c-ctrip.com/train/activity/20230724-ctrip-PointBlindBox/img-huangse.png",CityName:"隐藏款",Image:"https://images3.c-ctrip.com/train/activity/20230724-ctrip-PointBlindBox/img-yingcang3.png",Desc:"任意的目的地"}],t.next=5,d.default.promisifyModel(c.getBlindBoxCity)(a);case 5:9===(i=t.sent).CityList.length?(i.CityList.splice(2,1,n[0]),i.CityList.splice(4,1,n[1]),i.CityList.splice(6,1,n[2]),e.setData({blindBoxCityList:i.CityList,showMask:"blind-box-assist-pop"}),d.default.ubtTrace("s_trn_c_trace_10320655842",{bizKey:"popupExposure",scene:7})):(d.default.ubtTrace("s_trn_c_trace_10320655842",{bizKey:"popupExposure",scene:0}),d.default.ubtFuxiTrace("GCWAssistMainPage_SuccAssistPopup_exposure",{PageId:e.pageId,ActivityId:4}),e.setData({showMask:"success-pkg"}));case 7:case"end":return t.stop()}}),t)})))()},assistAlertPopHandler:function(){var e=this;return i(r().mark((function t(){var a,n,i,o,c,u,l;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(wx.j("Ml9"),a=e.data,n=a.GrabAccelNumber,i=a.CouponDesc,o=a.sceneType,c=a.assistTaskList,t.prev=2,u={Type:5},e.setData({assistAlertInfo:u}),!(5===u.Type&&(null==c?void 0:c.length)>0)||"G"!==o&&"H"!==o){t.next=11;break}return s.cwx.Observer.addObserverForKey("mkt_task_event",(function(t){wx.j("HX8");var a=t.eventName,n=t.data;if("videoModal"===a){var r=n.status;n.reason;e.setData({showMask:""}),console.log("taskData",n),"openFail"===r?(d.default.ubtTrace("s_trn_c_trace_10320655842",{bizKey:"popupExposure",scene:0}),d.default.ubtFuxiTrace("GCWAssistMainPage_SuccAssistPopup_exposure",{PageId:e.pageId,ActivityId:4}),e.setData({showMask:"success-pkg",CouponDesc:i})):"openSuccess"===r&&(d.default.ubtTrace("s_trn_c_trace_10320655842",{exposureType:"normal",bizKey:"watchVedioExposure"}),d.default.ubtTrace("s_trn_c_trace_10320655842",{bizKey:"popupExposure",scene:5}),e.setData({needPopClose:!0})),"clickBtn"===r&&d.default.ubtTrace("c_trn_c_10320655842",{bizKey:"watchVedioClick"}),"clickBtn"!==r&&"close"!==r||e.setData({needPopClose:!1})}})),l={assistCount:e.data.accePackages[e.data.curPkgIdx]||n,awardText:i?"恭喜你获得".concat(i):""},e.data.hideJifenFlag||(l.awardText="感谢助力送你1个携程积分盒 >","https://m.ctrip.com/webapp/train/yun/ctrip-train-account-assist/integralraffle?isHideNavBar=YES&source=wechatminirobshare",l.jumpUrl="/pages/trainActivity/twebview/index?url=".concat(encodeURIComponent("https://m.ctrip.com/webapp/train/yun/ctrip-train-account-assist/integralraffle?isHideNavBar=YES&source=wechatminirobshare"))),s.cwx.Observer.noti("train_task_event",{eventName:"assistSuccess",data:l}),t.abrupt("return");case 11:if(7!==u.Type){t.next=15;break}return t.next=14,e.showBlindBoxAssistPop();case 14:return t.abrupt("return",t.sent);case 15:if(1!==u.Type){t.next=18;break}return d.default.ubtFuxiTrace("GCWAssistMainPage_SuccAssistPopup_exposure",{PageId:e.pageId,ActivityId:1}),t.abrupt("return",e.setData({showMask:"special-arm-assist-pop"}));case 18:if(2!==u.Type){t.next=21;break}return d.default.ubtFuxiTrace("GCWAssistMainPage_SuccAssistPopup_exposure",{PageId:e.pageId,ActivityId:2}),t.abrupt("return",e.setData({showMask:"replace-seat-assist-pop"}));case 21:if(6!==u.Type){t.next=27;break}return t.next=24,e.getLostUserPopDetail();case 24:if(!e.data.lostUserPopDetail.ShowLostUserRight){t.next=27;break}return d.default.ubtFuxiTrace("GCWAssistMainPage_SuccAssistPopup_exposure",{PageId:e.pageId,ActivityId:3}),t.abrupt("return",e.setData({showMask:"lost-user-assist-pop"}));case 27:e.sendFuxiTraceLog("TCWIndependentAssist_SuccessAssist_exposure"),e.sendFuxiTraceLog("TCWIndependentAssist_SuccessAssistPage_exposure"),d.default.ubtTrace("s_trn_c_trace_10320655842",{bizKey:"popupExposure",scene:0}),d.default.ubtFuxiTrace("GCWAssistMainPage_SuccAssistPopup_exposure",{PageId:e.pageId,ActivityId:4}),e.setData({showMask:"success-pkg",CouponDesc:i}),t.next=42;break;case 34:t.prev=34,t.t0=t.catch(2),console.error("助力弹窗："+t.t0.message),e.sendFuxiTraceLog("TCWIndependentAssist_SuccessAssist_exposure"),e.sendFuxiTraceLog("TCWIndependentAssist_SuccessAssistPage_exposure"),d.default.ubtTrace("s_trn_c_trace_10320655842",{bizKey:"popupExposure",scene:0}),d.default.ubtFuxiTrace("GCWAssistMainPage_SuccAssistPopup_exposure",{PageId:e.pageId,ActivityId:4}),e.setData({showMask:"success-pkg",CouponDesc:i});case 42:case"end":return t.stop()}}),t,null,[[2,34]])})))()},onClickSpecialArmJumpBtn:function(){wx.j("rTC"),d.default.ubtFuxiTrace("GCWAssistMainPage_SuccAssistPopup_click",{PageId:this.pageId,ActivityId:1}),this.navigateTo({url:this.data.assistAlertInfo.JumpUrl})},onClickReplaceSeatJumpBtn:function(){wx.j("Tnv"),d.default.ubtFuxiTrace("GCWAssistMainPage_SuccAssistPopup_click",{PageId:this.pageId,ActivityId:2}),this.navigateTo({url:this.data.assistAlertInfo.JumpUrl})},onClickBlindBoxJumpBtn:function(){wx.j("QaC"),d.default.ubtTrace("c_trn_c_10320655842",{bizKey:"popupClick",scene:7}),this.navigateTo({url:this.data.assistAlertInfo.JumpUrl})},onClickTools:function(e){wx.j("jGH");var t=e.currentTarget.dataset.index;d.default.ubtFuxiTrace("GCWAssistMainPage_ToolModule_click",{PageId:this.pageId,ActivityId:t+1});var a=this.data.toolbarAfterAssist.toolsConfig[t],n=h.TrainBookStore.getAttr("mobile")||"",r=h.TrainBookStore.getAttr("bind12306");if("online"===a.key){var i="".concat(a.link,"&userName12306=").concat((null==r?void 0:r.name)||"","&hideShare=true"),s="/pages/trainActivity/twebview/index?url=".concat(encodeURIComponent(i));return this.navigateTo({url:s})}if("ticketquery"===a.key){var o="".concat(a.link,"&userName12306=").concat((null==r?void 0:r.name)||"","&mobile=").concat(n,"&hideShare=true"),c="/pages/trainActivity/twebview/index?url=".concat(encodeURIComponent(o));return this.navigateTo({url:c})}return this.navigateTo({url:"/pages/trainActivity/twebview/index?url=".concat(encodeURIComponent(a.link))})},showNewOrLostRightsInfoAfterAssist:function(){var e=this;return i(r().mark((function t(){var a,n,i;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(wx.j("Iq2"),!e.data.isAccelerating||0!=e.data.acceState){t.next=3;break}return t.abrupt("return");case 3:if(e.data.isAccelerating){t.next=5;break}return t.abrupt("return");case 5:return a=e,n=!1,t.prev=7,t.next=10,g.newcustomerMixin.trainGetNewGuestInfo();case 10:n=!0,t.next=15;break;case 13:t.prev=13,t.t0=t.catch(7);case 15:if(!n){t.next=20;break}return t.next=18,g.newcustomerMixin.getUserNewCustomerRightOnly(a,e.data.userCouponFromType,"newCustomerRightInfoAfterAssist");case 18:t.next=29;break;case 20:return i={Channel:"wx",SceneId:"TS-11"},t.prev=21,t.next=24,(0,l.receiveLossGift)(i);case 24:t.next=28;break;case 26:t.prev=26,t.t1=t.catch(21);case 28:e.getLostUserPopDetail();case 29:case"end":return t.stop()}}),t,null,[[7,13],[21,26]])})))()},getLostUserPopDetail:function(){var e=this;return i(r().mark((function t(){var a,n,i,s,o,c,u,d,h,p,g,f,w;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.j("wUa"),a={Channel:"wx",SceneId:"TS-11"},t.next=4,(0,l.getLossGiftDetail)(a);case 4:n=t.sent,i=n.EntranceGiftList,s=void 0===i?[]:i,o=n.AlertType,c=n.Price,u=n.RuleUrl,d=n.CrowdId,h=n.AlertTitle,p=n.AlertSubTitle,g=n.AlertGiftList,f=void 0===g?[]:g,w=n.AlertTip,"LossGift"===o&&null!=s&&s.length&&null!=f&&f.length&&(e.setData({lostUserPopDetail:{EntranceGiftList:s,ShowLostUserRight:!0,Price:c,RuleUrl:u,CrowdId:d,AlertTitle:h,AlertSubTitle:p,AlertGiftList:f,AlertTip:w}}),e.sendFuxiTraceLog("TCWIndependentAssist_NewLostModule_exposure"));case 7:case"end":return t.stop()}}),t)})))()},goJifenRulePage:function(){wx.j("Q86");this.navigateTo({url:"/pages/trainActivity/twebview/index?url=".concat(encodeURIComponent("https://m.ctrip.com/webapp/train/activity/static/ctrip/ctrip-common-config-page.html?configId=4p3ccA5Mb_"))})},goJifenIndexPage:function(e){wx.j("PhQ"),d.default.ubtFuxiTrace("GCWAssistMainPage_switchPointPageButton_click",{PageId:this.pageId,Type:e.currentTarget.dataset.type}),this.sendFuxiTraceLog("TCWIndependentAssist_PointsButton_click");this.navigateTo({url:"/pages/trainActivity/twebview/index?url=".concat(encodeURIComponent("https://m.ctrip.com/webapp/train/yun/ctrip-train-account-assist/integralraffle?isHideNavBar=YES&source=wechatminirobshare"))})},initHideJifenFlag:function(){var e=this;return i(r().mark((function t(){var a,n,i,s,o,c;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.j("kTS"),t.prev=1,t.next=4,(0,l.getOrderHelpScenePromise)({OrderNumber:e.subOrderId||e.orderNumber,FromType:1});case 4:(a=t.sent).SceneInfoList&&a.SceneInfoList.length&&(n=a.SceneInfoList[0],i=n.SceneType,s=n.Status,o=n.IsShow,w.shared.isCtripApp&&e.setData({isAssistLimit:e.data.isAssistLimit&&s}),e.setData({sceneType:i,sceneTypeStatus:s,sceneTypeIsShow:o})),c=3!==a.HelpScene,e.setData({hideJifenFlag:c}),t.next=12;break;case 10:t.prev=10,t.t0=t.catch(1);case 12:case"end":return t.stop()}}),t,null,[[1,10]])})))()},sendFuxiTraceLog:function(e,a){wx.j("zNR"),d.default.ubtFuxiTrace(e,t({PageId:"10650140764",orderId:this.orderNumber,statement:this.data.initAcceState?1:0,LoginStatus:this.data.isLogin?1:2,Status:this.getBoostedStatus()?1:0,ABname:"240306_TRN_duli",AbtestGroup:"B",Source:this.ref?1:2},a))},bindUidOrderIdOnTrainAccountAssist:function(){var e=this;return i(r().mark((function t(){var a,n,i;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.j("Rmp"),a=w.shared.isCtripApp?e.ref?"mini_ref_zhuban":"mini_zhuban":"L"===e.data.sceneType?e.ref?"mini_wechat_ref_duliban":"mini_wechat_duliban":"K"===e.data.sceneType?e.ref?"mini_shipinhao_like_ref_duliban":"mini_shipinhao_like_duliban":"F"===e.data.sceneType?e.ref?"mini_shipinhao_ref_duliban":"mini_shipinhao_duliban":e.ref?"mini_ref_duliban":"mini_duliban",t.prev=2,t.next=5,(0,l.bindUidOrderIdOnTrainAccountAssist)({openId:null===(n=s.cwx.cwx_mkt)||void 0===n?void 0:n.openid,orderId:e.orderNumber,subOrderId:e.subOrderId,source:a,unionId:s.cwx.cwx_mkt.unionid,from:"wecom_assist",extension:JSON.stringify({sceneType:1,arriveStation:e.data.ArriveStation,stuFlag:Number(e.stuFlag)})});case 5:if(1===(i=t.sent).resultCode){t.next=8;break}throw new Error(i.resultMessage);case 8:t.next=14;break;case 10:throw t.prev=10,t.t0=t.catch(2),d.default.showToast("网络开小差啦，请稍后再试吧~","none"),new Error(t.t0);case 14:case"end":return t.stop()}}),t,null,[[2,10]])})))()},assistButtonClickMetric:function(){wx.j("aMi"),(0,b.alertMetric)("ctrip_train_assist_button_click",{loginFlag:this.data.isLogin,sceneType:this.data.sceneType,assistButtonClick:"1"})},assistResultMetric:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"success",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"";wx.j("exA"),(0,b.alertMetric)("ctrip_train_assist_result",{status:e,failReason:t,sceneType:this.data.sceneType})},wechatEnterpriseModalExpousreMetric:function(){wx.j("2aD"),(0,b.alertMetric)("ctrip_train_duliban_assist_wechat_enterprise_modal",{showWechatEnterpriseModal:"1"})}};function L(e){if(wx.j("nd3"),!e)return"";var t;try{(t=e.message?e.message.toString():JSON.stringify(e)).length>50&&(t=t.slice(0,50))}catch(e){t="trunc fail"}return t}d.default.useMixin(P,[x.default]),d.default.useMixin(P,[m.default]),(0,o.default)(P);
},{isPage:true,isComponent:true,currentFile:'pages/train/robshare/skyline.js'});require("pages/train/robshare/skyline.js");$gwx45_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_3 || [];
function gz$gwx45_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'unlimitQRCode'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_3=true;
var x=['./pages/train/double/unlimitQRCode/unlimitQRCode.wxml','../../common/components/unlimitQRCode/unlimitQRCode.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_3_1()
var xWB=e_[x[0]].i
_ai(xWB,x[1],e_,x[0],1,1)
var oXB=_v()
_(r,oXB)
var fYB=_oz(z,0,e,s,gg)
var cZB=_gd(x[0],fYB,e_,d_)
if(cZB){
var h1B={}
var cur_globalf=gg.f
oXB.wxXCkey=3
cZB(h1B,h1B,oXB,gg)
gg.f=cur_globalf
}
else _w(fYB,x[0],2,14)
xWB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/double/unlimitQRCode/unlimitQRCode.wxml'] = [$gwx45_XC_3, './pages/train/double/unlimitQRCode/unlimitQRCode.wxml'];else __wxAppCode__['pages/train/double/unlimitQRCode/unlimitQRCode.wxml'] = $gwx45_XC_3( './pages/train/double/unlimitQRCode/unlimitQRCode.wxml' );
	;__wxRoute = "pages/train/double/unlimitQRCode/unlimitQRCode";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/double/unlimitQRCode/unlimitQRCode.js";define("pages/train/double/unlimitQRCode/unlimitQRCode.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../common/TPage")),i=require("../../common/components/unlimitQRCode/unlimitQRCode"),r=Object.assign({},i.unlimitQRCode);r.pageId="10650009408",(0,e.default)(r);
},{isPage:true,isComponent:true,currentFile:'pages/train/double/unlimitQRCode/unlimitQRCode.js'});require("pages/train/double/unlimitQRCode/unlimitQRCode.js");$gwx45_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_4 || [];
function gz$gwx45_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cwxAuthFloat'])
Z([[2,'||'],[[7],[3,'configLoading']],[[7],[3,'wechatCheckFlag']]])
Z([[7],[3,'wechatCheckFlag']])
Z([[2,'!'],[[7],[3,'rejectAuth']]])
Z([[7],[3,'rejectAuth']])
Z([[7],[3,'securityTipVisible']])
Z([[7],[3,'popMask']])
Z([[7],[3,'submitLoadingVisible']])
Z([3,'item'])
Z([[7],[3,'submitLoadingStatus']])
Z([3,'name'])
Z([3,'row'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'status']],[1,1]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'status']],[1,2]])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_4=true;
var x=['./pages/train/face/face.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_4_1()
var c3B=_n('perinfo-protect-float')
_(r,c3B)
var o4B=_n('authorizationFloat')
_rz(z,o4B,'id',0,e,s,gg)
_(r,o4B)
var l5B=_n('view')
var a6B=_v()
_(l5B,a6B)
if(_oz(z,1,e,s,gg)){a6B.wxVkey=1
var b9B=_v()
_(a6B,b9B)
if(_oz(z,2,e,s,gg)){b9B.wxVkey=1
}
b9B.wxXCkey=1
}
else{a6B.wxVkey=2
var o0B=_v()
_(a6B,o0B)
if(_oz(z,3,e,s,gg)){o0B.wxVkey=1
}
var xAC=_v()
_(a6B,xAC)
if(_oz(z,4,e,s,gg)){xAC.wxVkey=1
}
var oBC=_v()
_(a6B,oBC)
if(_oz(z,5,e,s,gg)){oBC.wxVkey=1
}
o0B.wxXCkey=1
xAC.wxXCkey=1
oBC.wxXCkey=1
}
var t7B=_v()
_(l5B,t7B)
if(_oz(z,6,e,s,gg)){t7B.wxVkey=1
}
var e8B=_v()
_(l5B,e8B)
if(_oz(z,7,e,s,gg)){e8B.wxVkey=1
var fCC=_v()
_(e8B,fCC)
var cDC=function(oFC,hEC,cGC,gg){
var lIC=_n('view')
_rz(z,lIC,'class',11,oFC,hEC,gg)
var aJC=_v()
_(lIC,aJC)
if(_oz(z,12,oFC,hEC,gg)){aJC.wxVkey=1
}
var tKC=_v()
_(lIC,tKC)
if(_oz(z,13,oFC,hEC,gg)){tKC.wxVkey=1
}
aJC.wxXCkey=1
tKC.wxXCkey=1
_(cGC,lIC)
return cGC
}
fCC.wxXCkey=2
_2z(z,9,cDC,e,s,gg,fCC,'item','index','name')
}
a6B.wxXCkey=1
t7B.wxXCkey=1
e8B.wxXCkey=1
_(r,l5B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/face/face.wxml'] = [$gwx45_XC_4, './pages/train/face/face.wxml'];else __wxAppCode__['pages/train/face/face.wxml'] = $gwx45_XC_4( './pages/train/face/face.wxml' );
	;__wxRoute = "pages/train/face/face";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/face/face.js";define("pages/train/face/face.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../@babel/runtime/helpers/regeneratorRuntime"),o=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../cwx/cwx"),n=e(require("../common/TPage")),c=require("../common/model"),s=require("../common/common"),r=e(require("../common/util")),d=require("../common/trainConfig"),u=[{name:"检测图片质量",status:0},{name:"人证安全一致性",status:0}],h={checkPerformance:!0,pageId:"10650049942",data:{cameraWidth:460,cameraHeight:640,fromType:-1,photos:[],rejectAuth:!1,countdown:3,submitLoadingStatus:u,submitLoadingVisible:!1,isAndroid:r.default.isAndroid(),configLoading:!0,wechatCheckFlag:!1},onLoad:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},a=t.fromType,o=void 0===a?0:a,i=t.userName,n=void 0===i?"":i,c=t.displayName,s=void 0===c?"":c,d=t.certificationInfo,u=void 0===d?{}:d,h=t.h5Url,l=void 0===h?"":h,m=t.loginPW,f=void 0===m?"":m,g=t.autoBack,p=void 0===g?"":g,w=t.autoBackNoSearch;this.setData({fromType:+o,userName:decodeURIComponent(n),displayName:decodeURIComponent(s),loginPW:decodeURIComponent(f),h5Url:decodeURIComponent(l),autoBack:p,autoBackNoSearch:w});try{this.setData({certificationInfo:JSON.parse(u)})}catch(e){}this.getCheckConfig(),wx.getSystemInfo({success:function(t){wx.j("nHQ"),e.setData({cameraWidth:t.windowWidth,cameraHeight:t.windowHeight})},fail:function(){}}),r.default.devTrace("",{desc:"扫脸页参数",date:t})},onShow:function(){var e=this;this.setData({photos:[]}),i.cwx.user.isLogin()?i.cwx.user.checkLoginStatusFromServer((function(t){wx.j("p6q"),t||e.ctripLogin()})):this.ctripLogin(),wx.getSetting({success:function(t){wx.j("cLd"),t&&t.authSetting&&t.authSetting.hasOwnProperty("scope.camera")&&!t.authSetting["scope.camera"]?(r.default.devTrace("",{desc:"扫脸页授权",rejectAuth:!0}),e.setData({rejectAuth:!0})):(r.default.devTrace("",{desc:"扫脸页授权",rejectAuth:!1}),e.setData({rejectAuth:!1}))}})},getCheckConfig:function(){var e=this;return o(a().mark((function t(){var o;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.j("wlo"),t.prev=1,r.default.showLoading(),t.next=5,(0,s.getConfigByKeysPromise)({keys:["wechat_mini_check"]});case 5:if(1==(o=t.sent).resultCode){t.next=8;break}throw"配置获取失败";case 8:e.setData({configLoading:!1,wechatCheckFlag:o.configs[0].data.checkFlag}),t.next=14;break;case 11:t.prev=11,t.t0=t.catch(1),e.setData({configLoading:!1});case 14:return t.prev=14,r.default.hideLoading(),t.finish(14);case 17:case"end":return t.stop()}}),t,null,[[1,11,14,17]])})))()},onClickKefu:function(){wx.j("CI3"),i.cwx.component.cwebview({data:{url:encodeURIComponent("https://m.ctrip.com/webapp/servicechatv2/?bizType=1302&pageCode=10320640941&channel=TRN&aiParam=&isPreSale=0&thirdPartytoken=&platform=wechat")}})},showSecurityTip:function(){wx.j("wrK"),this.setData({securityTipVisible:!0}),this.doCountDown()},doCountDown:function(){var e=this;wx.j("B2Y");var t=this.data.countdown;t>0?this._timer=setTimeout((function(){wx.j("MMX"),e.setData({countdown:t-1},(function(){wx.j("fxB"),e.doCountDown()}))}),1e3):(this._timer&&clearTimeout(this._timer),this.setData({securityTipVisible:!1}))},showSubmitLoading:function(){var e=this;wx.j("qbz"),this.setData({popMask:!0,submitLoadingVisible:!0}),setTimeout((function(){wx.j("Iwo"),e.setData({popMaskTransition:!0})}),10)},hideSubmitLoading:function(){wx.j("FVL"),this.setData({popMask:!1,popMaskTransition:!1,submitLoadingVisible:!1,submitLoadingStatus:u})},setLoadingStatus:function(e){wx.j("wb7");var a=this.data.submitLoadingStatus;this.setData({submitLoadingStatus:a.map((function(a,o){return t(t({},a),{},{status:e[o]})}))})},onCameraInit:function(e){wx.j("nJN"),console.log("camera init ok",e),this.showSecurityTip()},error:function(e){console.error("============="),console.error(e),r.default.devTrace("",{desc:"扫脸页授权",rejectAuth:!0}),e&&e.detail&&e.detail.errMsg&&e.detail.errMsg.indexOf("auth")>-1&&r.default.showToast("请允许使用摄像头权限，否则该功能无法正常使用，敬请谅解。","none",3e3),this.setData({rejectAuth:!0})},ctripLogin:function(){wx.j("pTG"),i.cwx.user.login({callback:function(e){wx.j("Mzu"),"0"!==e.ReturnCode&&(r.default.showToast("请重新登录","none"),setTimeout(this.navigateBack,1500))}})},checkPhotos:function(e){var t=this;wx.j("qLE");var a=(new Date).getTime()-(this._takeTime||0);a<1500?setTimeout((function(){wx.j("Ykg"),t.setLoadingStatus([2,1])}),1500-a):this.setLoadingStatus([2,1]);var o={Channel:"WX"};o.Password=this.data.loginPW,o.UserName=this.data.userName,o.ImageDataList=e?[]:this.data.photos.map((function(e){return wx.j("XXC"),{Image:e.imageData,Quality:e.quality,Width:e.width,Height:e.height,RECT:e.rect}}));var n=((new Date).getTime()/1e3).toFixed();o.SignInfo={SignSource:"GetTrainImageAuthenticationResult.ctripwx",SignTimeStamp:n+"",Sign:i.cwx.md5&&i.cwx.md5("".concat(n,"07daaf60ac9182ecc4ef1e06c62587d8")).toLowerCase()},o.FromType=this.data.fromType,o.PollingKey=null!=e?e:"",o.CertificationInfo=this.data.certificationInfo?{AccountPassportName:decodeURIComponent(this.data.certificationInfo.name),AccountPassportType:+this.data.certificationInfo.passportType,AccountPassportNumber:this.data.certificationInfo.passportNumber,MobileNo:this.data.certificationInfo.mobile}:{};var s=function(e){wx.j("3DO"),r.default.devTrace("",{desc:"扫脸解果",date:e}),t.hideSubmitLoading();var a=e.CertificationResult,i=e.RetMessage,n=e.FailCode,c=e.CallbackData,s=t.data,u=s.fromType,h=s.h5Url,l=s.certificationInfo,m=void 0===l?{}:l,f=s.autoBack,g=s.autoBackNoSearch,p=o.PollingKey;if(h){var w=h.indexOf("?")>-1||h.indexOf("%3F")>-1?"&":"?",v=m.name,x=void 0===v?"":v,b=m.passportNumber,T=void 0===b?"":b,C=m.mobile,k=void 0===C?"":C,y=m.passportType,L=void 0===y?1:y;if(1==f)return d.shared.webviewData={needReload:!0,reloadUrl:h+"".concat(w,"userName=").concat(encodeURIComponent(x),"&displayName=").concat(k,"&idNumber=").concat(T,"&mobile=").concat(k,"&passportType=").concat(+L,"&certificationResultCode=").concat(a,"&failCode=").concat(n,"&callbackData=").concat(encodeURIComponent(c),"&cheackFacePollingKey=").concat(p)},void t.navigateBack();if(1==g)return d.shared.webviewData={needReload:!0,reloadUrl:h+"".concat(w,"certificationResultCode=").concat(a)},void t.navigateBack();1==a?(d.shared.webviewData=3==u?{needReload:!0,reloadUrl:h+"".concat(w,"userName=").concat(encodeURIComponent(x),"&displayName=").concat(k,"&idNumber=").concat(T,"&mobile=").concat(k,"&passportType=").concat(+L,"&logout=1")}:5==u?{needReload:!0,reloadUrl:h+"".concat(w,"userName=").concat(encodeURIComponent(x),"&displayName=").concat(k,"&idNumber=").concat(T,"&mobile=").concat(k,"&passportType=").concat(+L,"&callbackData=").concat(encodeURIComponent(c),"&cheackFacePollingKey=").concat(p,"&canRetrieve=1")}:4==u?{needReload:!0,reloadUrl:h+"".concat(w,"autoLogin=1")}:{needReload:!0,reloadUrl:h},t.navigateBack()):(r.default.showToast("核验失败，请稍后重试","none"),t.setData({photos:[]}))}else t.navigateBack({certificationResultCode:a,retMessage:i,failCode:n,fromType:t.data.fromType});t.ubtTrace("c_train_loginout_scansuccess",1==a&&3==u),t.ubtTrace("findpassword_scan_success",1==a&&5==u),t.ubtTrace("findpassword_scan_fail",2==a&&5==u)};(0,c.ImageCheck)(o,(function(e){wx.j("wZC"),e&&1==e.RetCode?3==(null==e?void 0:e.CertificationResult)?(console.log("==========="),console.log(e.PollingKey),setTimeout((function(){wx.j("q2I"),t.checkPhotos(e.PollingKey)}),1e3*e.Rate)):1==(null==e?void 0:e.CertificationResult)?(r.default.hideLoading(),t.setLoadingStatus([2,2]),s(e)):(r.default.hideLoading(),s(e)):(r.default.hideLoading(),s(e))}),(function(e){wx.j("TPM"),console.log(e),r.default.hideLoading(),s({})}))},handlePhoto:function(e){var t=this;wx.j("rVi"),wx.compressImage({src:e.tempImagePath,quality:40,success:function(a){wx.j("qh6"),wx.getFileSystemManager().readFile({filePath:a.tempFilePath,encoding:"base64",success:function(a){wx.j("UwG");var o=t.data.photos;o.push({imageData:a.data,height:e.height+"",width:e.width+"",quality:"40",rect:"".concat((.237*e.width).toFixed(),",").concat((.278*e.height).toFixed(),",").concat((.729*e.width).toFixed(),",").concat((.579*e.height).toFixed())}),t.setData({photos:o}),o.length<2?setTimeout((function(){wx.j("WS5"),t.takePhoto(o.length)}),500):t.checkPhotos()},fail:function(){wx.j("X9f"),r.default.hideLoading()}})},fail:function(){}})},takePhoto:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0;wx.j("Uoq");var a=this.data.securityTipVisible;if(!a){var o=wx.createCameraContext();o.takePhoto({quality:"high",success:function(a){wx.j("hoU"),a.tempImagePath&&a.tempImagePath.length>0?(e.showSubmitLoading(),e.setLoadingStatus([1]),0===t&&(e._takeTime=(new Date).getTime()),e.handlePhoto(a)):r.default.hideLoading()},fail:function(){wx.j("5OM"),r.default.hideLoading()},complete:function(){}})}}};(0,n.default)(h);
},{isPage:true,isComponent:true,currentFile:'pages/train/face/face.js'});require("pages/train/face/face.js");$gwx45_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_5 || [];
function gz$gwx45_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_5=true;
var x=['./pages/train/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_5_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/index/index.wxml'] = [$gwx45_XC_5, './pages/train/index/index.wxml'];else __wxAppCode__['pages/train/index/index.wxml'] = $gwx45_XC_5( './pages/train/index/index.wxml' );
	;__wxRoute = "pages/train/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/index/index.js";define("pages/train/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../../cwx/cwx"),n=e(require("../common/util"));Page({onLoad:function(e){n.default.devTrace("c_train_origin_index_exposure",{dataBody:e});var i=function(e){wx.j("XV3");var r=[];return Object.keys(e).forEach((function(n){wx.j("vgM"),r.push("".concat(n,"=").concat(e[n]))})),"/pages/trainBooking/index/index?".concat(r.join("&"))}(e);return r.cwx.redirectTo({url:i})}});
},{isPage:true,isComponent:true,currentFile:'pages/train/index/index.js'});require("pages/train/index/index.js");$gwx45_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_6 || [];
function gz$gwx45_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'unlimitQRCode'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_6=true;
var x=['./pages/train/invitefriends/unlimitQRCode/unlimitQRCode.wxml','../../common/components/unlimitQRCode/unlimitQRCode.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_6_1()
var oNC=e_[x[0]].i
_ai(oNC,x[1],e_,x[0],1,1)
var xOC=_v()
_(r,xOC)
var oPC=_oz(z,0,e,s,gg)
var fQC=_gd(x[0],oPC,e_,d_)
if(fQC){
var cRC={}
var cur_globalf=gg.f
xOC.wxXCkey=3
fQC(cRC,cRC,xOC,gg)
gg.f=cur_globalf
}
else _w(oPC,x[0],2,14)
oNC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/invitefriends/unlimitQRCode/unlimitQRCode.wxml'] = [$gwx45_XC_6, './pages/train/invitefriends/unlimitQRCode/unlimitQRCode.wxml'];else __wxAppCode__['pages/train/invitefriends/unlimitQRCode/unlimitQRCode.wxml'] = $gwx45_XC_6( './pages/train/invitefriends/unlimitQRCode/unlimitQRCode.wxml' );
	;__wxRoute = "pages/train/invitefriends/unlimitQRCode/unlimitQRCode";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/invitefriends/unlimitQRCode/unlimitQRCode.js";define("pages/train/invitefriends/unlimitQRCode/unlimitQRCode.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../common/TPage")),i=require("../../common/components/unlimitQRCode/unlimitQRCode"),r=Object.assign({},i.unlimitQRCode);r.pageId="10650009409",(0,e.default)(r);
},{isPage:true,isComponent:true,currentFile:'pages/train/invitefriends/unlimitQRCode/unlimitQRCode.js'});require("pages/train/invitefriends/unlimitQRCode/unlimitQRCode.js");$gwx45_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_7 || [];
function gz$gwx45_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([[2,'==='],[[7],[3,'hideJifenFlag']],[1,0]])
Z([[7],[3,'isLoadFinish']])
Z([3,'wrap'])
Z([3,'white-box rob-box'])
Z([[2,'&&'],[[2,'=='],[[7],[3,'hideShareFlag']],[1,0]],[[2,'!'],[[7],[3,'closeInviteRobShare']]]])
Z([[2,'!'],[[7],[3,'closeInviteRobShare']]])
Z([[2,'&&'],[[2,'!=='],[[7],[3,'hideShareFlag']],[1,0]],[[2,'!'],[[7],[3,'closeInviteRobShare']]]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'subOrderId']]],[[7],[3,'showMarketComponent']]])
Z([[7],[3,'showMarketComponent']])
Z([3,'getMoreAssistTaskList'])
Z([3,'userAcceptMoreAssistTaskPrize'])
Z([3,'O90YP7E27F'])
Z([3,'224012'])
Z([[9],[[8],'secondId',[[2,'+'],[[7],[3,'oid']],[1,'']]],[[8],'secondType',[1,1]]])
Z([3,'task_trn_wechat_qp_1'])
Z(z[0])
Z([[2,'||'],[[2,'||'],[[7],[3,'showRulesPrompt']],[[7],[3,'showRobPrompt']]],[[7],[3,'showShareImage']]])
Z([3,'share-bd'])
Z([[2,'!=='],[[7],[3,'hideShareFlag']],[1,2]])
Z([[2,'!=='],[[7],[3,'hideShareFlag']],[1,1]])
Z([[7],[3,'showShareImage']])
Z([[7],[3,'showRulesPrompt']])
Z([[2,'==='],[[7],[3,'showMask']],[1,'assistTaskReceived']])
Z([[9],[[9],[[8],'taskRwardInfo',[[7],[3,'taskRwardInfo']]],[[8],'taskCountDownText',[[7],[3,'taskCountDownText']]]],[[8],'showMask',[[7],[3,'showMask']]]])
Z([3,'rob-coupon-pop'])
Z([[2,'==='],[[7],[3,'showMask']],[1,'assistTaskSucceed']])
Z([[9],[[8],'taskRwardInfo',[[7],[3,'taskRwardInfo']]],[[8],'showMask',[[7],[3,'showMask']]]])
Z(z[25])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_7=true;
var x=['./pages/train/inviterob/inviterob.wxml','../common/components/robCouponPop/robCouponPop.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_7_1()
var oTC=e_[x[0]].i
_ai(oTC,x[1],e_,x[0],1,1)
var o2C=_n('perinfo-protect-float')
_rz(z,o2C,'forceExitMiniapp',0,e,s,gg)
_(r,o2C)
var cUC=_v()
_(r,cUC)
if(_oz(z,1,e,s,gg)){cUC.wxVkey=1
}
var oVC=_v()
_(r,oVC)
if(_oz(z,2,e,s,gg)){oVC.wxVkey=1
var x3C=_n('view')
_rz(z,x3C,'class',3,e,s,gg)
var f5C=_n('view')
_rz(z,f5C,'class',4,e,s,gg)
var c6C=_v()
_(f5C,c6C)
if(_oz(z,5,e,s,gg)){c6C.wxVkey=1
var o8C=_v()
_(c6C,o8C)
if(_oz(z,6,e,s,gg)){o8C.wxVkey=1
}
o8C.wxXCkey=1
}
var h7C=_v()
_(f5C,h7C)
if(_oz(z,7,e,s,gg)){h7C.wxVkey=1
}
c6C.wxXCkey=1
h7C.wxXCkey=1
_(x3C,f5C)
var o4C=_v()
_(x3C,o4C)
if(_oz(z,8,e,s,gg)){o4C.wxVkey=1
var c9C=_v()
_(o4C,c9C)
if(_oz(z,9,e,s,gg)){c9C.wxVkey=1
var o0C=_mz(z,'taskList',['bind:getTaskList',10,'bind:userAcceptPrize',1,'channelCodeStr',2,'compid',3,'orderData',4,'tempid',5,'trainMaster',6],[],e,s,gg)
_(c9C,o0C)
}
c9C.wxXCkey=1
c9C.wxXCkey=3
}
o4C.wxXCkey=1
o4C.wxXCkey=3
_(oVC,x3C)
}
else{oVC.wxVkey=2
}
var lWC=_v()
_(r,lWC)
if(_oz(z,17,e,s,gg)){lWC.wxVkey=1
}
var lAD=_n('view')
_rz(z,lAD,'class',18,e,s,gg)
var aBD=_v()
_(lAD,aBD)
if(_oz(z,19,e,s,gg)){aBD.wxVkey=1
}
var tCD=_v()
_(lAD,tCD)
if(_oz(z,20,e,s,gg)){tCD.wxVkey=1
}
aBD.wxXCkey=1
tCD.wxXCkey=1
_(r,lAD)
var aXC=_v()
_(r,aXC)
if(_oz(z,21,e,s,gg)){aXC.wxVkey=1
}
var tYC=_v()
_(r,tYC)
if(_oz(z,22,e,s,gg)){tYC.wxVkey=1
}
var eZC=_v()
_(r,eZC)
if(_oz(z,23,e,s,gg)){eZC.wxVkey=1
var eDD=_v()
_(eZC,eDD)
var bED=_oz(z,25,e,s,gg)
var oFD=_gd(x[0],bED,e_,d_)
if(oFD){
var xGD=_1z(z,24,e,s,gg) || {}
var cur_globalf=gg.f
eDD.wxXCkey=3
oFD(xGD,xGD,eDD,gg)
gg.f=cur_globalf
}
else _w(bED,x[0],122,16)
}
var b1C=_v()
_(r,b1C)
if(_oz(z,26,e,s,gg)){b1C.wxVkey=1
var oHD=_v()
_(b1C,oHD)
var fID=_oz(z,28,e,s,gg)
var cJD=_gd(x[0],fID,e_,d_)
if(cJD){
var hKD=_1z(z,27,e,s,gg) || {}
var cur_globalf=gg.f
oHD.wxXCkey=3
cJD(hKD,hKD,oHD,gg)
gg.f=cur_globalf
}
else _w(fID,x[0],126,16)
}
cUC.wxXCkey=1
oVC.wxXCkey=1
oVC.wxXCkey=3
lWC.wxXCkey=1
aXC.wxXCkey=1
tYC.wxXCkey=1
eZC.wxXCkey=1
b1C.wxXCkey=1
oTC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/inviterob/inviterob.wxml'] = [$gwx45_XC_7, './pages/train/inviterob/inviterob.wxml'];else __wxAppCode__['pages/train/inviterob/inviterob.wxml'] = $gwx45_XC_7( './pages/train/inviterob/inviterob.wxml' );
	;__wxRoute = "pages/train/inviterob/inviterob";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/inviterob/inviterob.js";define("pages/train/inviterob/inviterob.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),o=require("../../../cwx/cwx"),n=e(require("../common/TPage")),i=require("../common/model"),s=require("../common/common"),r=e(require("../common/util")),c=require("../common/trainConfig"),h=e(require("../common/components/robCouponPop/robCouponPop")),u=["低速","快速","高速","极速","光速","VIP"],l={checkPerformance:!0,pageId:c.shared.pageIds.inviterob.pageId,data:{speedTaskAbVersion:"A",ruleList:[],oid:"",astation:"",dstation:"",isLoadFinish:!1,accePacketInfo:{},taskList:[],showRulesPrompt:!1,showAccePacketLimitPrompt:!1,currentLevel:"",shareTypeInfo:"",showRobPrompt:!1,hasRejectAlbum:!1,sharePic:"",shareImgs:"",showShareImage:!1,tempFilePath:"",isIphoneX:r.default.isIphoneX(),curTabIndex:1,showTag:!0,taskIcon:["//pic.c-ctrip.com/train/wechat/inviterob/icon-12306.png","//pic.c-ctrip.com/train/wechat/inviterob/icon-gzh.png","//images3.c-ctrip.com/train/2021/app/V8.41.6/xiaochengxu/zhuliucheng/ic-tubiao.png"],hbInfo:{},bindAccountInfo:null,orderMobile:"",popType:"",isCanFaceAuthentication:!1,hideShareFlag:0,closeInviteRobShare:!0,subOrderId:"",taskRwardInfo:null,taskCountDownText:"",firstStack:!1,orderData:{},hideJifenFlag:1,showMarketComponent:!0},onLoad:function(e){var n=this;return a(t().mark((function a(){var i,c,h,u,l,d,f,g,w,p,m,b,v,x;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(i=e.data,c=void 0===i?{}:i,h=e.from,u="h5"===h?JSON.parse(decodeURIComponent(c)):c,l=u.oid,d=void 0===l?"":l,f=u.astation,g=void 0===f?"":f,w=u.dstation,p=void 0===w?"":w,m=u.orderMobile,b=void 0===m?"":m,v=u.isCanFaceAuthentication,x=u.subOrderId,n.setData({oid:d,subOrderId:x,astation:g,dstation:p,orderMobile:b,isCanFaceAuthentication:v}),console.log("当前流程子订单为："+x),x||console.log("当前流程子订单不存在"),1==getCurrentPages().length&&n.setData({firstStack:!0}),o.cwx.user.isLogin()){t.next=10;break}return t.next=10,n.ctripLogin();case 10:n.getIsOrderSelf().then((function(e){wx.j("1tR"),n.getAccePacketInfo(),n.getAccePacketInfo(),(0,s.GetShareImgNew)().then((function(e){wx.j("Npt");var t=JSON.parse(e);n.setData({shareImgs:t})})),o.cwx.getSystemInfo({success:function(e){wx.j("WP1");var t=e.windowHeight,a=e.statusBarHeight;n.setData({systemHeight:t,statusBarHeight:a})}}),r.default.ubtTrace("s_trn_c_trace_10650033089",{exposureType:"pv",bizKey:"pageviewExposure"}),(0,s.getConfigInfoJSON)("train_wx_share_config").then((function(e){wx.j("N5Y"),n.setData({hideShareFlag:null==e?void 0:e.hideShareFlag})})),(0,s.getConfigInfoJSON)("train_wx_inviterob_config").then((function(e){wx.j("lb4"),n.setData({hideJifenFlag:null==e?void 0:e.hideJifenFlag})}))}));case 11:case"end":return t.stop()}}),a)})))()},onShow:function(){this.onShareCb()},goBack:function(){wx.j("1vI"),this.data.firstStack?o.cwx.reLaunch({url:"/pages/home/homepage"}):o.cwx.navigateBack()},getIsOrderSelf:function(){wx.j("BSR");var e=r.default.getDeferred(),t={OrderId:this.data.oid,ver:1,Channel:"WX"};return(0,i.OrderDetailModel)(t,(function(t){if(wx.j("f1r"),t.ResponseStatus&&t.ResponseStatus.Errors&&t.ResponseStatus.Errors.length){if("Failure"==t.ResponseStatus.Ack){var a=t.ResponseStatus.Errors,o=a[0].ErrorCode;if(a.length>0){var n=a[0].Message||"";("-1"==o&&n.indexOf("不属于用户")>-1||-1!==o.indexOf("MobileRequestFilterException"))&&setTimeout(r.default.goToHomepage,1500)}return}return r.default.showModal({m:t.RetMessage||"系统异常，请稍后重试"}),setTimeout(r.default.goToHomepage,2500),void e.reject()}if(0===Object.keys(t).length)return r.default.showModal({m:t.RetMessage||"系统异常，请稍后重试"}),void e.reject();e.resolve(t)}),(function(t){wx.j("y0J"),e.reject(t)}),(function(){})),e.promise},getAccePacketInfo:function(){var e=this;wx.j("6N3");var t=this.data,a=t.oid,o=t.subOrderId;if(a){var n={OrderNumber:a,FromType:1,ChangeOrderNumber:o,IsRiskSwitch:!0};(0,i.GrabTicketFlowShared)(n,(function(t){var a,o;(wx.j("aqi"),0==t.RetCode)&&(e.setData({isLoadFinish:!0,accePacketInfo:{LightningLevel:t.LightningLevel||1,SpeedLevelDesc:(null===(a=t.SpeedLevelDesc)||void 0===a?void 0:a.replace(/<font[\s]+color=([^>]*)>([^<]*)<\/font>/gi,"<span style='color:$1;'>$2</span>"))||"",PassageCount:t.PassageCount||0,FlowPacketCount:t.FlowPacketCount||0},currentLevel:u[(t.LightningLevel||1)-1],speedTaskAbVersion:(null===(o=t.TaskAbVersion)||void 0===o?void 0:o.toUpperCase())||"A"}),e.getAcceleTaskList(),e.checkIsCanGiftPackageForWx(),e.getQconfig())}),(function(){}),(function(){}))}},checkIsCanGiftPackageForWx:function(){var e=this;wx.j("qlF");var t=this.data,a=t.oid,o={OrderNumber:t.subOrderId||a+""};(0,i.CheckIsCanGiftPackageForWxModel)(o,(function(t){if(wx.j("Uvi"),1==t.RetCode&&t.ShareTypeList&&t.ShareTypeList.length>0){var a=t.ShareTypeList.find((function(e){return 1==e.ShareType})),o=t.ShareTypeList.find((function(e){return 2==e.ShareType}));e.setData({shareTypeInfo:{shareFriend:a,shareCircle:o}})}else e.setData({shareTypeInfo:""})}),(function(){wx.j("mF4"),e.setData({shareTypeInfo:""})}),(function(){}))},getQconfig:function(){var e=this;wx.j("o2Z");(0,i.getConfigByKeysModel)({keys:["wechat_mini_grab_share"]},(function(t){wx.j("gs5");var a=t.resultCode,n=t.resultMessage,i=t.configs;if(1!=a)throw new Error(n);i.forEach((function(t){var a=t.key,n=t.data;wx.j("KMi"),"wechat_mini_grab_share"==a&&(e.setData({closeInviteRobShare:n[c.shared.traceChannel].closeInviteRobShare,closeInviteDoubleRobShare:n[c.shared.traceChannel].closeInviteDoubleRobShare,ruleList:n[{A:"ruleListA",B:"ruleListB"}[e.data.speedTaskAbVersion]]}),n[c.shared.traceChannel].closeInviteRobPageShare&&o.cwx.hideShareMenu())}))}))},getAcceleTaskList:function(){var e=this;wx.j("Tmf");var t={Channel:"ctripwx",FromType:this.data.subOrderId?1:0,OrderNumber:this.data.oid};(0,i.GetGrabOrderAcceleratedTaskList)(t,(function(t){wx.j("JWz"),1==t.RetCode&&t.TaskList&&t.TaskList.length>=0?(e.setData({taskList:t.TaskList}),t.TaskList.forEach((function(e){wx.j("gY2"),r.default.ubtTrace("s_trn_c_trace_10650033089",{exposureType:"normal",bizKey:"freePackage",type:e.TaskID,state:e.TaskStatus,channel:"WX"})}))):e.setData({taskList:[]})}),(function(){wx.j("3jS"),e.setData({taskList:[]})}),(function(){}))},getMoreAssistTaskList:function(e){wx.j("pNQ"),console.log("市场组件length:"+e.detail.taskList.length),0===e.detail.taskList.length&&this.setData({showMarketComponent:!0})},userAcceptMoreAssistTaskPrize:function(e){wx.j("hyM"),this.getAccePacketInfo()},clickTab:function(e){wx.j("I0Q");var t=e.target.dataset.index;0==t&&this.setData({showTag:!1}),this.setData({curTabIndex:t})},toggleShowRulePrompt:function(e){wx.j("KSv");var t=e.target.dataset.type||"";this.setData({showRulesPrompt:"show"==t})},goJifenIndexPage:function(e){wx.j("7It"),r.default.ubtFuxiTrace("GCWAssistMainPage_switchPointPageButton_click",{PageId:this.pageId,Type:"4"});this.navigateTo({url:"/pages/trainActivity/twebview/index?url=".concat(encodeURIComponent("https://m.ctrip.com/webapp/train/yun/ctrip-train-account-assist/integralraffle?isHideNavBar=YES&source=wechatminiinviterob"))})},inviteRob:function(){wx.j("f97"),r.default.ubtTrace("c_trn_c_10650033089",{bizKey:"inviteFriendZhuliClick"});var e=this.data.accePacketInfo,t=(void 0===e?{}:e).LightningLevel;(void 0===t?1:t)>=6?r.default.showModal({m:"本单已到达好友助力最高速"}):this.setData({showRobPrompt:!0})},closeRobSharePrompt:function(){wx.j("lG7"),this.data.showRobPrompt&&this.setData({showRobPrompt:!1})},reAuthorize:function(e){wx.j("0DZ"),e.detail.authSetting["scope.writePhotosAlbum"]&&this.setData({hasRejectAlbum:!1})},saveAndShowPost:function(){wx.j("x5X"),r.default.ubtTrace("c_trn_c_10650033089",{bizKey:"assistSharePopupClick",scene:1}),this.setData({showRobPrompt:!1}),this.getRobShareImg().then(this.saveImageToAlbumHandle)},onClickSaveSharePost:function(){wx.j("Q1N"),this.saveAndShowPost(),r.default.ubtTrace("c_trn_c_10650033089",{bizKey:"savePicShare"})},getRobShareImg:function(){var e=this;wx.j("VcU"),r.default.showLoading();var t=this.data,a=t.oid,o=t.astation,n={ShareKey:a,FromStation:t.dstation,ToStation:o,PassagePhotoUrl:""};return(0,s.GetShareImgPromise)(n).then((function(t){wx.j("QZN"),r.default.hideLoading(),e.setData({sharePic:t.ImgUrl})})).catch((function(){throw wx.j("H6v"),r.default.showToast("生成图片失败","none")}))},saveImageToAlbumHandle:function(){wx.j("CnU");var e=this;wx.getSetting({success:function(t){wx.j("Res"),t.authSetting["scope.writePhotosAlbum"]?e.downloadFile().then(e.doSaveImageToAlbum):wx.authorize({scope:"scope.writePhotosAlbum",success:function(){wx.j("RpX"),e.downloadFile().then(e.doSaveImageToAlbum)},fail:function(){wx.j("SYj"),r.default.showToast("请先授权相册"),e.setData({hasRejectAlbum:!0})}})},fail:function(e){wx.j("hEa"),r.default.showToast("授权失败","none"),console.log(e)}})},downloadFile:function(){wx.j("Gsn");var e=this;return new Promise((function(t,a){wx.j("j7C"),wx.downloadFile({url:e.data.sharePic,success:function(o){wx.j("wp4"),200===o.statusCode&&(o.tempFilePath?(e.setData({tempFilePath:o.tempFilePath}),t()):a(o))},fail:function(e){wx.j("nZn"),r.default.showToast(e.errMsg||"下载失败","none")}})}))},doSaveImageToAlbum:function(){wx.j("EFg");var e=this;wx.saveImageToPhotosAlbum({filePath:e.data.tempFilePath,success:function(){wx.j("dM5"),e.setData({showShareImage:!0})},fail:function(e){wx.j("PwR"),console.log(e),r.default.showToast("保存失败","none")}})},hideShareImage:function(){wx.j("4bc"),this.setData({showShareImage:!1});var e=this.data.shareTypeInfo,t=void 0===e?"":e;t&&t.shareCircle&&t.shareCircle.IsCanGiftPackage},onClickShareFriend:function(){wx.j("i9O"),r.default.ubtTrace("c_trn_c_10650033089",{bizKey:"assistSharePopupClick",scene:0})},onShareAppMessage:function(e){this.setData({showRobPrompt:!1});var t=this.data,a=t.shareTypeInfo,o=void 0===a?"":a,n=t.astation,i=t.subOrderId,s=t.oid,h=t.shareImgs,u=!!o&&o.shareFriend&&o.shareFriend.IsCanGiftPackage;"button"===e.from&&"robtaskshare"===e.target.id&&u&&(this.shareFlag=!0);var l=wx.getStorageSync("USERINFO");return r.default.getRobShareObj({ArriveStation:n,oid:s,avatar:encodeURIComponent(l.avatarUrl),shareImgs:h,subOrderId:i,filterType:"time",stuFlag:c.shared.stuFlag,sharePath:"/pages/train/robshare/robshare"})},onShareCb:function(){wx.j("T43"),this.shareFlag&&(this.shareFlag=!1)},ctripLogin:function(){return wx.j("fV6"),new Promise((function(e,t){wx.j("I15"),o.cwx.user.login({callback:function(a){wx.j("m4C"),0==a.ReturnCode?e():t()}})}))}};r.default.useMixin(l,[h.default]),(0,n.default)(l);
},{isPage:true,isComponent:true,currentFile:'pages/train/inviterob/inviterob.js'});require("pages/train/inviterob/inviterob.js");$gwx45_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_8 || [];
function gz$gwx45_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'unlimitQRCode'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_8=true;
var x=['./pages/train/journey/unlimitQRCode/unlimitQRCode.wxml','../../common/components/unlimitQRCode/unlimitQRCode.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_8_1()
var cMD=e_[x[0]].i
_ai(cMD,x[1],e_,x[0],1,1)
var oND=_v()
_(r,oND)
var lOD=_oz(z,0,e,s,gg)
var aPD=_gd(x[0],lOD,e_,d_)
if(aPD){
var tQD={}
var cur_globalf=gg.f
oND.wxXCkey=3
aPD(tQD,tQD,oND,gg)
gg.f=cur_globalf
}
else _w(lOD,x[0],2,14)
cMD.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/journey/unlimitQRCode/unlimitQRCode.wxml'] = [$gwx45_XC_8, './pages/train/journey/unlimitQRCode/unlimitQRCode.wxml'];else __wxAppCode__['pages/train/journey/unlimitQRCode/unlimitQRCode.wxml'] = $gwx45_XC_8( './pages/train/journey/unlimitQRCode/unlimitQRCode.wxml' );
	;__wxRoute = "pages/train/journey/unlimitQRCode/unlimitQRCode";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/journey/unlimitQRCode/unlimitQRCode.js";define("pages/train/journey/unlimitQRCode/unlimitQRCode.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../common/TPage")),i=require("../../common/components/unlimitQRCode/unlimitQRCode");Object.assign({},i.unlimitQRCode).pageId="10650009410",(0,e.default)(i.unlimitQRCode);
},{isPage:true,isComponent:true,currentFile:'pages/train/journey/unlimitQRCode/unlimitQRCode.js'});require("pages/train/journey/unlimitQRCode/unlimitQRCode.js");$gwx45_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_9 || [];
function gz$gwx45_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_9=true;
var x=['./pages/train/list/list.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_9_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/list/list.wxml'] = [$gwx45_XC_9, './pages/train/list/list.wxml'];else __wxAppCode__['pages/train/list/list.wxml'] = $gwx45_XC_9( './pages/train/list/list.wxml' );
	;__wxRoute = "pages/train/list/list";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/list/list.js";define("pages/train/list/list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../../cwx/cwx"),t=e(require("../common/util"));Page({onLoad:function(e){t.default.devTrace("c_train_origin_list_exposure",{dataBody:e});var i=function(e){wx.j("dRJ");var r=[];return Object.keys(e).forEach((function(t){wx.j("ouC"),r.push("".concat(t,"=").concat(e[t]))})),"/pages/trainBooking/list/list?".concat(r.join("&"))}(e);return r.cwx.redirectTo({url:i})}});
},{isPage:true,isComponent:true,currentFile:'pages/train/list/list.js'});require("pages/train/list/list.js");$gwx45_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_10 || [];
function gz$gwx45_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'unlimitQRCode'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_10=true;
var x=['./pages/train/login12306/unlimitQRCode/unlimitQRCode.wxml','../../common/components/unlimitQRCode/unlimitQRCode.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_10_1()
var oTD=e_[x[0]].i
_ai(oTD,x[1],e_,x[0],1,1)
var xUD=_v()
_(r,xUD)
var oVD=_oz(z,0,e,s,gg)
var fWD=_gd(x[0],oVD,e_,d_)
if(fWD){
var cXD={}
var cur_globalf=gg.f
xUD.wxXCkey=3
fWD(cXD,cXD,xUD,gg)
gg.f=cur_globalf
}
else _w(oVD,x[0],2,14)
oTD.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/login12306/unlimitQRCode/unlimitQRCode.wxml'] = [$gwx45_XC_10, './pages/train/login12306/unlimitQRCode/unlimitQRCode.wxml'];else __wxAppCode__['pages/train/login12306/unlimitQRCode/unlimitQRCode.wxml'] = $gwx45_XC_10( './pages/train/login12306/unlimitQRCode/unlimitQRCode.wxml' );
	;__wxRoute = "pages/train/login12306/unlimitQRCode/unlimitQRCode";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/login12306/unlimitQRCode/unlimitQRCode.js";define("pages/train/login12306/unlimitQRCode/unlimitQRCode.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../common/TPage")),i=require("../../common/components/unlimitQRCode/unlimitQRCode"),r=Object.assign({},i.unlimitQRCode);r.pageId="10650009411",(0,e.default)(r);
},{isPage:true,isComponent:true,currentFile:'pages/train/login12306/unlimitQRCode/unlimitQRCode.js'});require("pages/train/login12306/unlimitQRCode/unlimitQRCode.js");$gwx45_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_11 || [];
function gz$gwx45_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'unlimitQRCode'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_11=true;
var x=['./pages/train/midpages0/unlimitQRCode0/unlimitQRCode.wxml','../../common/components/unlimitQRCode/unlimitQRCode.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_11_1()
var oZD=e_[x[0]].i
_ai(oZD,x[1],e_,x[0],1,1)
var c1D=_v()
_(r,c1D)
var o2D=_oz(z,0,e,s,gg)
var l3D=_gd(x[0],o2D,e_,d_)
if(l3D){
var a4D={}
var cur_globalf=gg.f
c1D.wxXCkey=3
l3D(a4D,a4D,c1D,gg)
gg.f=cur_globalf
}
else _w(o2D,x[0],2,14)
oZD.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/midpages0/unlimitQRCode0/unlimitQRCode.wxml'] = [$gwx45_XC_11, './pages/train/midpages0/unlimitQRCode0/unlimitQRCode.wxml'];else __wxAppCode__['pages/train/midpages0/unlimitQRCode0/unlimitQRCode.wxml'] = $gwx45_XC_11( './pages/train/midpages0/unlimitQRCode0/unlimitQRCode.wxml' );
	;__wxRoute = "pages/train/midpages0/unlimitQRCode0/unlimitQRCode";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/midpages0/unlimitQRCode0/unlimitQRCode.js";define("pages/train/midpages0/unlimitQRCode0/unlimitQRCode.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../common/TPage")),i=require("../../common/components/unlimitQRCode/unlimitQRCode");Object.assign({},i.unlimitQRCode).pageId="10650009410",(0,e.default)(i.unlimitQRCode);
},{isPage:true,isComponent:true,currentFile:'pages/train/midpages0/unlimitQRCode0/unlimitQRCode.js'});require("pages/train/midpages0/unlimitQRCode0/unlimitQRCode.js");$gwx45_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_12 || [];
function gz$gwx45_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_12=true;
var x=['./pages/train/authorise/web/web.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_12_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/authorise/web/web.wxml'] = [$gwx45_XC_12, './pages/train/authorise/web/web.wxml'];else __wxAppCode__['pages/train/authorise/web/web.wxml'] = $gwx45_XC_12( './pages/train/authorise/web/web.wxml' );
	;__wxRoute = "pages/train/authorise/web/web";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/authorise/web/web.js";define("pages/train/authorise/web/web.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireWildcard").default,r=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../@babel/runtime/helpers/defineProperty"),a=require("../../../../@babel/runtime/helpers/slicedToArray");require("../../../../@babel/runtime/helpers/Arrayincludes");var n=require("../../../../@babel/runtime/helpers/createClass"),i=require("../../../../@babel/runtime/helpers/classCallCheck"),o=require("../../../../@babel/runtime/helpers/assertThisInitialized"),s=require("../../../../@babel/runtime/helpers/inherits"),l=require("../../../../@babel/runtime/helpers/createSuper"),u=r(require("../../../../cwx/component/cwebview/CWebviewBaseClass")),d=e(require("../../../../cwx/cwx")),h=r(require("../../common/util")),c=require("../../common/trainConfig"),f=require("../../common/common"),v=require("../../common/account12306"),g=require("../../common/store");(new(function(e){s(u,e);var r=l(u);function u(){var e;i(this,u),e=r.call(this),wx.j("0U1");var n=e.onShow;return Object.assign(o(e),{pageId:"10650024797",onLoad:function(e){var r=this,t=e.data||{};if("string"==typeof t)try{t=JSON.parse(t)}catch(e){}try{Object.assign(this.data,t)}catch(e){}var n=t.needLogin||e.needLogin;this.needLogin=n;var i=t.url||e.url,o=t,s=o.bgColor,l=void 0===s?"#0086F6":s,u=o.ftColor,c=void 0===u?"#ffffff":u,v=o.title,g=void 0===v?"":v,w=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";wx.j("9Vn");for(var r={},t=e.replace(/^(\?|#)/,"").split(/&amp;|&/),a=0;a<t.length;a++)if(t[a]){var n=t[a].indexOf("=");-1===n&&(n=t[a].length);var i=t[a].substring(0,n),o=t[a].substring(n+1);r.hasOwnProperty(i)?(Array.isArray(r[i])||(r[i]=[r[i]]),r[i].push(decodeURIComponent(o))):r[i]=decodeURIComponent(o)}return r}((i=decodeURIComponent(i)).split("?")[1]||"");if(c=w.ftColor||c,l=w.bgColor||l,g=w.title||g,l=-1!==l.indexOf("#")?l:"#"+l,c=-1!==c.indexOf("#")?c:"#"+c,(t.hideShare||e.hideShare)&&wx.hideShareMenu(),g&&wx.setNavigationBarTitle({title:g}),wx.setNavigationBarColor({frontColor:c,backgroundColor:l}),i.includes("tmpdata"))this.trainSetUrl(i);else{var p=[],b=[];this.toUrlDatas=p;var m=h.default.getOpenId();p.push("openid"),b.push(m),p.push("unionid"),b.push(m);var x=h.default.getDeferred();p.push("userInfo"),b.push(x.promise),function(){wx.j("qJ4");var e=h.default.getDeferred();return d.default.getUserInfo({success:function(r){wx.j("T5t");var t=r.userInfo;e.resolve(t)},fail:function(r){wx.j("u3G"),e.reject(r)}}),e.promise}().then((function(e){wx.j("qJL"),x.resolve(e)}),(function(){wx.j("QUa"),x.resolve()}));var j=p.length,U=(wx.j("Bpu"),(0,f.getUserBindedPhoneNumber)().then((function(e){if(wx.j("tjK"),e)return["mobile",e]}))).then((function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],r=a(e,2),t=r[0],n=r[1];return wx.j("1mQ"),p[j]=t,n})).catch((function(){return wx.j("48W"),""}));p.push("PLACEHOLDER"),b.push(U),Promise.all(b).then((function(e){return wx.j("Stv"),r.getUrlWithInfo(e,i)})).then((function(e){wx.j("OPk"),r.trainSetUrl(e)})).catch((function(e){wx.j("Ua6"),r.trainSetUrl(i),console.error("TRN web: might set url failed"),console.error(e)}))}},onShow:function(){var e,r,t=this;d._.isFunction(n)&&n(),this.urlToBeReload?(this.reloadUrl(this.urlToBeReload),this.urlToBeReload=""):c.shared.authWebData?this.reloadUrl(c.shared.authWebData.url):null!==c.shared&&void 0!==c.shared&&null!==(e=c.shared.webviewData)&&void 0!==e&&e.needReload&&null!==c.shared&&void 0!==c.shared&&null!==(r=c.shared.webviewData)&&void 0!==r&&r.reloadUrl&&(this.setData({url:""}),setTimeout((function(){var e;wx.j("fXR"),t.setData({url:t.urlRewrite(null===c.shared||void 0===c.shared||null===(e=c.shared.webviewData)||void 0===e?void 0:e.reloadUrl)}),c.shared.webviewData=null}),400)),delete c.shared.authWebData},webPostMessage:function(e){var r=this;if(wx.j("E4h"),console.log("TRN data:"+e),e.detail.data){var t=a(e.detail.data,1)[0],n=t.from,i=void 0===n?"":n,o=t.userName,s=void 0===o?"":o,l=t.displayName,u=void 0===l?"":l,d=t.loginPW,h=void 0===d?"":d,c=t.passengerList,f=t.cancelRobToZhongZhuanData,w=void 0===f?{}:f;if(w.trainInfo&&setTimeout((function(){wx.j("sEV"),r.navigateTo({url:"/pages/train/zhongzhuan/zhongzhuan",data:w})}),500),s&&"orderbreak"===i){(0,v.onLogin12306Success)({userName:s,displayName:u,loginPW:h});var p={name:s,displayName:u,passengerList12306:c||[]};g.TrainBookStore.setAttr("bind12306",p)}}},reloadUrl:function(e){var r=this;wx.j("rKT"),this.setData({url:""},(function(){wx.j("1kC");var t=d.default.user.auth;!t||t.length<=0?(e=r.getLoginTokenUrl("",e),r.webLoadUrl(e)):r.webGetTokenByAuth(e,t)}))},getUrlWithInfo:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],r=arguments.length>1?arguments[1]:void 0;return wx.j("Sww"),e=this.toUrlDatas.map((function(r,a){wx.j("JrB");var n=e[a];if(n)return t({},r,"string"==typeof n?n:JSON.stringify(e[a]))})).filter((function(e){return!!e})).reduce((function(e,r){return wx.j("NJ8"),Object.assign(e,r)}),{}),r=h.default.addSearch(r,"tmpdata",encodeURIComponent(JSON.stringify(e))),console.log(r),r},trainSetUrl:function(e){wx.j("g6S");var r=d.default.user.auth;this.needLogin?this.webGetToken(e):!r||r.length<=0?(e=this.getLoginTokenUrl("",e),this.setData({url:e}),console.error("webview load url is",this.data.url)):this.webGetTokenByAuth(e,r)},onShareAppMessage:function(e){return this.shareData}}),e}return n(u)}(u.default))).register();
},{isPage:true,isComponent:true,currentFile:'pages/train/authorise/web/web.js'});require("pages/train/authorise/web/web.js");$gwx45_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_13 || [];
function gz$gwx45_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'unlimitQRCode'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_13=true;
var x=['./pages/train/midpages0/unlimitQRCode1/unlimitQRCode.wxml','../../common/components/unlimitQRCode/unlimitQRCode.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_13_1()
var b7D=e_[x[0]].i
_ai(b7D,x[1],e_,x[0],1,1)
var o8D=_v()
_(r,o8D)
var x9D=_oz(z,0,e,s,gg)
var o0D=_gd(x[0],x9D,e_,d_)
if(o0D){
var fAE={}
var cur_globalf=gg.f
o8D.wxXCkey=3
o0D(fAE,fAE,o8D,gg)
gg.f=cur_globalf
}
else _w(x9D,x[0],2,14)
b7D.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/midpages0/unlimitQRCode1/unlimitQRCode.wxml'] = [$gwx45_XC_13, './pages/train/midpages0/unlimitQRCode1/unlimitQRCode.wxml'];else __wxAppCode__['pages/train/midpages0/unlimitQRCode1/unlimitQRCode.wxml'] = $gwx45_XC_13( './pages/train/midpages0/unlimitQRCode1/unlimitQRCode.wxml' );
	;__wxRoute = "pages/train/midpages0/unlimitQRCode1/unlimitQRCode";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/midpages0/unlimitQRCode1/unlimitQRCode.js";define("pages/train/midpages0/unlimitQRCode1/unlimitQRCode.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../common/TPage")),i=require("../../common/components/unlimitQRCode/unlimitQRCode");Object.assign({},i.unlimitQRCode).pageId="10650009401",(0,e.default)(i.unlimitQRCode);
},{isPage:true,isComponent:true,currentFile:'pages/train/midpages0/unlimitQRCode1/unlimitQRCode.js'});require("pages/train/midpages0/unlimitQRCode1/unlimitQRCode.js");$gwx45_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_14 || [];
function gz$gwx45_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'unlimitQRCode'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_14=true;
var x=['./pages/train/midpages0/unlimitQRCode2/unlimitQRCode.wxml','../../common/components/unlimitQRCode/unlimitQRCode.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_14_1()
var hCE=e_[x[0]].i
_ai(hCE,x[1],e_,x[0],1,1)
var oDE=_v()
_(r,oDE)
var cEE=_oz(z,0,e,s,gg)
var oFE=_gd(x[0],cEE,e_,d_)
if(oFE){
var lGE={}
var cur_globalf=gg.f
oDE.wxXCkey=3
oFE(lGE,lGE,oDE,gg)
gg.f=cur_globalf
}
else _w(cEE,x[0],2,14)
hCE.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/midpages0/unlimitQRCode2/unlimitQRCode.wxml'] = [$gwx45_XC_14, './pages/train/midpages0/unlimitQRCode2/unlimitQRCode.wxml'];else __wxAppCode__['pages/train/midpages0/unlimitQRCode2/unlimitQRCode.wxml'] = $gwx45_XC_14( './pages/train/midpages0/unlimitQRCode2/unlimitQRCode.wxml' );
	;__wxRoute = "pages/train/midpages0/unlimitQRCode2/unlimitQRCode";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/midpages0/unlimitQRCode2/unlimitQRCode.js";define("pages/train/midpages0/unlimitQRCode2/unlimitQRCode.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../common/TPage")),i=require("../../common/components/unlimitQRCode/unlimitQRCode");Object.assign({},i.unlimitQRCode).pageId="10650009407",(0,e.default)(i.unlimitQRCode);
},{isPage:true,isComponent:true,currentFile:'pages/train/midpages0/unlimitQRCode2/unlimitQRCode.js'});require("pages/train/midpages0/unlimitQRCode2/unlimitQRCode.js");$gwx45_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_15 || [];
function gz$gwx45_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'unlimitQRCode'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_15=true;
var x=['./pages/train/midpages0/unlimitQRCode3/unlimitQRCode.wxml','../../common/components/unlimitQRCode/unlimitQRCode.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_15_1()
var tIE=e_[x[0]].i
_ai(tIE,x[1],e_,x[0],1,1)
var eJE=_v()
_(r,eJE)
var bKE=_oz(z,0,e,s,gg)
var oLE=_gd(x[0],bKE,e_,d_)
if(oLE){
var xME={}
var cur_globalf=gg.f
eJE.wxXCkey=3
oLE(xME,xME,eJE,gg)
gg.f=cur_globalf
}
else _w(bKE,x[0],2,14)
tIE.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/midpages0/unlimitQRCode3/unlimitQRCode.wxml'] = [$gwx45_XC_15, './pages/train/midpages0/unlimitQRCode3/unlimitQRCode.wxml'];else __wxAppCode__['pages/train/midpages0/unlimitQRCode3/unlimitQRCode.wxml'] = $gwx45_XC_15( './pages/train/midpages0/unlimitQRCode3/unlimitQRCode.wxml' );
	;__wxRoute = "pages/train/midpages0/unlimitQRCode3/unlimitQRCode";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/midpages0/unlimitQRCode3/unlimitQRCode.js";define("pages/train/midpages0/unlimitQRCode3/unlimitQRCode.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../common/TPage")),i=require("../../common/components/unlimitQRCode/unlimitQRCode");Object.assign({},i.unlimitQRCode).pageId="10650009408",(0,e.default)(i.unlimitQRCode);
},{isPage:true,isComponent:true,currentFile:'pages/train/midpages0/unlimitQRCode3/unlimitQRCode.js'});require("pages/train/midpages0/unlimitQRCode3/unlimitQRCode.js");$gwx45_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_16 || [];
function gz$gwx45_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'unlimitQRCode'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_16=true;
var x=['./pages/train/midpages0/unlimitQRCode4/unlimitQRCode.wxml','../../common/components/unlimitQRCode/unlimitQRCode.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_16_1()
var fOE=e_[x[0]].i
_ai(fOE,x[1],e_,x[0],1,1)
var cPE=_v()
_(r,cPE)
var hQE=_oz(z,0,e,s,gg)
var oRE=_gd(x[0],hQE,e_,d_)
if(oRE){
var cSE={}
var cur_globalf=gg.f
cPE.wxXCkey=3
oRE(cSE,cSE,cPE,gg)
gg.f=cur_globalf
}
else _w(hQE,x[0],2,14)
fOE.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/midpages0/unlimitQRCode4/unlimitQRCode.wxml'] = [$gwx45_XC_16, './pages/train/midpages0/unlimitQRCode4/unlimitQRCode.wxml'];else __wxAppCode__['pages/train/midpages0/unlimitQRCode4/unlimitQRCode.wxml'] = $gwx45_XC_16( './pages/train/midpages0/unlimitQRCode4/unlimitQRCode.wxml' );
	;__wxRoute = "pages/train/midpages0/unlimitQRCode4/unlimitQRCode";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/midpages0/unlimitQRCode4/unlimitQRCode.js";define("pages/train/midpages0/unlimitQRCode4/unlimitQRCode.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../common/TPage")),i=require("../../common/components/unlimitQRCode/unlimitQRCode");Object.assign({},i.unlimitQRCode).pageId="10650009404",(0,e.default)(i.unlimitQRCode);
},{isPage:true,isComponent:true,currentFile:'pages/train/midpages0/unlimitQRCode4/unlimitQRCode.js'});require("pages/train/midpages0/unlimitQRCode4/unlimitQRCode.js");$gwx45_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_17 || [];
function gz$gwx45_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'unlimitQRCode'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_17=true;
var x=['./pages/train/midpages1/unlimitQRCode0/unlimitQRCode.wxml','../../common/components/unlimitQRCode/unlimitQRCode.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_17_1()
var lUE=e_[x[0]].i
_ai(lUE,x[1],e_,x[0],1,1)
var aVE=_v()
_(r,aVE)
var tWE=_oz(z,0,e,s,gg)
var eXE=_gd(x[0],tWE,e_,d_)
if(eXE){
var bYE={}
var cur_globalf=gg.f
aVE.wxXCkey=3
eXE(bYE,bYE,aVE,gg)
gg.f=cur_globalf
}
else _w(tWE,x[0],2,14)
lUE.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/midpages1/unlimitQRCode0/unlimitQRCode.wxml'] = [$gwx45_XC_17, './pages/train/midpages1/unlimitQRCode0/unlimitQRCode.wxml'];else __wxAppCode__['pages/train/midpages1/unlimitQRCode0/unlimitQRCode.wxml'] = $gwx45_XC_17( './pages/train/midpages1/unlimitQRCode0/unlimitQRCode.wxml' );
	;__wxRoute = "pages/train/midpages1/unlimitQRCode0/unlimitQRCode";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/midpages1/unlimitQRCode0/unlimitQRCode.js";define("pages/train/midpages1/unlimitQRCode0/unlimitQRCode.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../common/TPage")),i=require("../../common/components/unlimitQRCode/unlimitQRCode");Object.assign({},i.unlimitQRCode).pageId="10650009409",(0,e.default)(i.unlimitQRCode);
},{isPage:true,isComponent:true,currentFile:'pages/train/midpages1/unlimitQRCode0/unlimitQRCode.js'});require("pages/train/midpages1/unlimitQRCode0/unlimitQRCode.js");$gwx45_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_18 || [];
function gz$gwx45_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'unlimitQRCode'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_18=true;
var x=['./pages/train/midpages1/unlimitQRCode1/unlimitQRCode.wxml','../../common/components/unlimitQRCode/unlimitQRCode.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_18_1()
var x1E=e_[x[0]].i
_ai(x1E,x[1],e_,x[0],1,1)
var o2E=_v()
_(r,o2E)
var f3E=_oz(z,0,e,s,gg)
var c4E=_gd(x[0],f3E,e_,d_)
if(c4E){
var h5E={}
var cur_globalf=gg.f
o2E.wxXCkey=3
c4E(h5E,h5E,o2E,gg)
gg.f=cur_globalf
}
else _w(f3E,x[0],2,14)
x1E.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/midpages1/unlimitQRCode1/unlimitQRCode.wxml'] = [$gwx45_XC_18, './pages/train/midpages1/unlimitQRCode1/unlimitQRCode.wxml'];else __wxAppCode__['pages/train/midpages1/unlimitQRCode1/unlimitQRCode.wxml'] = $gwx45_XC_18( './pages/train/midpages1/unlimitQRCode1/unlimitQRCode.wxml' );
	;__wxRoute = "pages/train/midpages1/unlimitQRCode1/unlimitQRCode";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/midpages1/unlimitQRCode1/unlimitQRCode.js";define("pages/train/midpages1/unlimitQRCode1/unlimitQRCode.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../common/TPage")),i=require("../../common/components/unlimitQRCode/unlimitQRCode");Object.assign({},i.unlimitQRCode).pageId="10650009411",(0,e.default)(i.unlimitQRCode);
},{isPage:true,isComponent:true,currentFile:'pages/train/midpages1/unlimitQRCode1/unlimitQRCode.js'});require("pages/train/midpages1/unlimitQRCode1/unlimitQRCode.js");$gwx45_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_19 || [];
function gz$gwx45_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'unlimitQRCode'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_19=true;
var x=['./pages/train/midpages1/unlimitQRCode2/unlimitQRCode.wxml','../../common/components/unlimitQRCode/unlimitQRCode.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_19_1()
var c7E=e_[x[0]].i
_ai(c7E,x[1],e_,x[0],1,1)
var o8E=_v()
_(r,o8E)
var l9E=_oz(z,0,e,s,gg)
var a0E=_gd(x[0],l9E,e_,d_)
if(a0E){
var tAF={}
var cur_globalf=gg.f
o8E.wxXCkey=3
a0E(tAF,tAF,o8E,gg)
gg.f=cur_globalf
}
else _w(l9E,x[0],2,14)
c7E.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/midpages1/unlimitQRCode2/unlimitQRCode.wxml'] = [$gwx45_XC_19, './pages/train/midpages1/unlimitQRCode2/unlimitQRCode.wxml'];else __wxAppCode__['pages/train/midpages1/unlimitQRCode2/unlimitQRCode.wxml'] = $gwx45_XC_19( './pages/train/midpages1/unlimitQRCode2/unlimitQRCode.wxml' );
	;__wxRoute = "pages/train/midpages1/unlimitQRCode2/unlimitQRCode";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/midpages1/unlimitQRCode2/unlimitQRCode.js";define("pages/train/midpages1/unlimitQRCode2/unlimitQRCode.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../common/TPage")),i=require("../../common/components/unlimitQRCode/unlimitQRCode");Object.assign({},i.unlimitQRCode).pageId="10650009398",(0,e.default)(i.unlimitQRCode);
},{isPage:true,isComponent:true,currentFile:'pages/train/midpages1/unlimitQRCode2/unlimitQRCode.js'});require("pages/train/midpages1/unlimitQRCode2/unlimitQRCode.js");$gwx45_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_20 || [];
function gz$gwx45_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'unlimitQRCode'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_20=true;
var x=['./pages/train/midpages1/unlimitQRCode3/unlimitQRCode.wxml','../../common/components/unlimitQRCode/unlimitQRCode.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_20_1()
var bCF=e_[x[0]].i
_ai(bCF,x[1],e_,x[0],1,1)
var oDF=_v()
_(r,oDF)
var xEF=_oz(z,0,e,s,gg)
var oFF=_gd(x[0],xEF,e_,d_)
if(oFF){
var fGF={}
var cur_globalf=gg.f
oDF.wxXCkey=3
oFF(fGF,fGF,oDF,gg)
gg.f=cur_globalf
}
else _w(xEF,x[0],2,14)
bCF.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/midpages1/unlimitQRCode3/unlimitQRCode.wxml'] = [$gwx45_XC_20, './pages/train/midpages1/unlimitQRCode3/unlimitQRCode.wxml'];else __wxAppCode__['pages/train/midpages1/unlimitQRCode3/unlimitQRCode.wxml'] = $gwx45_XC_20( './pages/train/midpages1/unlimitQRCode3/unlimitQRCode.wxml' );
	;__wxRoute = "pages/train/midpages1/unlimitQRCode3/unlimitQRCode";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/midpages1/unlimitQRCode3/unlimitQRCode.js";define("pages/train/midpages1/unlimitQRCode3/unlimitQRCode.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../common/TPage")),i=require("../../common/components/unlimitQRCode/unlimitQRCode");Object.assign({},i.unlimitQRCode).pageId="10650009412",(0,e.default)(i.unlimitQRCode);
},{isPage:true,isComponent:true,currentFile:'pages/train/midpages1/unlimitQRCode3/unlimitQRCode.js'});require("pages/train/midpages1/unlimitQRCode3/unlimitQRCode.js");$gwx45_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_21 || [];
function gz$gwx45_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'unlimitQRCode'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_21=true;
var x=['./pages/train/midpages1/unlimitQRCode4/unlimitQRCode.wxml','../../common/components/unlimitQRCode/unlimitQRCode.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_21_1()
var hIF=e_[x[0]].i
_ai(hIF,x[1],e_,x[0],1,1)
var oJF=_v()
_(r,oJF)
var cKF=_oz(z,0,e,s,gg)
var oLF=_gd(x[0],cKF,e_,d_)
if(oLF){
var lMF={}
var cur_globalf=gg.f
oJF.wxXCkey=3
oLF(lMF,lMF,oJF,gg)
gg.f=cur_globalf
}
else _w(cKF,x[0],2,14)
hIF.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/midpages1/unlimitQRCode4/unlimitQRCode.wxml'] = [$gwx45_XC_21, './pages/train/midpages1/unlimitQRCode4/unlimitQRCode.wxml'];else __wxAppCode__['pages/train/midpages1/unlimitQRCode4/unlimitQRCode.wxml'] = $gwx45_XC_21( './pages/train/midpages1/unlimitQRCode4/unlimitQRCode.wxml' );
	;__wxRoute = "pages/train/midpages1/unlimitQRCode4/unlimitQRCode";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/midpages1/unlimitQRCode4/unlimitQRCode.js";define("pages/train/midpages1/unlimitQRCode4/unlimitQRCode.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../common/TPage")),i=require("../../common/components/unlimitQRCode/unlimitQRCode");Object.assign({},i.unlimitQRCode).pageId="10650009405",(0,e.default)(i.unlimitQRCode);
},{isPage:true,isComponent:true,currentFile:'pages/train/midpages1/unlimitQRCode4/unlimitQRCode.js'});require("pages/train/midpages1/unlimitQRCode4/unlimitQRCode.js");$gwx45_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_22 || [];
function gz$gwx45_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_22=true;
var x=['./pages/train/offlinePage/offlinePage.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_22_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/offlinePage/offlinePage.wxml'] = [$gwx45_XC_22, './pages/train/offlinePage/offlinePage.wxml'];else __wxAppCode__['pages/train/offlinePage/offlinePage.wxml'] = $gwx45_XC_22( './pages/train/offlinePage/offlinePage.wxml' );
	;__wxRoute = "pages/train/offlinePage/offlinePage";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/offlinePage/offlinePage.js";define("pages/train/offlinePage/offlinePage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../cwx/cwx");(0,e.CPage)({checkPerformance:!0,pageId:"",data:{title:"抱歉，活动已下线",subtitle:""},onLoad:function(e){var t=e.subtitle,i=void 0===t?"":t,n=e.title,a=void 0===n?"抱歉，活动已下线":n;i=decodeURIComponent(i),a=decodeURIComponent(a),this.setData({subtitle:i,title:a})},toTrainHome:function(){wx.j("pIw"),e.cwx.redirectTo({url:"/pages/train/index/index"})},closeWeapp:function(){wx.j("2Jm"),getCurrentPages().length>1?e.cwx.navigateBack():wx.canIUse("exitMiniProgram")&&wx.exitMiniProgram({success:function(){}})}});
},{isPage:true,isComponent:true,currentFile:'pages/train/offlinePage/offlinePage.js'});require("pages/train/offlinePage/offlinePage.js");$gwx45_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_23 || [];
function gz$gwx45_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_23=true;
var x=['./pages/train/awakeMidPage/awakeMidPage.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_23_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/awakeMidPage/awakeMidPage.wxml'] = [$gwx45_XC_23, './pages/train/awakeMidPage/awakeMidPage.wxml'];else __wxAppCode__['pages/train/awakeMidPage/awakeMidPage.wxml'] = $gwx45_XC_23( './pages/train/awakeMidPage/awakeMidPage.wxml' );
	;__wxRoute = "pages/train/awakeMidPage/awakeMidPage";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/awakeMidPage/awakeMidPage.js";define("pages/train/awakeMidPage/awakeMidPage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../cwx/cwx"),e="https://images3.c-ctrip.com/train/2021/app/V8.40.6/maipiao/img-renwu.png";(0,t.CPage)({checkPerformance:!0,pageId:"",data:{appId:"",path:"",imgUrl:e,title:"该页面是跳转页面",btnTxt:"点击跳转活动页面",subtitle:"若未自动跳转，请点击下方按钮进行跳转"},onLoad:function(t){var o=this,a=t.appId,i=void 0===a?"":a,n=t.path,p=void 0===n?"":n,d=t.btnTxt,c=void 0===d?"点击跳转活动页面":d,s=t.subtitle,r=void 0===s?"若未自动跳转，请点击下方按钮进行跳转":s,h=t.title,m=void 0===h?"该页面是跳转页面":h,I=t.imgUrl,u=void 0===I?e:I;i=decodeURIComponent(i),p=decodeURIComponent(p),c=decodeURIComponent(c),r=decodeURIComponent(r),m=decodeURIComponent(m),u=decodeURIComponent(u),this.setData({appId:i,path:p,btnTxt:c,subtitle:r,title:m,imgUrl:u}),wx.nextTick((function(){wx.j("Bsw"),o.toOtherApp()}))},noop:function(){},toOtherApp:function(){wx.j("7tk"),this.data.appId&&this.data.path&&t.cwx.navigateToMiniProgram({appId:this.data.appId,path:this.data.path,envVersion:"release",success:function(){}})}});
},{isPage:true,isComponent:true,currentFile:'pages/train/awakeMidPage/awakeMidPage.js'});require("pages/train/awakeMidPage/awakeMidPage.js");$gwx45_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_24 || [];
function gz$gwx45_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_24=true;
var x=['./pages/train/orderdetail/orderdetail.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_24_1()
var bQF=_n('perinfo-protect-float')
_rz(z,bQF,'forceExitMiniapp',0,e,s,gg)
_(r,bQF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/orderdetail/orderdetail.wxml'] = [$gwx45_XC_24, './pages/train/orderdetail/orderdetail.wxml'];else __wxAppCode__['pages/train/orderdetail/orderdetail.wxml'] = $gwx45_XC_24( './pages/train/orderdetail/orderdetail.wxml' );
	;__wxRoute = "pages/train/orderdetail/orderdetail";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/orderdetail/orderdetail.js";define("pages/train/orderdetail/orderdetail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("../../../cwx/cwx");Page({onLoad:function(c){var e=function(r){wx.j("Dsa");var c=[];return Object.keys(r).forEach((function(e){wx.j("zO9"),c.push("".concat(e,"=").concat(r[e]))})),"/pages/trainOrder/orderdetail/orderdetail?".concat(c.join("&"))}(c);return r.cwx.redirectTo({url:e})}});
},{isPage:true,isComponent:true,currentFile:'pages/train/orderdetail/orderdetail.js'});require("pages/train/orderdetail/orderdetail.js");$gwx45_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_25 || [];
function gz$gwx45_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_25=true;
var x=['./pages/train/orderdetail/ordinary/ordinary.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_25_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/orderdetail/ordinary/ordinary.wxml'] = [$gwx45_XC_25, './pages/train/orderdetail/ordinary/ordinary.wxml'];else __wxAppCode__['pages/train/orderdetail/ordinary/ordinary.wxml'] = $gwx45_XC_25( './pages/train/orderdetail/ordinary/ordinary.wxml' );
	;__wxRoute = "pages/train/orderdetail/ordinary/ordinary";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/orderdetail/ordinary/ordinary.js";define("pages/train/orderdetail/ordinary/ordinary.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../../cwx/cwx"),a=r(require("../../common/util"));Page({onLoad:function(r){a.default.devTrace("c_train_origin_ordinary_exposure",{dataBody:r});var n=function(r){wx.j("1h8");var e=[];return Object.keys(r).forEach((function(a){wx.j("sb4"),e.push("".concat(a,"=").concat(r[a]))})),"/pages/trainOrder/orderdetail/ordinary/ordinary?".concat(e.join("&"))}(r);return e.cwx.redirectTo({url:n})}});
},{isPage:true,isComponent:true,currentFile:'pages/train/orderdetail/ordinary/ordinary.js'});require("pages/train/orderdetail/ordinary/ordinary.js");$gwx45_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_26 || [];
function gz$gwx45_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_26=true;
var x=['./pages/train/otherlist/otherlist.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_26_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/otherlist/otherlist.wxml'] = [$gwx45_XC_26, './pages/train/otherlist/otherlist.wxml'];else __wxAppCode__['pages/train/otherlist/otherlist.wxml'] = $gwx45_XC_26( './pages/train/otherlist/otherlist.wxml' );
	;__wxRoute = "pages/train/otherlist/otherlist";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/otherlist/otherlist.js";define("pages/train/otherlist/otherlist.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../../cwx/cwx"),i=e(require("../common/util")),t=require("../common/trainConfig");(0,e(require("../common/TPage")).default)({onLoad:function(e){return i.default.devTrace("c_train_origin_otherlist_exposure",{dataBody:e}),t.shared.redirectOptions=e,r.cwx.redirectTo({url:"/pages/trainBooking/otherlist/otherlist"})}});
},{isPage:true,isComponent:true,currentFile:'pages/train/otherlist/otherlist.js'});require("pages/train/otherlist/otherlist.js");$gwx45_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_27 || [];
function gz$gwx45_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wrap'])
Z([[2,'&&'],[[2,'=='],[[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'addPassenger']],[3,'IdentityType']],[1,1]],[[7],[3,'ocrFlag']]])
Z([[9],[[9],[[8],'passengerInfoBoxData',[[7],[3,'passengerInfoBoxData']]],[[8],'mobileTipsShow',[[7],[3,'mobileTipsShow']]]],[[8],'isNewValidHKMacao',[[7],[3,'isNewValidHKMacao']]]])
Z([3,'passengerInfoBox-passenger'])
Z([3,'book-white child-tips'])
Z([[2,'!'],[[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'addPassenger']],[3,'isChild']]])
Z([[7],[3,'isShowOldrule']])
Z([[2,'!'],[[7],[3,'isShowOldrule']]])
Z(z[7])
Z(z[7])
Z([[2,'&&'],[[2,'=='],[[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'addPassenger']],[3,'PassengerType']],[1,3]],[[6],[[7],[3,'stuTips']],[3,'length']]])
Z([3,'hideNameTips'])
Z([a,[3,'pop-full '],[[2,'?:'],[[2,'||'],[[2,'||'],[[2,'=='],[[7],[3,'showType']],[1,'name']],[[2,'=='],[[7],[3,'showType']],[[7],[3,'child']]]],[[2,'=='],[[7],[3,'showType']],[1,'stu']]],[1,'active'],[1,'']]])
Z([[2,'=='],[[7],[3,'showType']],[1,'name']])
Z([[2,'=='],[[7],[3,'showType']],[1,'child']])
Z([[2,'=='],[[7],[3,'showType']],[1,'stu']])
Z([[6],[[7],[3,'childAlertInfo']],[3,'ButtonList']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'ActionType']],[1,2]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'ActionType']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_27=true;
var x=['./pages/train/passenger/passenger.wxml','../common/components/passengerInfoBox/passengerInfoBox.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_27_1()
var fUF=e_[x[0]].i
_ai(fUF,x[1],e_,x[0],1,1)
var cVF=_n('view')
_rz(z,cVF,'class',0,e,s,gg)
var hWF=_v()
_(cVF,hWF)
if(_oz(z,1,e,s,gg)){hWF.wxVkey=1
}
var cYF=_v()
_(cVF,cYF)
var oZF=_oz(z,3,e,s,gg)
var l1F=_gd(x[0],oZF,e_,d_)
if(l1F){
var a2F=_1z(z,2,e,s,gg) || {}
var cur_globalf=gg.f
cYF.wxXCkey=3
l1F(a2F,a2F,cYF,gg)
gg.f=cur_globalf
}
else _w(oZF,x[0],9,22)
var t3F=_mz(z,'view',['class',4,'hidden',1],[],e,s,gg)
var e4F=_v()
_(t3F,e4F)
if(_oz(z,6,e,s,gg)){e4F.wxVkey=1
}
var b5F=_v()
_(t3F,b5F)
if(_oz(z,7,e,s,gg)){b5F.wxVkey=1
}
var o6F=_v()
_(t3F,o6F)
if(_oz(z,8,e,s,gg)){o6F.wxVkey=1
}
var x7F=_v()
_(t3F,x7F)
if(_oz(z,9,e,s,gg)){x7F.wxVkey=1
}
e4F.wxXCkey=1
b5F.wxXCkey=1
o6F.wxXCkey=1
x7F.wxXCkey=1
_(cVF,t3F)
var oXF=_v()
_(cVF,oXF)
if(_oz(z,10,e,s,gg)){oXF.wxVkey=1
}
hWF.wxXCkey=1
oXF.wxXCkey=1
_(r,cVF)
var o8F=_mz(z,'view',['bindtap',11,'class',1],[],e,s,gg)
var f9F=_v()
_(o8F,f9F)
if(_oz(z,13,e,s,gg)){f9F.wxVkey=1
}
var c0F=_v()
_(o8F,c0F)
if(_oz(z,14,e,s,gg)){c0F.wxVkey=1
}
var hAG=_v()
_(o8F,hAG)
if(_oz(z,15,e,s,gg)){hAG.wxVkey=1
}
f9F.wxXCkey=1
c0F.wxXCkey=1
hAG.wxXCkey=1
_(r,o8F)
var oBG=_v()
_(r,oBG)
var cCG=function(lEG,oDG,aFG,gg){
var eHG=_v()
_(aFG,eHG)
if(_oz(z,17,lEG,oDG,gg)){eHG.wxVkey=1
}
var bIG=_v()
_(aFG,bIG)
if(_oz(z,18,lEG,oDG,gg)){bIG.wxVkey=1
}
eHG.wxXCkey=1
bIG.wxXCkey=1
return aFG
}
oBG.wxXCkey=2
_2z(z,16,cCG,e,s,gg,oBG,'item','index','')
fUF.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/passenger/passenger.wxml'] = [$gwx45_XC_27, './pages/train/passenger/passenger.wxml'];else __wxAppCode__['pages/train/passenger/passenger.wxml'] = $gwx45_XC_27( './pages/train/passenger/passenger.wxml' );
	;__wxRoute = "pages/train/passenger/passenger";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/passenger/passenger.js";define("pages/train/passenger/passenger.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,a=require("../../../@babel/runtime/helpers/objectSpread2");require("../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),s=require("../../../@babel/runtime/helpers/slicedToArray"),i=require("../../../cwx/cwx"),r=e(require("../common/TPage")),o=require("../common/model"),d=e(require("../common/util")),l=e(require("../common/components/passengerInfoBox/passengerInfoBox")),h=e(require("../common/cDate")),c=require("../common/common"),u=require("../common/trainConfig"),f=null,g=d.default.cardTypes,p={checkPerformance:!0,pageId:u.shared.pageIds.passenger.pageId,data:{showType:"",allPas:[],adults:[],from:"",curAdultIndex:0,importPasFlag:!0,childAlertInfo:[],trainModifyPassenger:[],singleTrain:!1},onLoad:function(e){var a=u.shared.pas&&JSON.parse(JSON.stringify(u.shared.pas));u.shared.train&&this.setData({singleTrain:!0}),d.default.ubtTrace("TCWPassengerEdit_exposure",{PageId:"10320672799",ExpoType:this.data.singleTrain?1:2});try{var t=e.data,n=t.allPas,s=t.from,i=t.hasSelf,r=t.transitObj,o=t.frombooking;if(n){var l=n.filter((function(e){return 1==e.PassengerType}));l.forEach((function(e){return e.tailNumber=e.idcard.no.slice(-4)})),this.setData({adults:l})}this.setData({allPas:n,from:s,frombooking:o,"passengerInfoBoxData.from":s,hasSelf:i,transitObj:r})}catch(e){console.log(e)}if(this.loadConfig(),a){var h=1==a.PassengerType?0:3==a.PassengerType?1:2;1==a.noDataType?a.showNo=a.noMaskData:1==a.IdentityType&&a.IdentityNo?a.showNo=d.default.formatIdcardSecret(a.IdentityNo):a.IdentityNo&&(a.showNo=d.default.formatOtherSecret(a.IdentityNo)),a.MobilePhone&&(a.showMobile=d.default.formatOtherSecret(a.MobilePhone)),2!=a.IdentityType&&28!=a.IdentityType||(a.Nationality=a.Nationality||"",this.setData({"passengerInfoBoxData.nationalityName":a.NationalityName||""}),"CN"!==a.Nationality&&(a.IsENName=!(!a.ENFirstName||!a.ENLastName))),[7,8,28,32].includes(a.IdentityType)&&(a.IsENName=a.IsENName||!(a.CNName||!a.ENFirstName||!a.ENLastName)),28==a.IdentityType&&"CN"===a.Nationality&&(a.Nationality="",this.setData({"passengerInfoBoxData.nationalityName":""})),this.setData({"passengerInfoBoxData.addPassenger":a,"passengerInfoBoxData.cardTypeText":g[a.IdentityType]||"二代身份证","passengerInfoBoxData.curPasgIndex":h}),this.updateInputStatus()}this.getShareInfoKey(),this.checkChildRuleShow()},onShow:function(){u.shared.fromCheckStuQua&&(u.shared.checkPromiseResolve&&u.shared.checkPromiseResolve(),u.shared.fromCheckStuQua=null,u.shared.checkPromiseResolve=null)},loadConfig:function(){var e=this;wx.j("kc5"),(0,c.setConfigSwitchAsyncPromise)("train_wx_import_passengers_once").then((function(a){var t=s(a,1)[0];wx.j("lZY"),e.setData({importPasFlag:t})})),(0,c.getConfigInfoJSON)("train_wx_passenger_stutips").then((function(a){wx.j("55z"),e.setData({stuTips:a})})),(0,c.setConfigSwitchAsyncPromise)("train_wx_passenger_mobiletips").then((function(a){var t=s(a,1)[0];wx.j("6mp"),e.setData({mobileTipsShow:t})})),(0,c.setConfigSwitchAsyncPromise)("train_wx_passenger_ocr").then((function(a){var t=s(a,1)[0];wx.j("5oc"),e.setData({ocrFlag:t})}))},goCheck:function(){var e=this;return n(t().mark((function a(){var n;return t().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return wx.j("AhK"),{},n=new Promise((function(a,t){wx.j("23W"),d.default.showModal({title:"学生票须知",m:"购买学生优惠票时，需完成学生优惠资质核验，或持相关有效证件在车站窗口或自动售/取票机办理学生优惠资质核验。",showCancel:!0,cancelText:"暂不核验",confirmText:"去核验",done:function(t){if(wx.j("tQy"),t.confirm){e.navigateTo({url:"/pages/trainActivity/twebview/index?url=".concat(encodeURIComponent("https://m.ctrip.com/trnCustomerServiceWebapp/train/student/verification?partner=Ctrip&platform=weChat&hideNavBar=YES&checkStuQua=1&needLogin=1&title=学生资质核验&need12306Name=1&redirectSync=1"))}),u.shared.checkPromiseResolve=a}else a()}})})),a.abrupt("return",n);case 4:case"end":return a.stop()}}),a)})))()},clickScan:function(){wx.j("mrd"),i.cwx.component.ocr({bizType:"BBZ",title:"证件识别"},(function(e){var a;if(wx.j("EVm"),this.ubtDevTrace("c_train_ocrresult",e),0==(null==e||null===(a=e.result)||void 0===a?void 0:a.resultCode)){try{var t=e.idCardNo.substring(6,14);this.setData({"passengerInfoBoxData.addPassenger.Birthday":h.default.parse(t).format("Y-m-d")})}catch(e){}this.setData({"passengerInfoBoxData.addPassenger.CNName":e.name,"passengerInfoBoxData.addPassenger.showNo":e.idCardNo,"passengerInfoBoxData.addPassenger.IdentityNo":e.idCardNo,"passengerInfoBoxData.addPassenger.IdentityType":1,"passengerInfoBoxData.addPassenger.IsENName":!1,"passengerInfoBoxData.addPassenger.PassengerID":0}),this.ubtTrace("train_addbyocr_addsuccess",!0)}else{var n,s;d.default.showModal({m:null!==(n=null==e||null===(s=e.result)||void 0===s?void 0:s.errMessage)&&void 0!==n?n:"扫描失败，请稍后重试"}),this.ubtTrace("train_addbyocr_addfailure",!0)}}))},showNameTips:function(){wx.j("4lW"),this.setData({showType:"name"})},hideNameTips:function(){wx.j("7vw"),"child"===this.data.showType&&this.resetTitle(),this.setData({showType:""})},showChildTips:function(){wx.j("zth"),d.default.setTitle("儿童购票说明"),this.setData({showType:"child"})},submit:function(){var e=this;wx.j("sSn"),d.default.showLoading(),f&&(clearTimeout(f),f=null),f=setTimeout((function(){wx.j("CLg"),d.default.ubtTrace("TCWPassengerEdit_Button_click",{PageId:"10320672799",ExpoType:e.data.singleTrain?1:2,clickType:u.shared.pas?2:1}),e.updateInputStatus(),e.checkInputStatus()?e.submitPasInfo():d.default.hideLoading()}),300)},checkPasIsChildByAge:function(e,a){wx.j("TdZ");var t=new Date(e),n=a?new Date(a):new Date,s=n.getFullYear()-t.getFullYear();return(n.getMonth()<t.getMonth()||n.getMonth()===t.getMonth()&&n.getDate()<=t.getDate())&&s--,s<14},submitPasInfo:function(){var e=this;return n(t().mark((function a(){var n,s,i,r,l,f,g,p;return t().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(wx.j("D2k"),n=function(e,a){return wx.j("dlc"),!!a&&(a.passengerName===e.pasName||a.passengerName===e.CNName||a.passengerName===e.ename)},s=e.data.passengerInfoBoxData.addPassenger,i=u.shared.self12306Pas&&JSON.parse(JSON.stringify(u.shared.self12306Pas)),l=(r={Channel:"ctripwx",TrainModifyInfo:{}}).TrainModifyInfo,1==s.IdentityType&&s.IdentityNo&&!s.fromWechatInfo)try{f=s.IdentityNo.substring(6,14),g=isNaN(f)?s.Birthday:h.default.parse(f).format("Y-m-d"),e.setData({"passengerInfoBoxData.addPassenger.Birthday":g})}catch(a){e.setData({"passengerInfoBoxData.addPassenger.Birthday":s.Birthday})}if(!(new Date(u.shared.selectDate)>=new Date(u.shared.childAgeLimit))||u.shared.canShowChildren){a.next=13;break}if(!s.isChild){a.next=13;break}if(e.checkPasIsChildByAge(s.Birthday,u.shared.selectDate)){a.next=13;break}return e.setData({showType:"childAgeAlert"}),d.default.hideLoading(),a.abrupt("return");case 13:if([2,28].includes(s.IdentityType)||(s.Nationality=""),"CN"==s.Nationality&&(s.IsENName=!1),Object.assign(l,s),s.IsENName?l.CNName="":(l.ENFirstName="",l.ENLastName=""),l.IdentityNoDataType=s.fromWechatInfo?1:Number(1==s.noDataType&&!e.data.isClickedNum),r.TrainModifyInfo.isChild||!e.checkPasIsChildByAge(r.TrainModifyInfo.Birthday)){a.next=22;break}return e.setData({showType:"adultAgeAlert"}),d.default.hideLoading(),a.abrupt("return");case 22:if(d.default.showLoading(),p=function(){if(wx.j("ORm"),1!=r.TrainModifyInfo.IdentityType){var a=(s.PassengerID?"编辑":"新增")+"乘客失败，请稍候再试";d.default.showToast(a,"none")}else e.navigateBack({pasgId:e.failHandler(r.TrainModifyInfo).PassengerID})},r.ActionType=0,3!==s.PassengerType||!n(s,i)){a.next=30;break}return d.default.hideLoading(),a.next=29,e.goCheck();case 29:d.default.showLoading();case 30:(0,o.TrainModifyPassengerModel)(r,(function(a){wx.j("LrB"),console.log("TrainModifyPassengerModel",a,r),a&&1==a.RetCode?(u.shared.hasModifyPassenger=!0,d.default.showToast("保存成功！"),e.data.frombooking?(0,c.trainGetPassengerListPromise)().then((function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},n=t.memberPas;wx.j("Gb7");var s=n.find((function(e){return e.PassengerID==a.PassengerID}));e.navigateBack({pasgId:a.PassengerID,newPas:s})})):e.navigateBack({pasgId:a.PassengerID})):a&&3==a.RetCode?2===l.PassengerType&&a.AlertInfo?e.setData({showType:"showChildDialog",childAlertInfo:a.AlertInfo,trainModifyPassenger:r}):d.default.showModal({m:a.Message||"新增失败"}):p.call(null)}),(function(){wx.j("RaD"),p.call(null)}),(function(){wx.j("7iT"),d.default.hideLoading()}));case 31:case"end":return a.stop()}}),a)})))()},onShareAppMessage:function(){var e=this;setTimeout((function(){wx.j("YaJ"),e.setData({showType:"shareSuccess"})}),2e3);var a=JSON.stringify({url:encodeURIComponent("https://m.ctrip.com/webapp/train/activity/20200304-ctrip-passenger-mobile-check?shareInfoKey=".concat(this.shareInfoKey,"&allianceid=10613&sid=2909730"))});return{bu:"train",title:"快来加入行程，我来帮你买票",path:"/pages/train/shareWebView/shareWebView?data=".concat(a),imageUrl:"https://images3.c-ctrip.com/train/app/8.21/bqckxx.png"}},getShareInfoKey:function(){var e=this;wx.j("iYi");var a={ShareType:3,TicketInfo:{DepartStation:u.shared.train?u.shared.train.DepartStation:"",ArriveStation:u.shared.train?u.shared.train.ArriveStation:"",DepartDateTime:u.shared.train?h.default.createUTC8CDate(u.shared.selectDate+" "+u.shared.train.DepartTime).format("YmdHis"):"",ArriveDateTime:u.shared.train?h.default.createUTC8CDate(u.shared.selectDate+" "+u.shared.train.ArriveTime).format("YmdHis"):"",TrainNumber:u.shared.train?u.shared.train.TrainNumber:"",SeatName:u.shared.train?u.shared.train.SeatName:""}};(0,o.PushUserSharePassengerInfoModel)(a,(function(a){wx.j("EXG"),1==a.RetCode&&a.ShareInfoKey&&(e.shareInfoKey=a.ShareInfoKey)}))},failHandler:function(e){wx.j("zen"),u.shared.tmpFailPsg||(u.shared.tmpFailPsg=[]);var t=a(a({},e),{},{isTemp:!0,PassengerID:Date.now()});return u.shared.tmpFailPsg.push(t),t},onReady:function(){this.resetTitle()},resetTitle:function(){wx.j("rvS");var e=this.data.passengerInfoBoxData.addPassenger.PassengerID?"编辑乘客":"新增乘客";d.default.setTitle(e)},showStudentTips:function(){wx.j("bsW"),d.default.setTitle("学生购票说明"),this.setData({showType:"stu"})},showAddChildTips:function(){wx.j("hTH"),this.setData({showType:"addChild"})},showAddChildMutip:function(){wx.j("Q7o"),this.setData({showType:"chooseAdultForChild"})},hidePop:function(){wx.j("w1p"),this.setData({showType:""})},addChildPassenger:function(){var e=this;wx.j("v4N"),d.default.showLoading();var a=this.data.trainModifyPassenger,t=function(){if(wx.j("1Hx"),1!=a.TrainModifyInfo.IdentityType){var t=(pas.PassengerID?"编辑":"新增")+"乘客失败，请稍候再试";d.default.showToast(t,"none")}else e.navigateBack({pasgId:e.failHandler(a.TrainModifyInfo).PassengerID})};a.ActionType=1,(0,o.TrainModifyPassengerModel)(a,(function(a){wx.j("KuF"),console.log("TrainModifyPassengerModel",e.data.trainModifyPassenger,e.data.trainModifyPassenger.TrainModifyInfo.PassengerType),a&&1==a.RetCode?(u.shared.hasModifyPassenger=!0,d.default.showToast("保存成功！"),e.data.frombooking?(0,c.trainGetPassengerListPromise)().then((function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},n=t.memberPas;wx.j("E2x");var s=n.find((function(e){return e.PassengerID==a.PassengerID}));e.navigateBack({pasgId:a.PassengerID,newPas:s,passengerType:e.data.trainModifyPassenger.TrainModifyInfo.PassengerType})})):e.navigateBack({pasgId:a.PassengerID,passengerType:e.data.trainModifyPassenger.TrainModifyInfo.PassengerType})):a&&3==a.RetCode?d.default.showModal({m:a.Message||"新增失败"}):t.call(null)}),(function(){wx.j("OSI"),t.call(null)}),(function(){wx.j("osV"),d.default.hideLoading()}))},addChilHandle:function(){wx.j("Uyb");var e=this.data.adults.length;if(1==e){var t=a({},this.data.adults[0]);t.PassengerType=2,t.Birthday=d.default.randomBirth(this.data.allPas.length),t.IsBind=!0,this.goBooking(this.data.from,t)}else e>1&&this.data.allPas.length<u.shared.pasCntLimit?this.showAddChildMutip():this.data.allPas.length>u.shared.pasCntLimit-1?d.default.showModal({m:"一个订单最多只能添加".concat(u.shared.pasCntLimit,"名乘客，超过请分批购买")}):d.default.showModal({m:"儿童不能单独出行，请先添加成人"})},selectAdultForChild:function(e){wx.j("YTl");var t=e.currentTarget.dataset.index;this.setData({curAdultIndex:t});var n=a({},this.data.adults[this.data.curAdultIndex]);n.PassengerType=2,n.Birthday=d.default.randomBirth(this.data.allPas.length),n.IsBind=!0,this.goBooking(this.data.from,n)},goBooking:function(e,a){wx.j("Va3"),"ordinary"==e?this.navigateTo({url:"/pages/trainBooking/booking/ordinary/index",data:{childPasg:a,transitObj:this.data.transitObj}}):this.navigateTo({url:"/pages/trainBooking/booking/grab/index",data:{childPasg:a}})},checkChildRuleShow:function(){wx.j("mh1"),this.setData({isShowOldrule:u.shared.canShowChildren})}};d.default.useMixin(p,[l.default]),(0,r.default)(p);
},{isPage:true,isComponent:true,currentFile:'pages/train/passenger/passenger.js'});require("pages/train/passenger/passenger.js");$gwx45_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_28 || [];
function gz$gwx45_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'unlimitQRCode'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_28=true;
var x=['./pages/train/robshare2/robshare2.wxml'];d_[x[0]]={}
d_[x[0]]["unlimitQRCode"]=function(e,s,r,gg){
var z=gz$gwx45_XC_28_1()
var b=x[0]+':unlimitQRCode'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/robshare2/robshare2.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_28_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/robshare2/robshare2.wxml'] = [$gwx45_XC_28, './pages/train/robshare2/robshare2.wxml'];else __wxAppCode__['pages/train/robshare2/robshare2.wxml'] = $gwx45_XC_28( './pages/train/robshare2/robshare2.wxml' );
	;__wxRoute = "pages/train/robshare2/robshare2";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/robshare2/robshare2.js";define("pages/train/robshare2/robshare2.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../../cwx/cwx"),a={data:{},onLoad:function(e){console.log("-----------/pages/train/robshare2/robshare2");var a=e.oid,o=void 0===a?"":a,s=e.stuFlag,i=void 0===s?"":s,d=e.newFeatureFlag,u=void 0===d?"":d,t=e.subOrderId,l=e.ref,n=void 0===l?"":l,h=e.source,v=void 0===h?"":h,c=e.newUserFlag,g=void 0===c?0:c,b=e.type,F=void 0===b?0:b,w=e.shareKey,f=void 0===w?"":w,p=e.shareUserShareKey,y=void 0===p?"":p;r.cwx.redirectTo({url:"/pages/train/robshare/robshare?oid="+o+"&subOrderId="+t+"&stuFlag="+i+"&newFeatureFlag="+u+"&ref="+n+"&source="+v+"&newUserFlag="+g+"&type="+F+"&shareKey="+f+"&shareUserShareKey="+y})}};(0,e(require("../common/TPage")).default)(a);
},{isPage:true,isComponent:true,currentFile:'pages/train/robshare2/robshare2.js'});require("pages/train/robshare2/robshare2.js");$gwx45_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_29 || [];
function gz$gwx45_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'cwxAuthFloat'])
Z([3,'share-page'])
Z([a,[3,'background-color: #'],[[7],[3,'bgColor']],[3,';']])
Z([[2,'!'],[[7],[3,'noQrcodeImg']]])
Z([3,'btn-box'])
Z([[7],[3,'showLeftBtn']])
Z([[7],[3,'showRightBtn']])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_29=true;
var x=['./pages/train/share/share.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_29_1()
var oLG=_n('perinfo-protect-float')
_rz(z,oLG,'forceExitMiniapp',0,e,s,gg)
_(r,oLG)
var fMG=_n('authorizationFloat')
_rz(z,fMG,'id',1,e,s,gg)
_(r,fMG)
var cNG=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var hOG=_v()
_(cNG,hOG)
if(_oz(z,4,e,s,gg)){hOG.wxVkey=1
var oPG=_n('view')
_rz(z,oPG,'class',5,e,s,gg)
var cQG=_v()
_(oPG,cQG)
if(_oz(z,6,e,s,gg)){cQG.wxVkey=1
}
var oRG=_v()
_(oPG,oRG)
if(_oz(z,7,e,s,gg)){oRG.wxVkey=1
}
cQG.wxXCkey=1
oRG.wxXCkey=1
_(hOG,oPG)
}
else{hOG.wxVkey=2
}
hOG.wxXCkey=1
_(r,cNG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/share/share.wxml'] = [$gwx45_XC_29, './pages/train/share/share.wxml'];else __wxAppCode__['pages/train/share/share.wxml'] = $gwx45_XC_29( './pages/train/share/share.wxml' );
	;__wxRoute = "pages/train/share/share";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/share/share.js";define("pages/train/share/share.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var o=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../cwx/cwx"),e=o(require("../common/TPage")),i=o(require("../common/util")),n=require("../common/trainConfig");(0,e.default)({checkPerformance:!0,pageId:n.shared.pageIds.share.pageId,data:{img:"",shareImg:"",bgColor:"",leftBtnTxt:"分享好友",rightBtnTxt:"保存图片",showRightBtn:!0,showLeftBtn:!0,hasRejectAlbum:!1,noQrcodeImg:"",btnImg:""},onLoad:function(o){console.log(o);var e=o.img,i=void 0===e?"":e,n=o.shareImg,a=void 0===n?"":n,s=o.navTitle,r=void 0===s?"":s,l=o.navBgColor,c=void 0===l?"":l,d=o.bgColor,h=void 0===d?"":d,g=o.btnImg,f=void 0===g?"":g,u=o.leftBtnTxt,m=void 0===u?"分享好友":u,v=o.leftBtnColor,w=void 0===v?"fff":v,x=o.leftBtnBgColor,B=void 0===x?"cd3c44":x,p=o.rightBtnTxt,C=void 0===p?"保存图片":p,I=o.rightBtnColor,b=void 0===I?"1d2a43":I,j=o.rightBtnBgColor,R=void 0===j?"f5c750":j,P=o.showRightBtn,T=void 0===P||P,U=o.showLeftBtn,A=void 0===U||U,S=o.sharePath,F=void 0===S?"":S,L=o.shareTitle,q=void 0===L?"":L,y=o.noQrcodeImg,D=void 0===y?"":y,k=o.ubtKey,K=void 0===k?"":k;r=decodeURIComponent(r),m=decodeURIComponent(m),C=decodeURIComponent(C),i=decodeURIComponent(i),f=decodeURIComponent(f),D=decodeURIComponent(D),a=decodeURIComponent(a),F=decodeURIComponent(F),q=decodeURIComponent(q),T="false"!==T&&0!==T&&T,A="false"!==A&&0!==A&&A,this.setData({img:i,btnImg:f||"https://images3.c-ctrip.com/train/hd/20191108share/btn.png",bgColor:h,leftBtnTxt:m,leftBtnColor:w,leftBtnBgColor:B,rightBtnTxt:C,rightBtnColor:b,rightBtnBgColor:R,showRightBtn:T,showLeftBtn:A,noQrcodeImg:D,ubtKey:K||""}),r&&t.cwx.setNavigationBarTitle({title:r}),c&&t.cwx.setNavigationBarColor({frontColor:"#ffffff",backgroundColor:"#".concat(c)}),Object.assign(this,{sharePath:F,shareImg:a,shareTitle:q})},noop:function(){},reAuthorize:function(o){wx.j("R3S"),o.detail.authSetting["scope.writePhotosAlbum"]&&this.setData({hasRejectAlbum:!1})},onShareAppMessage:function(){return{bu:"train",path:this.sharePath,imageUrl:this.shareImg,title:this.shareTitle}},saveFail:function(){wx.j("F31"),i.default.showModal({m:"图片保存失败"})},saveImageToAlbumHandle:function(){wx.j("HYS");var o=this;wx.getSetting({success:function(t){wx.j("ycS"),t.authSetting["scope.writePhotosAlbum"]?o.save():wx.authorize({scope:"scope.writePhotosAlbum",success:function(){wx.j("rcn"),o.save()},fail:function(){wx.j("OIk"),i.default.showModal({m:"请先授权小程序访问您的相册"}),o.setData({hasRejectAlbum:!0}),console.log("reject")}})},fail:function(){wx.j("EfX"),o.saveFail()}})},save:function(){var o=this;wx.j("2Uk");var e=this.data.img;i.default.showLoading("正在保存图片"),t.cwx.downloadFile({url:e,success:function(t){wx.j("5LK"),i.default.hideLoading(),o.downloadFilePath=t.tempFilePath,o.saveSharePic()},fail:function(){wx.j("tXD"),i.default.hideLoading(),o.saveFail()}})},saveSharePic:function(){var o=this;wx.j("yQs"),t.cwx.saveImageToPhotosAlbum({filePath:this.downloadFilePath,success:function(){wx.j("VyS"),i.default.showModal({m:"已保存到相册系统"})},fail:function(t){wx.j("KXX"),console.log("*********** 保存海报图片 - 失败 ************"),console.log(t),o.saveFail()}})}});
},{isPage:true,isComponent:true,currentFile:'pages/train/share/share.js'});require("pages/train/share/share.js");$gwx45_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_30 || [];
function gz$gwx45_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_30=true;
var x=['./pages/train/shareLanding10/shareLanding10.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_30_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/shareLanding10/shareLanding10.wxml'] = [$gwx45_XC_30, './pages/train/shareLanding10/shareLanding10.wxml'];else __wxAppCode__['pages/train/shareLanding10/shareLanding10.wxml'] = $gwx45_XC_30( './pages/train/shareLanding10/shareLanding10.wxml' );
	;__wxRoute = "pages/train/shareLanding10/shareLanding10";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/shareLanding10/shareLanding10.js";define("pages/train/shareLanding10/shareLanding10.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,a=require("../utils/preloadSkyline"),r={data:{},pageId:"10650097506",onLoad:function(e){console.log("-----------/pages/train/shareLanding10/shareLanding10");var r=e.url,n=void 0===r?"":r;(0,a.preLoadSkyline)(n&&decodeURIComponent(n))}};(0,e(require("../common/TPage")).default)(r);
},{isPage:true,isComponent:true,currentFile:'pages/train/shareLanding10/shareLanding10.js'});require("pages/train/shareLanding10/shareLanding10.js");$gwx45_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_31 || [];
function gz$gwx45_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_31=true;
var x=['./pages/train/shareLanding11/shareLanding11.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_31_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/shareLanding11/shareLanding11.wxml'] = [$gwx45_XC_31, './pages/train/shareLanding11/shareLanding11.wxml'];else __wxAppCode__['pages/train/shareLanding11/shareLanding11.wxml'] = $gwx45_XC_31( './pages/train/shareLanding11/shareLanding11.wxml' );
	;__wxRoute = "pages/train/shareLanding11/shareLanding11";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/shareLanding11/shareLanding11.js";define("pages/train/shareLanding11/shareLanding11.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,a=require("../utils/preloadSkyline"),r={data:{},pageId:"10650097506",onLoad:function(e){console.log("-----------/pages/train/shareLanding11/shareLanding11");var r=e.url,n=void 0===r?"":r;(0,a.preLoadSkyline)(n&&decodeURIComponent(n))}};(0,e(require("../common/TPage")).default)(r);
},{isPage:true,isComponent:true,currentFile:'pages/train/shareLanding11/shareLanding11.js'});require("pages/train/shareLanding11/shareLanding11.js");$gwx45_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_32 || [];
function gz$gwx45_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_32=true;
var x=['./pages/train/shareLanding12/shareLanding12.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_32_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/shareLanding12/shareLanding12.wxml'] = [$gwx45_XC_32, './pages/train/shareLanding12/shareLanding12.wxml'];else __wxAppCode__['pages/train/shareLanding12/shareLanding12.wxml'] = $gwx45_XC_32( './pages/train/shareLanding12/shareLanding12.wxml' );
	;__wxRoute = "pages/train/shareLanding12/shareLanding12";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/shareLanding12/shareLanding12.js";define("pages/train/shareLanding12/shareLanding12.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),t=require("../../../cwx/cwx"),a=require("../utils/preloadSkyline"),o=e(require("../common/util")),u=e(require("../common/TPage")),i=require("../common/common"),d={data:{},pageId:"10650097506",onLoad:function(e){var u=this;return n(r().mark((function n(){var i,d,c,s,l,p,m,I,h,f,x;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return console.log("-----------/pages/train/shareLanding12/shareLanding12"),i=e.url,d=decodeURIComponent(void 0===i?"":i),c=o.default.parseQuery(null==d?void 0:d.split("?")[1]),s=c.assistSource,l=void 0===s?"":s,r.next=6,u.getOrderIdByUnionId(l);case 6:return p=r.sent,m=p.orderId,I=void 0===m?"":m,h=p.subOrderId,f=void 0===h?"":h,d&&I?(x="".concat(d,"&oid=").concat(I,"&subOrderId=").concat(f),(0,a.preLoadSkyline)(x)):t.cwx.reLaunch({url:"/pages/trainAuto/index/index?source=wecom_apphome1&channel=shipinhao"}),r.abrupt("return");case 13:case"end":return r.stop()}}),n)})))()},getOrderIdByUnionId:function(e){return n(r().mark((function n(){var a;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return wx.j("aL8"),r.next=3,(0,i.getOrderIdByUnionId)({unionId:t.cwx.cwx_mkt.unionid,source:e});case 3:return a=r.sent,r.abrupt("return",a.data||{orderId:"",subOrderId:""});case 5:case"end":return r.stop()}}),n)})))()}};(0,u.default)(d);
},{isPage:true,isComponent:true,currentFile:'pages/train/shareLanding12/shareLanding12.js'});require("pages/train/shareLanding12/shareLanding12.js");$gwx45_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_33 || [];
function gz$gwx45_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_33=true;
var x=['./pages/train/shareLanding2/shareLanding2.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_33_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/shareLanding2/shareLanding2.wxml'] = [$gwx45_XC_33, './pages/train/shareLanding2/shareLanding2.wxml'];else __wxAppCode__['pages/train/shareLanding2/shareLanding2.wxml'] = $gwx45_XC_33( './pages/train/shareLanding2/shareLanding2.wxml' );
	;__wxRoute = "pages/train/shareLanding2/shareLanding2";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/shareLanding2/shareLanding2.js";define("pages/train/shareLanding2/shareLanding2.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../utils/preloadSkyline"),a={data:{},onLoad:function(e){console.log("-----------/pages/train/shareLanding2/shareLanding2");var a=e.url,n=void 0===a?"":a;(0,r.preLoadSkyline)(n&&decodeURIComponent(n))}};(0,e(require("../common/TPage")).default)(a);
},{isPage:true,isComponent:true,currentFile:'pages/train/shareLanding2/shareLanding2.js'});require("pages/train/shareLanding2/shareLanding2.js");$gwx45_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_34 || [];
function gz$gwx45_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_34=true;
var x=['./pages/train/booking/grab/grab.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_34_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/booking/grab/grab.wxml'] = [$gwx45_XC_34, './pages/train/booking/grab/grab.wxml'];else __wxAppCode__['pages/train/booking/grab/grab.wxml'] = $gwx45_XC_34( './pages/train/booking/grab/grab.wxml' );
	;__wxRoute = "pages/train/booking/grab/grab";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/booking/grab/grab.js";define("pages/train/booking/grab/grab.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,o=require("../../../../cwx/cwx"),r=e(require("../../common/util")),i={data:{},onLoad:function(e){console.log("booking params",e),r.default.devTrace("train_tinyapp_dev_log",{desc:"oldBookingPageShow",options:e}),o.cwx.redirectTo({url:"/pages/trainBooking/booking/grab/index?".concat(r.default.stringifyQuery(e))})}};(0,e(require("../../common/TPage")).default)(i);
},{isPage:true,isComponent:true,currentFile:'pages/train/booking/grab/grab.js'});require("pages/train/booking/grab/grab.js");$gwx45_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_35 || [];
function gz$gwx45_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_35=true;
var x=['./pages/train/shareLanding3/shareLanding3.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_35_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/shareLanding3/shareLanding3.wxml'] = [$gwx45_XC_35, './pages/train/shareLanding3/shareLanding3.wxml'];else __wxAppCode__['pages/train/shareLanding3/shareLanding3.wxml'] = $gwx45_XC_35( './pages/train/shareLanding3/shareLanding3.wxml' );
	;__wxRoute = "pages/train/shareLanding3/shareLanding3";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/shareLanding3/shareLanding3.js";define("pages/train/shareLanding3/shareLanding3.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../utils/preloadSkyline"),a={data:{},onLoad:function(e){console.log("-----------/pages/train/shareLanding3/shareLanding3");var a=e.url,n=void 0===a?"":a;(0,r.preLoadSkyline)(n&&decodeURIComponent(n))}};(0,e(require("../common/TPage")).default)(a);
},{isPage:true,isComponent:true,currentFile:'pages/train/shareLanding3/shareLanding3.js'});require("pages/train/shareLanding3/shareLanding3.js");$gwx45_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_36 || [];
function gz$gwx45_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_36=true;
var x=['./pages/train/shareLanding4/shareLanding4.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_36_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/shareLanding4/shareLanding4.wxml'] = [$gwx45_XC_36, './pages/train/shareLanding4/shareLanding4.wxml'];else __wxAppCode__['pages/train/shareLanding4/shareLanding4.wxml'] = $gwx45_XC_36( './pages/train/shareLanding4/shareLanding4.wxml' );
	;__wxRoute = "pages/train/shareLanding4/shareLanding4";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/shareLanding4/shareLanding4.js";define("pages/train/shareLanding4/shareLanding4.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../utils/preloadSkyline"),a={data:{},onLoad:function(e){console.log("-----------/pages/train/shareLanding4/shareLanding4");var a=e.url,n=void 0===a?"":a;(0,r.preLoadSkyline)(n&&decodeURIComponent(n))}};(0,e(require("../common/TPage")).default)(a);
},{isPage:true,isComponent:true,currentFile:'pages/train/shareLanding4/shareLanding4.js'});require("pages/train/shareLanding4/shareLanding4.js");$gwx45_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_37 || [];
function gz$gwx45_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_37=true;
var x=['./pages/train/shareLanding5/shareLanding5.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_37_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/shareLanding5/shareLanding5.wxml'] = [$gwx45_XC_37, './pages/train/shareLanding5/shareLanding5.wxml'];else __wxAppCode__['pages/train/shareLanding5/shareLanding5.wxml'] = $gwx45_XC_37( './pages/train/shareLanding5/shareLanding5.wxml' );
	;__wxRoute = "pages/train/shareLanding5/shareLanding5";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/shareLanding5/shareLanding5.js";define("pages/train/shareLanding5/shareLanding5.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,a=require("../utils/preloadSkyline"),r={data:{},pageId:"10650097506",onLoad:function(e){console.log("-----------/pages/train/shareLanding5/shareLanding5");var r=e.url,n=void 0===r?"":r;(0,a.preLoadSkyline)(n&&decodeURIComponent(n))}};(0,e(require("../common/TPage")).default)(r);
},{isPage:true,isComponent:true,currentFile:'pages/train/shareLanding5/shareLanding5.js'});require("pages/train/shareLanding5/shareLanding5.js");$gwx45_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_38 || [];
function gz$gwx45_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_38=true;
var x=['./pages/train/shareLanding6/shareLanding6.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_38_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/shareLanding6/shareLanding6.wxml'] = [$gwx45_XC_38, './pages/train/shareLanding6/shareLanding6.wxml'];else __wxAppCode__['pages/train/shareLanding6/shareLanding6.wxml'] = $gwx45_XC_38( './pages/train/shareLanding6/shareLanding6.wxml' );
	;__wxRoute = "pages/train/shareLanding6/shareLanding6";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/shareLanding6/shareLanding6.js";define("pages/train/shareLanding6/shareLanding6.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,a=require("../utils/preloadSkyline"),r={data:{},pageId:"10650097506",onLoad:function(e){console.log("-----------/pages/train/shareLanding6/shareLanding6");var r=e.url,n=void 0===r?"":r;(0,a.preLoadSkyline)(n&&decodeURIComponent(n))}};(0,e(require("../common/TPage")).default)(r);
},{isPage:true,isComponent:true,currentFile:'pages/train/shareLanding6/shareLanding6.js'});require("pages/train/shareLanding6/shareLanding6.js");$gwx45_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_39 || [];
function gz$gwx45_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_39=true;
var x=['./pages/train/shareLanding7/shareLanding7.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_39_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/shareLanding7/shareLanding7.wxml'] = [$gwx45_XC_39, './pages/train/shareLanding7/shareLanding7.wxml'];else __wxAppCode__['pages/train/shareLanding7/shareLanding7.wxml'] = $gwx45_XC_39( './pages/train/shareLanding7/shareLanding7.wxml' );
	;__wxRoute = "pages/train/shareLanding7/shareLanding7";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/shareLanding7/shareLanding7.js";define("pages/train/shareLanding7/shareLanding7.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,a=require("../utils/preloadSkyline"),r={data:{},pageId:"10650097506",onLoad:function(e){console.log("-----------/pages/train/shareLanding7/shareLanding7");var r=e.url,n=void 0===r?"":r;(0,a.preLoadSkyline)(n&&decodeURIComponent(n))}};(0,e(require("../common/TPage")).default)(r);
},{isPage:true,isComponent:true,currentFile:'pages/train/shareLanding7/shareLanding7.js'});require("pages/train/shareLanding7/shareLanding7.js");$gwx45_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_40 || [];
function gz$gwx45_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_40=true;
var x=['./pages/train/shareLanding8/shareLanding8.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_40_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/shareLanding8/shareLanding8.wxml'] = [$gwx45_XC_40, './pages/train/shareLanding8/shareLanding8.wxml'];else __wxAppCode__['pages/train/shareLanding8/shareLanding8.wxml'] = $gwx45_XC_40( './pages/train/shareLanding8/shareLanding8.wxml' );
	;__wxRoute = "pages/train/shareLanding8/shareLanding8";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/shareLanding8/shareLanding8.js";define("pages/train/shareLanding8/shareLanding8.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,a=require("../utils/preloadSkyline"),r={data:{},pageId:"10650097506",onLoad:function(e){console.log("-----------/pages/train/shareLanding8/shareLanding8");var r=e.url,n=void 0===r?"":r;(0,a.preLoadSkyline)(n&&decodeURIComponent(n))}};(0,e(require("../common/TPage")).default)(r);
},{isPage:true,isComponent:true,currentFile:'pages/train/shareLanding8/shareLanding8.js'});require("pages/train/shareLanding8/shareLanding8.js");$gwx45_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_41 || [];
function gz$gwx45_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_41=true;
var x=['./pages/train/shareLanding9/shareLanding9.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_41_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/shareLanding9/shareLanding9.wxml'] = [$gwx45_XC_41, './pages/train/shareLanding9/shareLanding9.wxml'];else __wxAppCode__['pages/train/shareLanding9/shareLanding9.wxml'] = $gwx45_XC_41( './pages/train/shareLanding9/shareLanding9.wxml' );
	;__wxRoute = "pages/train/shareLanding9/shareLanding9";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/shareLanding9/shareLanding9.js";define("pages/train/shareLanding9/shareLanding9.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,a=require("../utils/preloadSkyline"),r={data:{},pageId:"10650097506",onLoad:function(e){console.log("-----------/pages/train/shareLanding9/shareLanding9");var r=e.url,n=void 0===r?"":r;(0,a.preLoadSkyline)(n&&decodeURIComponent(n))}};(0,e(require("../common/TPage")).default)(r);
},{isPage:true,isComponent:true,currentFile:'pages/train/shareLanding9/shareLanding9.js'});require("pages/train/shareLanding9/shareLanding9.js");$gwx45_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_42 || [];
function gz$gwx45_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_42=true;
var x=['./pages/train/shareWebView/shareWebView.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_42_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/shareWebView/shareWebView.wxml'] = [$gwx45_XC_42, './pages/train/shareWebView/shareWebView.wxml'];else __wxAppCode__['pages/train/shareWebView/shareWebView.wxml'] = $gwx45_XC_42( './pages/train/shareWebView/shareWebView.wxml' );
	;__wxRoute = "pages/train/shareWebView/shareWebView";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/shareWebView/shareWebView.js";define("pages/train/shareWebView/shareWebView.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../../cwx/cwx"),a={data:{},onLoad:function(e){console.log("-----------/pages/train/shareWebView/shareWebView");var a=e.data,i=void 0===a?"{}":a,o=e.needLogin,d=void 0===o?"":o,t=e.url,u=void 0===t?"":t,n=e.hideShare,l=void 0===n?"":n;r.cwx.redirectTo({url:"/pages/train/authorise/web/web?data="+i+"&needLogin="+d+"&url="+u+"&hideShare="+l})}};(0,e(require("../common/TPage")).default)(a);
},{isPage:true,isComponent:true,currentFile:'pages/train/shareWebView/shareWebView.js'});require("pages/train/shareWebView/shareWebView.js");$gwx45_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_43 || [];
function gz$gwx45_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_43=true;
var x=['./pages/train/staticPage/staticPage.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_43_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/staticPage/staticPage.wxml'] = [$gwx45_XC_43, './pages/train/staticPage/staticPage.wxml'];else __wxAppCode__['pages/train/staticPage/staticPage.wxml'] = $gwx45_XC_43( './pages/train/staticPage/staticPage.wxml' );
	;__wxRoute = "pages/train/staticPage/staticPage";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/staticPage/staticPage.js";define("pages/train/staticPage/staticPage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../../cwx/cwx"),t=e(require("../common/TPage")),i=e(require("../common/util")),a={data:{backgroundImageUrl:"",redirectUrl:""},pageId:"10650144486",onLoad:function(e){var t=e.backgroundImageUrl,a=void 0===t?"":t,d=e.title,c=void 0===d?"":d,n=e.redirectUrl,u=void 0===n?"":n,l=e.directJump,o=void 0!==l&&l;i.default.ubtTrace(266991,{PageId:"10650144486"}),a&&this.setData({backgroundImageUrl:a}),c&&r.cwx.setNavigationBarTitle({title:c}),"true"==o||"1"==o?r.cwx.redirectTo({url:u?"/pages/trainActivity/twebview/index?url=".concat(u):"/pages/train/index/index"}):this.setData({redirectUrl:u})},onClick:function(){wx.j("bZh"),r.cwx.redirectTo({url:this.data.redirectUrl?"/pages/trainActivity/twebview/index?url=".concat(this.data.redirectUrl):"/pages/train/index/index"})}};(0,t.default)(a);
},{isPage:true,isComponent:true,currentFile:'pages/train/staticPage/staticPage.js'});require("pages/train/staticPage/staticPage.js");$gwx45_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_44 || [];
function gz$gwx45_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'block'])
Z([[2,'!'],[[7],[3,'hasLogin']]])
Z([[7],[3,'hasLogin']])
Z([[7],[3,'uid']])
Z([[7],[3,'duid']])
Z([[6],[[7],[3,'abtest']],[3,'cashbackAbTest']])
Z([[6],[[7],[3,'urlList']],[3,'length']])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_44=true;
var x=['./pages/train/subpages/testpage/testpage.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_44_1()
var a8G=_n('view')
var e0G=_n('view')
_rz(z,e0G,'class',0,e,s,gg)
var bAH=_v()
_(e0G,bAH)
if(_oz(z,1,e,s,gg)){bAH.wxVkey=1
}
var oBH=_v()
_(e0G,oBH)
if(_oz(z,2,e,s,gg)){oBH.wxVkey=1
}
var xCH=_v()
_(e0G,xCH)
if(_oz(z,3,e,s,gg)){xCH.wxVkey=1
}
var oDH=_v()
_(e0G,oDH)
if(_oz(z,4,e,s,gg)){oDH.wxVkey=1
}
var fEH=_v()
_(e0G,fEH)
if(_oz(z,5,e,s,gg)){fEH.wxVkey=1
}
bAH.wxXCkey=1
oBH.wxXCkey=1
xCH.wxXCkey=1
oDH.wxXCkey=1
fEH.wxXCkey=1
_(a8G,e0G)
var t9G=_v()
_(a8G,t9G)
if(_oz(z,6,e,s,gg)){t9G.wxVkey=1
}
t9G.wxXCkey=1
_(r,a8G)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/subpages/testpage/testpage.wxml'] = [$gwx45_XC_44, './pages/train/subpages/testpage/testpage.wxml'];else __wxAppCode__['pages/train/subpages/testpage/testpage.wxml'] = $gwx45_XC_44( './pages/train/subpages/testpage/testpage.wxml' );
	;__wxRoute = "pages/train/subpages/testpage/testpage";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/subpages/testpage/testpage.js";define("pages/train/subpages/testpage/testpage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../../@babel/runtime/helpers/typeof"),a=require("../../../../@babel/runtime/helpers/objectSpread2"),n=require("../../../../cwx/cwx"),o=t(require("../../common/TPage")),i=t(require("../../common/util")),r=require("../../common/common"),s=require("../../common/store"),c=n.__global.env;(0,o.default)({pageId:"",data:{itemsEnv:[{name:"fat",value:"fat",checked:"fat"==c},{name:"uat",value:"uat",checked:"uat"==c},{name:"prd",value:"prd",checked:"prd"==c},{name:"canary",value:"canary",checked:"canary"==c}],clientID:"",openid:"",userBindedPhoneNumber:"",uid:"",duid:"",auth:"",hasLogin:!1,env:n.__global.env,launchAPPUrl:"ctrip://wireless/h5?url=aHR0cHM6Ly9tLmN0cmlwLmNvbS93ZWJhcHAvdHJhaW4vYWN0aXZpdHkvMjAyMDA2MTUtY3RyaXAtZ3Vlc3MtbG93ZXN0LXByaWNlP2lzSGlkZU5hdkJhcj1ZRVM=&type=2",enableProxyMock:!1,urlList:[],openUrlList:!1,storageKey:"",storageValue:"",storageRes:"",url:"",oid:"",commonStoreKey:["TRAIN_BOOK_STORE","TRAIN_ACTIVITY_STORE","TRAIN_QUERY_STORE","TRAIN_STATION_STORE"]},onLoad:function(){},onShow:function(){this.setData({hasLogin:n.cwx.user.isLogin(),env:wx.getStorageSync("globalEnvSetting")||wx.getStorageSync("_globalEnvSetting")}),this.setCData(),this.getUserInfo(),this.setUserBindedPhoneNumber(),this.getUid(),this.getAbTest(),this.data.env!==s.TrainActStore.getAttr("TESTPAGEENV",c)&&(n.cwx.user.auth="",n.cwx.user.duid="",wx.setStorageSync("cwx_market_new","")),s.TrainActStore.setAttr("TESTPAGEENV",this.data.env),this.setData({itemsEnv:[{name:"fat",value:"fat",checked:"fat"==this.data.env},{name:"uat",value:"uat",checked:"uat"==this.data.env},{name:"prd",value:"prd",checked:"prd"==this.data.env},{name:"canary",value:"canary",checked:"canary"==this.data.env}],auth:n.cwx.user.auth,duid:n.cwx.user.duid});var t=s.TrainToolStroe.getAttr("toolRouteUrlList")||[];this.setData({urlList:t}),this.setData({enableProxyMock:"1"===wx.getStorageSync("_enableProxyMock")})},onClickBackBtn:function(){wx.j("5ZG"),n.cwx.navigateBack()},onUrlListSwitchChange:function(){wx.j("7f8"),this.setData({openUrlList:!this.data.openUrlList})},envChange:function(t){wx.j("MtY"),"canary"===t.detail.value?(wx.setStorageSync("_globalEnvSetting",t.detail.value),wx.setStorageSync("globalEnvSetting","")):(wx.setStorageSync("globalEnvSetting",t.detail.value),wx.setStorageSync("_globalEnvSetting","")),wx.setEnableDebug({enableDebug:!0}),"1"==n.cwx.useSocket&&(n.cwx.useSocket="0"),this.onShow()},onProxyMockChange:function(t){wx.j("LYo"),wx.setStorageSync("_enableProxyMock",t.detail.value?"1":"")},setUserBindedPhoneNumber:function(){var t=this;if(wx.j("zxo"),this.data.hasLogin)return(0,r.getUserBindedPhoneNumber)().then((function(e){wx.j("AKp"),e&&t.setData({userBindedPhoneNumber:e})})).catch((function(t){wx.j("ifD"),console.log("setUserBindedPhoneNumber",t)}))},toLogin:function(){wx.j("ejD"),n.cwx.user.login({callback:function(){}})},getUserProfile:function(){var t=this;wx.j("xzV"),wx.getUserProfile({desc:"用于完善会员资料",success:function(e){wx.j("gFV");var o=e.userInfo.nickName,i=e.userInfo.avatarUrl;t.setNickNameAndAvatar(o,i),t.setData({userInfo:e.userInfo,hasUserInfo:!0}),s.TrainActStore.setAttr("USERINFO",a(a({},e.userInfo),{},{openid:n.cwx.cwx_mkt.openid}))}})},getUserInfo:function(){wx.j("3Ur");var t=s.TrainActStore.getAttr("USERINFO");if(t&&t.openid==n.cwx.cwx_mkt.openid){var e=t.nickName,a=t.avatarUrl;console.log("userInfo",t),this.setNickNameAndAvatar(e,a)}},clearStorage:function(){wx.j("CUd");var t=this;wx.clearStorage({success:function(){wx.j("k45"),i.default.showToast("已清除"),t.onShow()}})},setNickNameAndAvatar:function(t,e){wx.j("DoO"),this.setData({nickName:t,avatarUrl:e})},getAbTest:function(){var t=this;wx.j("fFW");for(var e,a=[],o={},i=0,r=[{key:"200818_TRN_JSXFX",name:"cashbackAbTest"}];i<r.length;i++)e=void 0,e=r[i],function(n){wx.j("Eib");var i="".concat(e.key,":").concat(n,";");a.push(i),n&&(t.ubtSet("abtest",a.join("")),o[e.name]=n,t.setData({abtest:o}))}(n.cwx.ABTestingManager.valueForKeySync(e.key))},onShareAppMessage:function(){return{title:"测试页",path:this.route}},copyToClipboard:function(t){wx.j("H7l");var e=t.currentTarget.dataset.clipData;this.copy(e)},copy:function(t){wx.j("DIg"),n.cwx.setClipboardData({data:t,success:function(){wx.j("S1K"),i.default.showToast("copied")},fail:function(t){wx.j("lDd"),i.default.showModal({m:"复制失败，原因："+JSON.stringify(t)})}})},scanCode:function(){var t=this;wx.j("XWd"),wx.scanCode({success:function(e){wx.j("GIe"),t.setData({url:e.path})},fail:function(){wx.j("JRj"),i.default.showModal({m:"扫码失败"})}})},routeTo:function(t,e){wx.j("ux8");var a=this.data.url,o=this.data.oid;"detail"===e&&(a="/pages/train/orderdetail/orderdetail?oid="+o),0===a.indexOf("http")?a="/pages/trainActivity/twebview/index?url=".concat(encodeURIComponent(a)):"/"!==a[0]&&(a="/"+a);var i=this.data.urlList;if(i.unshift(a),i.length>10&&i.pop(),s.TrainToolStroe.setAttr("toolRouteUrlList",i),this.setData({url:o?"":a,urlList:i}),t)return n.cwx.reLaunch({url:a});n.cwx.navigateTo({url:a})},routeToPage:function(){wx.j("rsf"),this.routeTo()},relaunchToPage:function(){wx.j("aqP"),this.routeTo(!0)},routeToDetail:function(){wx.j("7af"),this.routeTo(!1,"detail")},setCData:function(){wx.j("TBG"),this.setData({clientID:n.cwx.clientID,openid:n.cwx.cwx_mkt&&n.cwx.cwx_mkt.openid})},showAbValues:function(){var t=this;wx.j("VRp"),this.getAbTestingValue().then((function(e){wx.j("46E"),t.setData({abs:e})})).catch((function(){wx.j("5Q3"),i.default.showModal({m:"读取ab实验失败"})}))},getAbTestingValue:function(){wx.j("qWM");var t=i.default.getDeferred();return wx.getStorage({key:"ABTestingManager",success:function(e){if(wx.j("QHc"),e&&e.data){var a=e.data;t.resolve(a)}else t.reject()}}),t.promise},onAbChange:function(t){wx.j("D9E");var e=t.currentTarget.dataset.index,a=this.data.abs;a[e].abValue=t.detail.value.toUpperCase(),this.setData({abs:a})},setAbValues:function(){wx.j("GpN"),wx.setStorage({key:"ABTestingManager",data:this.data.abs})},onInputUrl:function(t){wx.j("Wli"),this.setData({url:t.detail.value})},onInputOid:function(t){wx.j("YK5"),this.setData({oid:t.detail.value})},onInputStoreKey:function(t){wx.j("Lp8"),this.setData({storageKey:t.detail.value})},onInputStoreValue:function(t){wx.j("5n7"),this.setData({storageValue:t.detail.value})},onClickUrl:function(t){wx.j("hdd");var e=t.target.dataset.url;this.setData({url:e})},getUid:function(){var t=this;if(wx.j("9kB"),this.data.isLogin){n.cwx.request({url:"".concat("https://passport.ctrip.com","/gateway/api/soa2/13191/getAccountInfoByTicket.json"),method:"POST",data:{Data:{ticket:n.cwx.user.auth}},header:{"content-type":"application/json"},success:function(e){wx.j("ZwN");var a=JSON.parse(e.data.Result);t.setData({uid:a.uid})}})}},getStorage:function(){wx.j("pqY");var t=n.cwx.getStorageSync(this.data.storageKey);"object"===e(t)&&(t=JSON.stringify(t)),this.setData({storageRes:t})},setStorage:function(){var t=this;if(wx.j("vZP"),!this.data.storageKey)return i.default.showToast("key?!");var e=this.data.storageValue;if(!e)return i.default.showModal({title:"提示",m:"是否删除该key的缓存",showCancel:!0,cancelText:"否",confirmText:"是",done:function(e){wx.j("nkp"),e.confirm&&n.cwx.removeStorageSync(t.data.storageKey)}});i.default.showModal({title:"提示",m:"是否以字符串类型保存",showCancel:!0,cancelText:"否",confirmText:"是",done:function(t){wx.j("7hw"),t.confirm||(e=JSON.parse(e))}}),n.cwx.setStorageSync(this.data.storageKey,e)},onClickCommonStoreKey:function(t){wx.j("Orl");var e=t.target.dataset.key;this.setData({storageKey:e})},getAuthFromH5:function(){}});
},{isPage:true,isComponent:true,currentFile:'pages/train/subpages/testpage/testpage.js'});require("pages/train/subpages/testpage/testpage.js");$gwx45_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_45 || [];
function gz$gwx45_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_45=true;
var x=['./pages/train/booking/ordinary/ordinary.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_45_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/booking/ordinary/ordinary.wxml'] = [$gwx45_XC_45, './pages/train/booking/ordinary/ordinary.wxml'];else __wxAppCode__['pages/train/booking/ordinary/ordinary.wxml'] = $gwx45_XC_45( './pages/train/booking/ordinary/ordinary.wxml' );
	;__wxRoute = "pages/train/booking/ordinary/ordinary";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/booking/ordinary/ordinary.js";define("pages/train/booking/ordinary/ordinary.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,o=require("../../../../cwx/cwx"),r=e(require("../../common/util")),i={data:{},onLoad:function(e){console.log("booking params",e),r.default.devTrace("train_tinyapp_dev_log",{desc:"oldBookingPageShow",options:e}),o.cwx.redirectTo({url:"/pages/trainBooking/booking/ordinary/index?".concat(r.default.stringifyQuery(e,!0))})}};(0,e(require("../../common/TPage")).default)(i);
},{isPage:true,isComponent:true,currentFile:'pages/train/booking/ordinary/ordinary.js'});require("pages/train/booking/ordinary/ordinary.js");$gwx45_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_46 || [];
function gz$gwx45_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'=='],[[7],[3,'showType']],[1,'success']])
Z([3,'pop-mid pop-model'])
Z([[2,'&&'],[[2,'=='],[[7],[3,'channel']],[1,'h5']],[[2,'=='],[[7],[3,'from']],[1,'mp']]])
Z([[2,'&&'],[[2,'=='],[[7],[3,'channel']],[1,'h5']],[[2,'=='],[[7],[3,'from']],[1,'app']]])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_46=true;
var x=['./pages/train/subscribe/subscribe.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_46_1()
var oHH=_v()
_(r,oHH)
if(_oz(z,0,e,s,gg)){oHH.wxVkey=1
var cIH=_n('view')
_rz(z,cIH,'class',1,e,s,gg)
var oJH=_v()
_(cIH,oJH)
if(_oz(z,2,e,s,gg)){oJH.wxVkey=1
}
var lKH=_v()
_(cIH,lKH)
if(_oz(z,3,e,s,gg)){lKH.wxVkey=1
}
oJH.wxXCkey=1
lKH.wxXCkey=1
_(oHH,cIH)
}
oHH.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_46";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/subscribe/subscribe.wxml'] = [$gwx45_XC_46, './pages/train/subscribe/subscribe.wxml'];else __wxAppCode__['pages/train/subscribe/subscribe.wxml'] = $gwx45_XC_46( './pages/train/subscribe/subscribe.wxml' );
	;__wxRoute = "pages/train/subscribe/subscribe";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/subscribe/subscribe.js";define("pages/train/subscribe/subscribe.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../cwx/cwx"),o=e(require("../common/TPage")),a=require("../common/model"),i=e(require("../common/util")),n={checkPerformance:!0,pageId:"10650042267",data:{showType:"",launchAPPUrl:"ctrip://wireless/h5?url=L3JuX3RyYWluX21haW4vbWFpbi5qcz9DUk5Nb2R1bGVOYW1lPVRyYWluQ1JOJkNSTlR5cGU9MSZpbml0aWFsUGFnZT1TcHJpbmdGZXN0aXZhbEluZGV4&type=5"},onLoad:function(e){var o=this;console.log("TRN SUBSCRIBE",e);var a=e.params||e.data||e||{},i={};if("string"==typeof a)try{i=JSON.parse(decodeURIComponent(a))}catch(e){}else i=a;var n=i,s=n.templateIdList,r=void 0===s?[]:s,c=n.orderId,u=void 0===c?"":c,d=n.channel,l=void 0===d?"":d,p=n.bgUrl,h=void 0===p?"":p,b=n.btnUrl,m=void 0===b?"":b,w=n.jumpUrl,f=void 0===w?"":w,I=n.from,g=void 0===I?"":I,v=n.ubtKey,x=void 0===v?"activity":v,T=n.isRedirect,j=void 0!==T&&T;console.log("--------- TRN SUBSCRIBE",i),this.templateIdList=r,this.orderId=u,this.setData({isRedirect:j,channel:l,from:g,ubtKey:x,bgUrl:decodeURIComponent(h),btnUrl:decodeURIComponent(m),jumpUrl:decodeURIComponent(f)}),t.cwx.getSystemInfo({success:function(e){wx.j("bZY");var t=e.windowHeight,a=e.statusBarHeight;o.setData({systemHeight:t,statusBarHeight:a})}})},onShow:function(){},openIdPromise:function(){var e=this;return wx.j("HPZ"),i.default.getOpenId().then((function(t){wx.j("zdy"),e.openId=t,e.ubtDevTrace("c_train_openid",t)})).catch((function(e){}))},clickSubscribe:function(){var e=this;wx.j("mz8"),console.log("this.templateIdList",this.templateIdList),t.cwx.mkt.subscribeMsg(this.templateIdList,(function(o){wx.j("aLj"),console.log("subscribeMsg",o),e.ubtTrace("subscribeMsg",o),null!=o&&o.errMsg?(e.ubtDevTrace("c_train_subscribemsgerr",null==o?void 0:o.errMsg),i.default.showToast("订阅不成功，请稍后再试","none")):"h5"==e.data.channel?e.openIdPromise().then((function(){if(wx.j("rwa"),"app"==e.data.from){var o=t.cwx.util.base64Encode("".concat(e.data.jumpUrl,"&subscribeStatus=1&openId=").concat(e.openId)),a="ctrip://wireless/h5?url=".concat(o,"&type=2");e.setData({launchAPPUrl:a})}e.setData({showType:"success"})})).catch((function(e){wx.j("MJ6"),i.default.showToast("获取openid失败")})):e.openIdPromise().then(e.subScirbeInfo).then((function(){wx.j("rdI"),e.setData({showType:"success"})})).catch((function(e){wx.j("CBw"),i.default.showToast("订阅不成功，请稍后再试","none")}))}),(function(e){wx.j("pzs"),console.log(e)}))},subScirbeInfo:function(){wx.j("5Cb");var e=i.default.getDeferred(),t={TemplateIDList:this.templateIdList,OpenId:this.openId,OrderNumber:this.orderId};return(0,a.SubscribeMessageTemplateModel)(t,(function(t){wx.j("a8Q"),1==t.RetCode?e.resolve():e.reject()})),e.promise},backToPreviousApp:function(){},backToPreviousInMp:function(){wx.j("FRf");var e="".concat(this.data.jumpUrl,"&subscribeStatus=1&openId=").concat(this.openId);this.hidePop(),this.data.isRedirect?t.cwx.redirectTo({url:"/pages/trainActivity/twebview/index?url=".concat(encodeURIComponent(e))}):this.navigateTo({url:"/pages/train/authorise/web/web",data:{url:e}})},hidePop:function(){wx.j("SkG"),this.setData({showType:""})},goBack:function(){if(wx.j("4P9"),1===getCurrentPages().length){var e="".concat(this.data.jumpUrl,"&subscribeStatus=1&openId=").concat(this.openId);t.cwx.redirectTo({url:"/pages/train/authorise/web/web",data:{url:e}})}else t.cwx.navigateBack()}};(0,o.default)(n);
},{isPage:true,isComponent:true,currentFile:'pages/train/subscribe/subscribe.js'});require("pages/train/subscribe/subscribe.js");$gwx45_XC_47=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_47 || [];
function gz$gwx45_XC_47_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_47_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_47_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_47_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'unlimitQRCode'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_47_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_47_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_47=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_47=true;
var x=['./pages/train/unlimitQRCode/unlimitQRCode.wxml','../common/components/unlimitQRCode/unlimitQRCode.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_47_1()
var tMH=e_[x[0]].i
_ai(tMH,x[1],e_,x[0],1,1)
var eNH=_v()
_(r,eNH)
var bOH=_oz(z,0,e,s,gg)
var oPH=_gd(x[0],bOH,e_,d_)
if(oPH){
var xQH={}
var cur_globalf=gg.f
eNH.wxXCkey=3
oPH(xQH,xQH,eNH,gg)
gg.f=cur_globalf
}
else _w(bOH,x[0],2,14)
tMH.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_47";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_47();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/unlimitQRCode/unlimitQRCode.wxml'] = [$gwx45_XC_47, './pages/train/unlimitQRCode/unlimitQRCode.wxml'];else __wxAppCode__['pages/train/unlimitQRCode/unlimitQRCode.wxml'] = $gwx45_XC_47( './pages/train/unlimitQRCode/unlimitQRCode.wxml' );
	;__wxRoute = "pages/train/unlimitQRCode/unlimitQRCode";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/unlimitQRCode/unlimitQRCode.js";define("pages/train/unlimitQRCode/unlimitQRCode.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../common/TPage")),i=require("../common/components/unlimitQRCode/unlimitQRCode"),r=Object.assign({},i.unlimitQRCode);r.pageId="10650009412",(0,e.default)(r);
},{isPage:true,isComponent:true,currentFile:'pages/train/unlimitQRCode/unlimitQRCode.js'});require("pages/train/unlimitQRCode/unlimitQRCode.js");$gwx45_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_48 || [];
function gz$gwx45_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_48=true;
var x=['./pages/train/webview/webview.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_48_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/webview/webview.wxml'] = [$gwx45_XC_48, './pages/train/webview/webview.wxml'];else __wxAppCode__['pages/train/webview/webview.wxml'] = $gwx45_XC_48( './pages/train/webview/webview.wxml' );
	;__wxRoute = "pages/train/webview/webview";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/webview/webview.js";define("pages/train/webview/webview.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;require("../../../@babel/runtime/helpers/Arrayincludes");var r=require("../../../@babel/runtime/helpers/createClass"),a=require("../../../@babel/runtime/helpers/classCallCheck"),i=require("../../../@babel/runtime/helpers/assertThisInitialized"),t=require("../../../@babel/runtime/helpers/inherits"),l=require("../../../@babel/runtime/helpers/createSuper"),s=e(require("../../../cwx/component/cwebview/CWebviewBaseClass")),n=require("../common/trainConfig");(new(function(e){t(o,e);var s=l(o);function o(){var e;return a(this,o),e=s.call(this),wx.j("VQ0"),Object.assign(i(e),{webPostMessage:function(e){wx.j("gCJ"),console.log("TRN data:"+e),this.data.bridgeIns&&this.data.bridgeIns(e)},onReady:function(){var e=this.data,r=e.bgColor,a=void 0===r?"":r,i=e.ftColor,t=void 0===i?"":i,l=e.title,s=void 0===l?"":l;a=a?a.includes("#")?a:"#"+a:"",t=t?t.includes("#")?t:"#"+t:"",s&&wx.setNavigationBarTitle({title:s}),(a||t)&&wx.setNavigationBarColor({backgroundColor:a||"#0086F6",frontColor:t||"#ffffff"})},onShow:function(){var e,r,a=this;null!==n.shared&&void 0!==n.shared&&null!==(e=n.shared.webviewData)&&void 0!==e&&e.needReload&&null!==n.shared&&void 0!==n.shared&&null!==(r=n.shared.webviewData)&&void 0!==r&&r.reloadUrl&&(this.setData({url:""}),setTimeout((function(){var e;wx.j("0WJ"),a.setData({url:a.urlRewrite(null===n.shared||void 0===n.shared||null===(e=n.shared.webviewData)||void 0===e?void 0:e.reloadUrl)}),n.shared.webviewData=null}),400))}}),e}return r(o)}(s.default))).register();
},{isPage:true,isComponent:true,currentFile:'pages/train/webview/webview.js'});require("pages/train/webview/webview.js");$gwx45_XC_49=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_49 || [];
function gz$gwx45_XC_49_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_49_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_49_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_49_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_49_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_49_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_49=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_49=true;
var x=['./pages/train/wechatVideoChannelAssist/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_49_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_49";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_49();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/wechatVideoChannelAssist/index.wxml'] = [$gwx45_XC_49, './pages/train/wechatVideoChannelAssist/index.wxml'];else __wxAppCode__['pages/train/wechatVideoChannelAssist/index.wxml'] = $gwx45_XC_49( './pages/train/wechatVideoChannelAssist/index.wxml' );
	;__wxRoute = "pages/train/wechatVideoChannelAssist/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/wechatVideoChannelAssist/index.js";define("pages/train/wechatVideoChannelAssist/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),t=require("../../../cwx/cwx"),o=require("../utils/preloadSkyline"),u=e(require("../common/util")),a=e(require("../common/TPage")),i=require("../common/common"),d={data:{},pageId:"10650097506",onLoad:function(e){var a=this;return n(r().mark((function n(){var i,d,c,s,l,p,m,I,h,x,f;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return console.log("-----------/pages/train/wechatVideoChannelAssist/index"),i=e.url,d=decodeURIComponent(void 0===i?"":i),c=u.default.parseQuery(null==d?void 0:d.split("?")[1]),s=c.assistSource,l=void 0===s?"":s,r.next=6,a.getOrderIdByUnionId(l);case 6:return p=r.sent,m=p.orderId,I=void 0===m?"":m,h=p.subOrderId,x=void 0===h?"":h,d&&I?(f="".concat(d,"&oid=").concat(I,"&subOrderId=").concat(x),(0,o.preLoadSkyline)(f)):t.cwx.reLaunch({url:"/pages/trainAuto/index/index?source=wecom_apphome1&channel=shipinhao"}),r.abrupt("return");case 13:case"end":return r.stop()}}),n)})))()},getOrderIdByUnionId:function(e){return n(r().mark((function n(){var o;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return wx.j("W6I"),r.next=3,(0,i.getOrderIdByUnionId)({unionId:t.cwx.cwx_mkt.unionid,source:e});case 3:return o=r.sent,r.abrupt("return",o.data||{orderId:"",subOrderId:""});case 5:case"end":return r.stop()}}),n)})))()}};(0,a.default)(d);
},{isPage:true,isComponent:true,currentFile:'pages/train/wechatVideoChannelAssist/index.js'});require("pages/train/wechatVideoChannelAssist/index.js");$gwx45_XC_50=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_50 || [];
function gz$gwx45_XC_50_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_50_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_50_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_50_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_50_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_50_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_50=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_50=true;
var x=['./pages/train/zhongzhuan/zhongzhuan.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_50_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_50";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_50();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/zhongzhuan/zhongzhuan.wxml'] = [$gwx45_XC_50, './pages/train/zhongzhuan/zhongzhuan.wxml'];else __wxAppCode__['pages/train/zhongzhuan/zhongzhuan.wxml'] = $gwx45_XC_50( './pages/train/zhongzhuan/zhongzhuan.wxml' );
	;__wxRoute = "pages/train/zhongzhuan/zhongzhuan";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/zhongzhuan/zhongzhuan.js";define("pages/train/zhongzhuan/zhongzhuan.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../cwx/cwx"),t=e(require("../common/TPage")),o=e(require("../common/util")),i=require("../common/trainConfig"),u={onLoad:function(e){return n(r().mark((function n(){var t,u;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return t=e.data||{trainInfo:void 0},u=t.trainInfo,e.trainInfo&&!u&&(u=JSON.parse(decodeURIComponent(e.trainInfo))),i.shared.trainInfo=u,o.default.devTrace("c_train_origin_zhongzhuan_exposure",{dataBody:e}),r.abrupt("return",a.cwx.redirectTo({url:"/pages/trainBooking/zhongzhuan/zhongzhuan"}));case 5:case"end":return r.stop()}}),n)})))()}};(0,t.default)(u);
},{isPage:true,isComponent:true,currentFile:'pages/train/zhongzhuan/zhongzhuan.js'});require("pages/train/zhongzhuan/zhongzhuan.js");$gwx45_XC_51=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_51 || [];
function gz$gwx45_XC_51_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_51_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_51_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_51_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'unlimitQRCode'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_51_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_51_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_51=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_51=true;
var x=['./pages/train/booking/unlimitQRCode/unlimitQRCode.wxml','../../common/components/unlimitQRCode/unlimitQRCode.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_51_1()
var oVH=e_[x[0]].i
_ai(oVH,x[1],e_,x[0],1,1)
var cWH=_v()
_(r,cWH)
var oXH=_oz(z,0,e,s,gg)
var lYH=_gd(x[0],oXH,e_,d_)
if(lYH){
var aZH={}
var cur_globalf=gg.f
cWH.wxXCkey=3
lYH(aZH,aZH,cWH,gg)
gg.f=cur_globalf
}
else _w(oXH,x[0],2,14)
oVH.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_51";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_51();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/booking/unlimitQRCode/unlimitQRCode.wxml'] = [$gwx45_XC_51, './pages/train/booking/unlimitQRCode/unlimitQRCode.wxml'];else __wxAppCode__['pages/train/booking/unlimitQRCode/unlimitQRCode.wxml'] = $gwx45_XC_51( './pages/train/booking/unlimitQRCode/unlimitQRCode.wxml' );
	;__wxRoute = "pages/train/booking/unlimitQRCode/unlimitQRCode";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/booking/unlimitQRCode/unlimitQRCode.js";define("pages/train/booking/unlimitQRCode/unlimitQRCode.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../common/TPage")),i=require("../../common/components/unlimitQRCode/unlimitQRCode"),r=Object.assign({},i.unlimitQRCode);r.pageId="10650009401",(0,e.default)(r);
},{isPage:true,isComponent:true,currentFile:'pages/train/booking/unlimitQRCode/unlimitQRCode.js'});require("pages/train/booking/unlimitQRCode/unlimitQRCode.js");$gwx45_XC_52=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_52 || [];
function gz$gwx45_XC_52_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_52_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_52_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_52_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'unlimitQRCode'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_52_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_52_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_52=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_52=true;
var x=['./pages/train/bupiaolist/unlimitQRCode/unlimitQRCode.wxml','../../common/components/unlimitQRCode/unlimitQRCode.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_52_1()
var e2H=e_[x[0]].i
_ai(e2H,x[1],e_,x[0],1,1)
var b3H=_v()
_(r,b3H)
var o4H=_oz(z,0,e,s,gg)
var x5H=_gd(x[0],o4H,e_,d_)
if(x5H){
var o6H={}
var cur_globalf=gg.f
b3H.wxXCkey=3
x5H(o6H,o6H,b3H,gg)
gg.f=cur_globalf
}
else _w(o4H,x[0],2,14)
e2H.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_52";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_52();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/bupiaolist/unlimitQRCode/unlimitQRCode.wxml'] = [$gwx45_XC_52, './pages/train/bupiaolist/unlimitQRCode/unlimitQRCode.wxml'];else __wxAppCode__['pages/train/bupiaolist/unlimitQRCode/unlimitQRCode.wxml'] = $gwx45_XC_52( './pages/train/bupiaolist/unlimitQRCode/unlimitQRCode.wxml' );
	;__wxRoute = "pages/train/bupiaolist/unlimitQRCode/unlimitQRCode";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/bupiaolist/unlimitQRCode/unlimitQRCode.js";define("pages/train/bupiaolist/unlimitQRCode/unlimitQRCode.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../common/TPage")),i=require("../../common/components/unlimitQRCode/unlimitQRCode"),r=Object.assign({},i.unlimitQRCode);r.pageId="10650009404",(0,e.default)(r);
},{isPage:true,isComponent:true,currentFile:'pages/train/bupiaolist/unlimitQRCode/unlimitQRCode.js'});require("pages/train/bupiaolist/unlimitQRCode/unlimitQRCode.js");$gwx45_XC_53=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_53 || [];
function gz$gwx45_XC_53_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_53_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_53_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_53_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'unlimitQRCode'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_53_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_53_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_53=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_53=true;
var x=['./pages/train/cancelrob/unlimitQRCode/unlimitQRCode.wxml','../../common/components/unlimitQRCode/unlimitQRCode.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_53_1()
var c8H=e_[x[0]].i
_ai(c8H,x[1],e_,x[0],1,1)
var h9H=_v()
_(r,h9H)
var o0H=_oz(z,0,e,s,gg)
var cAI=_gd(x[0],o0H,e_,d_)
if(cAI){
var oBI={}
var cur_globalf=gg.f
h9H.wxXCkey=3
cAI(oBI,oBI,h9H,gg)
gg.f=cur_globalf
}
else _w(o0H,x[0],2,14)
c8H.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_53";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_53();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/cancelrob/unlimitQRCode/unlimitQRCode.wxml'] = [$gwx45_XC_53, './pages/train/cancelrob/unlimitQRCode/unlimitQRCode.wxml'];else __wxAppCode__['pages/train/cancelrob/unlimitQRCode/unlimitQRCode.wxml'] = $gwx45_XC_53( './pages/train/cancelrob/unlimitQRCode/unlimitQRCode.wxml' );
	;__wxRoute = "pages/train/cancelrob/unlimitQRCode/unlimitQRCode";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/cancelrob/unlimitQRCode/unlimitQRCode.js";define("pages/train/cancelrob/unlimitQRCode/unlimitQRCode.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../common/TPage")),i=require("../../common/components/unlimitQRCode/unlimitQRCode"),r=Object.assign({},i.unlimitQRCode);r.pageId="10650009405",(0,e.default)(r);
},{isPage:true,isComponent:true,currentFile:'pages/train/cancelrob/unlimitQRCode/unlimitQRCode.js'});require("pages/train/cancelrob/unlimitQRCode/unlimitQRCode.js");$gwx45_XC_54=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_54 || [];
function gz$gwx45_XC_54_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_54_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_54_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_54_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'unlimitQRCode'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_54_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_54_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_54=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_54=true;
var x=['./pages/train/chenggong/unlimitQRCode/unlimitQRCode.wxml','../../common/components/unlimitQRCode/unlimitQRCode.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_54_1()
var aDI=e_[x[0]].i
_ai(aDI,x[1],e_,x[0],1,1)
var tEI=_v()
_(r,tEI)
var eFI=_oz(z,0,e,s,gg)
var bGI=_gd(x[0],eFI,e_,d_)
if(bGI){
var oHI={}
var cur_globalf=gg.f
tEI.wxXCkey=3
bGI(oHI,oHI,tEI,gg)
gg.f=cur_globalf
}
else _w(eFI,x[0],2,14)
aDI.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_54";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_54();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/chenggong/unlimitQRCode/unlimitQRCode.wxml'] = [$gwx45_XC_54, './pages/train/chenggong/unlimitQRCode/unlimitQRCode.wxml'];else __wxAppCode__['pages/train/chenggong/unlimitQRCode/unlimitQRCode.wxml'] = $gwx45_XC_54( './pages/train/chenggong/unlimitQRCode/unlimitQRCode.wxml' );
	;__wxRoute = "pages/train/chenggong/unlimitQRCode/unlimitQRCode";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/chenggong/unlimitQRCode/unlimitQRCode.js";define("pages/train/chenggong/unlimitQRCode/unlimitQRCode.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../common/TPage")),i=require("../../common/components/unlimitQRCode/unlimitQRCode"),r=Object.assign({},i.unlimitQRCode);r.pageId="10650009407",(0,e.default)(r);
},{isPage:true,isComponent:true,currentFile:'pages/train/chenggong/unlimitQRCode/unlimitQRCode.js'});require("pages/train/chenggong/unlimitQRCode/unlimitQRCode.js");