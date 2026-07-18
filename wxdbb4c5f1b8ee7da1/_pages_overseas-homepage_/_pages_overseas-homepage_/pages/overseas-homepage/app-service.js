var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['pages/overseas-homepage/movie/components/doubleFeed/_index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/overseas-homepage/movie/components/mainPosition/_index.json'] = {"component":true,"usingComponents":{"nav":"../../../../../tpl/navigator"}};
		__wxAppCode__['pages/overseas-homepage/movie/components/movieCustomNav/_index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/overseas-homepage/movie/components/specialTopic/_index.json'] = {"component":true,"usingComponents":{"mainPosition":"../mainPosition/_index"}};
		__wxAppCode__['pages/overseas-homepage/movie/index.json'] = {"navigationStyle":"custom","navigationBarTextStyle":"white","enablePullDownRefresh":true,"onReachBottomDistance":400,"usingComponents":{"movieCustomNav":"./components/movieCustomNav/_index","specialTopic":"./components/specialTopic/_index","doubleFeed":"./components/doubleFeed/_index"}};
		__wxAppCode__['pages/overseas-homepage/user/components/orderCell/_index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/overseas-homepage/user/index.json'] = {"navigationBarTitleText":"","navigationBarBackgroundColor":"#fcd9d8","backgroundTextStyle":"light","navigationBarTextStyle":"black","enablePullDownRefresh":true,"usingComponents":{"orderCell":"./components/orderCell/_index"}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./pages/overseas-homepage/movie/index.wxml"]=["./footer.wxml","./pages/overseas-homepage/movie/tpl/ad-banner.wxml","./tpl/search/_search-bar.wxml",];__WXML_DEP__["./pages/overseas-homepage/user/index.wxml"]=["./footer.wxml","./pages/overseas-homepage/user/components/_card.wxml",];/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx58=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58 || [];
function gz$gwx58_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_1)return __WXML_GLOBAL__.ops_cached.$gwx58_1
__WXML_GLOBAL__.ops_cached.$gwx58_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'ad-banner'])
Z([[2,'&&'],[[7],[3,'banner']],[[6],[[7],[3,'banner']],[3,'length']]])
Z([[2,'!'],[[7],[3,'stopPlay']]])
Z([3,'bindanimationfinish'])
Z([3,'onBannerChagne'])
Z([3,'onBannerTransition'])
Z([3,'home-banner'])
Z([[2,'||'],[[7],[3,'current']],[1,0]])
Z([3,'500'])
Z([3,'rgba(255,255,255,0.9)'])
Z([3,'rgba(255,255,255,0.4)'])
Z([[7],[3,'isDisplayDots']])
Z([3,'4000'])
Z([3,'bannerItem'])
Z([[7],[3,'banner']])
Z([3,'index'])
Z([3,'collectFormId'])
Z([3,'onTapAdBanner'])
Z([3,'clear-button-style'])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'bannerItem']],[3,'link']])
Z([3,'submit'])
Z([3,'active-button-style'])
Z([[6],[[7],[3,'bannerItem']],[3,'showAdLabel']])
Z([[7],[3,'sk']])
})(__WXML_GLOBAL__.ops_cached.$gwx58_1);return __WXML_GLOBAL__.ops_cached.$gwx58_1
}
function gz$gwx58_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_2)return __WXML_GLOBAL__.ops_cached.$gwx58_2
__WXML_GLOBAL__.ops_cached.$gwx58_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'card'])
Z(z[0])
Z([3,'card-body flex flex-middle flex-between scroll-view-stats'])
Z([3,'b_movie_m55ckwfu_mv'])
Z([[8],'status',[[7],[3,'status']]])
Z([[2,'?:'],[[7],[3,'isLogin']],[1,'onTapCard'],[1,'goToLogin']])
Z([3,'item-content flex flex-column flex-middle flex-center'])
Z([[9],[[9],[[8],'status',[[7],[3,'status']]],[[8],'message',[[2,'?:'],[[2,'>'],[[6],[[7],[3,'couponInfo']],[3,'newCouponFlag']],[1,0]],[1,1],[1,0]]]],[[8],'coupon_status',[[2,'?:'],[[2,'>'],[[6],[[7],[3,'couponInfo']],[3,'availableCount']],[1,0]],[1,1],[1,0]]]])
Z([3,'coupon'])
Z([[6],[[7],[3,'couponInfo']],[3,'pageUrl']])
Z([3,'b_movie_1dpuevph_mc'])
Z([[9],[[8],'status',[[7],[3,'status']]],[[8],'custom',[[9],[[8],'message',[[2,'?:'],[[2,'>'],[[6],[[7],[3,'couponInfo']],[3,'newCouponFlag']],[1,0]],[1,1],[1,0]]],[[8],'coupon_status',[[2,'?:'],[[2,'>'],[[6],[[7],[3,'couponInfo']],[3,'availableCount']],[1,0]],[1,1],[1,0]]]]]])
Z([[2,'>'],[[6],[[7],[3,'couponInfo']],[3,'newCouponFlag']],[1,0]])
Z(z[5])
Z(z[6])
Z([[9],[[8],'status',[[7],[3,'status']]],[[8],'plustype',[[2,'?:'],[[6],[[7],[3,'balanceCardInfo']],[3,'openFlag']],[1,1],[1,2]]]])
Z([[6],[[7],[3,'balanceCardInfo']],[3,'pageUrl']])
Z([3,'b_movie_fsfliis0_mc'])
Z([[9],[[8],'status',[[7],[3,'status']]],[[8],'custom',[[8],'plustype',[[2,'?:'],[[6],[[7],[3,'balanceCardInfo']],[3,'openFlag']],[1,1],[1,2]]]]])
Z([[2,'&&'],[[7],[3,'isLogin']],[[7],[3,'balanceCardInfo']]])
Z([[6],[[7],[3,'balanceCardInfo']],[3,'openFlag']])
Z([[7],[3,'isShowCouponRemind']])
Z([3,'onTapNavi'])
Z([[2,'?:'],[[7],[3,'marketingStyle']],[1,'custom-content'],[1,'coupon-content']])
Z([[9],[[9],[[9],[[9],[[9],[[8],'bu_id',[[7],[3,'productType']]],[[8],'type',[[7],[3,'cardType']]]],[[8],'couponId',[[7],[3,'batchId']]]],[[8],'label',[[7],[3,'labelType']]]],[[8],'stype',[[7],[3,'marketingStyle']]]],[[8],'scene',[[7],[3,'type']]]])
Z([[7],[3,'jumpUrl']])
Z([3,'b_movie_v0cdj1v3_mc'])
Z([[9],[[9],[[8],'bu_id',[[7],[3,'productType']]],[[8],'type',[[7],[3,'cardType']]]],[[8],'custom',[[9],[[9],[[9],[[8],'couponId',[[7],[3,'batchId']]],[[8],'label',[[7],[3,'labelType']]]],[[8],'stype',[[7],[3,'marketingStyle']]]],[[8],'scene',[[7],[3,'type']]]]]])
Z([[2,'&&'],[[7],[3,'marketingStyle']],[[2,'==='],[[7],[3,'showType']],[1,2]]])
Z([[2,'!'],[[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'labelType']],[1,2]],[[2,'==='],[[7],[3,'labelType']],[1,5]]],[[2,'==='],[[7],[3,'labelType']],[1,6]]]])
Z([3,'flex flex-middle flex-between'])
Z([[2,'==='],[[7],[3,'showType']],[1,1]])
Z([3,'flex flex-middle text-ellipsis coupon-body'])
Z([[7],[3,'body']])
Z(z[29])
Z([[2,'==='],[[7],[3,'showType']],[1,2]])
})(__WXML_GLOBAL__.ops_cached.$gwx58_2);return __WXML_GLOBAL__.ops_cached.$gwx58_2
}
__WXML_GLOBAL__.ops_set.$gwx58=z;
__WXML_GLOBAL__.ops_init.$gwx58=true;
var nv_require=function(){var nnm={"p_./pages/overseas-homepage/movie/components/specialTopic/_index.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/overseas-homepage/movie/components/specialTopic/_index.wxml']={};
f_['./pages/overseas-homepage/movie/components/specialTopic/_index.wxml']['scroll'] =f_['./pages/overseas-homepage/movie/components/specialTopic/_index.wxs'] || nv_require("p_./pages/overseas-homepage/movie/components/specialTopic/_index.wxs");
f_['./pages/overseas-homepage/movie/components/specialTopic/_index.wxml']['scroll']();

f_['./pages/overseas-homepage/movie/components/specialTopic/_index.wxs'] = nv_require("p_./pages/overseas-homepage/movie/components/specialTopic/_index.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_multiScroll = (function (nv_e,nv_instance){var nv_scrollLeft = nv_e.nv_detail.nv_scrollLeft;var nv_scrollWidth = nv_e.nv_detail.nv_scrollWidth;var nv_windowWidth = nv_e.nv_target.nv_dataset && nv_e.nv_target.nv_dataset.nv_windowWidth || 375;var nv_percent = nv_scrollLeft / (nv_scrollWidth - nv_windowWidth);var nv_boxLeft = Math.nv_ceil(nv_percent * 14);if (nv_boxLeft <= 0){nv_boxLeft = 0} else if (nv_boxLeft >= 16){nv_boxLeft = 16};nv_instance.nv_selectComponent('.line').nv_setStyle(({nv_transform:'translateX(' + nv_boxLeft + 'rpx)',}));nv_instance.nv_callMethod('scrollReport')});nv_module.nv_exports = ({nv_multiScroll:nv_multiScroll,});return nv_module.nv_exports;}

var x=['./pages/overseas-homepage/movie/tpl/ad-banner.wxml','./pages/overseas-homepage/user/components/_card.wxml'];d_[x[0]]={}
d_[x[0]]["ad-banner"]=function(e,s,r,gg){
var z=gz$gwx58_1()
var b=x[0]+':ad-banner'
r.wxVkey=b
gg.f=$gdc(f_["./pages/overseas-homepage/movie/tpl/ad-banner.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'swiper',['circular',-1,'autoplay',2,'bindanimationfinish',1,'bindchange',2,'bindtransition',3,'class',4,'current',5,'duration',6,'indicatorActiveColor',7,'indicatorColor',8,'indicatorDots',9,'interval',10],[],e,s,gg)
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_mz(z,'form',['reportSubmit',-1,'bindsubmit',16],[],hG,cF,gg)
var lK=_mz(z,'button',['catchtap',17,'class',1,'data-idx',2,'data-url',3,'formType',4,'hoverClass',5],[],hG,cF,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,23,hG,cF,gg)){aL.wxVkey=1
}
aL.wxXCkey=1
_(oJ,lK)
_(oH,oJ)
return oH
}
oD.wxXCkey=2
_2z(z,14,fE,e,s,gg,oD,'bannerItem','index','index')
_(oB,xC)
}
else if(_oz(z,24,e,s,gg)){oB.wxVkey=2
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
var z=gz$gwx58_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["card"]=function(e,s,r,gg){
var z=gz$gwx58_2()
var b=x[1]+':card'
r.wxVkey=b
gg.f=$gdc(f_["./pages/overseas-homepage/user/components/_card.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var oD=_mz(z,'view',['class',2,'data-view_bid',1,'data-view_lab',2],[],e,s,gg)
var fE=_mz(z,'view',['catchtap',5,'class',1,'data-tag_lab',2,'data-type',3,'data-url',4,'data-val_bid',5,'data-val_lab',6],[],e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,12,e,s,gg)){cF.wxVkey=1
}
cF.wxXCkey=1
_(oD,fE)
var hG=_mz(z,'view',['catchtap',13,'class',1,'data-tag_lab',2,'data-url',3,'data-val_bid',4,'data-val_lab',5],[],e,s,gg)
var oH=_v()
_(hG,oH)
if(_oz(z,19,e,s,gg)){oH.wxVkey=1
var cI=_v()
_(oH,cI)
if(_oz(z,20,e,s,gg)){cI.wxVkey=1
}
cI.wxXCkey=1
}
else{oH.wxVkey=2
}
oH.wxXCkey=1
_(oD,hG)
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,21,e,s,gg)){xC.wxVkey=1
var oJ=_mz(z,'view',['catchtap',22,'class',1,'data-tag_lab',2,'data-url',3,'data-val_bid',4,'data-val_lab',5],[],e,s,gg)
var lK=_v()
_(oJ,lK)
if(_oz(z,28,e,s,gg)){lK.wxVkey=1
var aL=_v()
_(lK,aL)
if(_oz(z,29,e,s,gg)){aL.wxVkey=1
}
aL.wxXCkey=1
}
else{lK.wxVkey=2
var tM=_n('view')
_rz(z,tM,'class',30,e,s,gg)
var eN=_v()
_(tM,eN)
if(_oz(z,31,e,s,gg)){eN.wxVkey=1
var oP=_n('view')
_rz(z,oP,'class',32,e,s,gg)
var xQ=_v()
_(oP,xQ)
if(_oz(z,33,e,s,gg)){xQ.wxVkey=1
}
var oR=_v()
_(oP,oR)
if(_oz(z,34,e,s,gg)){oR.wxVkey=1
}
xQ.wxXCkey=1
oR.wxXCkey=1
_(eN,oP)
}
var bO=_v()
_(tM,bO)
if(_oz(z,35,e,s,gg)){bO.wxVkey=1
}
eN.wxXCkey=1
bO.wxXCkey=1
_(lK,tM)
}
lK.wxXCkey=1
_(xC,oJ)
}
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx58_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx58();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/overseas-homepage/movie/tpl/ad-banner.wxml'] = [$gwx58, './pages/overseas-homepage/movie/tpl/ad-banner.wxml'];else __wxAppCode__['pages/overseas-homepage/movie/tpl/ad-banner.wxml'] = $gwx58( './pages/overseas-homepage/movie/tpl/ad-banner.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/overseas-homepage/user/components/_card.wxml'] = [$gwx58, './pages/overseas-homepage/user/components/_card.wxml'];else __wxAppCode__['pages/overseas-homepage/user/components/_card.wxml'] = $gwx58( './pages/overseas-homepage/user/components/_card.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/overseas-homepage/movie/tpl/ad-banner.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){var e=t.page,n=t.positionIds,s=t.params,r=t.isSetData,o=void 0===r||r,h=t.key,c=t.imgSize;this.key=h||g,this.page=e,this.positionId=n,this.params=s||{},this.isDisplayDots=!0,this.imgSize=c,o&&this.setData(this.data),this.stopAdBannerScroll=!1,i.call(this),a.call(this)}function i(){var t=this,i=this.page;if(i){var a=i.onShow;i.onShow=function(i){t.stopAdBannerScroll=!1,a&&a.call(this,i)},i.onBannerTransition=i.onBannerTransition||function(){},i.bindanimationfinish=i.bindanimationfinish||function(){}}}function a(){var t=this,i=this.page;if(i){var a=i.onHide;i.onHide=function(i){t.setData({current:t.current}),t.stopAdBannerScroll=!0,a&&a.call(this,i)}}}var e=function(t,i){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return function(t,i){var a=[],e=!0,n=!1,s=void 0;try{for(var r,o=t[Symbol.iterator]();!(e=(r=o.next()).done)&&(a.push(r.value),!i||a.length!==i);e=!0);}catch(t){n=!0,s=t}finally{try{!e&&o.return&&o.return()}finally{if(n)throw s}}return a}(t,i);throw new TypeError("Invalid attempt to destructure non-iterable instance")},n=Object.assign||function(t){for(var i=1;i<arguments.length;i++){var a=arguments[i];for(var e in a)Object.prototype.hasOwnProperty.call(a,e)&&(t[e]=a[e])}return t},s=require("../../../../scripts/banner").maoyanBanner,r=require("../../../../scripts/utils"),o=r.hexToRgba,h=r.colorToArray,c=require("../../../../constant/myt"),d=function(){},l=getApp(),g="AdBanner",p=[{adId:0,adImgColor:"#1d1459",frame:1,image:"https://p0.pipi.cn/rock/prod/common/image/688cbe05e245f9115f71739b00111e32.png?imageMogr2/thumbnail/2500x2500%3E",link:"",showAdLabel:0,type:1}];t.prototype={_hidden:!1,get hidden(){return this._hidden},set hidden(t){this._hidden=t},props:{val_cid:"c_hw1gt8n5"},hasReportedAds:[],data:{banner:null,current:0},refresh:function(){var t=l.getPropSafely("$location.city.id",l,1),i={cityId:t,userId:(l.getUser()||{}).userId||"",params:this.params};this.isCityChange=!1,this.lastCity&&this.lastCity!==t&&(this.isCityChange=!0),this.lastCity=t,this.fetch(i),this.render(i)},fetch:function(t){var i=this,a=t.cityId,e=t.userId,n=t.params;return this.dataPromise=s(a,this.positionId,e,n).then((function(t){return t&&0!==t.length||(t=p),delete i.dataPromise,i.list=t,t})).catch((function(t){delete i.dataPromise;var a=l.get("_overseas_cache_ad_banner");return i.list=a&&a.banner?a.banner:p,i.list})),this.dataPromise},render:function(){var t=this;this.initReportedData(),(this.dataPromise?this.dataPromise:this.list?Promise.resolve(this.list):this.fetch.apply(this,arguments)).then((function(i){!wx.canIUse("web-view")&&i&&(i=i.filter((function(t){return!/pages\/webview\/webview/.test(t.link)})));var a=t.imgSize?t.imgSize.width:750,e=t.imgSize?t.imgSize.height:174;i.forEach((function(t){t.image=l.img(t.image,a,e)})),t.statsData=i.map((function(i){return n({positionId:t.positionId,ad_id:i.adId,materialId:i.materialId},t.params)}));var s=i.map((function(t){return h(t.adImgColor)}))||[],r={banner:i,colorList:s,isDisplayDots:i.length>1,cacheColor:i.length?i[0].adImgColor:"#fff"};t.setData(n({},r,{sk:!1}),(function(){l.set("_overseas_cache_ad_banner",r),t.firstShow=!0,t.onPageScroll()})),i&&i.length&&t.setSkinData(i),t.isCityChange=!1})).catch((function(){t.setData({sk:!1})}))},checkSkinData:function(){var t=this,i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],a=this.page._data.lastPageScrollTop,e=!1;(!(i=null===i?[]:i).length||!this.isCityChange&&a)&&(e=!0),this.page.setData({isBgChangeToWhite:e},(function(){t.page.initBarColor()}))},setSkinData:function(){var t=this,i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],a=this.page._data.lastPageScrollTop;this.checkSkinData(i),this.setData({current:0}),this.page.setData({skinColor:i.length?o(i[0].adImgColor):"#fff"}),setTimeout((function(){t.page.setData({isBannerAutoplay:!(a>200)})}),500)},initReportedData:function(){this.hasReportedAds=[]},onTapAdBanner:function(t){var i=t.currentTarget.dataset,a=i.url,e=i.idx;a&&l.goto(a),this.page&&this.page.setTag&&this.page.val_cid&&this.page.setTag("movie",function(t,i,a){return i in t?Object.defineProperty(t,i,{value:a,enumerable:!0,configurable:!0,writable:!0}):t[i]=a,t}({},this.page.val_cid,n({bid:c.mge_bid},this.statsData[e]))),this.statsData&&this.statsData[e]&&c.props.stats(c.mge_bid,this.statsData[e])},onBannerChagne:function(t){this.stopAdBannerScroll||this.hidden||this.hasReportedAds.indexOf(t)>=0||(this.statsData&&this.statsData[t]&&(c.props.stats(c.mpt_bid,this.statsData[t]),this.hasReportedAds.push(t)),this.current=t)},onPageScroll:function(){var t=this,i=this.page.createSelectorQuery?this.page.createSelectorQuery():wx.createSelectorQuery();i.select(".ad-banner").boundingClientRect(),i.exec((function(i){if(i&&i[0]){t.winHeight||(t.winHeight=wx.getSystemInfoSync().windowHeight);var a=e(i,1)[0],n=a.bottom<0,s=a.top>t.winHeight;t.hidden=!(!n&&!s),(t.firstShow||t.statsData&&1===t.statsData.length)&&(t.firstShow=!1,t.onBannerChagne(0))}}))},setData:function(t){var i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:d;this.data=n({},this.data,t);var a={};a[this.key]=this.data,this.page.setData(a,i)}},t.prototype.constructor=t,module.exports=t}();
},{isPage:false,isComponent:false,currentFile:'pages/overseas-homepage/movie/tpl/ad-banner.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/overseas-homepage/user/script/_user-api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e,n=require("../../../../constant/share-card"),t=(e=n)&&e.__esModule?e:{default:e},o=getApp(),r=t.default.DOMAIN,u=o.getPropSafely("$user.userId",o,0),i=1;module.exports={getUserRecord:function(){return o.request().get("/review/user/"+u+"/artifacts/count.json").host("api").header({token:o.$user.token,"content-type":"application/json"}).query({ci:o.$location.city?o.$location.city.id:1,uuid:o.$uuid,channelId:o.channelId,needShowNum:!0}).end().then((function(e){return e&&e.body}))},getNewTip:function(e){var n=r+"/wechatmine/tip.json";return o.request().get(n).header({token:o.$user.token?o.$user.token:e,"content-type":"application/json"}).query({channelId:o.channelId}).end().then((function(e){return e&&e.body&&e.body.data}))},couponCell:function(){return o.request().get("/market/user/coupon/couponReceive.json").header({token:o.$user.token,"content-type":"application/json"}).query({channelId:o.channelId}).host("api").end().then((function(e){return e&&e.body}))},getAssetsInfo:function(){return o.request().get("/asset/integration/user/coupon/queryUserAsset.json").host("api").header({token:o.$user.token,"content-type":"application/json"}).query({clientType:o.clientType||"",channelId:o.channelId,version_name:""}).end().then((function(e){return e&&e.body}))},getOrderInfo:function(){return o.request().get("/ordercenter/v2/orderCard.json").host("api").header({token:o.$user.token}).query({clientType:o.clientType||"",channelId:o.channelId,uuid:o.$uuid,version_name:""}).end().then((function(e){return e.body}))},getServiceHot:function(){return o.request().get("/mmdb/support/user/service/hot.json").host("api").header({token:o.$user.token,"content-type":"application/json"}).query({channelId:o.channelId,ci:o.$location.city?o.$location.city.id:1,clientType:o.clientType||"",uuid:o.$uuid,version_name:""}).end().then((function(e){return e&&e.body}))},cleanAssetTip:function(){return o.request().post("/asset/integration/user/coupon/clearRedPoint.json").host("api").header({token:o.$user.token}).query({clientType:o.clientType||"",channelId:o.channelId}).send({assetType:i}).end().then((function(e){return e&&e.body}))}}}();
},{isPage:false,isComponent:false,currentFile:'pages/overseas-homepage/user/script/_user-api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/overseas-homepage/user/static/_user.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e={nickName:"猫眼用户",defaultAvatar:"https://p1.meituan.net/movie/6b3fe8f3f33fd60748feac641671bb579696.png",backBlackIcon:"https://obj.pipi.cn/festatic/common/image/ae315d426ae39a71eb2897008befc92c.png",orderIcon:{notSpend:"https://obj.pipi.cn/festatic/common/image/5bc7b5cac596df27196103b068a64e05.png",nonPayment:"https://obj.pipi.cn/festatic/common/image/c4b781aef7f66d3bf2f380f3910fe171.png",vdonline:"https://obj.pipi.cn/festatic/common/image/261b4371ed53c4a829127b7a462ebb3f.png",refund:"https://obj.pipi.cn/festatic/common/image/c1645e4818953504a29006810d8bbe2f.png"},genderImg:{male:"https://obj.pipi.cn/festatic/common/image/5fc9ffd88957932747c06bc9672e1003.png",female:"https://obj.pipi.cn/festatic/common/image/4430521060b30ee74a5d62b9010cafd6.png"},couponArrowIcon:"https://obj.pipi.cn/festatic/common/image/4c7b4c7b905c6679d380a6016a8157fd.png",couponAvatar:"https://obj.pipi.cn/festatic/common/image/332a5942b9852d13e6e6adb7653f2701.png",couponbtnIcon:"https://obj.pipi.cn/festatic/common/image/95b397a028e2ea6d2e5fe9bc89e4bb57.png",customArrowIcon:"https://obj.pipi.cn/festatic/common/image/b5e0542025e495870ea37143cd4f71af.png",memberArrowIcon:"https://obj.pipi.cn/festatic/common/image/b6bc09bd6fb48107dd3817eaee47e91b.png",recordBgIcon:"https://obj.pipi.cn/festatic/common/image/52d51d0b96402374d0611fdff5a26157.png"},o=[{name:"",defaultName:"电影票",url:"/pages/order/index",icon:e.orderIcon.notSpend,labelKey:"movie"},{name:"",defaultName:"演出/玩乐",url:"/pages/showsubs/user/order-list",icon:e.orderIcon.nonPayment,labelKey:"show"},{name:"",defaultName:"在线观影",url:"/pages/vod/order/index",icon:e.orderIcon.vdonline,labelKey:"vod"},{name:"",defaultName:"周边",url:"/pages/webview/webview?url=https%3A%2F%2Fstore.maoyan.com%2Fmmall%2Forder%2Flist",icon:e.orderIcon.refund,labelKey:"derivative"}];module.exports={defaultValue:e,defaultOrders:o,orderType:{movie:1,show:6,secretroom:43},orderStatus:{completed:1,paid:2,used:4},loginStatus:{login:1,notlogin:0}}}();
},{isPage:false,isComponent:false,currentFile:'pages/overseas-homepage/user/static/_user.js'});$gwx58_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_0 || [];
function gz$gwx58_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'feed-wrapper'])
Z([[7],[3,'loading']])
Z([3,'feed-content scroll-view-stats'])
Z([[8],'status',[1,'norma']])
Z([3,'b_movie_lu7vuc4u_mv'])
Z([[6],[[7],[3,'feedListMap']],[3,'leftList']])
Z([3,'id'])
Z([3,'jumpIn'])
Z([3,'feed-item scroll-view-stats'])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[6],[[7],[3,'item']],[3,'jumperUrl']])
Z([[8],'bid',[1,'b_movie_xjp6asiv_mc']])
Z([[6],[[7],[3,'item']],[3,'type']])
Z([3,'b_movie_xjp6asiv_mc'])
Z([[9],[[8],'index',[[6],[[7],[3,'item']],[3,'index']]],[[8],'custom',[[9],[[8],'card_id',[[6],[[7],[3,'item']],[3,'id']]],[[8],'card_type',[[6],[[7],[3,'item']],[3,'card_type']]]]]])
Z([3,'b_movie_xjp6asiv_mv'])
Z([[10],[[7],[3,'item']]])
Z([3,'feed-item'])
Z([[6],[[7],[3,'feedListMap']],[3,'rightList']])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[13])
Z(z[14])
Z(z[15])
Z(z[16])
Z(z[17])
Z([[2,'>'],[[6],[[6],[[7],[3,'feedListMap']],[3,'leftList']],[3,'length']],[1,0]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'loading']]],[[2,'==='],[[6],[[6],[[7],[3,'feedListMap']],[3,'leftList']],[3,'length']],[1,0]]])
Z(z[17])
Z([3,'doNothing'])
Z([[2,'?:'],[[7],[3,'ad']],[1,'scroll-view-stats'],[1,'']])
Z([[7],[3,'val_bid']])
Z([[7],[3,'val_lab']])
Z([[7],[3,'view_bid']])
Z([[2,'!=='],[[7],[3,'type']],[1,104]])
Z([3,'tag-info'])
Z([[2,'||'],[[2,'&&'],[[2,'==='],[[7],[3,'type']],[1,401]],[[6],[[6],[[7],[3,'overseaInfo']],[3,'showInfo']],[3,'categoryName']]],[[2,'&&'],[[2,'==='],[[7],[3,'type']],[1,402]],[[6],[[6],[[6],[[7],[3,'overseaInfo']],[3,'attractionSightInfo']],[3,'tagList']],[1,0]]]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'type']],[1,402]],[[6],[[6],[[7],[3,'overseaInfo']],[3,'attractionSightInfo']],[3,'rating']]])
Z([[6],[[6],[[6],[[7],[3,'overseaInfo']],[3,'attractionSightInfo']],[3,'tagList']],[1,0]])
Z([3,'text-box'])
Z([[2,'==='],[[7],[3,'type']],[1,401]])
Z([[6],[[6],[[7],[3,'overseaInfo']],[3,'showInfo']],[3,'billBoardTitle']])
Z([[6],[[6],[[7],[3,'overseaInfo']],[3,'showInfo']],[3,'fullAddress']])
Z([3,'price-info'])
Z([3,'margin-top: 8rpx'])
Z([[6],[[6],[[7],[3,'overseaInfo']],[3,'showInfo']],[3,'multiPrice']])
Z([[2,'==='],[[6],[[6],[[7],[3,'overseaInfo']],[3,'showInfo']],[3,'discountTag']],[1,1]])
Z([[2,'==='],[[7],[3,'type']],[1,402]])
Z([[6],[[6],[[7],[3,'overseaInfo']],[3,'attractionSightInfo']],[3,'fullAddress']])
Z(z[48])
Z([3,'price-text'])
Z([[6],[[6],[[6],[[7],[3,'overseaInfo']],[3,'attractionSightInfo']],[3,'price']],[3,'free']])
Z([[6],[[6],[[6],[[7],[3,'overseaInfo']],[3,'attractionSightInfo']],[3,'price']],[3,'multiPrice']])
Z([[6],[[6],[[7],[3,'overseaInfo']],[3,'attractionSightInfo']],[3,'isPreferential']])
Z([[6],[[6],[[7],[3,'overseaInfo']],[3,'attractionSightInfo']],[3,'tagStatusDesc']])
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_0=true;
var x=['./pages/overseas-homepage/movie/components/doubleFeed/_index.wxml'];d_[x[0]]={}
d_[x[0]]["feed-item"]=function(e,s,r,gg){
var z=gz$gwx58_XC_0_1()
var b=x[0]+':feed-item'
r.wxVkey=b
gg.f=$gdc(f_["./pages/overseas-homepage/movie/components/doubleFeed/_index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',34,'class',1,'data-val_bid',2,'data-val_lab',3,'data-view_bid',4],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,39,e,s,gg)){xC.wxVkey=1
var oD=_n('view')
_rz(z,oD,'class',40,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,41,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oD,cF)
if(_oz(z,42,e,s,gg)){cF.wxVkey=1
var hG=_v()
_(cF,hG)
if(_oz(z,43,e,s,gg)){hG.wxVkey=1
}
hG.wxXCkey=1
}
fE.wxXCkey=1
cF.wxXCkey=1
_(xC,oD)
}
var oH=_n('view')
_rz(z,oH,'class',44,e,s,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,45,e,s,gg)){cI.wxVkey=1
var lK=_v()
_(cI,lK)
if(_oz(z,46,e,s,gg)){lK.wxVkey=1
}
var aL=_v()
_(cI,aL)
if(_oz(z,47,e,s,gg)){aL.wxVkey=1
}
var tM=_mz(z,'view',['class',48,'style',1],[],e,s,gg)
var eN=_v()
_(tM,eN)
if(_oz(z,50,e,s,gg)){eN.wxVkey=1
}
var bO=_v()
_(tM,bO)
if(_oz(z,51,e,s,gg)){bO.wxVkey=1
}
eN.wxXCkey=1
bO.wxXCkey=1
_(cI,tM)
lK.wxXCkey=1
aL.wxXCkey=1
}
var oJ=_v()
_(oH,oJ)
if(_oz(z,52,e,s,gg)){oJ.wxVkey=1
var oP=_v()
_(oJ,oP)
if(_oz(z,53,e,s,gg)){oP.wxVkey=1
}
var xQ=_n('view')
_rz(z,xQ,'class',54,e,s,gg)
var cT=_n('view')
_rz(z,cT,'class',55,e,s,gg)
var hU=_v()
_(cT,hU)
if(_oz(z,56,e,s,gg)){hU.wxVkey=1
}
else{hU.wxVkey=2
var oV=_v()
_(hU,oV)
if(_oz(z,57,e,s,gg)){oV.wxVkey=1
}
oV.wxXCkey=1
}
hU.wxXCkey=1
_(xQ,cT)
var oR=_v()
_(xQ,oR)
if(_oz(z,58,e,s,gg)){oR.wxVkey=1
}
var fS=_v()
_(xQ,fS)
if(_oz(z,59,e,s,gg)){fS.wxVkey=1
}
oR.wxXCkey=1
fS.wxXCkey=1
_(oJ,xQ)
oP.wxXCkey=1
}
cI.wxXCkey=1
oJ.wxXCkey=1
_(oB,oH)
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_0_1()
var oD=_n('view')
_rz(z,oD,'class',0,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,1,e,s,gg)){fE.wxVkey=1
}
else{fE.wxVkey=2
var oH=_mz(z,'view',['class',2,'data-val_lab',1,'data-view_bid',2],[],e,s,gg)
var cI=_v()
_(oH,cI)
var oJ=function(aL,lK,tM,gg){
var bO=_mz(z,'view',['bindtap',7,'class',1,'data-id',2,'data-jumper-url',3,'data-tag_lab',4,'data-type',5,'data-val_bid',6,'data-val_lab',7,'data-view_bid',8],[],aL,lK,gg)
var oP=_v()
_(bO,oP)
var xQ=_oz(z,17,aL,lK,gg)
var oR=_gd(x[0],xQ,e_,d_)
if(oR){
var fS=_1z(z,16,aL,lK,gg) || {}
var cur_globalf=gg.f
oP.wxXCkey=3
oR(fS,fS,oP,gg)
gg.f=cur_globalf
}
else _w(xQ,x[0],1,915)
_(tM,bO)
return tM
}
cI.wxXCkey=2
_2z(z,5,oJ,e,s,gg,cI,'item','index','id')
var cT=_v()
_(oH,cT)
var hU=function(cW,oV,oX,gg){
var aZ=_mz(z,'view',['bindtap',20,'class',1,'data-id',2,'data-jumper-url',3,'data-tag_lab',4,'data-type',5,'data-val_bid',6,'data-val_lab',7,'data-view_bid',8],[],cW,oV,gg)
var t1=_v()
_(aZ,t1)
var e2=_oz(z,30,cW,oV,gg)
var b3=_gd(x[0],e2,e_,d_)
if(b3){
var o4=_1z(z,29,cW,oV,gg) || {}
var cur_globalf=gg.f
t1.wxXCkey=3
b3(o4,o4,t1,gg)
gg.f=cur_globalf
}
else _w(e2,x[0],1,1432)
_(oX,aZ)
return oX
}
cT.wxXCkey=2
_2z(z,18,hU,e,s,gg,cT,'item','index','id')
_(fE,oH)
}
var cF=_v()
_(oD,cF)
if(_oz(z,31,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(oD,hG)
if(_oz(z,32,e,s,gg)){hG.wxVkey=1
}
fE.wxXCkey=1
cF.wxXCkey=1
hG.wxXCkey=1
_(r,oD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/overseas-homepage/movie/components/doubleFeed/_index.wxml'] = [$gwx58_XC_0, './pages/overseas-homepage/movie/components/doubleFeed/_index.wxml'];else __wxAppCode__['pages/overseas-homepage/movie/components/doubleFeed/_index.wxml'] = $gwx58_XC_0( './pages/overseas-homepage/movie/components/doubleFeed/_index.wxml' );
	;__wxRoute = "pages/overseas-homepage/movie/components/doubleFeed/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/overseas-homepage/movie/components/doubleFeed/_index.js";define("pages/overseas-homepage/movie/components/doubleFeed/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){if(Array.isArray(t)){for(var e=0,i=Array(t.length);e<t.length;e++)i[e]=t[e];return i}return Array.from(t)}function e(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,i){return function r(a,n){try{var o=e[a](n),s=o.value}catch(t){return void i(t)}if(!o.done)return Promise.resolve(s).then((function(t){r("next",t)}),(function(t){r("throw",t)}));t(s)}("next")}))}}var i,r=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var i=arguments[e];for(var r in i)Object.prototype.hasOwnProperty.call(i,r)&&(t[r]=i[r])}return t},a=require("../../../../../scripts/utils"),n=require("../../../../../constant/myt"),o=(i=n)&&i.__esModule?i:{default:i},s=getApp(),d=[104,401,402],f={104:"picture",401:"show",402:"xc_ticket"};s.MovieComponent({data:{loading:!0,isError:!1,feedListMap:{leftList:[],rightList:[]},feedPaging:{offset:0,timestamp:(new Date).getTime()}},lifetimes:{created:function(){this.feedLimit=10,this.feedHeight={leftHeight:0,rightHeight:0}}},methods:{getDoubleFeedData:function(){var t=this,i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0,n=arguments[1];return e(regeneratorRuntime.mark((function e(){var o,d;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return o=t.data.feedPaging,e.next=3,(0,a.prepareCommonParam)();case 3:return d=e.sent,d=r({},d,{offset:n?0:i,limit:t.feedLimit,timestamp:n?(new Date).getTime():o.timestamp,__reqTraceID:(0,a.getRequestId)()}),e.abrupt("return",s.request().get("/sns/common/feed/overseas/list.json").header({"content-type":"application/json;charset=utf-8"}).query(d).host("api").end().then((function(e){if(e.body.success){var a=e.body.data,o=a.feeds,s=void 0===o?[]:o,d=a.paging,f=a.timestamp;t.updateComputedFeed(s,n),t.setData({feedPaging:r({},d,{timestamp:f}),isError:!1})}else 0===i&&t.setData({loading:!1,isError:!0})})).catch((function(e){t.reportError(e),0===i&&t.setData({loading:!1,isError:!0})})));case 6:case"end":return e.stop()}}),e,t)})))()},updateComputedFeed:function(e,i){var n=this.data,u=n.loading,h=n.feedListMap,c=n.feedPaging,g=i?[]:[].concat(t(h.leftList)),l=i?[]:[].concat(t(h.rightList)),p=i?0:this.feedHeight.leftHeight,m=i?0:this.feedHeight.rightHeight,v=s.$systemInfo.windowWidth,w=(void 0===v?375:v)/375;e.forEach((function(t,e){var i=t.images,n=void 0===i?[]:i,u=t.title,h=t.type,v=t.overseaInfo,y=void 0===v?{}:v;if(d.includes(h)&&n[0]){t.index=c.offset+e,t.card_type=f[t.type];var b=n[0],D=b.weight,L=b.hight,I=b.url,_=void 0===I?"":I,H=L/D*170;switch(t.postUrl=(0,a.transformUrl)(_),t.postHeight=H*w,H+=10,H+=(0,a.getStringByteLength)(u)>20?32:16,h){case 104:H+=18;break;case 401:H+=59,y.showInfo&&y.showInfo.billBoardTitle&&(H+=19),y.showInfo&&y.showInfo.fullAddress&&(H+=19);break;case 402:H+=38,y.attractionSightInfo&&y.attractionSightInfo.fullAddress&&(H+=23)}t.ad&&(t.val_bid=o.default.mge_bid,t.view_bid=o.default.mpt_bid,t.val_lab={ad_id:t.ad.adId,custom:r({},t.ad,{ad_id:t.ad.adId,ci:s.$location.city?s.$location.city.id:1})}),p<=m?(p+=H,g.push(t)):(m+=H,l.push(t))}})),u&&this.setData({loading:!1}),this.feedHeight={leftHeight:p,rightHeight:m},this.setData({feedListMap:{leftList:g,rightList:l}})},fetchFeedList:function(t){var e=this.data.feedPaging;t?this.getDoubleFeedData(0,!0):e.hasMore&&this.getDoubleFeedData(e.offset+this.feedLimit)},transformShowDetailUrl:function(t,e){return t.includes("isNewPage=true")?"/pages/show/detail/v2/index?id="+e:"/pages/show/detail/index?id="+e},jumpIn:function(t){var e=t.currentTarget.dataset,i=e.type,r=e.jumperUrl,a=e.id;r&&s.goto(401===i?this.transformShowDetailUrl(r,a):r)}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/overseas-homepage/movie/components/doubleFeed/_index.js'});require("pages/overseas-homepage/movie/components/doubleFeed/_index.js");$gwx58_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_1 || [];
function gz$gwx58_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'goToLogin'])
Z([3,'main-view scroll-view-stats'])
Z([[6],[[7],[3,'list']],[3,'val_lab']])
Z([a,[[6],[[6],[[7],[3,'list']],[3,'val_lab']],[3,'positionId']],[3,'_'],[[6],[[7],[3,'list']],[3,'index']],[3,'_'],[[6],[[7],[3,'list']],[3,'adId']]])
Z([1,13])
Z([[7],[3,'isLogin']])
Z([[6],[[7],[3,'list']],[3,'needLogin']])
Z([a,[3,'width: '],[[6],[[7],[3,'list']],[3,'iconViewWidth']],[3,'rpx']])
Z([[2,'||'],[[6],[[7],[3,'list']],[3,'jumpUrl']],[1,'']])
Z([[6],[[7],[3,'list']],[3,'val_bid']])
Z(z[2])
Z([3,'release'])
Z([[2,'&&'],[[6],[[7],[3,'list']],[3,'tagTitleA']],[[7],[3,'cornerText']]])
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_1=true;
var x=['./pages/overseas-homepage/movie/components/mainPosition/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_1_1()
var o6=_mz(z,'nav',['ismyt',-1,'bindgotologin',0,'class',1,'data-myt_view_lab',1,'data-view_key',2,'data-view_right',3,'isLogin',4,'needLogin',5,'style',6,'url',7,'val_bid',8,'val_lab',9,'version',10],[],e,s,gg)
var f7=_v()
_(o6,f7)
if(_oz(z,12,e,s,gg)){f7.wxVkey=1
}
f7.wxXCkey=1
_(r,o6)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/overseas-homepage/movie/components/mainPosition/_index.wxml'] = [$gwx58_XC_1, './pages/overseas-homepage/movie/components/mainPosition/_index.wxml'];else __wxAppCode__['pages/overseas-homepage/movie/components/mainPosition/_index.wxml'] = $gwx58_XC_1( './pages/overseas-homepage/movie/components/mainPosition/_index.wxml' );
	;__wxRoute = "pages/overseas-homepage/movie/components/mainPosition/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/overseas-homepage/movie/components/mainPosition/_index.js";define("pages/overseas-homepage/movie/components/mainPosition/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";getApp().MovieComponent({properties:{list:{type:Object,value:{}},isLogin:{type:Boolean,value:!1}},data:{cornerText:""},ready:function(){this.controlAnimation()},methods:{scrollReport:function(){this.viewReport()},controlAnimation:function(){var t=this,e=(this.data.list||{}).tagTitleA;this.setData({cornerText:e||""},(function(){t.clearAllTimer(),t.startAnimation()}))},clearAllTimer:function(){this.timer&&clearInterval(this.timer),this.frame1&&clearTimeout(this.frame1),this.frame2&&clearTimeout(this.frame2),this.frame3&&clearTimeout(this.frame3),this.frame4&&clearTimeout(this.frame4)},startAnimation:function(){var t=this,e=this.data.list||{},i=e.tagTitleA,a=e.tagTitleB,n=e.Times,o=Number(n)-1;i&&a&&""!==n&&(this.setAnimation(!0),this.timer=setInterval((function(){if(0!=n){if(0==o)return void clearInterval(t.timer);o-=1}t.setAnimation()}),12900))},setAnimation:function(){var t=this,e=this.data.list||{},i=e.tagTitleA,a=e.tagTitleB,n=wx.createAnimation({duration:300,timingFunction:"ease",delay:0}),o=wx.createAnimation({duration:300,timingFunction:"ease",delay:0});this.frame1=setTimeout((function(){n.rotate(8).scale(.9).step(),o.rotate(8).scale(.7).opacity(0).step(),t.setData({cornerAnimation:n.export(),textAnimation:o.export()})}),3e3),this.frame2=setTimeout((function(){n.rotate(0).scale(1).step(),o.rotate(0).scale(1).opacity(1).step(),t.setData({cornerAnimation:n.export(),textAnimation:o.export(),cornerText:a||""})}),3300),this.frame3=setTimeout((function(){n.rotate(8).scale(.9).step(),o.rotate(8).scale(.7).opacity(0).step(),t.setData({cornerAnimation:n.export(),textAnimation:o.export()})}),6600),this.frame4=setTimeout((function(){n.rotate(0).scale(1).step(),o.rotate(0).scale(1).opacity(1).step(),t.setData({cornerAnimation:n.export(),textAnimation:o.export(),cornerText:i||""})}),6900)}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/overseas-homepage/movie/components/mainPosition/_index.js'});require("pages/overseas-homepage/movie/components/mainPosition/_index.js");$gwx58_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_2 || [];
function gz$gwx58_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_2=true;
var x=['./pages/overseas-homepage/movie/components/movieCustomNav/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_2_1()
var h9=_n('slot')
_(r,h9)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/overseas-homepage/movie/components/movieCustomNav/_index.wxml'] = [$gwx58_XC_2, './pages/overseas-homepage/movie/components/movieCustomNav/_index.wxml'];else __wxAppCode__['pages/overseas-homepage/movie/components/movieCustomNav/_index.wxml'] = $gwx58_XC_2( './pages/overseas-homepage/movie/components/movieCustomNav/_index.wxml' );
	;__wxRoute = "pages/overseas-homepage/movie/components/movieCustomNav/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/overseas-homepage/movie/components/movieCustomNav/_index.js";define("pages/overseas-homepage/movie/components/movieCustomNav/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var r=arguments[e];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(t[n]=r[n])}return t},e=require("../../../../../scripts/utils"),r=getApp();r.MovieComponent({properties:{skinColor:{type:String,value:""},dynamicClass:{type:String,value:"",observer:function(t){this.setData({dynamicClass:t})}},isBgChangeToWhite:{type:Boolean,value:!1}},data:{current:0,searchList:["找演出、景点门票、热门电影"]},methods:{searchTap:function(){var t=this.data,e=t.current,n=t.searchList,a="/pages/search/index?keyword=&type=-1",o="",i="";this.hotWords.length>0&&this.hotWords[e]?(o=this.hotWords[e].name||"",i=this.hotWords[e].jumpUrl||"",a+="&placeholder="+o+"&searchUrl="+encodeURIComponent(i)+"&searchIdx="+this.hotWords[e].index+"&searchType="+this.hotWords[e].type):a+="&placeholder="+n[0],r.goto(a)},getData:function(){var t=this;this.getHotSearchWordData().then((function(e){t.hotWords=e,t.handleSearchList()}))},getHotSearchWordData:function(){var n=this;return function(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,r){return function n(a,o){try{var i=e[a](o),s=i.value}catch(t){return void r(t)}if(!i.done)return Promise.resolve(s).then((function(t){n("next",t)}),(function(t){n("throw",t)}));t(s)}("next")}))}}(regeneratorRuntime.mark((function a(){var o,i;return regeneratorRuntime.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return n.next=2,(0,e.prepareCommonParam)();case 2:return o=n.sent,i=(0,e.getRequestId)(),n.abrupt("return",r.request().get("/mmdb/core/movie/hotWordsV2.json").query(t({},o,{reqTraceId:i})).header({token:r.$user.token,"content-type":"application/json;charset=utf-8"}).host("api").end().then((function(t){var e=(t.body.data||{}).hotWords;return void 0===e?[]:e})));case 5:case"end":return n.stop()}}),a,n)})))()},swiperChange:function(t){var e=t.detail.current||0;this.setData({current:e}),this.stats("view","b_movie_n0ur1rgh_mv",{keyword:this.hotWords[e].name})},handleSearchList:function(){if(this.hotWords.length>0){var t=[],e=!0,r=!1,n=void 0;try{for(var a,o=this.hotWords[Symbol.iterator]();!(e=(a=o.next()).done);e=!0){var i=a.value.name;t.push(i)}}catch(t){r=!0,n=t}finally{try{!e&&o.return&&o.return()}finally{if(r)throw n}}this.setData({searchList:t}),this.stats("view","b_movie_n0ur1rgh_mv",{keyword:this.hotWords[0].name})}else this.setData({searchList:["找演出、景点门票、热门电影"]}),this.stats("view","b_movie_n0ur1rgh_mv",{keyword:""})}},created:function(){this.hotWords=[],this.getData()},attached:function(){var t=this,e=r.page(),n=e.onShow;e.onShow=function(){var a=(e._data||{}).city||{},o=(r.models.location.get()||{}).city;o&&o.id!==a.id?t.getData():t.handleSearchList();for(var i=arguments.length,s=Array(i),h=0;h<i;h++)s[h]=arguments[h];n&&n.apply(this,s)};var a=r.systemInfoSync(),o=a.screenWidth/750,i=wx.getMenuButtonBoundingClientRect(),s=90*o+a.statusBarHeight-i.bottom,h=i.top-a.statusBarHeight;this.setData({navigtaionHeight:a.statusBarHeight,navHeight:i.height,rightWidth:i.width,isIphone:r.isIphone,naviPaddingBottom:s,naviPaddingTop:h})}})}();
},{isPage:false,isComponent:true,currentFile:'pages/overseas-homepage/movie/components/movieCustomNav/_index.js'});require("pages/overseas-homepage/movie/components/movieCustomNav/_index.js");$gwx58_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_3 || [];
function gz$gwx58_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>='],[[6],[[7],[3,'multiPosition']],[3,'length']],[1,4]])
Z([3,'special-wrapper'])
Z([[6],[[7],[3,'scroll']],[3,'multiScroll']])
Z([[7],[3,'windowWidth']])
Z([3,'true'])
Z([[7],[3,'multiPosition']])
Z([3,'index'])
Z([3,'position'])
Z([[9],[[9],[[9],[[10],[[7],[3,'item']]],[[8],'iconViewWidth',[[7],[3,'iconViewWidth']]]],[[8],'type',[1,'main']]],[[8],'index',[[7],[3,'index']]]])
Z([[2,'>='],[[6],[[7],[3,'multiPosition']],[3,'length']],[1,6]])
Z([[7],[3,'newOperationSk']])
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_3=true;
var x=['./pages/overseas-homepage/movie/components/specialTopic/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_3_1()
var cAB=_v()
_(r,cAB)
if(_oz(z,0,e,s,gg)){cAB.wxVkey=1
var lCB=_n('view')
_rz(z,lCB,'class',1,e,s,gg)
var tEB=_mz(z,'scroll-view',['bindscroll',2,'data-width',1,'scrollX',2],[],e,s,gg)
var eFB=_v()
_(tEB,eFB)
var bGB=function(xIB,oHB,oJB,gg){
var cLB=_mz(z,'mainPosition',['isLogin',-1,'class',7,'list',1],[],xIB,oHB,gg)
_(oJB,cLB)
return oJB
}
eFB.wxXCkey=4
_2z(z,5,bGB,e,s,gg,eFB,'item','index','index')
_(lCB,tEB)
var aDB=_v()
_(lCB,aDB)
if(_oz(z,9,e,s,gg)){aDB.wxVkey=1
}
aDB.wxXCkey=1
_(cAB,lCB)
}
var oBB=_v()
_(r,oBB)
if(_oz(z,10,e,s,gg)){oBB.wxVkey=1
}
cAB.wxXCkey=1
cAB.wxXCkey=3
oBB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/overseas-homepage/movie/components/specialTopic/_index.wxml'] = [$gwx58_XC_3, './pages/overseas-homepage/movie/components/specialTopic/_index.wxml'];else __wxAppCode__['pages/overseas-homepage/movie/components/specialTopic/_index.wxml'] = $gwx58_XC_3( './pages/overseas-homepage/movie/components/specialTopic/_index.wxml' );
	;__wxRoute = "pages/overseas-homepage/movie/components/specialTopic/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/overseas-homepage/movie/components/specialTopic/_index.js";define("pages/overseas-homepage/movie/components/specialTopic/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var n=require("../../../../../constant/myt"),t=getApp();t.MovieComponent({properties:{newTop:{type:null,value:{}},newOperationSk:{type:Boolean,value:!0}},observers:{newTop:function(){this.publicFn(),this.formatMainData()}},data:{boxLeft:0,operationSk:!0,windowWidth:t.systemInfoSync().windowWidth},methods:{publicFn:function(){var n=this.data.newTop,t=void 0===n?{}:n;t&&t.positionId&&t.ads.length>=4&&this.setData({operationSk:!1}),this.getIconViewWidth()},scrollReport:function(){this.selectAllComponents(".position").map((function(n){return n.scrollReport()}))},refreshAnimation:function(){this.selectAllComponents(".position")&&this.selectAllComponents(".position").map((function(n){return n.controlAnimation()}))},getIconViewWidth:function(){var n=this.data.newTop,i=void 0===n?{}:n,e=i&&i.ads||[],o=e.length>=5?5:e.length,a=t.systemInfoSync().windowWidth,r=this.px2rpx(a-24)/o;this.setData({iconViewWidth:r})},px2rpx:function(n){return n*(750/t.systemInfoSync().windowWidth)},formatMainData:function(){var n=this,i=this.data.newTop,e=i&&i.ads||[],o=[],a=t.getPropSafely("$location.city.id",t,1);if(e&&e.length){var r=this.formatPosition(e,i.positionId,a);o=r=this.filterChannelEntry(r)}o.forEach((function(n){var i=n.jumpUrl;if(n.icon=t.img(n.icon,116,116),i.includes("?")){var e=i.split("?")[1].split("&"),o={};e.forEach((function(n){var t=n.split("=")[0],i=n.split("=")[1];o[t]=i})),o.needLogin&&(n.needLogin=!0)}})),this.setData({multiPosition:o||[]},(function(){n.refreshAnimation()}))},formatPosition:function(t,i,e){var o=t.map((function(t){if((t.materialItems||[]).forEach((function(n){t[n.code]=n.value})),t.link&&t.link.includes("wxapp://")&&(t.link=t.link.replace("wxapp://","/")),t.link&&t.link.includes("http://")&&(t.link=t.link.replace("http://","https://")),t.jumpUrl=t.link,t.channelEntry&&t.channelEntry.openingTimePeriods&&t.channelEntry.openingTimePeriods.length){var o=t.channelEntry.openingTimePeriods[0].split(",");t.startTime=Number(o[0])||0,t.endTime=Number(o[1])||0}return t.view_bid=n.mpt_bid,t.val_bid=n.mge_bid,t.val_lab={positionId:i,ad_id:t.adId,materialId:t.materialId,ci:e},t})),a=Date.now();return o.filter((function(n){return!n.startTime||!n.endTime||a>n.startTime&&a<n.endTime}))},filterChannelEntry:function(n){return n&&n.length?n.filter((function(n){var i=n.channelEntry&&1===n.channelEntry.channelEntryType;return i&&"1019"!==t.scene||!i})):[]}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/overseas-homepage/movie/components/specialTopic/_index.js'});require("pages/overseas-homepage/movie/components/specialTopic/_index.js");$gwx58_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_4 || [];
function gz$gwx58_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'dynamicClass']])
Z([3,'movieCustomNav'])
Z([[7],[3,'isBgChangeToWhite']])
Z([[7],[3,'skinColor']])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'city',[[7],[3,'city']]],[[8],'isShowCityToast',[[7],[3,'isShowCityToast']]]],[[8],'cbtcAnimationHide',[[7],[3,'cbtcAnimationHide']]]],[[8],'type',[[2,'-'],[1,1]]]],[[8],'placeholder',[1,'找演出、景点门票、热门电影']]],[[8],'from',[1,'movie']]],[[8],'navigtaionHeight',[[7],[3,'navigtaionHeight']]]],[[8],'isShowLocationToast',[[7],[3,'isShowLocationToast']]]],[[8],'isBgChangeToWhite',[[7],[3,'isBgChangeToWhite']]]])
Z([3,'search-bar'])
Z([a,[3,'container '],z[0]])
Z([[9],[[10],[[7],[3,'AdBanner']]],[[8],'stopPlay',[[2,'!'],[[7],[3,'isBannerAutoplay']]]]])
Z([3,'ad-banner'])
Z([3,'specialTopic'])
Z([[7],[3,'newOperationSk']])
Z([[7],[3,'newTop']])
Z([3,'doubleFeed'])
Z([[9],[[9],[[9],[[8],'isShowCityErrorPage',[[7],[3,'isShowCityErrorPage']]],[[8],'isShowOpenLocationAlertMoal',[[7],[3,'isShowOpenLocationAlertMoal']]]],[[8],'isShowUseLocationCityConfirmModal',[[7],[3,'isShowUseLocationCityConfirmModal']]]],[[8],'locationCity',[[7],[3,'locationCity']]]])
Z([3,'city-error-modal'])
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_4=true;
var x=['./pages/overseas-homepage/movie/index.wxml','/tpl/search/_search-bar.wxml','./tpl/ad-banner.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_4_1()
var oNB=e_[x[0]].i
var cOB=e_[x[0]].j
_ai(oNB,x[1],e_,x[0],1,1)
_ai(oNB,x[2],e_,x[0],1,45)
var oPB=_mz(z,'movieCustomNav',['dynamicClass',0,'id',1,'isBgChangeToWhite',1,'skinColor',2],[],e,s,gg)
var lQB=_v()
_(oPB,lQB)
var aRB=_oz(z,5,e,s,gg)
var tSB=_gd(x[0],aRB,e_,d_)
if(tSB){
var eTB=_1z(z,4,e,s,gg) || {}
var cur_globalf=gg.f
lQB.wxXCkey=3
tSB(eTB,eTB,lQB,gg)
gg.f=cur_globalf
}
else _w(aRB,x[0],1,235)
_(r,oPB)
var bUB=_n('view')
_rz(z,bUB,'class',6,e,s,gg)
var oVB=_v()
_(bUB,oVB)
var xWB=_oz(z,8,e,s,gg)
var oXB=_gd(x[0],xWB,e_,d_)
if(oXB){
var fYB=_1z(z,7,e,s,gg) || {}
var cur_globalf=gg.f
oVB.wxXCkey=3
oXB(fYB,fYB,oVB,gg)
gg.f=cur_globalf
}
else _w(xWB,x[0],1,725)
var cZB=_mz(z,'specialTopic',['id',9,'newOperationSk',1,'newTop',2],[],e,s,gg)
_(bUB,cZB)
var h1B=_n('doubleFeed')
_rz(z,h1B,'id',12,e,s,gg)
_(bUB,h1B)
_(r,bUB)
var o2B=_v()
_(r,o2B)
var c3B=_oz(z,14,e,s,gg)
var o4B=_gd(x[0],c3B,e_,d_)
if(o4B){
var l5B=_1z(z,13,e,s,gg) || {}
var cur_globalf=gg.f
o2B.wxXCkey=3
o4B(l5B,l5B,o2B,gg)
gg.f=cur_globalf
}
else _w(c3B,x[0],1,1057)
_ic(x[3],e_,x[0],e,s,r,gg);
oNB.pop()
oNB.pop()
cOB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[x[3]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/overseas-homepage/movie/index.wxml'] = [$gwx58_XC_4, './pages/overseas-homepage/movie/index.wxml'];else __wxAppCode__['pages/overseas-homepage/movie/index.wxml'] = $gwx58_XC_4( './pages/overseas-homepage/movie/index.wxml' );
	;__wxRoute = "pages/overseas-homepage/movie/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/overseas-homepage/movie/index.js";define("pages/overseas-homepage/movie/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,n){return function o(a,i){try{var r=e[a](i),s=r.value}catch(t){return void n(t)}if(!r.done)return Promise.resolve(s).then((function(t){o("next",t)}),(function(t){o("throw",t)}));t(s)}("next")}))}}var e,n=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var o in n)Object.prototype.hasOwnProperty.call(n,o)&&(t[o]=n[o])}return t},o=require("../../../scripts/utils"),a=(e=o)&&e.__esModule?e:{default:e},i=getApp(),r=require("../../../tpl/search/_search-bar"),s=require("./tpl/ad-banner");i.MoviePage(n({val_cid:"c_movie_oa3hztf9",val_val:{custom:{pagesource:"wxapp_home"}}},r,{needCity:!0,scrollTop:null,data:n({dynamicClass:""},r.data,{screenWidth:0,AdBanner:n({},i.get("_overseas_cache_ad_banner"),{sk:!0}),isIphone:!!i.isIphone,isShowLocationToast:!1,ci:i.getPropSafely("$location.city.id",i,1),skinColor:i.getPropSafely("cacheColor",i.get("_overseas_cache_ad_banner"),"#fff"),isBgChangeToWhite:!1,isBannerAutoplay:!0,newTop:i.get("_overseas_cache_special_topic_top"),newOperationSk:!i.get("_overseas_cache_special_topic_top")}),currentImg:0,onLoad:function(){var e=this;return t(regeneratorRuntime.mark((function t(){var n,o;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:wx.hideShareMenu(),e.proxySetData(),n=i.systemInfoSync(),e.platform=n.platform,e.setData({screenHeight:i.px2rpx(i.$systemInfo.screenHeight),screenWidth:i.px2rpx(.94*i.$systemInfo.screenWidth),navigtaionHeight:n.statusBarHeight}),e.adBanner=new s({page:e,positionIds:"2493",isSetData:!1,imgSize:{width:702,height:200}}),(o=e.getDoubleFeed())&&o.fetchFeedList(!0),e.initCity({from:"homepage"}),i.get("_cache_homepage_location_toast")||(i.set("_cache_homepage_location_toast",!0),e.setData({isShowLocationToast:!0}));case 10:case"end":return t.stop()}}),t,e)})))()},loadDynamicClass:function(){var t=this;i.getDynamicClass().then((function(e){t.setData({dynamicClass:e})}))},cityLocationChange:function(){var t=(i.models.location.get()||{}).city;t&&i.overseasCityIdList.includes(t.id)?wx.pageScrollTo({scrollTop:0,duration:0}):i.goto("/pages/movie/index")},onShow:function(){var e=this;this.loadDynamicClass();var n=(i.models.location.get()||{}).city;if(n&&i.overseasCityIdList.includes(n.id)){var o=this.data.city,a=o&&n&&o.id!==n.id;this.setCity(n),this.getOperationData(),this.adBanner||(this.adBanner=new s({page:this,positionIds:"2493",isSetData:!1,imgSize:{width:702,height:200}}));var r=function(){var n=t(regeneratorRuntime.mark((function t(){var n;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:a?(wx.pageScrollTo({scrollTop:0,duration:0}),e.onPullDownFetchData(!0)):(n={cityId:i.getPropSafely("$location.city.id",i,1),userId:(i.getUser()||{}).userId||""},e.adBanner.render(n));case 1:case"end":return t.stop()}}),t,e)})));return function(){return n.apply(this,arguments)}}();n&&r(),wx.showShareMenu()}else i.goto("/pages/movie/index")},initBarColor:function(){var t="#ffffff";this.data.isBgChangeToWhite&&(t="#000000"),wx.setNavigationBarColor({frontColor:t,backgroundColor:"#1F1F26"})},onHide:function(){this.setData({isBannerAutoplay:!1,lastPageScrollTop:this.scrollTop||0}),this.locationToastClose()},onTapAdBanner:function(t){this.adBanner.onTapAdBanner(t)},onBannerChagne:function(t){var e=t.detail.current;this.adBanner.onBannerChagne(e)},bindanimationfinish:function(t){var e=t.detail.current,n=this.data.isIphone;this.currentImg=e,this.next=null,n||this.setAndroidColor(e)},calcNext:function(t,e){var n=(this.data.AdBanner||{}).colorList,o=0;return t>=0?(o=e+1)>=n.length&&(o=n.length-o):t<0&&(o=e-1)<0&&(o=n.length+o),o},setAndroidColor:function(t){var e=(this.data.AdBanner||{}).colorList,n=void 0===e?[]:e;if(n&&n.length&&n[t]){var o="rgba("+n[t][0]+", "+n[t][1]+", "+n[t][2]+", 1)";this.setData({skinColor:o})}},onBannerTransition:function(t){var e=t.detail.dx,n=(this.data.AdBanner||{}).colorList,o=void 0===n?[]:n;if(this.data.isIphone&&o&&o.length){var a=this.currentImg||0,r=i.rpx2px(702);if(Math.abs(e)<=r){var s=Math.abs(e/r);if(this.next||0===this.next||(this.next=this.calcNext(e,a)),!o[a])return;var c="rgba("+(o[a][0]+(o[this.next][0]-o[a][0])*s)+", "+(o[a][1]+(o[this.next][1]-o[a][1])*s)+", "+(o[a][2]+(o[this.next][2]-o[a][2])*s)+", 1)";this.setData({skinColor:c})}else{var h=0;if(e%r!=0){if(h=Math.abs(Math.abs(e)%r/r),a=e>=0?(a+Math.floor(e/r))%o.length:Math.abs(a+o.length-Math.floor(Math.abs(e)/r))%o.length,this.next=this.calcNext(e%r,a),!o[a])return;var l="rgba("+(o[a][0]+(o[this.next][0]-o[a][0])*h)+", "+(o[a][1]+(o[this.next][1]-o[a][1])*h)+", "+(o[a][2]+(o[this.next][2]-o[a][2])*h)+", 1)";this.setData({skinColor:l})}}}},onPageScroll:function(t){var e=t.scrollTop;this.scrollTop=e,this.adBanner.onPageScroll(e);var n=this.data,o=n.skinColor,a=n.isBgChangeToWhite,i=n.AdBanner;if(i.colorList&&i.colorList.length){var r=!1,s="#ffffff";e>5&&"#fff"!==o&&(r=!0,s="#000000"),r!==a&&this.setData({isBgChangeToWhite:r}),this.barColor!==s&&wx.setNavigationBarColor({frontColor:s,backgroundColor:"#ffffff"}),this.barColor=s}var c=!0;e>200&&(c=!1),c!==this.data.isBannerAutoplay&&this.setData({isBannerAutoplay:c})},onUnload:function(){this.offCityEvent()},onReachBottom:function(){this.getDoubleFeed().fetchFeedList()},onPullDownRefresh:function(){wx.stopPullDownRefresh(),this.loadDynamicClass(),this.getOperationData(),this.onPullDownFetchData(!0);var t=this.selectComponent("#specialTopic"),e=this.selectComponent("#movieCustomNav");t&&t.refreshAnimation(),e&&e.getData()},onPullDownFetchData:function(){var e=this,n=arguments.length>0&&void 0!==arguments[0]&&arguments[0];return t(regeneratorRuntime.mark((function t(){var o;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:n&&(o=e.getDoubleFeed())&&o.fetchFeedList(!0),e.adBanner.refresh();case 2:case"end":return t.stop()}}),t,e)})))()},onShareAppMessage:function(){},getDoubleFeed:function(){return this.doubleFeed||(this.doubleFeed=this.selectComponent("#doubleFeed")),this.doubleFeed},openLocationSetting:function(){i.models.location.fetch(!0),this.locationToastClose()},locationToastClose:function(){this.setData({isShowLocationToast:!1})},getOperationData:function(){var t=this,e=(i.models.location.get()||{}).city;i.uuid().then((function(o){var r={uuid:o,openid:i.$user.openId,ci:i.getPropSafely("$location.city.id",i,1),clientType:i.clientType,channelId:i.channelId||1,version_name:"",userid:i.$user.userId,phoneModel:i.$systemInfo?i.$systemInfo.model:"unkown",net:a.default.mytAdjustNetworkType(i.$networkType),os:i.$systemInfo&&i.$systemInfo.system&&i.$systemInfo.system.split(" ")[0].toLocaleLowerCase()||"unknown"};i.request().get("/operation/v2/queryAd.json").host("api").header({"content-type":"application/json",token:i.$user.token}).query(r).end().then((function(t){return t.body})).then((function(o){var a=o.data.newTop;t.setData({newTop:n({},a,{ci:e.id})||{},newOperationSk:!1}),a||t.reportError({message:"金刚位newTop为null",err:r}),i.set("_overseas_cache_special_topic_top",a)})).catch((function(){t.setData({newOperationSk:!1})}))}))},naviToUser:function(){i.goto("/pages/overseas-homepage/user/index")}}))}();
},{isPage:true,isComponent:true,currentFile:'pages/overseas-homepage/movie/index.js'});require("pages/overseas-homepage/movie/index.js");$gwx58_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_5 || [];
function gz$gwx58_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'user-order'])
Z([[7],[3,'defaultOrders']])
Z([3,'index'])
Z([[2,'&&'],[[2,'>'],[[7],[3,'orderCount']],[1,0]],[[2,'==='],[[7],[3,'index']],[1,0]]])
Z([[2,'&&'],[[2,'>'],[[7],[3,'showCount']],[1,0]],[[2,'==='],[[7],[3,'index']],[1,1]]])
Z([[2,'>'],[[6],[[7],[3,'recommendOrders']],[3,'length']],[1,0]])
Z([3,'orderCellChange'])
Z([3,'order-cell'])
Z([[2,'?:'],[[2,'||'],[[2,'&&'],[[2,'==='],[[7],[3,'currentCellIndex']],[1,0]],[[2,'!=='],[[6],[[7],[3,'recommendOrders']],[3,'length']],[1,1]]],[[2,'!=='],[[2,'+'],[[7],[3,'currentCellIndex']],[1,1]],[[6],[[7],[3,'recommendOrders']],[3,'length']]]],[1,'46rpx'],[1,'20rpx']])
Z([[2,'?:'],[[2,'&&'],[[2,'!=='],[[6],[[7],[3,'recommendOrders']],[3,'length']],[1,1]],[[2,'==='],[[2,'+'],[[7],[3,'currentCellIndex']],[1,1]],[[6],[[7],[3,'recommendOrders']],[3,'length']]]],[1,'30rpx'],[[2,'?:'],[[2,'||'],[[2,'==='],[[7],[3,'currentCellIndex']],[1,0]],[[2,'==='],[[6],[[7],[3,'recommendOrders']],[3,'length']],[1,1]]],[1,'4rpx'],[1,'0']]])
Z([[7],[3,'recommendOrders']])
Z(z[2])
Z([[2,'?:'],[[6],[[7],[3,'item']],[3,'endPay']],[1,''],[1,'onTapOrderCell']])
Z([3,'order-cell-item flex flex-middle scroll-view-stats'])
Z([[9],[[9],[[9],[[8],'order_id',[[6],[[7],[3,'item']],[3,'orderId']]],[[8],'order_st',[[6],[[7],[3,'item']],[3,'order_st']]]],[[8],'type',[[6],[[7],[3,'item']],[3,'orderType']]]],[[8],'index',[[7],[3,'index']]]])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'item']],[3,'endPay']]],[[6],[[6],[[7],[3,'item']],[3,'actionButton']],[3,'actionUrl']]])
Z([3,'b_movie_smaqfvxl_mc'])
Z(z[14])
Z([3,'b_movie_smaqfvxl_mv'])
Z(z[14])
Z([[6],[[7],[3,'item']],[3,'entranceType']])
Z([a,[3,'order-item-content flex flex-column '],[[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'currentCellIndex']],[1,0]],[[2,'==='],[[6],[[7],[3,'recommendOrders']],[3,'length']],[1,1]]],[1,'first-item-content']]])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'status']],[[6],[[7],[3,'orderStatus']],[3,'completed']]])
Z([[2,'>='],[[6],[[7],[3,'item']],[3,'remainingPayTime']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_5=true;
var x=['./pages/overseas-homepage/user/components/orderCell/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_5_1()
var t7B=_n('view')
_rz(z,t7B,'class',0,e,s,gg)
var b9B=_v()
_(t7B,b9B)
var o0B=function(oBC,xAC,fCC,gg){
var hEC=_v()
_(fCC,hEC)
if(_oz(z,3,oBC,xAC,gg)){hEC.wxVkey=1
}
var oFC=_v()
_(fCC,oFC)
if(_oz(z,4,oBC,xAC,gg)){oFC.wxVkey=1
}
hEC.wxXCkey=1
oFC.wxXCkey=1
return fCC
}
b9B.wxXCkey=2
_2z(z,1,o0B,e,s,gg,b9B,'item','index','index')
var e8B=_v()
_(t7B,e8B)
if(_oz(z,5,e,s,gg)){e8B.wxVkey=1
var cGC=_mz(z,'swiper',['bindchange',6,'class',1,'nextMargin',2,'previousMargin',3],[],e,s,gg)
var oHC=_v()
_(cGC,oHC)
var lIC=function(tKC,aJC,eLC,gg){
var oNC=_mz(z,'view',['catchtap',12,'class',1,'data-tag_lab',2,'data-url',3,'data-val_bid',4,'data-val_lab',5,'data-view_bid',6,'data-view_lab',7],[],tKC,aJC,gg)
var xOC=_v()
_(oNC,xOC)
if(_oz(z,20,tKC,aJC,gg)){xOC.wxVkey=1
}
var oPC=_n('view')
_rz(z,oPC,'class',21,tKC,aJC,gg)
var fQC=_v()
_(oPC,fQC)
if(_oz(z,22,tKC,aJC,gg)){fQC.wxVkey=1
}
var cRC=_v()
_(oPC,cRC)
if(_oz(z,23,tKC,aJC,gg)){cRC.wxVkey=1
}
fQC.wxXCkey=1
cRC.wxXCkey=1
_(oNC,oPC)
xOC.wxXCkey=1
_(eLC,oNC)
return eLC
}
oHC.wxXCkey=2
_2z(z,10,lIC,e,s,gg,oHC,'item','index','index')
_(e8B,cGC)
}
e8B.wxXCkey=1
_(r,t7B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/overseas-homepage/user/components/orderCell/_index.wxml'] = [$gwx58_XC_5, './pages/overseas-homepage/user/components/orderCell/_index.wxml'];else __wxAppCode__['pages/overseas-homepage/user/components/orderCell/_index.wxml'] = $gwx58_XC_5( './pages/overseas-homepage/user/components/orderCell/_index.wxml' );
	;__wxRoute = "pages/overseas-homepage/user/components/orderCell/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/overseas-homepage/user/components/orderCell/_index.js";define("pages/overseas-homepage/user/components/orderCell/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e,r,t){return r in e?Object.defineProperty(e,r,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[r]=t,e}var r=require("../../static/_user"),t=getApp(),a={};t.MovieComponent({properties:{recommendOrders:{type:Array,value:[],observer:"OrdersDataChange"},orderCount:{type:Number,value:0},showCount:{type:Number,value:0},loginStatus:{type:Boolean,value:!1},defaultOrders:{type:Array,value:r.defaultOrders}},data:{defaultValue:r.defaultValue,orderStatus:r.orderStatus,orderType:r.orderType,currentCellIndex:0,arrowClassMap:{1:"arrow-pos-1",2:"arrow-pos-2",3:"arrow-pos-3",4:"arrow-pos-4"}},methods:{OrdersDataChange:function(e,r){var t=this;e&&r&&r.length>e.length&&r.forEach((function(e,r){t.clearOrderCellInterval(r)})),Array.isArray(e)&&e&&e.forEach((function(e,r){e.remainingPayTime>=0&&t.getDynamicTime(r,e.remainingPayTime)}))},getDynamicTime:function(r,t){var n=this,o="recommendOrders["+r+"].expireTime",l="recommendOrders["+r+"].endPay";this.clearOrderCellInterval(r),a[r]=setInterval((function(){if(t>0){var i=n.getExpireTime(t);i&&n.setData(e({},o,i)),t--}else{var u;n.setData((e(u={},o,"00:00"),e(u,l,!0),u)),clearInterval(a[r])}}),1e3)},getExpireTime:function(e){var r=Math.floor(e%60),t=Math.floor(e/60%60);return(t>=10?t:"0"+t)+":"+(r>=10?r:"0"+r)},orderCellChange:function(e){e.detail&&this.setData({currentCellIndex:e.detail.current})},onTapOrderCell:function(e){this.data.recommendOrders&&this.data.recommendOrders.length>0&&e.currentTarget&&e.currentTarget.dataset&&e.currentTarget.dataset.url?this.onTapNavi(e):this.toast("系统异常，请稍后再试")},clearOrderCellInterval:function(e){a[e]&&clearInterval(a[e])}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/overseas-homepage/user/components/orderCell/_index.js'});require("pages/overseas-homepage/user/components/orderCell/_index.js");$gwx58_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_6 || [];
function gz$gwx58_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'user-container'])
Z([3,'user-head flex flex-column'])
Z([[2,'?:'],[[7],[3,'isLogin']],[1,'onTapNavi'],[1,'goToLogin']])
Z([3,'user-info-base'])
Z([[8],'status',[[7],[3,'status']]])
Z([[2,'?:'],[[7],[3,'isLogin']],[1,'/pages/usersys/userhome/index'],[1,'']])
Z([3,'b_movie_e9ulfeqk_mc'])
Z(z[4])
Z([3,'flex flex-middle'])
Z(z[2])
Z([3,'flex flex-middle flex-column'])
Z(z[4])
Z(z[5])
Z([3,'b_movie_j17uvpcg_mc'])
Z(z[4])
Z([[7],[3,'isLogin']])
Z(z[15])
Z([3,'onTapResource'])
Z([[7],[3,'memberLink']])
Z([3,'b_movie_pvpmtke7_mc'])
Z([[2,'||'],[[2,'>'],[[7],[3,'currentExp']],[1,0]],[[2,'>'],[[7],[3,'nextLevelExp']],[1,0]]])
Z([3,'user-head-middle flex scroll-view-stats'])
Z([3,'b_movie_g7190vh9_mv'])
Z(z[4])
Z(z[2])
Z([3,'user-record flex flex-middle flex-between'])
Z([[9],[[8],'status',[[7],[3,'status']]],[[8],'message',[[2,'?:'],[[2,'>'],[[6],[[7],[3,'userRecord']],[3,'hot']],[1,0]],[1,1],[1,0]]]])
Z([3,'/pages/moviesub/wish'])
Z([3,'b_movie_pyvpuvpd_mc'])
Z([[9],[[8],'status',[[7],[3,'status']]],[[8],'custom',[[8],'message',[[2,'?:'],[[2,'>'],[[6],[[7],[3,'userRecord']],[3,'hot']],[1,0]],[1,1],[1,0]]]]])
Z(z[15])
Z(z[2])
Z(z[25])
Z([[9],[[8],'status',[[7],[3,'status']]],[[8],'message',[[2,'?:'],[[2,'>'],[[6],[[7],[3,'userRecord']],[3,'uncomment']],[1,0]],[1,1],[1,0]]]])
Z([3,'/pages/moviesub/watched'])
Z([3,'b_movie_y82yuua8_mc'])
Z([[9],[[8],'status',[[7],[3,'status']]],[[8],'custom',[[8],'message',[[2,'?:'],[[2,'>'],[[6],[[7],[3,'userRecord']],[3,'uncomment']],[1,0]],[1,1],[1,0]]]]])
Z(z[15])
Z([[7],[3,'myOrders']])
Z([3,'orderCell'])
Z(z[15])
Z([[7],[3,'orderCount']])
Z([[7],[3,'recommendOrders']])
Z([[7],[3,'showCount']])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[8],'defaultValue',[[7],[3,'defaultValue']]],[[8],'isLogin',[[7],[3,'isLogin']]]],[[8],'status',[[7],[3,'status']]]],[[8],'isShowCouponRemind',[[7],[3,'isShowCouponRemind']]]],[[10],[[7],[3,'couponData']]]],[[8],'expireTimeText',[[7],[3,'expireTimeText']]]],[[10],[[7],[3,'assets']]]])
Z([3,'card'])
Z([[2,'&&'],[[7],[3,'isLogin']],[[2,'>'],[[6],[[7],[3,'serviceAdvert']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[7],[3,'isLogin']],[[2,'>'],[[6],[[7],[3,'groupAdverts']],[3,'length']],[1,0]]])
Z([[7],[3,'groupAdverts']])
Z([3,'index'])
Z([3,'onTapGroupAds'])
Z([3,'ads-body-item flex flex-column flex-middle flex-center scroll-view-stats'])
Z([[6],[[7],[3,'item']],[3,'adId']])
Z([[6],[[7],[3,'item']],[3,'materialId']])
Z([[9],[[9],[[9],[[9],[[8],'status',[[7],[3,'status']]],[[8],'index',[[7],[3,'index']]]],[[8],'ad_id',[[6],[[7],[3,'item']],[3,'adId']]]],[[8],'positionId',[1,1432]]],[[8],'message',[[2,'?:'],[[6],[[7],[3,'item']],[3,'tagTitle']],[1,0],[1,1]]]])
Z([[6],[[7],[3,'item']],[3,'link']])
Z([3,'b_movie_12f3fclq_mc'])
Z([[9],[[9],[[9],[[8],'status',[[7],[3,'status']]],[[8],'index',[[7],[3,'index']]]],[[8],'ad_id',[[6],[[7],[3,'item']],[3,'adId']]]],[[8],'custom',[[9],[[8],'positionId',[1,1432]],[[8],'message',[[2,'?:'],[[6],[[7],[3,'item']],[3,'tagTitle']],[1,0],[1,1]]]]]])
Z([3,'b_movie_12f3fclq_mv'])
Z(z[57])
Z([[6],[[7],[3,'item']],[3,'tagTitle']])
Z([[2,'>'],[[6],[[7],[3,'bottomAdvert']],[3,'length']],[1,0]])
Z([[7],[3,'showGuid']])
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_6=true;
var x=['./pages/overseas-homepage/user/index.wxml','components/_card.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_6_1()
var oTC=e_[x[0]].i
var cUC=e_[x[0]].j
_ai(oTC,x[1],e_,x[0],1,1)
var oVC=_n('view')
_rz(z,oVC,'class',0,e,s,gg)
var b1C=_n('view')
_rz(z,b1C,'class',1,e,s,gg)
var o2C=_mz(z,'view',['catchtap',2,'class',1,'data-tag_lab',2,'data-url',3,'data-val_bid',4,'data-val_lab',5],[],e,s,gg)
var x3C=_n('view')
_rz(z,x3C,'class',8,e,s,gg)
var f5C=_mz(z,'view',['catchtap',9,'class',1,'data-tag_lab',2,'data-url',3,'data-val_bid',4,'data-val_lab',5],[],e,s,gg)
var c6C=_v()
_(f5C,c6C)
if(_oz(z,15,e,s,gg)){c6C.wxVkey=1
}
c6C.wxXCkey=1
_(x3C,f5C)
var o4C=_v()
_(x3C,o4C)
if(_oz(z,16,e,s,gg)){o4C.wxVkey=1
var h7C=_mz(z,'view',['data-need-login',-1,'data-tag_lab',-1,'catchtap',17,'data-url',1,'data-val_bid',2],[],e,s,gg)
var o8C=_v()
_(h7C,o8C)
if(_oz(z,20,e,s,gg)){o8C.wxVkey=1
}
o8C.wxXCkey=1
_(o4C,h7C)
}
else{o4C.wxVkey=2
}
o4C.wxXCkey=1
_(o2C,x3C)
_(b1C,o2C)
var c9C=_mz(z,'view',['class',21,'data-view_bid',1,'data-view_lab',2],[],e,s,gg)
var o0C=_mz(z,'view',['catchtap',24,'class',1,'data-tag_lab',2,'data-url',3,'data-val_bid',4,'data-val_lab',5],[],e,s,gg)
var lAD=_v()
_(o0C,lAD)
if(_oz(z,30,e,s,gg)){lAD.wxVkey=1
}
lAD.wxXCkey=1
_(c9C,o0C)
var aBD=_mz(z,'view',['catchtap',31,'class',1,'data-tag_lab',2,'data-url',3,'data-val_bid',4,'data-val_lab',5],[],e,s,gg)
var tCD=_v()
_(aBD,tCD)
if(_oz(z,37,e,s,gg)){tCD.wxVkey=1
}
tCD.wxXCkey=1
_(c9C,aBD)
_(b1C,c9C)
_(oVC,b1C)
var eDD=_mz(z,'orderCell',['defaultOrders',38,'id',1,'loginStatus',2,'orderCount',3,'recommendOrders',4,'showCount',5],[],e,s,gg)
_(oVC,eDD)
var bED=_v()
_(oVC,bED)
var oFD=_oz(z,45,e,s,gg)
var xGD=_gd(x[0],oFD,e_,d_)
if(xGD){
var oHD=_1z(z,44,e,s,gg) || {}
var cur_globalf=gg.f
bED.wxXCkey=3
xGD(oHD,oHD,bED,gg)
gg.f=cur_globalf
}
else _w(oFD,x[0],1,4548)
var lWC=_v()
_(oVC,lWC)
if(_oz(z,46,e,s,gg)){lWC.wxVkey=1
}
var aXC=_v()
_(oVC,aXC)
if(_oz(z,47,e,s,gg)){aXC.wxVkey=1
var fID=_v()
_(aXC,fID)
var cJD=function(oLD,hKD,cMD,gg){
var lOD=_mz(z,'view',['catchtap',50,'class',1,'data-adId',2,'data-materialId',3,'data-tag_lab',4,'data-url',5,'data-val_bid',6,'data-val_lab',7,'data-view_bid',8,'data-view_lab',9],[],oLD,hKD,gg)
var aPD=_v()
_(lOD,aPD)
if(_oz(z,60,oLD,hKD,gg)){aPD.wxVkey=1
}
aPD.wxXCkey=1
_(cMD,lOD)
return cMD
}
fID.wxXCkey=2
_2z(z,48,cJD,e,s,gg,fID,'item','index','index')
}
var tYC=_v()
_(oVC,tYC)
if(_oz(z,61,e,s,gg)){tYC.wxVkey=1
}
var eZC=_v()
_(oVC,eZC)
if(_oz(z,62,e,s,gg)){eZC.wxVkey=1
}
lWC.wxXCkey=1
aXC.wxXCkey=1
tYC.wxXCkey=1
eZC.wxXCkey=1
_(r,oVC)
_ic(x[2],e_,x[0],e,s,r,gg);
oTC.pop()
cUC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/overseas-homepage/user/index.wxml'] = [$gwx58_XC_6, './pages/overseas-homepage/user/index.wxml'];else __wxAppCode__['pages/overseas-homepage/user/index.wxml'] = $gwx58_XC_6( './pages/overseas-homepage/user/index.wxml' );
	;__wxRoute = "pages/overseas-homepage/user/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/overseas-homepage/user/index.js";define("pages/overseas-homepage/user/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}function t(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,r){return function n(o,i){try{var a=t[o](i),s=a.value}catch(e){return void r(e)}if(!a.done)return Promise.resolve(s).then((function(e){n("next",e)}),(function(e){n("throw",e)}));e(s)}("next")}))}}function r(e,t,r){return t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}var n="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},o=function(e,t){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return function(e,t){var r=[],n=!0,o=!1,i=void 0;try{for(var a,s=e[Symbol.iterator]();!(n=(a=s.next()).done)&&(r.push(a.value),!t||r.length!==t);n=!0);}catch(e){o=!0,i=e}finally{try{!n&&s.return&&s.return()}finally{if(o)throw i}}return r}(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")},i=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},a=require("./static/_user"),s=e(require("./script/_user-api")),c=e(require("../../../scripts/config")),u=getApp(),d=require("../../../scripts/advert"),l=require("../../../scripts/utils"),m=require("../../../scripts/login"),f=require("../../../constant/myt"),p="#ffffff",h="#000000",v="#fcd9d8",g=f.mge_bid,y=f.mpt_bid;u.MoviePage({val_cid:"c_movie_oexqynfo",data:{showGuid:!1,defaultValue:a.defaultValue,isShowCouponRemind:!1,status:u.$user&&u.$user.token?a.loginStatus.login:a.loginStatus.notlogin,memberLink:c.default.host.canary+"/apollo/vip",recommendOrders:[],orderCount:0,showCount:0,myOrders:a.defaultOrders},onShow:function(){if(u.$user.token)this.loginAfter();else{var e=a.defaultOrders.map((function(e){return i({},e,{name:e.defaultName})}));this.setData({myOrders:e,showGuid:!1,defaultValue:a.defaultValue,isShowCouponRemind:!1,status:a.loginStatus.notlogin,memberLink:c.default.host.canary+"/apollo/vip",recommendOrders:[],orderCount:0,showCount:0,userRecord:{},userInfo:{}})}this.getServiceAds(),this.getMoreAdvert(),this.getBottomAdvert(),this.favourite()},loginAfter:function(){var e=this,t=u.getUser().wxUserInfo.userInfo,r=t.avatarUrl,n=void 0===r?a.defaultValue.defaultAvatar:r,i=t.nickName,s=void 0===i?a.defaultValue.nickName:i;t.avatarUrl=u.img(n,112,112),t.nickName=s,this.setData({userInfo:t}),this.getUserExp(),Promise.all([this.getUserRecord(),this.getUserAssets()]).then((function(t){var r=o(t,2),n=r[0],i=void 0===n?{}:n,a=r[1],s=void 0===a?{}:a;if(s){var c=s.balanceCardInfo,u=void 0===c?{}:c;u&&u.openFlag&&(u.availableAmount=e.formatNum(u.availableAmount))}e.setData({userRecord:i,assets:s})})).catch((function(t){e.reportError(t)})),this.getOrderCell(),this.getCouponCell()},getUserExp:function(){var e=this;m.getUserExp((function(t){var r=i({},t);e.setData(r)}))},getUserRecord:function(){var e=this;return s.default.getUserRecord().then((function(e){return e.data})).catch((function(t){e.reportError(t)}))},getUserAssets:function(){var e=this;return s.default.getAssetsInfo().then((function(e){return e.data})).catch((function(t){e.reportError(t)}))},getOrderCell:function(){var e=this,t=a.defaultOrders.map((function(e){return i({},e,{name:e.defaultName})}));s.default.getOrderInfo().then((function(o){var i,s,c=o||{},d=c.data,l=void 0===d?{}:d,m=c.success,f=(r(i={},a.orderStatus.paid,0),r(i,a.orderStatus.used,1),r(i,a.orderStatus.completed,2),i),p=(r(s={},a.orderType.movie,0),r(s,a.orderType.show,1),r(s,a.orderType.secretroom,2),s);if(l&&m){var h,v,g=l.recommendOrders,y=void 0===g?[]:g,b=l.orderEntrances,T=void 0===b?{}:b,w=t;h=T.movie&&T.movie.unOverCount||0,v=T.show&&T.show.unOverCount||0,y.map((function(t){if(t.pic&&(t.pic=u.img(t.pic,29,40)),t.order_st=f[t.status],t.type=p[t.orderType],t.remainingPayTime>0&&(t.expireTime=e.getExpireTime(1e3*t.remainingPayTime),t.endPay=!1),t.actionButton&&t.actionButton.actionUrl){var r=/\/pages\/order\/buy\?(.*)/g.exec(t.actionButton.actionUrl),n=null!==r&&Array.isArray(r)&&r[1]?r[1]:"";n&&1===t.orderType&&2===t.status&&(t.actionButton.actionUrl="/pages/order/buy?"+n)}return t})),"object"===(void 0===T?"undefined":n(T))&&Object.keys(T).length&&w.forEach((function(e){e.name=T[e.labelKey]&&T[e.labelKey].text})),e.setData({recommendOrders:y,orderCount:h,showCount:v,myOrders:t})}else e.setData({myOrders:t})})).catch((function(r){e.setData({myOrders:t}),e.reportError(r)}))},formatNum:function(e){var t=Math.round(parseFloat(e))/100,r=t.toString().split(".");return 1==r.length?t.toString()+".00":r.length>1?r[1].length<2?t.toString()+"0":t:void 0},getServiceAds:function(){var e=this;d.fetch({positionIds:1428},(function(t){var r=e.processServiceAd(t);s.default.getServiceHot().then((function(t){var n=t||{},o=n.data,i=void 0===o?{}:o,a=n.success;r.length%2!=0&&i&&a&&(i.images&&i.images.length>1?i.images=i.images.map((function(e){return u.img(e,86,120)})):i.images&&i.images.length>1&&(i.images=u.img(i.images,120,120)),r.push(i)),e.setData({serviceAdvert:r})})).catch((function(t){e.setData({serviceAdvert:r}),e.reportError(t)}))})).catch((function(t){e.reportError(t)}))},processServiceAd:function(e){var t,n=[],o=(r(t={},1,0),r(t,2,1),t);return e.length>0&&(n=e.map((function(e){var t={};return f.props.stats(y,{positionId:1428,ad_id:e.adId,materialId:e.materialId,ci:u.$location.city?u.$location.city.id:1}),t.adId=e.adId,t.link=e.link,t.materialId=e.materialId,(e.materialItems||[]).forEach((function(e){t[e.code]=e.value})),t.picUrl=t.picUrl&&l.transformUrl(u.img(t.picUrl,120,120)),t.type=Number(t.type),t.markType=o[t.type],t}))),n},getMoreAdvert:function(){var e=this;d.fetch({positionIds:1432},(function(t){var r=[];t.length>0&&(r=t.map((function(e){var t={};return f.props.stats(y,{positionId:1432,ad_id:e.adId,materialId:e.materialId,ci:u.$location.city?u.$location.city.id:1}),t.adId=e.adId,t.link=e.link,t.materialId=e.materialId,(e.materialItems||[]).forEach((function(e){t[e.code]=e.value})),t.icon&&(t.icon=l.transformUrl(u.img(t.icon,60,60))),t}))),e.setData({groupAdverts:r})}))},getBottomAdvert:function(){var e=this;d.fetch({positionIds:1436},(function(t){t.length>0&&f.props.stats(y,{positionId:1436,ad_id:t[0].adId,materialId:t[0].materialId,ci:u.$location.city?u.$location.city.id:1}),e.setData({bottomAdvert:t})}))},onPageScroll:function(){this.onListenerScroll()},onListenerScroll:function(){wx.createSelectorQuery().selectAll(".user-head-middle").boundingClientRect().exec((function(e){if(!e[0]||!e[0].length)return!1;e[0][0]&&e[0][0].top<-6?(wx.setNavigationBarTitle({title:"我的"}),wx.setNavigationBarColor({frontColor:h,backgroundColor:p})):(wx.setNavigationBarTitle({title:""}),wx.setNavigationBarColor({frontColor:h,backgroundColor:v}))}))},getCouponCell:function(){var e=this;s.default.couponCell().then((function(t){var r=t||{},n=r.data,o=r.success;if(n&&o){var i=n.productType,a=n.cardType,s=n.batchId,c=n.labelType,u=n.showType,d=n.imageUrl,l=n.jumpUrl,m=n.chiefName,f=n.movieName,p=n.body,h=n.couponValueDesc,v=n.couponDescribe,g=n.receiveDescribe,y=n.endTimeStamp,b=n.endTime,T=n.marketingStyle,w=n.marketingImageUrl,I={productType:i,cardType:a,batchId:s,labelType:c,showType:u,imageUrl:d,jumpUrl:l,body:p,couponValueDesc:h,couponDescribe:v,receiveDescribe:g,endTimeStamp:y,endTime:b,marketingStyle:T,type:n.type};2===u&&(T?I.marketingImageUrl=w:(I.chiefName=m,I.movieName=f));var S="";y&&(S=e.getExpireTime(y),e.getDynamicTime(b)),e.setData({couponData:I,isShowCouponRemind:!0,expireTimeText:S})}})).catch((function(t){e.reportError(t)}))},getDynamicTime:function(e){var t=this;this.countdownTimer&&this.clearAllInterval(),this.countdownTimer=setInterval((function(){var r=(new Date).getTime(),n=e-r;if(n<=0)t.clearAllInterval(),t.setData({isShowCouponRemind:!1});else{var o=t.getExpireTime(n);t.setData({expireTimeText:o})}}),1e3)},getExpireTime:function(e){var t="",r=Math.floor(e/1e3%60),n=Math.floor(e/1e3/60%60),o=Math.floor(e/1e3/60/60%24);return e>0&&e<=36e5&&(t=(n>=10?n:"0"+n)+":"+(r>=10?r:"0"+r)),e>36e5&&e<=864e5&&(t=(o>=10?o:"0"+o)+":"+(n>=10?n:"0"+n)+":"+(r>=10?r:"0"+r)),t},clearAllInterval:function(){null!==this.countdownTimer&&(clearInterval(this.countdownTimer),this.countdownTimer=null)},onShareAppMessage:function(e){this.stats("b_movie_pmqev5z1_mc")},onTapResource:function(e){var r=this;return t(regeneratorRuntime.mark((function t(){return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,r.subscribeMessage();case 2:r.onTapNavi(e);case 3:case"end":return t.stop()}}),t,r)})))()},subscribeMessage:function(){var e=this;return t(regeneratorRuntime.mark((function t(){var r,n;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!u.get("user_member_subscribe_today_called")){t.next=3;break}return t.abrupt("return");case 3:return u.set("user_member_subscribe_today_called",!0,{expires:l.getTodayLastSecond()}),t.next=6,e.requestSubscribeMessage({biz:"media",tplKey:"user_member_levels",scene:["user.member","",""],isShowGuide:!0,isShowReOpenGuide:!0,guideText:"允许后将收到会员等级升级提醒"}).catch((function(e){return e}));case 6:return r=t.sent,n=new Promise((function(t){r&&r.success&&r.allAccept?e.toast("会员升级时会通知您～",2e3,t):t()})),t.next=10,n;case 10:case"end":return t.stop()}}),t,e)})))()},onTapCard:function(e){var r=this;return t(regeneratorRuntime.mark((function t(){var n,o,i;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=e.currentTarget.dataset,o=n.url,i=n.type,!r.data.assets||"{}"===JSON.stringify(r.data.assets)||!o){t.next=8;break}if("coupon"!==i){t.next=5;break}return t.next=5,r.couponSubscribeMessage();case 5:r.onTapNavi(e),t.next=9;break;case 8:r.errToast();case 9:case"end":return t.stop()}}),t,r)})))()},couponSubscribeMessage:function(){var e=this;return t(regeneratorRuntime.mark((function t(){var r,n;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!u.get("user_coupon_subscribe_today_called")){t.next=3;break}return t.abrupt("return");case 3:return u.set("user_coupon_subscribe_today_called",!0,{expires:l.getTodayLastSecond()}),t.next=6,e.requestSubscribeMessage({biz:"other",tplKey:"coupon",scene:"",isShowGuide:!0,isShowReOpenGuide:!0,guideText:"设置提醒，不错过任何优惠"}).catch((function(t){return e.reportError(t)}));case 6:return r=t.sent,n=new Promise((function(t){r.success&&r.oneMoreAccept&&"single"===r.type?e.toast("订阅成功~",2e3,t):t()})),t.next=10,n;case 10:case"end":return t.stop()}}),t,e)})))()},onTapServiceAds:function(e){var t=e.currentTarget.dataset,r=t.url,n=t.index,o=t.from,i=t.adid,a=t.materialid;r?n%2!=0&&n+1===this.data.serviceAdvert.length?(u.goto(r),u.$cinema_activeTab="hot"===o?1:"coming"===o?3:2):(f.props.stats(g,{positionId:1428,ad_id:i,materialId:a,ci:u.$location.city?u.$location.city.id:1}),this.onTapJump(e)):this.errToast()},onTapGroupAds:function(e){var t=e.currentTarget.dataset,r=t.adid,n=t.materialid;f.props.stats(g,{positionId:1432,ad_id:r,materialId:n,ci:u.$location.city?u.$location.city.id:1}),this.onTapJump(e)},onTapBottomAds:function(e){f.props.stats(g,{positionId:1436,ad_id:this.data.bottomAdvert[0].adId,materialId:this.data.bottomAdvert[0].materialId,ci:u.$location.city?u.$location.city.id:1}),this.onTapNavi(e)},onTapJump:function(e){this.data.isLogin?this.onTapNavi(e):this.goToLogin(e)},errToast:function(){this.toast("系统异常，请稍后再试")},onHide:function(){this.clearAllInterval()},onPullDownRefresh:function(){this.onShow()},favourite:function(){var e=u.get("favourite")||0;["1103","1104"].indexOf(u.scene)>-1||0!==e?this.setData({showGuid:!1}):(u.set("favourite",1),this.setData({showGuid:!0}))},nickerRand:function(e,t){return Math.floor(Math.random()*(t-e))+e}})}();
},{isPage:true,isComponent:true,currentFile:'pages/overseas-homepage/user/index.js'});require("pages/overseas-homepage/user/index.js");