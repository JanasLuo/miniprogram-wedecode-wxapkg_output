var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['modules/me/components/side-slip/side-slip.json'] = {"component":true,"usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/me/components/subscribe/subscribe.json'] = {"component":true,"usingComponents":{"tms-follow":"../../copy-tms-ui/follow/index","tms-subscribe":"../../copy-tms-ui/subscribe/index","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/me/copy-tms-ui/auth-userinfo/index.json'] = {"component":true,"usingComponents":{"protocol-modal":"/components/protocol-modal/index","tms-arrow":"/./miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"/./miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"/./miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"/./miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"/./miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"/./miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"/./miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"/./miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"/./miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index"}};
		__wxAppCode__['modules/me/copy-tms-ui/choose-address/index.json'] = {"component":true,"usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/me/copy-tms-ui/choose-poi/index.json'] = {"component":true,"usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/me/copy-tms-ui/follow/index.json'] = {"component":true,"usingComponents":{"tms-overlay":"../overlay/index","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/me/copy-tms-ui/overlay/index.json'] = {"component":true,"usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/me/copy-tms-ui/pay-result/index.json'] = {"component":true,"usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/me/copy-tms-ui/subscribe/index.json'] = {"component":true,"usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/me/pages/chooseaddress/chooseaddress.json'] = {"navigationBarTextStyle":"black","navigationBarTitleText":"填写地址","backgroundColorBottom":"#f9f9f9","usingComponents":{"tms-choose-address":"../../copy-tms-ui/choose-address/index","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/me/pages/choosepoi/choosepoi.json'] = {"navigationBarTitleText":"位置搜索","usingComponents":{"tms-choose-poi":"../../copy-tms-ui/choose-poi/index","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/me/pages/comment/comment.json'] = {"navigationStyle":"custom","usingComponents":{"tms-auth-userinfo":"/components/auth-userinfo/index","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/me/pages/coupons/coupons.json'] = {"navigationBarTitleText":"","navigationBarBackgroundColor":"#fff","navigationBarTextStyle":"black","backgroundColor":"#f8f8f8","backgroundColorTop":"#f7f8fa","backgroundColorBottom":"#f7f8fa","usingComponents":{"subscribe":"../../components/subscribe/subscribe","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/me/pages/coupons/receive.json'] = {"usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/me/pages/faq/detail.json'] = {"navigationBarTitleText":"","navigationBarBackgroundColor":"#fff","navigationBarTextStyle":"black","backgroundColor":"#fff","backgroundColorTop":"#fff","backgroundColorBottom":"#fff","usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/me/pages/faq/index.json'] = {"navigationBarTitleText":"客服中心","navigationBarBackgroundColor":"#fff","navigationBarTextStyle":"black","backgroundColor":"#fff","backgroundColorTop":"#fff","backgroundColorBottom":"#fff","usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/me/pages/faq/list.json'] = {"navigationBarTitleText":"","navigationBarBackgroundColor":"#fff","navigationBarTextStyle":"black","backgroundColor":"#fff","backgroundColorTop":"#fff","backgroundColorBottom":"#fff","usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/address-bar/index.json'] = {"component":true,"usingComponents":{"tms-arrow":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/agreement/index.json'] = {"component":true,"usingComponents":{"tms-arrow":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/card-container/index.json'] = {"component":true,"usingComponents":{"tms-arrow":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/driver-info/index.json'] = {"component":true,"usingComponents":{"tms-arrow":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/driving-map/callout/index.json'] = {"component":true,"usingComponents":{"tms-arrow":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/driving-map/index.json'] = {"component":true,"usingComponents":{"cmp-callout":"./callout/index","tms-arrow":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/estimate-card/agreement/index.json'] = {"component":true,"usingComponents":{"cmp-agreement":"../../agreement/index","tms-arrow":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/estimate-card/index.json'] = {"component":true,"usingComponents":{"cmp-agreement":"./agreement/index","cmp-phone-popup":"../phone-popup/index","cmp-provider-selector":"../provider-selector/index","tms-arrow":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/fastorder-card/index.json'] = {"component":true,"usingComponents":{"cmp-provider":"../provider-selector/item/index","tms-arrow":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/follow-notice/index.json'] = {"component":true,"usingComponents":{"tms-arrow":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/just-cancel-card/index.json'] = {"component":true,"usingComponents":{"cmp-address-bar":"../address-bar/index","cmp-driver-info":"../driver-info/index","tms-arrow":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/navbar/index.json'] = {"component":true,"usingComponents":{"tms-arrow":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/pending-card/append/index.json'] = {"component":true,"usingComponents":{"cmp-provider-selector":"../../provider-selector/index","tms-arrow":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/pending-card/index.json'] = {"component":true,"usingComponents":{"cmp-address-bar":"../address-bar/index","cmp-modal":"./modal/index","cmp-append":"./append/index","tms-arrow":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/pending-card/modal/index.json'] = {"component":true,"usingComponents":{"tms-arrow":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/phone-popup/index.json'] = {"component":true,"usingComponents":{"tms-arrow":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/provider-selector/dynamic/index.json'] = {"component":true,"usingComponents":{"tms-arrow":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/provider-selector/index.json'] = {"component":true,"usingComponents":{"cmp-item":"./item/index","cmp-dynamic":"./dynamic/index","tms-arrow":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/provider-selector/item/index.json'] = {"component":true,"usingComponents":{"tms-arrow":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/trip-card/index.json'] = {"component":true,"usingComponents":{"cmp-driver-info":"../driver-info/index","tms-arrow":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/me/pages/orderdetail/aggredriving/index.json'] = {"disableScroll":true,"navigationStyle":"custom","usingComponents":{"cmp-navbar":"./components/navbar/index","cmp-follow-notice":"./components/follow-notice/index","cmp-driving-map":"./components/driving-map/index","cmp-card-container":"./components/card-container/index","cmp-estimate-card":"./components/estimate-card/index","cmp-pending-card":"./components/pending-card/index","cmp-fastorder-card":"./components/fastorder-card/index","cmp-just-cancel-card":"./components/just-cancel-card/index","cmp-trip-card":"./components/trip-card/index","tms-arrow":"../../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/me/pages/orderdetail/certtranslation/order.json'] = {"navigationBarBackgroundColor":"#4084ff","navigationBarTextStyle":"white","navigationBarTitleText":"订单详情","backgroundColor":"#4084ff","backgroundColorTop":"#4084ff","backgroundColorBottom":"#f9f9f9","usingComponents":{"tms-arrow":"../../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/me/pages/orderdetail/movecar/components/delay-tip/delay-tip.json'] = {"component":true,"usingComponents":{"tms-arrow":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/me/pages/orderdetail/movecar/components/official-account/official-account.json'] = {"component":true,"usingComponents":{"tms-arrow":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/me/pages/orderdetail/movecar/movecardetail.json'] = {"navigationBarBackgroundColor":"#4084ff","navigationBarTextStyle":"white","navigationBarTitleText":"","backgroundColor":"#4084ff","backgroundColorTop":"#4084ff","backgroundColorBottom":"#f9f9f9","usingComponents":{"custom-official-account":"./components/official-account/official-account","comp-delay-tip":"./components/delay-tip/delay-tip","tms-arrow":"../../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/me/pages/orderdetail/refuel/components/checkbox/checkbox.json'] = {"component":true,"usingComponents":{"tms-arrow":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/me/pages/orderdetail/refuel/components/order/order.json'] = {"component":true,"usingComponents":{"icheckbox":"../checkbox/checkbox","tms-arrow":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/me/pages/orderdetail/refuel/order.json'] = {"navigationStyle":"custom","navigationBarTextStyle":"white","usingComponents":{"order":"./components/order/order","tms-pay-result":"../../../copy-tms-ui/pay-result/index","tms-arrow":"../../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/me/pages/orderdetail/refuelcard/order.json'] = {"navigationStyle":"custom","usingComponents":{"tms-arrow":"../../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/me/pages/orderdetail/violation/order.json'] = {"navigationBarTitleText":"","navigationBarBackgroundColor":"#4084ff","navigationBarTextStyle":"white","backgroundColor":"#eeeeee","backgroundTextStyle":"light","usingComponents":{"tms-arrow":"../../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/me/pages/orderdetail/violationticket/order.json'] = {"navigationBarTitleText":"罚单缴费","navigationBarTextStyle":"white","navigationBarBackgroundColor":"#4768f3","disableScroll":true,"usingComponents":{"tms-arrow":"../../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/me/pages/orders/orders.json'] = {"navigationStyle":"custom","navigationBarTitleText":"","backgroundColor":"#f9f9f9","backgroundColorTop":"#f9f9f9","backgroundColorBottom":"#f9f9f9","usingComponents":{"side-slip":"../../components/side-slip/side-slip","subscribe":"../../components/subscribe/subscribe","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/me/pages/protocol/protocol.json'] = {"navigationBarTitleText":"协议与规则","usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/me/pages/webviewprotocol/webviewprotocol.json'] = {"navigationBarTitleText":"","usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./modules/me/pages/orderdetail/aggredriving/components/just-cancel-card/index.wxml"]=["./modules/me/pages/orderdetail/aggredriving/components/just-cancel-card/dispatch-failed.wxml","./modules/me/pages/orderdetail/aggredriving/components/just-cancel-card/driver-cancel.wxml","./modules/me/pages/orderdetail/aggredriving/components/just-cancel-card/user-cancel.wxml",];__WXML_DEP__["./modules/me/pages/orderdetail/aggredriving/components/trip-card/index.wxml"]=["./modules/me/pages/orderdetail/aggredriving/components/trip-card/address.wxml","./modules/me/pages/orderdetail/aggredriving/components/trip-card/cancel.wxml","./modules/me/pages/orderdetail/aggredriving/components/trip-card/footer.wxml","./modules/me/pages/orderdetail/aggredriving/components/trip-card/menus.wxml","./modules/me/pages/orderdetail/aggredriving/components/trip-card/payment.wxml","./modules/me/pages/orderdetail/aggredriving/components/trip-card/score.wxml",];/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8 || [];
function gz$gwx8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_1)return __WXML_GLOBAL__.ops_cached.$gwx8_1
__WXML_GLOBAL__.ops_cached.$gwx8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[12],[[6],[[7],[3,'util']],[3,'isDispatchFailed']],[[5],[[7],[3,'orderInfo']]]])
Z([[7],[3,'endAddress']])
Z([[7],[3,'startAddress']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_1);return __WXML_GLOBAL__.ops_cached.$gwx8_1
}
function gz$gwx8_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_2)return __WXML_GLOBAL__.ops_cached.$gwx8_2
__WXML_GLOBAL__.ops_cached.$gwx8_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[12],[[6],[[7],[3,'util']],[3,'isDriverCancel']],[[5],[[7],[3,'orderInfo']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_2);return __WXML_GLOBAL__.ops_cached.$gwx8_2
}
function gz$gwx8_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_3)return __WXML_GLOBAL__.ops_cached.$gwx8_3
__WXML_GLOBAL__.ops_cached.$gwx8_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[12],[[6],[[7],[3,'util']],[3,'isUserCancel']],[[5],[[7],[3,'orderInfo']]]])
Z([3,'user-cancel'])
Z([[7],[3,'endAddress']])
Z([[7],[3,'startAddress']])
Z([[6],[[7],[3,'orderInfo']],[3,'driverInfo']])
Z(z[4])
Z([[6],[[7],[3,'orderInfo']],[3,'spLogo']])
Z([[6],[[7],[3,'orderInfo']],[3,'spName']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_3);return __WXML_GLOBAL__.ops_cached.$gwx8_3
}
function gz$gwx8_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_4)return __WXML_GLOBAL__.ops_cached.$gwx8_4
__WXML_GLOBAL__.ops_cached.$gwx8_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[12],[[6],[[7],[3,'util']],[3,'isShowAddress']],[[5],[[7],[3,'orderInfo']]]])
Z([[12],[[6],[[7],[3,'util']],[3,'isFinished']],[[5],[[7],[3,'orderInfo']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_4);return __WXML_GLOBAL__.ops_cached.$gwx8_4
}
function gz$gwx8_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_5)return __WXML_GLOBAL__.ops_cached.$gwx8_5
__WXML_GLOBAL__.ops_cached.$gwx8_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[12],[[6],[[7],[3,'util']],[3,'getCancelText']],[[5],[[7],[3,'orderInfo']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_5);return __WXML_GLOBAL__.ops_cached.$gwx8_5
}
function gz$gwx8_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_6)return __WXML_GLOBAL__.ops_cached.$gwx8_6
__WXML_GLOBAL__.ops_cached.$gwx8_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'footer-wrap'])
Z([[12],[[6],[[7],[3,'util']],[3,'isShowPayAmount']],[[5],[[7],[3,'orderInfo']]]])
Z([[12],[[6],[[7],[3,'util']],[3,'getCancelText']],[[5],[[7],[3,'orderInfo']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_6);return __WXML_GLOBAL__.ops_cached.$gwx8_6
}
function gz$gwx8_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_7)return __WXML_GLOBAL__.ops_cached.$gwx8_7
__WXML_GLOBAL__.ops_cached.$gwx8_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'menus-wrap'])
Z([[12],[[6],[[7],[3,'util']],[3,'isShowCancelMenu']],[[5],[[7],[3,'orderInfo']]]])
Z([[12],[[6],[[7],[3,'util']],[3,'isShowServiceMenu']],[[5],[[7],[3,'orderInfo']]]])
Z([[12],[[6],[[7],[3,'util']],[3,'isShowDriverMenu']],[[5],[[7],[3,'orderInfo']]]])
Z([[12],[[6],[[7],[3,'util']],[3,'isShowPoliceMenu']],[[5],[[7],[3,'orderInfo']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_7);return __WXML_GLOBAL__.ops_cached.$gwx8_7
}
function gz$gwx8_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_8)return __WXML_GLOBAL__.ops_cached.$gwx8_8
__WXML_GLOBAL__.ops_cached.$gwx8_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[12],[[6],[[7],[3,'util']],[3,'isShowPayAmount']],[[5],[[7],[3,'orderInfo']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_8);return __WXML_GLOBAL__.ops_cached.$gwx8_8
}
function gz$gwx8_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_9)return __WXML_GLOBAL__.ops_cached.$gwx8_9
__WXML_GLOBAL__.ops_cached.$gwx8_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[12],[[6],[[7],[3,'util']],[3,'isFinished']],[[5],[[7],[3,'orderInfo']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_9);return __WXML_GLOBAL__.ops_cached.$gwx8_9
}
__WXML_GLOBAL__.ops_set.$gwx8=z;
__WXML_GLOBAL__.ops_init.$gwx8=true;
var nv_require=function(){var nnm={"m_./modules/me/copy-tms-ui/choose-address/index.wxml:constant":np_0,"m_./modules/me/copy-tms-ui/overlay/index.wxml:wxs":np_1,"m_./modules/me/copy-tms-ui/pay-result/index.wxml:helper":np_2,"m_./modules/me/pages/orderdetail/certtranslation/order.wxml:helper":np_20,"m_./modules/me/pages/orderdetail/refuel/components/order/order.wxml:helper":np_21,"m_./modules/me/pages/orderdetail/refuel/order.wxml:helper":np_22,"m_./modules/me/pages/orders/orders.wxml:helper":np_23,"p_./modules/me/copy-tms-ui/wxs/classnames.wxs":np_3,"p_./modules/me/copy-tms-ui/wxs/event.wxs":np_4,"p_./modules/me/copy-tms-ui/wxs/object.wxs":np_5,"p_./modules/me/copy-tms-ui/wxs/style.wxs":np_6,"p_./modules/me/pages/orderdetail/aggredriving/common/config/const.wxs":np_7,"p_./modules/me/pages/orderdetail/aggredriving/common/coupon/const.wxs":np_8,"p_./modules/me/pages/orderdetail/aggredriving/common/order/const.wxs":np_9,"p_./modules/me/pages/orderdetail/aggredriving/common/route/const.wxs":np_10,"p_./modules/me/pages/orderdetail/aggredriving/components/card-container/util.wxs":np_11,"p_./modules/me/pages/orderdetail/aggredriving/components/driving-map/callout/util.wxs":np_12,"p_./modules/me/pages/orderdetail/aggredriving/components/driving-map/logic/util.wxs":np_13,"p_./modules/me/pages/orderdetail/aggredriving/components/estimate-card/util.wxs":np_14,"p_./modules/me/pages/orderdetail/aggredriving/components/just-cancel-card/util.wxs":np_15,"p_./modules/me/pages/orderdetail/aggredriving/components/pending-card/util.wxs":np_16,"p_./modules/me/pages/orderdetail/aggredriving/components/provider-selector/util.wxs":np_17,"p_./modules/me/pages/orderdetail/aggredriving/components/trip-card/util.wxs":np_18,"p_./modules/me/pages/orderdetail/aggredriving/logic/util.wxs":np_19,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./modules/me/copy-tms-ui/choose-address/index.wxml']={};
f_['./modules/me/copy-tms-ui/choose-address/index.wxml']['constant'] =nv_require("m_./modules/me/copy-tms-ui/choose-address/index.wxml:constant");
function np_0(){var nv_module={nv_exports:{}};nv_module.nv_exports = ({nv_cdnBase:"https://static.img.tai.qq.com/mp/components/address/",});return nv_module.nv_exports;}

f_['./modules/me/copy-tms-ui/overlay/index.wxml']={};
f_['./modules/me/copy-tms-ui/overlay/index.wxml']['eventWxs'] =f_['./modules/me/copy-tms-ui/wxs/event.wxs'] || nv_require("p_./modules/me/copy-tms-ui/wxs/event.wxs");
f_['./modules/me/copy-tms-ui/overlay/index.wxml']['eventWxs']();
f_['./modules/me/copy-tms-ui/overlay/index.wxml']['wxs'] =nv_require("m_./modules/me/copy-tms-ui/overlay/index.wxml:wxs");
function np_1(){var nv_module={nv_exports:{}};function nv_buildContainerClass(nv_show,nv_effect,nv_horizontalCenter,nv_center,nv_blur){nv_effect=undefined===nv_effect?'':nv_effect;var nv_classes = nv_effect;if (nv_show){nv_classes = nv_classes + ' show'};if (nv_horizontalCenter){nv_classes = nv_classes + ' flex-col-hc'} else if (nv_center){nv_classes = nv_classes + ' flex-col-vhc'};if (nv_blur){nv_classes = nv_classes + ' blur'};return(nv_classes)};function nv_buildContainerStyle(nv_zIndex,nv_duration){var nv_style = '';if (nv_zIndex){nv_style = nv_style + 'z-index:' + nv_zIndex + ';'};if (nv_duration){nv_style = nv_style + 'transition-duration:' + nv_duration + 'ms;'};return(nv_style)};nv_module.nv_exports = ({nv_buildContainerClass:nv_buildContainerClass,nv_buildContainerStyle:nv_buildContainerStyle,});return nv_module.nv_exports;}

f_['./modules/me/copy-tms-ui/pay-result/index.wxml']={};
f_['./modules/me/copy-tms-ui/pay-result/index.wxml']['helper'] =nv_require("m_./modules/me/copy-tms-ui/pay-result/index.wxml:helper");
function np_2(){var nv_module={nv_exports:{}};var nv_isCommentBtn = (function (nv_text){return(nv_text.nv_indexOf('评价') != -1)});nv_module.nv_exports = ({nv_isCommentBtn:nv_isCommentBtn,});return nv_module.nv_exports;}

f_['./modules/me/copy-tms-ui/wxs/classnames.wxs'] = nv_require("p_./modules/me/copy-tms-ui/wxs/classnames.wxs");
function np_3(){var nv_module={nv_exports:{}};var nv_Object = nv_require("p_./modules/me/copy-tms-ui/wxs/object.wxs")();function nv_getClassNames(nv_extraMap,nv_rootClass){var nv_arr = [];if (nv_rootClass){nv_arr.nv_push(nv_rootClass)};nv_Object.nv_keys(nv_extraMap).nv_forEach((function (nv_name){if (nv_extraMap[((nt_0=(nv_name),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))]){var nv_className = nv_getKebabCase(nv_name);nv_arr.nv_push(nv_className)}}));return(nv_arr.nv_join(" "))};function nv_getKebabCase(nv_str){var nv_arr = nv_str.nv_split("");nv_str = nv_arr.nv_map((function (nv_item,nv_index){if (nv_item.nv_toUpperCase() === nv_item){if (nv_index === 0){return(nv_item)};return("-" + nv_item.nv_toLowerCase())} else {return(nv_item)}}));return(nv_str.nv_join(""))};nv_module.nv_exports = nv_getClassNames;return nv_module.nv_exports;}

f_['./modules/me/copy-tms-ui/wxs/event.wxs'] = nv_require("p_./modules/me/copy-tms-ui/wxs/event.wxs");
function np_4(){var nv_module={nv_exports:{}};function nv_onTouchMove(nv_event,nv_ownerInstance){var nv_state = nv_event.nv_instance.nv_getState();if (nv_state.nv_lockScroll){return(false)}};function nv_onLockScrollChange(nv_newValue,nv_oldValue,nv_ownerInstance,nv_instance){var nv_state = nv_instance.nv_getState();nv_state.nv_lockScroll = nv_newValue};nv_module.nv_exports = ({nv_onTouchMove:nv_onTouchMove,nv_onLockScrollChange:nv_onLockScrollChange,});return nv_module.nv_exports;}

f_['./modules/me/copy-tms-ui/wxs/object.wxs'] = nv_require("p_./modules/me/copy-tms-ui/wxs/object.wxs");
function np_5(){var nv_module={nv_exports:{}};var nv_regExp = nv_getRegExp('{|}|\x22','g');function nv_keys(nv_obj){if (!nv_obj){return([])};var nv_str = nv_JSON.nv_stringify(nv_obj).nv_replace(nv_regExp,'');var nv_items = nv_str.nv_split(',');return(nv_items.nv_map((function (nv_item){return(nv_item.nv_split(':')[(0)])})))};function nv_isArray(nv_array){return(nv_array && nv_array.nv_constructor === 'Array')};nv_module.nv_exports = ({nv_keys:nv_keys,nv_isArray:nv_isArray,});return nv_module.nv_exports;}

f_['./modules/me/copy-tms-ui/wxs/style.wxs'] = nv_require("p_./modules/me/copy-tms-ui/wxs/style.wxs");
function np_6(){var nv_module={nv_exports:{}};var nv_REGEXP = nv_getRegExp("^[0-9]+$");function nv_addUnit(nv_value){if (nv_value == null){return(undefined)};return(nv_REGEXP.nv_test("" + nv_value) ? nv_value + "px":nv_value)};function nv_setSingleStyle(nv_stylekey,nv_styleVal){if (!nv_styleVal){return("")};return(nv_stylekey + ":" + nv_styleVal + ";")};function nv_setSingleUnit(nv_stylekey,nv_styleVal){if (nv_styleVal === undefined || nv_styleVal === null || nv_styleVal === ""){return("")};return(nv_stylekey + ":" + nv_addUnit(nv_styleVal) + ";")};function nv_setMultiUnit(){arguments.nv_length=arguments.length;var nv_style = "";for(var nv_i = 0;nv_i < arguments.nv_length;nv_i++){var nv_styleItem = arguments[((nt_0=(nv_i),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))];nv_style += nv_setSingleUnit(nv_styleItem[(0)],nv_styleItem[(1)])};return(nv_style)};nv_module.nv_exports = ({nv_addUnit:nv_addUnit,nv_setSingleStyle:nv_setSingleStyle,nv_setMultiUnit:nv_setMultiUnit,nv_setSingleUnit:nv_setSingleUnit,});return nv_module.nv_exports;}

f_['./modules/me/pages/orderdetail/aggredriving/common/config/const.wxs'] = nv_require("p_./modules/me/pages/orderdetail/aggredriving/common/config/const.wxs");
function np_7(){var nv_module={nv_exports:{}};var nv_ProviderId = ({nv_unknown_0:0,nv_eDaiJia_1:1,nv_didiDaiJia_2:2,nv_weiDaiJia_3:3,nv_anDaiJia_4:4,nv_xiaotuDaiJia_5:5,nv_xinjuDaiJia_6:6,nv_kuaimaDaiJia_10:10,nv_hejunDaiJia_11:11,nv_xiaokaDaiJia_12:12,});nv_module.nv_exports = ({nv_ProviderId:nv_ProviderId,});return nv_module.nv_exports;}

f_['./modules/me/pages/orderdetail/aggredriving/common/coupon/const.wxs'] = nv_require("p_./modules/me/pages/orderdetail/aggredriving/common/coupon/const.wxs");
function np_8(){var nv_module={nv_exports:{}};var nv_CouponFromType = ({nv_sp:0,nv_business:1,});var nv_CouponStatus = ({nv_enable:1,nv_used:2,nv_expire:3,});var nv_DiscountType = ({nv_cash:1,nv_discount:2,});nv_module.nv_exports = ({nv_CouponStatus:nv_CouponStatus,nv_DiscountType:nv_DiscountType,nv_CouponFromType:nv_CouponFromType,});return nv_module.nv_exports;}

f_['./modules/me/pages/orderdetail/aggredriving/common/order/const.wxs'] = nv_require("p_./modules/me/pages/orderdetail/aggredriving/common/order/const.wxs");
function np_9(){var nv_module={nv_exports:{}};var nv_OrderState = ({nv_unknown_0:0,nv_estimating_1:1,nv_pending_201:201,nv_accepted_301:301,nv_arrived_401:401,nv_startTrip_501:501,nv_endTrip_601:601,nv_driverReport_701:701,nv_cancellationNotPaid_905:905,nv_passengerCancelled_910:910,nv_driverCancelled_920:920,nv_serviceCancelled_930:930,nv_dispatchFailed_950:950,nv_finished_999:999,});var nv_OrderSourceType = ({nv_unknown_0:0,nv_driver_1:1,nv_shop_2:2,});var nv_FastOrderType = ({nv_unknown_0:0,nv_manualOrder_1:1,nv_fastOrder_2:2,nv_pollingOrder_3:3,});nv_module.nv_exports = ({nv_OrderState:nv_OrderState,nv_OrderSourceType:nv_OrderSourceType,nv_FastOrderType:nv_FastOrderType,});return nv_module.nv_exports;}

f_['./modules/me/pages/orderdetail/aggredriving/common/route/const.wxs'] = nv_require("p_./modules/me/pages/orderdetail/aggredriving/common/route/const.wxs");
function np_10(){var nv_module={nv_exports:{}};var nv_PageUrl = ({nv_address:'/modules/aggredriving/pages/address/index',nv_agreement:'/modules/aggredriving/pages/agreement/index',nv_callpolice:'/modules/aggredriving/pages/callpolice/index',nv_cancelconfirm:'/modules/aggredriving/pages/cancelconfirm/index',nv_costdetail:'/modules/aggredriving/pages/costdetail/index',nv_coupons:'/modules/aggredriving/pages/coupons/index',nv_driver:'/modules/aggredriving/pages/driver/index',nv_help:'/modules/aggredriving/pages/help/index',nv_index:'/modules/aggredriving/pages/index/index',nv_journey:'/modules/aggredriving/pages/journey/index',nv_me:'/modules/aggredriving/pages/me/index',nv_orders:'/modules/aggredriving/pages/orders/index',nv_safe:'/modules/aggredriving/pages/safe/index',nv_web:'/modules/aggredriving/pages/web/index',});nv_module.nv_exports = ({nv_PageUrl:nv_PageUrl,});return nv_module.nv_exports;}

f_['./modules/me/pages/orderdetail/aggredriving/components/card-container/index.wxml']={};
f_['./modules/me/pages/orderdetail/aggredriving/components/card-container/index.wxml']['util'] =f_['./modules/me/pages/orderdetail/aggredriving/components/card-container/util.wxs'] || nv_require("p_./modules/me/pages/orderdetail/aggredriving/components/card-container/util.wxs");
f_['./modules/me/pages/orderdetail/aggredriving/components/card-container/index.wxml']['util']();

f_['./modules/me/pages/orderdetail/aggredriving/components/card-container/util.wxs'] = nv_require("p_./modules/me/pages/orderdetail/aggredriving/components/card-container/util.wxs");
function np_11(){var nv_module={nv_exports:{}};var nv_OrderState = nv_require('p_./modules/me/pages/orderdetail/aggredriving/common/order/const.wxs')().nv_OrderState;function nv_isShowSafe(nv_orderState){return(nv_orderState !== nv_OrderState.nv_unknown_0)};function nv_getSafeText(nv_orderState){if (nv_orderState === nv_OrderState.nv_estimating_1){return('安全中心')};return('已为您加密手机号')};function nv_isShowCurrLoc(nv_orderState){return([nv_OrderState.nv_unknown_0,nv_OrderState.nv_pending_201].nv_indexOf(nv_orderState) === -1)};function nv_isShowLoading(nv_orderState){return(nv_orderState === nv_OrderState.nv_unknown_0)};nv_module.nv_exports = ({nv_isShowSafe:nv_isShowSafe,nv_getSafeText:nv_getSafeText,nv_isShowCurrLoc:nv_isShowCurrLoc,nv_isShowLoading:nv_isShowLoading,});return nv_module.nv_exports;}

f_['./modules/me/pages/orderdetail/aggredriving/components/driving-map/callout/index.wxml']={};
f_['./modules/me/pages/orderdetail/aggredriving/components/driving-map/callout/index.wxml']['util'] =f_['./modules/me/pages/orderdetail/aggredriving/components/driving-map/callout/util.wxs'] || nv_require("p_./modules/me/pages/orderdetail/aggredriving/components/driving-map/callout/util.wxs");
f_['./modules/me/pages/orderdetail/aggredriving/components/driving-map/callout/index.wxml']['util']();

f_['./modules/me/pages/orderdetail/aggredriving/components/driving-map/callout/util.wxs'] = nv_require("p_./modules/me/pages/orderdetail/aggredriving/components/driving-map/callout/util.wxs");
function np_12(){var nv_module={nv_exports:{}};var nv_OrderState = nv_require('p_./modules/me/pages/orderdetail/aggredriving/common/order/const.wxs')().nv_OrderState;var nv_MarkerId = ({nv_start:1,nv_end:2,});var nv_lineMax = 8;function nv_splitMultiLine(nv_title){if (nv_title.nv_length <= nv_lineMax * 2){return([nv_title.nv_substring(0,nv_lineMax),nv_title.nv_substring(nv_lineMax)])};return([nv_title.nv_substring(0,nv_lineMax),nv_title.nv_substring(nv_lineMax,nv_lineMax * 2 + 1) + '...'])};function nv_splitStartAddress(nv_startAddress,nv_orderState){if (nv_orderState === nv_OrderState.nv_pending_201){return(['正在呼叫代驾司机'])};var nv_title = nv_startAddress.nv_title;if (nv_title.nv_length <= nv_lineMax){return([nv_title])};return(nv_splitMultiLine(nv_title))};function nv_splitEndAddress(nv_endAddress,nv_distanceInfo){var nv_title = nv_endAddress.nv_title;if (nv_title.nv_length <= nv_lineMax){return([nv_title])};if (nv_distanceInfo){var nv_len = Math.nv_max(nv_distanceInfo.nv_text.nv_length - 2,nv_lineMax);if (nv_title.nv_length <= nv_len){return([nv_title])};return([nv_title.nv_substring(0,nv_len) + '...'])};return(nv_splitMultiLine(nv_title))};nv_module.nv_exports = ({nv_OrderState:nv_OrderState,nv_MarkerId:nv_MarkerId,nv_splitStartAddress:nv_splitStartAddress,nv_splitEndAddress:nv_splitEndAddress,});return nv_module.nv_exports;}

f_['./modules/me/pages/orderdetail/aggredriving/components/driving-map/index.wxml']={};
f_['./modules/me/pages/orderdetail/aggredriving/components/driving-map/index.wxml']['util'] =f_['./modules/me/pages/orderdetail/aggredriving/components/driving-map/logic/util.wxs'] || nv_require("p_./modules/me/pages/orderdetail/aggredriving/components/driving-map/logic/util.wxs");
f_['./modules/me/pages/orderdetail/aggredriving/components/driving-map/index.wxml']['util']();

f_['./modules/me/pages/orderdetail/aggredriving/components/driving-map/logic/util.wxs'] = nv_require("p_./modules/me/pages/orderdetail/aggredriving/components/driving-map/logic/util.wxs");
function np_13(){var nv_module={nv_exports:{}};var nv_OrderState = nv_require('p_./modules/me/pages/orderdetail/aggredriving/common/order/const.wxs')().nv_OrderState;function nv_isEnable(nv_cardTouching,nv_orderSate){if (nv_cardTouching){return(false)};return(nv_orderSate !== nv_OrderState.nv_pending_201)};function nv_showPolylines(nv_polylines){if (nv_polylines.nv_length === 1 && nv_polylines[(0)].nv_points.nv_length <= 1){return(null)};return(nv_polylines)};nv_module.nv_exports = ({nv_OrderState:nv_OrderState,nv_isEnable:nv_isEnable,nv_showPolylines:nv_showPolylines,});return nv_module.nv_exports;}

f_['./modules/me/pages/orderdetail/aggredriving/components/estimate-card/index.wxml']={};
f_['./modules/me/pages/orderdetail/aggredriving/components/estimate-card/index.wxml']['util'] =f_['./modules/me/pages/orderdetail/aggredriving/components/estimate-card/util.wxs'] || nv_require("p_./modules/me/pages/orderdetail/aggredriving/components/estimate-card/util.wxs");
f_['./modules/me/pages/orderdetail/aggredriving/components/estimate-card/index.wxml']['util']();

f_['./modules/me/pages/orderdetail/aggredriving/components/estimate-card/util.wxs'] = nv_require("p_./modules/me/pages/orderdetail/aggredriving/components/estimate-card/util.wxs");
function np_14(){var nv_module={nv_exports:{}};function nv_getEstimateRange(nv_items){var nv_arr = [];var nv_min = 10000000;var nv_max = -10000000;for(var nv_i = 0;nv_i < nv_items.nv_length;nv_i++){var nv_item = nv_items[((nt_0=(nv_i),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))];if (nv_item.nv_select){nv_arr.nv_push(nv_item);nv_min = Math.nv_min(nv_min,nv_item.nv_cost);nv_max = Math.nv_max(nv_max,nv_item.nv_cost)}};if (nv_arr.nv_length === 0){return([({nv_className:'title',nv_content:'请选择代驾服务商',})])};if (nv_arr.nv_length === 1){return([({nv_className:'text',nv_content:nv_arr[(0)].nv_isFixedPrice ? '一口价':'预估',}),({nv_className:'num',nv_content:nv_arr[(0)].nv_cost,}),({nv_className:'text',nv_content:'元',})])};if (nv_min === nv_max){return([({nv_className:'text',nv_content:'预估',}),({nv_className:'num',nv_content:nv_min,}),({nv_className:'text',nv_content:'元',})])};return([({nv_className:'text',nv_content:'预估',}),({nv_className:'num',nv_content:nv_min + '~' + nv_max,}),({nv_className:'text',nv_content:'元',})])};function nv_getSelectCount(nv_items){var nv_count = 0;for(var nv_i = 0;nv_i < nv_items.nv_length;nv_i++){if (nv_items[((nt_3=(nv_i),null==nt_3?undefined:'number'=== typeof nt_3?nt_3:"nv_"+nt_3))].nv_select){nv_count += 1}};return(nv_count)};nv_module.nv_exports = ({nv_getEstimateRange:nv_getEstimateRange,nv_getSelectCount:nv_getSelectCount,});return nv_module.nv_exports;}

f_['./modules/me/pages/orderdetail/aggredriving/components/just-cancel-card/index.wxml']={};
f_['./modules/me/pages/orderdetail/aggredriving/components/just-cancel-card/index.wxml']['util'] =f_['./modules/me/pages/orderdetail/aggredriving/components/just-cancel-card/util.wxs'] || nv_require("p_./modules/me/pages/orderdetail/aggredriving/components/just-cancel-card/util.wxs");
f_['./modules/me/pages/orderdetail/aggredriving/components/just-cancel-card/index.wxml']['util']();

f_['./modules/me/pages/orderdetail/aggredriving/components/just-cancel-card/util.wxs'] = nv_require("p_./modules/me/pages/orderdetail/aggredriving/components/just-cancel-card/util.wxs");
function np_15(){var nv_module={nv_exports:{}};var nv_OrderState = nv_require('p_./modules/me/pages/orderdetail/aggredriving/common/order/const.wxs')().nv_OrderState;function nv_isDriverCancel(nv_orderInfo){return([nv_OrderState.nv_driverCancelled_920,nv_OrderState.nv_serviceCancelled_930].nv_indexOf(nv_orderInfo.nv_orderState) !== -1)};function nv_isUserCancel(nv_orderInfo){return(nv_orderInfo.nv_orderState === nv_OrderState.nv_passengerCancelled_910)};function nv_isDispatchFailed(nv_orderInfo){return(nv_orderInfo.nv_orderState === nv_OrderState.nv_dispatchFailed_950)};function nv_getBackBtnText(nv_orderInfo){if (nv_isDispatchFailed(nv_orderInfo)){return('返回')};if (nv_isUserCancel(nv_orderInfo)){return('更换地点')};return('不用司机了')};nv_module.nv_exports = ({nv_isUserCancel:nv_isUserCancel,nv_isDriverCancel:nv_isDriverCancel,nv_isDispatchFailed:nv_isDispatchFailed,nv_getBackBtnText:nv_getBackBtnText,});return nv_module.nv_exports;}

f_['./modules/me/pages/orderdetail/aggredriving/components/pending-card/index.wxml']={};
f_['./modules/me/pages/orderdetail/aggredriving/components/pending-card/index.wxml']['util'] =f_['./modules/me/pages/orderdetail/aggredriving/components/pending-card/util.wxs'] || nv_require("p_./modules/me/pages/orderdetail/aggredriving/components/pending-card/util.wxs");
f_['./modules/me/pages/orderdetail/aggredriving/components/pending-card/index.wxml']['util']();

f_['./modules/me/pages/orderdetail/aggredriving/components/pending-card/util.wxs'] = nv_require("p_./modules/me/pages/orderdetail/aggredriving/components/pending-card/util.wxs");
function np_16(){var nv_module={nv_exports:{}};function nv_getPendingProviders(nv_selectSpList){if (nv_selectSpList.nv_length === 0){return([])};var nv_item = nv_selectSpList[(0)];if (nv_selectSpList.nv_length === 1){return([({nv_className:'text',nv_content:'已选择' + nv_item.nv_spName + '服务商',})])};return([({nv_className:'text',nv_content:'已选择' + nv_item.nv_spName + '等',}),({nv_className:'num',nv_content:nv_selectSpList.nv_length,}),({nv_className:'text',nv_content:'家服务商',})])};function nv_getPendingPrices(nv_selectSpList){if (nv_selectSpList.nv_length === 0){return([])};if (nv_selectSpList.nv_length === 1){var nv_item = nv_selectSpList[(0)];return([({nv_className:'text',nv_content:nv_item.nv_isFixedPrice ? '一口价':'预估',}),({nv_className:'num',nv_content:nv_item.nv_cost,}),({nv_className:'text',nv_content:'元',})])};var nv_min = 1000000000;for(var nv_i = 0;nv_i < nv_selectSpList.nv_length;nv_i++){nv_min = Math.nv_min(nv_min,nv_selectSpList[((nt_2=(nv_i),null==nt_2?undefined:'number'=== typeof nt_2?nt_2:"nv_"+nt_2))].nv_cost)};return([({nv_className:'text',nv_content:'预估最低',}),({nv_className:'num',nv_content:nv_min,}),({nv_className:'text',nv_content:'元',})])};nv_module.nv_exports = ({nv_getPendingProviders:nv_getPendingProviders,nv_getPendingPrices:nv_getPendingPrices,});return nv_module.nv_exports;}

f_['./modules/me/pages/orderdetail/aggredriving/components/provider-selector/index.wxml']={};
f_['./modules/me/pages/orderdetail/aggredriving/components/provider-selector/index.wxml']['util'] =f_['./modules/me/pages/orderdetail/aggredriving/components/provider-selector/util.wxs'] || nv_require("p_./modules/me/pages/orderdetail/aggredriving/components/provider-selector/util.wxs");
f_['./modules/me/pages/orderdetail/aggredriving/components/provider-selector/index.wxml']['util']();

f_['./modules/me/pages/orderdetail/aggredriving/components/provider-selector/util.wxs'] = nv_require("p_./modules/me/pages/orderdetail/aggredriving/components/provider-selector/util.wxs");
function np_17(){var nv_module={nv_exports:{}};function nv_isAllSelect(nv_items){for(var nv_i = 0;nv_i < nv_items.nv_length;nv_i++){if (!nv_items[((nt_0=(nv_i),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))].nv_select){return(false)}};return(true)};function nv_getEstimateRange(nv_items,nv_appendItems){var nv_arr = [];var nv_min = 10000000;var nv_max = -10000000;var nv_group = [nv_items,nv_appendItems];for(var nv_i = 0;nv_i < nv_group.nv_length;nv_i++){for(var nv_j = 0;nv_j < nv_group[((nt_1=(nv_i),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))].nv_length;nv_j++){var nv_item = nv_group[((nt_2=(nv_i),null==nt_2?undefined:'number'=== typeof nt_2?nt_2:"nv_"+nt_2))][((nt_2=(nv_j),null==nt_2?undefined:'number'=== typeof nt_2?nt_2:"nv_"+nt_2))];if (nv_item.nv_select){nv_arr.nv_push(nv_item);nv_min = Math.nv_min(nv_min,nv_item.nv_cost);nv_max = Math.nv_max(nv_max,nv_item.nv_cost)}}};if (nv_arr.nv_length === 0){return([({nv_className:'title',nv_content:'请选择代驾服务商',})])};if (nv_arr.nv_length === 1){return([({nv_className:'text',nv_content:nv_arr[(0)].nv_isFixedPrice ? '一口价':'预估',}),({nv_className:'num',nv_content:nv_arr[(0)].nv_cost,}),({nv_className:'text',nv_content:'元',})])};if (nv_min === nv_max){return([({nv_className:'text',nv_content:'预估',}),({nv_className:'num',nv_content:nv_min,}),({nv_className:'text',nv_content:'元',})])};return([({nv_className:'text',nv_content:'预估',}),({nv_className:'num',nv_content:nv_min + '~' + nv_max,}),({nv_className:'text',nv_content:'元',})])};function nv_getSelectCount(nv_items,nv_appendItems){var nv_count = 0;var nv_group = [nv_items,nv_appendItems];for(var nv_i = 0;nv_i < nv_group.nv_length;nv_i++){for(var nv_j = 0;nv_j < nv_group[((nt_5=(nv_i),null==nt_5?undefined:'number'=== typeof nt_5?nt_5:"nv_"+nt_5))].nv_length;nv_j++){if (nv_group[((nt_6=(nv_i),null==nt_6?undefined:'number'=== typeof nt_6?nt_6:"nv_"+nt_6))][((nt_6=(nv_j),null==nt_6?undefined:'number'=== typeof nt_6?nt_6:"nv_"+nt_6))].nv_select){nv_count += 1}}};return(nv_count)};function nv_hasSelectItem(nv_items,nv_appendItems){var nv_arr = nv_appendItems.nv_length ? nv_appendItems:nv_items;for(var nv_i = 0;nv_i < nv_arr.nv_length;nv_i++){if (nv_arr[((nt_7=(nv_i),null==nt_7?undefined:'number'=== typeof nt_7?nt_7:"nv_"+nt_7))].nv_select){return(true)}};return(false)};function nv_getSubmitBtnText(nv_items,nv_appendItems){if (nv_appendItems.nv_length > 0){return('同时呼叫')};var nv_count = nv_getSelectCount(nv_items,[]);return(nv_count > 1 ? '同时呼叫':'立即呼叫')};nv_module.nv_exports = ({nv_isAllSelect:nv_isAllSelect,nv_getEstimateRange:nv_getEstimateRange,nv_getSelectCount:nv_getSelectCount,nv_hasSelectItem:nv_hasSelectItem,nv_getSubmitBtnText:nv_getSubmitBtnText,});return nv_module.nv_exports;}

f_['./modules/me/pages/orderdetail/aggredriving/components/trip-card/index.wxml']={};
f_['./modules/me/pages/orderdetail/aggredriving/components/trip-card/index.wxml']['util'] =f_['./modules/me/pages/orderdetail/aggredriving/components/trip-card/util.wxs'] || nv_require("p_./modules/me/pages/orderdetail/aggredriving/components/trip-card/util.wxs");
f_['./modules/me/pages/orderdetail/aggredriving/components/trip-card/index.wxml']['util']();

f_['./modules/me/pages/orderdetail/aggredriving/components/trip-card/util.wxs'] = nv_require("p_./modules/me/pages/orderdetail/aggredriving/components/trip-card/util.wxs");
function np_18(){var nv_module={nv_exports:{}};var nv_OrderState = nv_require('p_./modules/me/pages/orderdetail/aggredriving/common/order/const.wxs')().nv_OrderState;function nv_getTitleText(nv_orderInfo){var nv_map = ({});nv_map[((nt_0=(nv_OrderState.nv_accepted_301),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))] = '司机已接单，正在前往出发点…';nv_map[((nt_1=(nv_OrderState.nv_arrived_401),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))] = '司机已到达，请尽快前往车辆停放点';nv_map[((nt_2=(nv_OrderState.nv_startTrip_501),null==nt_2?undefined:'number'=== typeof nt_2?nt_2:"nv_"+nt_2))] = '请系好安全带，正在前往目的地...';nv_map[((nt_3=(nv_OrderState.nv_endTrip_601),null==nt_3?undefined:'number'=== typeof nt_3?nt_3:"nv_"+nt_3))] = '等待司机确认账单...';nv_map[((nt_4=(nv_OrderState.nv_driverReport_701),null==nt_4?undefined:'number'=== typeof nt_4?nt_4:"nv_"+nt_4))] = '';nv_map[((nt_5=(nv_OrderState.nv_cancellationNotPaid_905),null==nt_5?undefined:'number'=== typeof nt_5?nt_5:"nv_"+nt_5))] = '';nv_map[((nt_6=(nv_OrderState.nv_passengerCancelled_910),null==nt_6?undefined:'number'=== typeof nt_6?nt_6:"nv_"+nt_6))] = '订单已取消';nv_map[((nt_7=(nv_OrderState.nv_driverCancelled_920),null==nt_7?undefined:'number'=== typeof nt_7?nt_7:"nv_"+nt_7))] = '订单已取消';nv_map[((nt_8=(nv_OrderState.nv_serviceCancelled_930),null==nt_8?undefined:'number'=== typeof nt_8?nt_8:"nv_"+nt_8))] = '订单已取消';nv_map[((nt_9=(nv_OrderState.nv_dispatchFailed_950),null==nt_9?undefined:'number'=== typeof nt_9?nt_9:"nv_"+nt_9))] = '车辆代驾';nv_map[((nt_10=(nv_OrderState.nv_finished_999),null==nt_10?undefined:'number'=== typeof nt_10?nt_10:"nv_"+nt_10))] = '订单已完成';return(nv_map[((nt_11=(nv_orderInfo.nv_orderState),null==nt_11?undefined:'number'=== typeof nt_11?nt_11:"nv_"+nt_11))])};function nv_isShowAddress(nv_orderInfo){return([nv_OrderState.nv_passengerCancelled_910,nv_OrderState.nv_driverCancelled_920,nv_OrderState.nv_serviceCancelled_930,nv_OrderState.nv_dispatchFailed_950,nv_OrderState.nv_finished_999].nv_indexOf(nv_orderInfo.nv_orderState) !== -1)};function nv_isShowDriver(nv_orderInfo){return([nv_OrderState.nv_accepted_301,nv_OrderState.nv_arrived_401,nv_OrderState.nv_startTrip_501,nv_OrderState.nv_endTrip_601,nv_OrderState.nv_driverReport_701,nv_OrderState.nv_cancellationNotPaid_905,nv_OrderState.nv_finished_999].nv_indexOf(nv_orderInfo.nv_orderState) !== -1)};function nv_getCancelText(nv_orderInfo){var nv_orderState = nv_orderInfo.nv_orderState;var nv_cancelTime = ({nv_className:'desc',nv_text:'取消时间：' + nv_orderInfo.nv_cancelTimeFormat,});if (nv_orderState === nv_OrderState.nv_passengerCancelled_910){return([({nv_className:'text',nv_text:'您取消订单，无需支付取消费',}),nv_cancelTime])};if (nv_orderState === nv_OrderState.nv_driverCancelled_920 || nv_orderState === nv_OrderState.nv_serviceCancelled_930){return([({nv_className:'text',nv_text:'本次取消免费',}),nv_cancelTime])};if (nv_orderState === nv_OrderState.nv_dispatchFailed_950){return([({nv_className:'text',nv_text:'无司机接单，已自动取消',}),nv_cancelTime])};return(null)};function nv_isShowCancelMenu(nv_orderInfo){return([nv_OrderState.nv_accepted_301,nv_OrderState.nv_arrived_401].nv_indexOf(nv_orderInfo.nv_orderState) !== -1)};function nv_isShowDriverMenu(nv_orderInfo){return([nv_OrderState.nv_accepted_301,nv_OrderState.nv_arrived_401,nv_OrderState.nv_startTrip_501,nv_OrderState.nv_endTrip_601,nv_OrderState.nv_driverReport_701,nv_OrderState.nv_cancellationNotPaid_905,nv_OrderState.nv_finished_999].nv_indexOf(nv_orderInfo.nv_orderState) !== -1)};function nv_isShowPoliceMenu(nv_orderInfo){return([nv_OrderState.nv_accepted_301,nv_OrderState.nv_arrived_401,nv_OrderState.nv_startTrip_501,nv_OrderState.nv_endTrip_601,nv_OrderState.nv_driverReport_701,nv_OrderState.nv_cancellationNotPaid_905,nv_OrderState.nv_finished_999].nv_indexOf(nv_orderInfo.nv_orderState) !== -1)};function nv_isShowServiceMenu(nv_orderInfo){if (!nv_orderInfo.nv_spPhone){return(false)};return([nv_OrderState.nv_startTrip_501,nv_OrderState.nv_endTrip_601,nv_OrderState.nv_driverReport_701,nv_OrderState.nv_cancellationNotPaid_905,nv_OrderState.nv_passengerCancelled_910,nv_OrderState.nv_driverCancelled_920,nv_OrderState.nv_serviceCancelled_930,nv_OrderState.nv_finished_999].nv_indexOf(nv_orderInfo.nv_orderState) !== -1)};function nv_isShowPayAmount(nv_orderInfo){return([nv_OrderState.nv_driverReport_701,nv_OrderState.nv_cancellationNotPaid_905].nv_indexOf(nv_orderInfo.nv_orderState) !== -1)};function nv_isFinished(nv_orderInfo){return(nv_orderInfo.nv_orderState === nv_OrderState.nv_finished_999)};function nv_getScoreInfo(nv_orderDriverScore){var nv_textArr = ['非常不满意','不满意，比较差','一般，仍需改善','比较满意','超满意'];var nv_result = ({nv_text:nv_textArr[((nt_12=(nv_orderDriverScore - 1),null==nt_12?undefined:'number'=== typeof nt_12?nt_12:"nv_"+nt_12))],nv_starArr:[],});for(var nv_i = 0;nv_i < nv_orderDriverScore;nv_i++){nv_result.nv_starArr.nv_push('./images/star_selected.png')};for(var nv_j = nv_orderDriverScore;nv_j < nv_textArr.nv_length;nv_j++){nv_result.nv_starArr.nv_push('./images/star_unselect.png')};return(nv_result)};nv_module.nv_exports = ({nv_getTitleText:nv_getTitleText,nv_isShowAddress:nv_isShowAddress,nv_isShowDriver:nv_isShowDriver,nv_getCancelText:nv_getCancelText,nv_isShowCancelMenu:nv_isShowCancelMenu,nv_isShowDriverMenu:nv_isShowDriverMenu,nv_isShowPoliceMenu:nv_isShowPoliceMenu,nv_isShowServiceMenu:nv_isShowServiceMenu,nv_isShowPayAmount:nv_isShowPayAmount,nv_isFinished:nv_isFinished,nv_getScoreInfo:nv_getScoreInfo,});return nv_module.nv_exports;}

f_['./modules/me/pages/orderdetail/aggredriving/index.wxml']={};
f_['./modules/me/pages/orderdetail/aggredriving/index.wxml']['util'] =f_['./modules/me/pages/orderdetail/aggredriving/logic/util.wxs'] || nv_require("p_./modules/me/pages/orderdetail/aggredriving/logic/util.wxs");
f_['./modules/me/pages/orderdetail/aggredriving/index.wxml']['util']();

f_['./modules/me/pages/orderdetail/aggredriving/logic/util.wxs'] = nv_require("p_./modules/me/pages/orderdetail/aggredriving/logic/util.wxs");
function np_19(){var nv_module={nv_exports:{}};var nv_OrderState = nv_require('p_./modules/me/pages/orderdetail/aggredriving/common/order/const.wxs')().nv_OrderState;function nv_showJustCancelCard(nv_prevState,nv_orderState){if (nv_prevState === nv_OrderState.nv_unknown_0){return(false)};return([nv_OrderState.nv_passengerCancelled_910,nv_OrderState.nv_driverCancelled_920,nv_OrderState.nv_serviceCancelled_930,nv_OrderState.nv_dispatchFailed_950].nv_indexOf(nv_orderState) !== -1)};nv_module.nv_exports = ({nv_OrderState:nv_OrderState,nv_showJustCancelCard:nv_showJustCancelCard,});return nv_module.nv_exports;}

f_['./modules/me/pages/orderdetail/certtranslation/order.wxml']={};
f_['./modules/me/pages/orderdetail/certtranslation/order.wxml']['helper'] =nv_require("m_./modules/me/pages/orderdetail/certtranslation/order.wxml:helper");
function np_20(){var nv_module={nv_exports:{}};function nv_formatPrice(nv_price){if (!nv_price){return('0.00')};var nv_formated = nv_price / 100;return(nv_formated.nv_toFixed(2))};function nv_formatDate(nv_s){var nv_date = nv_getDate(nv_s * 1000);var nv_month = (nv_date.nv_getMonth() + 1) > 9 ? (nv_date.nv_getMonth() + 1):('0' + (nv_date.nv_getMonth() + 1));var nv_day = nv_date.nv_getDate() > 9 ? nv_date.nv_getDate():('0' + nv_date.nv_getDate());return(nv_month + '月' + nv_day + '日')};nv_module.nv_exports = ({nv_formatPrice:nv_formatPrice,nv_formatDate:nv_formatDate,});return nv_module.nv_exports;}

f_['./modules/me/pages/orderdetail/refuel/components/order/order.wxml']={};
f_['./modules/me/pages/orderdetail/refuel/components/order/order.wxml']['helper'] =nv_require("m_./modules/me/pages/orderdetail/refuel/components/order/order.wxml:helper");
function np_21(){var nv_module={nv_exports:{}};var nv_cdnRoot = 'https://static.img.tai.qq.com/mp';var nv_fmtStatusText = (function (nv_status,nv_consumptionType){var nv_text = ({'nv_3':'已支付','nv_5':'已完成','nv_6':'退款中','nv_7':'退款失败','nv_8':'已退款','nv_11':'已支付','nv_31':'已支付','nv_32':'退款中','nv_34':'已核销',})[((nt_0=(nv_status + ''),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))] || '';if (nv_text === '已支付' && (nv_consumptionType === 2 || nv_consumptionType === 3)){nv_text = '待核销'};return(nv_text)});var nv_fmtStatusTip = (function (nv_status){return(({'nv_6':'审核中，1-7个工作日将退款到支付方','nv_32':'审核中，1-7个工作日将退款到支付方','nv_7':'如有异议请联系供应商客服退款','nv_8':'请从支付方查看退款',})[((nt_1=(nv_status + ''),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))] || '')});var nv_fmtStatusImg = (function (nv_status,nv_consumptionType){switch(nv_status){case 5:;case 8:;case 34:return(nv_cdnRoot + '/refuel/images/order_status_normal.png');case 3:;case 11:;case 31:return(nv_consumptionType === 2 || nv_consumptionType === 3 ? '':nv_cdnRoot + '/refuel/images/order_status_normal.png');};return('')});var nv_getFuncAreaData = (function (nv_fuelConsumptionEntryVisible,nv_promotionInfo,nv_status,nv_consumptionType){var nv_data = [];var nv_isQrcodeMode = nv_consumptionType === 2 || nv_consumptionType === 3;var nv_orderStatusOK = (!nv_isQrcodeMode && [3,5,11,31].nv_indexOf(nv_status) > -1) || (nv_isQrcodeMode && [5,34].nv_indexOf(nv_status) > -1);if (nv_fuelConsumptionEntryVisible && nv_orderStatusOK){nv_data.nv_push(({nv_title:'油耗计算器',nv_hint:'已自动填入加油信息',nv_icon:nv_cdnRoot + '/refuel/images/fuel-meter.png',nv_event:'goToConsumption',}))};if (nv_promotionInfo.nv_show && nv_orderStatusOK){nv_promotionInfo.nv_event = 'clickMarketing';nv_data.nv_push(nv_promotionInfo)};return(({nv_data:nv_data,}))});var nv_showQrcode = (function (nv_consumptionType,nv_status){return((nv_consumptionType === 2 || nv_consumptionType === 3) && [3,11,31].nv_indexOf(nv_status) > -1)});var nv_strToFloat = (function (nv_str){return(nv_parseFloat(nv_str))});nv_module.nv_exports = ({nv_cdnRoot:nv_cdnRoot,nv_fmtStatusText:nv_fmtStatusText,nv_fmtStatusTip:nv_fmtStatusTip,nv_fmtStatusImg:nv_fmtStatusImg,nv_getFuncAreaData:nv_getFuncAreaData,nv_showQrcode:nv_showQrcode,nv_strToFloat:nv_strToFloat,});return nv_module.nv_exports;}

f_['./modules/me/pages/orderdetail/refuel/order.wxml']={};
f_['./modules/me/pages/orderdetail/refuel/order.wxml']['helper'] =nv_require("m_./modules/me/pages/orderdetail/refuel/order.wxml:helper");
function np_22(){var nv_module={nv_exports:{}};var nv_genPayCallBackExtraConfAttr = (function (nv_order,nv_isFirstLuckyDrawOrder){var nv_origin = (nv_order && nv_order.nv_oriFee || 0);return(({nv_origin:nv_origin,nv_firstOrder:nv_isFirstLuckyDrawOrder,nv_orderCount:1,}))});nv_module.nv_exports = ({nv_genPayCallBackExtraConfAttr:nv_genPayCallBackExtraConfAttr,});return nv_module.nv_exports;}

f_['./modules/me/pages/orders/orders.wxml']={};
f_['./modules/me/pages/orders/orders.wxml']['helper'] =nv_require("m_./modules/me/pages/orders/orders.wxml:helper");
function np_23(){var nv_module={nv_exports:{}};var nv_fmtOrderTypeTitle = (function (nv_orderTypeKey){if (nv_orderTypeKey === '全部')return('订单类型');;return(nv_orderTypeKey + '订单')});var nv_calOrderHeight = (function (nv_contents,nv_footVisible){var nv_visibleContentLines = nv_contents.nv_filter((function (nv_x){return(nv_x.nv_text)})).nv_length;return(130 + nv_visibleContentLines * 44 + (nv_footVisible ? 96:0))});nv_module.nv_exports = ({nv_fmtOrderTypeTitle:nv_fmtOrderTypeTitle,nv_calOrderHeight:nv_calOrderHeight,});return nv_module.nv_exports;}

var x=['./modules/me/pages/orderdetail/aggredriving/components/just-cancel-card/dispatch-failed.wxml','./modules/me/pages/orderdetail/aggredriving/components/just-cancel-card/driver-cancel.wxml','./modules/me/pages/orderdetail/aggredriving/components/just-cancel-card/user-cancel.wxml','./modules/me/pages/orderdetail/aggredriving/components/trip-card/address.wxml','./modules/me/pages/orderdetail/aggredriving/components/trip-card/cancel.wxml','./modules/me/pages/orderdetail/aggredriving/components/trip-card/footer.wxml','./modules/me/pages/orderdetail/aggredriving/components/trip-card/menus.wxml','./modules/me/pages/orderdetail/aggredriving/components/trip-card/payment.wxml','./modules/me/pages/orderdetail/aggredriving/components/trip-card/score.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'cmp-address-bar',['endAddress',1,'startAddress',1],[],e,s,gg)
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx8_2()
var fE=_v()
_(r,fE)
if(_oz(z,0,e,s,gg)){fE.wxVkey=1
}
fE.wxXCkey=1
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx8_3()
var hG=_v()
_(r,hG)
if(_oz(z,0,e,s,gg)){hG.wxVkey=1
var oH=_n('view')
_rz(z,oH,'class',1,e,s,gg)
var oJ=_mz(z,'cmp-address-bar',['endAddress',2,'startAddress',1],[],e,s,gg)
_(oH,oJ)
var cI=_v()
_(oH,cI)
if(_oz(z,4,e,s,gg)){cI.wxVkey=1
var lK=_mz(z,'cmp-driver-info',['driverInfo',5,'spLogo',1,'spName',2],[],e,s,gg)
_(cI,lK)
}
cI.wxXCkey=1
cI.wxXCkey=3
_(hG,oH)
}
hG.wxXCkey=1
hG.wxXCkey=3
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx8_4()
var tM=_v()
_(r,tM)
if(_oz(z,0,e,s,gg)){tM.wxVkey=1
var eN=_v()
_(tM,eN)
if(_oz(z,1,e,s,gg)){eN.wxVkey=1
}
eN.wxXCkey=1
}
tM.wxXCkey=1
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx8_5()
var oP=_v()
_(r,oP)
if(_oz(z,0,e,s,gg)){oP.wxVkey=1
}
oP.wxXCkey=1
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx8_6()
var oR=_n('view')
_rz(z,oR,'class',0,e,s,gg)
var fS=_v()
_(oR,fS)
if(_oz(z,1,e,s,gg)){fS.wxVkey=1
}
var cT=_v()
_(oR,cT)
if(_oz(z,2,e,s,gg)){cT.wxVkey=1
}
fS.wxXCkey=1
cT.wxXCkey=1
_(r,oR)
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx8_7()
var oV=_n('view')
_rz(z,oV,'class',0,e,s,gg)
var cW=_v()
_(oV,cW)
if(_oz(z,1,e,s,gg)){cW.wxVkey=1
}
var oX=_v()
_(oV,oX)
if(_oz(z,2,e,s,gg)){oX.wxVkey=1
}
var lY=_v()
_(oV,lY)
if(_oz(z,3,e,s,gg)){lY.wxVkey=1
}
var aZ=_v()
_(oV,aZ)
if(_oz(z,4,e,s,gg)){aZ.wxVkey=1
}
cW.wxXCkey=1
oX.wxXCkey=1
lY.wxXCkey=1
aZ.wxXCkey=1
_(r,oV)
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx8_8()
var e2=_v()
_(r,e2)
if(_oz(z,0,e,s,gg)){e2.wxVkey=1
}
e2.wxXCkey=1
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx8_9()
var o4=_v()
_(r,o4)
if(_oz(z,0,e,s,gg)){o4.wxVkey=1
}
o4.wxXCkey=1
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/just-cancel-card/dispatch-failed.wxml'] = [$gwx8, './modules/me/pages/orderdetail/aggredriving/components/just-cancel-card/dispatch-failed.wxml'];else __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/just-cancel-card/dispatch-failed.wxml'] = $gwx8( './modules/me/pages/orderdetail/aggredriving/components/just-cancel-card/dispatch-failed.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/just-cancel-card/driver-cancel.wxml'] = [$gwx8, './modules/me/pages/orderdetail/aggredriving/components/just-cancel-card/driver-cancel.wxml'];else __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/just-cancel-card/driver-cancel.wxml'] = $gwx8( './modules/me/pages/orderdetail/aggredriving/components/just-cancel-card/driver-cancel.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/just-cancel-card/user-cancel.wxml'] = [$gwx8, './modules/me/pages/orderdetail/aggredriving/components/just-cancel-card/user-cancel.wxml'];else __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/just-cancel-card/user-cancel.wxml'] = $gwx8( './modules/me/pages/orderdetail/aggredriving/components/just-cancel-card/user-cancel.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/trip-card/address.wxml'] = [$gwx8, './modules/me/pages/orderdetail/aggredriving/components/trip-card/address.wxml'];else __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/trip-card/address.wxml'] = $gwx8( './modules/me/pages/orderdetail/aggredriving/components/trip-card/address.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/trip-card/cancel.wxml'] = [$gwx8, './modules/me/pages/orderdetail/aggredriving/components/trip-card/cancel.wxml'];else __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/trip-card/cancel.wxml'] = $gwx8( './modules/me/pages/orderdetail/aggredriving/components/trip-card/cancel.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/trip-card/footer.wxml'] = [$gwx8, './modules/me/pages/orderdetail/aggredriving/components/trip-card/footer.wxml'];else __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/trip-card/footer.wxml'] = $gwx8( './modules/me/pages/orderdetail/aggredriving/components/trip-card/footer.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/trip-card/menus.wxml'] = [$gwx8, './modules/me/pages/orderdetail/aggredriving/components/trip-card/menus.wxml'];else __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/trip-card/menus.wxml'] = $gwx8( './modules/me/pages/orderdetail/aggredriving/components/trip-card/menus.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/trip-card/payment.wxml'] = [$gwx8, './modules/me/pages/orderdetail/aggredriving/components/trip-card/payment.wxml'];else __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/trip-card/payment.wxml'] = $gwx8( './modules/me/pages/orderdetail/aggredriving/components/trip-card/payment.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/trip-card/score.wxml'] = [$gwx8, './modules/me/pages/orderdetail/aggredriving/components/trip-card/score.wxml'];else __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/trip-card/score.wxml'] = $gwx8( './modules/me/pages/orderdetail/aggredriving/components/trip-card/score.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/common/AddressUtils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t,e=require("../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../@babel/runtime/helpers/slicedToArray"),a=(t=require("../../../@babel/runtime/regenerator"))&&t.__esModule?t:{default:t},n=require("../../../@babel/runtime/helpers/asyncToGenerator");var o,s=getApp({allowDefault:!0}).tms,c=s.createRequest(),i=s.getLocationManager(),u=s.getRealtimeLogManager(),d=s.getReporter().report,l={getUserId:(o=n(a.default.mark((function t(){var e,r;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,s.getLoginInfo();case 2:return e=t.sent,r=e.userId,t.abrupt("return",r);case 5:case"end":return t.stop()}}),t)}))),function(){return o.apply(this,arguments)})},f={fetchSetting:function(){return n(a.default.mark((function t(){var e,r,n;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,l.getUserId();case 3:return e=t.sent,t.next=6,c.get("commute/setting",{userId:e});case 6:return r=t.sent,n=r.resData,t.abrupt("return",n||{});case 11:return t.prev=11,t.t0=t.catch(0),u.error("常用地址fetchSetting:",t.t0),t.abrupt("return",{});case 15:case"end":return t.stop()}}),t,null,[[0,11]])})))()},updateLocation:function(t,e){var r=t.address,a=t.latitude,n=t.longitude,o=t.name,s=JSON.stringify({address:r,latitude:a,longitude:n,name:o});if(a&&!(["home","company"].indexOf(e)<0)){var c="".concat(a,",").concat(n),i=this.data.setting;i["".concat(e,"Name")]=o,i["".concat(e,"Coor")]=c,i["".concat(e,"Ext")]=s,this.setData({setting:i}),this.saveSetting(),d({26:"V",27:"V011",33:e,34:i["".concat(e,"Ext")],35:s,40:"address"})}},chooseLocation:function(t){var e=this,a=t.currentTarget.dataset;if(null!==this.data.setting){var n=a.type,o=this.data.setting["".concat(n,"Coor")],s={complete:function(t){t.latitude&&e.updateLocation(t,n)},fail:function(){i.getLocation(!0)}};if(""!==o&&void 0!==o){var c=o.split(","),u=r(c,2),d=u[0],l=u[1];s.latitude=d,s.longitude=l}wx.chooseLocation(s)}},removeLocation:function(t){var e=this,r=t.currentTarget.dataset.type,a="确定删除".concat({home:"家",company:"公司"}[r],"的地址吗？");wx.showModal({title:"提示",content:a,complete:function(t){if(t.confirm&&!(["home","company"].indexOf(r)<0)){var a=e.data.setting;a["".concat(r,"Name")]="",a["".concat(r,"Coor")]="",a["".concat(r,"Ext")]="",e.setData({setting:a}),e.saveSetting(),d({26:"V",27:"V011",33:r,34:a["".concat(r,"Ext")],35:"-",40:"address"})}}})},saveSetting:function(){var t=this;return n(a.default.mark((function r(){var n,o,s,i,d,f;return a.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return n=t.data.setting,((o=n.travelMode)<=0||void 0===o)&&(n.travelMode=1),wx.showLoading({title:"保存中..."}),r.prev=4,r.next=7,l.getUserId();case 7:return s=r.sent,r.next=10,c.post("commute/setting",e({userId:s},n));case 10:if(i=r.sent,d=i.errCode,f=i.errMsg,0===d){r.next=15;break}throw f;case 15:wx.showToast({title:"保存成功"}),r.next=22;break;case 18:r.prev=18,r.t0=r.catch(4),u.error("早晚报saveSetting:",r.t0),wx.showToast({title:"保存失败",icon:"none"});case 22:case"end":return r.stop()}}),r,null,[[4,18]])})))()}};exports.default=f;
},{isPage:false,isComponent:false,currentFile:'modules/me/common/AddressUtils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/common/NumUtils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=getApp({allowDefault:!0});function e(e){var n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:2,r=arguments.length>2&&void 0!==arguments[2]&&arguments[2];return t.tms.roundStr(e,n,r)}var n={centToYuan:function(t,n,r){return e(parseInt(String(t),10)/100,n,r)},isTruthy:function(t){return!!t&&("string"==typeof t?-1===["0","false","null","undefined","NaN"].indexOf(t):!!t)},round:function(t){var n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0;return parseFloat(e(t,n,!1))},roundStr:e};exports.default=n;
},{isPage:false,isComponent:false,currentFile:'modules/me/common/NumUtils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/common/PlatformUtils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var n,e;function i(){if(!n){var e=wx.getAccountInfoSync().miniProgram.appId;n=e}return n}Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0,require("../../../@babel/runtime/helpers/Arrayincludes");var r={getAppId:i,isIPX:function(){var n=wx.getSystemInfoSync();return!n||!n.model||-1!==n.model.search("iPhone X")||/unknown.*iphone/.test(n.model)},isMycar:function(){var n=i();return"wxbd56b62a13d242d2"===n||"wx735359beafd78b9f"===n},isMycarDemo:function(){return"wx735359beafd78b9f"===i()},getPluginEnvInfo:function(){var n;null!==(n=e)&&void 0!==n||(e=wx.getAccountInfoSync());var i=e,r=i.miniProgram,t=i.plugin;return{hostAppId:null==r?void 0:r.appId,pluginAppId:null==t?void 0:t.appId,isPluginEnv:!(null==t||!t.appId)}},openEmbeddedSinanMp:function(n){var e=n.split("/")[2];["violation","wash","etc","movecar","refuel","aggredriving","violationticket","refuelcard","limit","certtranslation","inspection","maintain","refuelconsumption"].includes(e)&&wx.openEmbeddedMiniProgram?wx.openEmbeddedMiniProgram({appId:"wx65cc950f42e8fff1",path:n}):wx.navigateTo({url:n})}};exports.default=r;
},{isPage:false,isComponent:false,currentFile:'modules/me/common/PlatformUtils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/common/Report.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=getApp({allowDefault:!0}).tms.getReporter().report,r={T200:{27:"T200"},T201:{27:"T201"},T300:{27:"T300"},T301:{27:"T301"}};exports.default=function(){var o=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",l=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(o&&r[o]){var a={26:"T"};t(e(e(e({},a),r[o]),l))}};
},{isPage:false,isComponent:false,currentFile:'modules/me/common/Report.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/common/StringUtils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=getApp({allowDefault:!0}).tms;var t={formatPlate:function(t){return t&&"undefined"!==t?e.formatPlate(t):""},formatRefuelCardNo:function(e){var t=String(e);if(0===t.length)return"";var r=0,a="";return"*"===t[0]&&(a="*",r=1),a+t.substring(r).replace(/(\d{4})(?=\d)/g,"$1 ")}};exports.default=t;
},{isPage:false,isComponent:false,currentFile:'modules/me/common/StringUtils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/common/TimeUtils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e,t=(e=require("./NumUtils"))&&e.__esModule?e:{default:e};var r={dateToString:function(e){var r=arguments.length>1&&void 0!==arguments[1]&&arguments[1],n=arguments.length>2&&void 0!==arguments[2]&&arguments[2],a=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"-",i=e instanceof Date?e:new Date(parseInt(e,10)),o=i.getTime();if(isNaN(o)||o<=0)return"";var u=i.getFullYear(),c=i.getMonth()+1,d=i.getDate(),l=i.toTimeString().slice(0,8),s="".concat(u).concat(a).concat(c).concat(a).concat(d);return t.default.isTruthy(r)?(s="".concat(s," ").concat(l).replace(/\b\d\b/g,"0$&"),t.default.isTruthy(n)||(s=s.slice(0,-3)),s):s.replace(/\b\d\b/g,"0$&")},formatTimePeriod:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"s",r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"y",n={y:"year",M:"month",d:"day",h:"hour",m:"minute",s:"second"};return getApp().tms.formatTimeDuration(e,n[r],n[t])},formatTimeStr:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:".",n=arguments.length>2&&void 0!==arguments[2]&&arguments[2];if("string"!=typeof e||""===e)return"";var a=e.replace(/-/g,r).replace(/：/g,":");if(!t.default.isTruthy(n)&&/[^:]*:[^:]*:/.test(a)){var i=a.indexOf(":"),o=a.indexOf(":",i+1);o>-1&&(a=a.substring(0,o))}return a}};exports.default=r;
},{isPage:false,isComponent:false,currentFile:'modules/me/common/TimeUtils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/copy-thirdparty/libs/coordtransform.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,n=require("../../../../@babel/runtime/helpers/typeof");t=function(){var t=52.35987755982988,n=3.141592653589793,a=6378245,r=.006693421622965943,e=function(t,a){var r=2*(t=+t)-100+3*(a=+a)+.2*a*a+.1*t*a+.2*Math.sqrt(Math.abs(t));return r+=2*(20*Math.sin(6*t*n)+20*Math.sin(2*t*n))/3,r+=2*(20*Math.sin(a*n)+40*Math.sin(a/3*n))/3,r+=2*(160*Math.sin(a/12*n)+320*Math.sin(a*n/30))/3},s=function(t,a){var r=300+(t=+t)+2*(a=+a)+.1*t*t+.1*t*a+.1*Math.sqrt(Math.abs(t));return r+=2*(20*Math.sin(6*t*n)+20*Math.sin(2*t*n))/3,r+=2*(20*Math.sin(t*n)+40*Math.sin(t/3*n))/3,r+=2*(150*Math.sin(t/12*n)+300*Math.sin(t/30*n))/3},i=function(t,n){return n=+n,!((t=+t)>73.66&&t<135.05&&n>3.86&&n<53.55)};return{bd09togcj02:function(n,a){var r=(n=+n)-.0065,e=(a=+a)-.006,s=Math.sqrt(r*r+e*e)-2e-5*Math.sin(e*t),i=Math.atan2(e,r)-3e-6*Math.cos(r*t);return[s*Math.cos(i),s*Math.sin(i)]},gcj02tobd09:function(n,a){a=+a,n=+n;var r=Math.sqrt(n*n+a*a)+2e-5*Math.sin(a*t),e=Math.atan2(a,n)+3e-6*Math.cos(n*t);return[r*Math.cos(e)+.0065,r*Math.sin(e)+.006]},wgs84togcj02:function(t,h){if(i(t=+t,h=+h))return[t,h];var M=e(t-105,h-35),o=s(t-105,h-35),u=h/180*n,c=Math.sin(u);c=1-r*c*c;var f=Math.sqrt(c);return M=180*M/(a*(1-r)/(c*f)*n),[t+(o=180*o/(a/f*Math.cos(u)*n)),h+M]},gcj02towgs84:function(t,h){if(i(t=+t,h=+h))return[t,h];var M=e(t-105,h-35),o=s(t-105,h-35),u=h/180*n,c=Math.sin(u);c=1-r*c*c;var f=Math.sqrt(c);return M=180*M/(a*(1-r)/(c*f)*n),[2*t-(t+(o=180*o/(a/f*Math.cos(u)*n))),2*h-(h+M)]}}},"function"==typeof define&&define.amd?define([],t):"object"===("undefined"==typeof module?"undefined":n(module))&&module.exports?module.exports=t():(void 0).coordtransform=t();
},{isPage:false,isComponent:false,currentFile:'modules/me/copy-thirdparty/libs/coordtransform.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/copy-thirdparty/libs/lodash.clonedeep.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/typeof"),e="[object Arguments]",r="[object Function]",n="[object GeneratorFunction]",o="[object Map]",c="[object Set]",a=/\w*$/,u=/^\[object .+?Constructor\]$/,i=/^(?:0|[1-9]\d*)$/,f={};f[e]=f["[object Array]"]=f["[object ArrayBuffer]"]=f["[object DataView]"]=f["[object Boolean]"]=f["[object Date]"]=f["[object Float32Array]"]=f["[object Float64Array]"]=f["[object Int8Array]"]=f["[object Int16Array]"]=f["[object Int32Array]"]=f[o]=f["[object Number]"]=f["[object Object]"]=f["[object RegExp]"]=f[c]=f["[object String]"]=f["[object Symbol]"]=f["[object Uint8Array]"]=f["[object Uint8ClampedArray]"]=f["[object Uint16Array]"]=f["[object Uint32Array]"]=!0,f["[object Error]"]=f[r]=f["[object WeakMap]"]=!1;var s="object"===("undefined"==typeof global?"undefined":t(global))&&global&&global.Object===Object&&global,l="object"===("undefined"==typeof self?"undefined":t(self))&&self&&self.Object===Object&&self,b=s||l||Function("return this")(),p="object"===("undefined"==typeof exports?"undefined":t(exports))&&exports&&!exports.nodeType&&exports,_=p&&"object"===("undefined"==typeof module?"undefined":t(module))&&module&&!module.nodeType&&module,y=_&&_.exports===p;function h(t,e){return t.set(e[0],e[1]),t}function d(t,e){return t.add(e),t}function j(t,e,r,n){var o=-1,c=t?t.length:0;for(n&&c&&(r=t[++o]);++o<c;)r=e(r,t[o],o,t);return r}function v(t){var e=!1;if(null!=t&&"function"!=typeof t.toString)try{e=!!"".concat(t)}catch(t){}return e}function g(t){var e=-1,r=Array(t.size);return t.forEach((function(t,n){r[++e]=[n,t]})),r}function w(t,e){return function(r){return t(e(r))}}function A(t){var e=-1,r=Array(t.size);return t.forEach((function(t){r[++e]=t})),r}var m,O=Array.prototype,x=Function.prototype,S=Object.prototype,I=b["__core-js_shared__"],U=(m=/[^.]+$/.exec(I&&I.keys&&I.keys.IE_PROTO||""))?"Symbol(src)_1.".concat(m):"",E=x.toString,F=S.hasOwnProperty,P=S.toString,$=RegExp("^".concat(E.call(F).replace(/[\\^$.*+?()[\]{}|]/g,"\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,"$1.*?"),"$")),k=y?b.Buffer:void 0,B=b.Symbol,D=b.Uint8Array,M=w(Object.getPrototypeOf,Object),V=Object.create,R=S.propertyIsEnumerable,W=O.splice,C=Object.getOwnPropertySymbols,T=k?k.isBuffer:void 0,z=w(Object.keys,Object),L=_t(b,"DataView"),N=_t(b,"Map"),q=_t(b,"Promise"),G=_t(b,"Set"),H=_t(b,"WeakMap"),J=_t(Object,"create"),K=vt(L),Q=vt(N),X=vt(q),Y=vt(G),Z=vt(H),tt=B?B.prototype:void 0,et=tt?tt.valueOf:void 0;function rt(t){var e=-1,r=t?t.length:0;for(this.clear();++e<r;){var n=t[e];this.set(n[0],n[1])}}function nt(t){var e=-1,r=t?t.length:0;for(this.clear();++e<r;){var n=t[e];this.set(n[0],n[1])}}function ot(t){var e=-1,r=t?t.length:0;for(this.clear();++e<r;){var n=t[e];this.set(n[0],n[1])}}function ct(t){this.__data__=new nt(t)}function at(r,n){var o=wt(r)||function(r){return function(e){return function(e){return!!e&&"object"===t(e)}(e)&&At(e)}(r)&&F.call(r,"callee")&&(!R.call(r,"callee")||P.call(r)==e)}(r)?function(t,e){for(var r=-1,n=Array(t);++r<t;)n[r]=e(r);return n}(r.length,String):[],c=o.length,a=!!c;for(var u in r)!n&&!F.call(r,u)||a&&("length"==u||dt(u,c))||o.push(u);return o}function ut(t,e,r){var n=t[e];F.call(t,e)&&gt(n,r)&&(void 0!==r||e in t)||(t[e]=r)}function it(t,e){for(var r=t.length;r--;)if(gt(t[r][0],e))return r;return-1}function ft(t,u,i,s,l,b,p){var _;if(s&&(_=b?s(t,l,b,p):s(t)),void 0!==_)return _;if(!xt(t))return t;var y=wt(t);if(y){if(_=function(t){var e=t.length,r=t.constructor(e);e&&"string"==typeof t[0]&&F.call(t,"index")&&(r.index=t.index,r.input=t.input);return r}(t),!u)return function(t,e){var r=-1,n=t.length;e||(e=Array(n));for(;++r<n;)e[r]=t[r];return e}(t,_)}else{var w=ht(t),m=w==r||w==n;if(mt(t))return function(t,e){if(e)return t.slice();var r=new t.constructor(t.length);return t.copy(r),r}(t,u);if("[object Object]"==w||w==e||m&&!b){if(v(t))return b?t:{};if(_=function(t){return"function"!=typeof t.constructor||jt(t)?{}:(e=M(t),xt(e)?V(e):{});var e}(m?{}:t),!u)return function(t,e){return bt(t,yt(t),e)}(t,function(t,e){return t&&bt(e,St(e),t)}(_,t))}else{if(!f[w])return b?t:{};_=function(t,e,r,n){var u=t.constructor;switch(e){case"[object ArrayBuffer]":return lt(t);case"[object Boolean]":case"[object Date]":return new u(+t);case"[object DataView]":return function(t,e){var r=e?lt(t.buffer):t.buffer;return new t.constructor(r,t.byteOffset,t.byteLength)}(t,n);case"[object Float32Array]":case"[object Float64Array]":case"[object Int8Array]":case"[object Int16Array]":case"[object Int32Array]":case"[object Uint8Array]":case"[object Uint8ClampedArray]":case"[object Uint16Array]":case"[object Uint32Array]":return function(t,e){var r=e?lt(t.buffer):t.buffer;return new t.constructor(r,t.byteOffset,t.length)}(t,n);case o:return function(t,e,r){return j(e?r(g(t),!0):g(t),h,new t.constructor)}(t,n,r);case"[object Number]":case"[object String]":return new u(t);case"[object RegExp]":return function(t){var e=new t.constructor(t.source,a.exec(t));return e.lastIndex=t.lastIndex,e}(t);case c:return function(t,e,r){return j(e?r(A(t),!0):A(t),d,new t.constructor)}(t,n,r);case"[object Symbol]":return i=t,et?Object(et.call(i)):{}}var i}(t,w,ft,u)}}p||(p=new ct);var O=p.get(t);if(O)return O;if(p.set(t,_),!y)var x=i?function(t){return function(t,e,r){var n=e(t);return wt(t)?n:function(t,e){for(var r=-1,n=e.length,o=t.length;++r<n;)t[o+r]=e[r];return t}(n,r(t))}(t,St,yt)}(t):St(t);return function(t,e){for(var r=-1,n=t?t.length:0;++r<n&&!1!==e(t[r],r,t););}(x||t,(function(e,r){x&&(e=t[r=e]),ut(_,r,ft(e,u,i,s,r,t,p))})),_}function st(t){return!(!xt(t)||(e=t,U&&U in e))&&(Ot(t)||v(t)?$:u).test(vt(t));var e}function lt(t){var e=new t.constructor(t.byteLength);return new D(e).set(new D(t)),e}function bt(t,e,r,n){r||(r={});for(var o=-1,c=e.length;++o<c;){var a=e[o],u=n?n(r[a],t[a],a,r,t):void 0;ut(r,a,void 0===u?t[a]:u)}return r}function pt(e,r){var n,o,c=e.__data__;return("string"==(o=t(n=r))||"number"==o||"symbol"==o||"boolean"==o?"__proto__"!==n:null===n)?c["string"==typeof r?"string":"hash"]:c.map}function _t(t,e){var r=function(t,e){return null==t?void 0:t[e]}(t,e);return st(r)?r:void 0}rt.prototype.clear=function(){this.__data__=J?J(null):{}},rt.prototype.delete=function(t){return this.has(t)&&delete this.__data__[t]},rt.prototype.get=function(t){var e=this.__data__;if(J){var r=e[t];return"__lodash_hash_undefined__"===r?void 0:r}return F.call(e,t)?e[t]:void 0},rt.prototype.has=function(t){var e=this.__data__;return J?void 0!==e[t]:F.call(e,t)},rt.prototype.set=function(t,e){return this.__data__[t]=J&&void 0===e?"__lodash_hash_undefined__":e,this},nt.prototype.clear=function(){this.__data__=[]},nt.prototype.delete=function(t){var e=this.__data__,r=it(e,t);return!(r<0)&&(r==e.length-1?e.pop():W.call(e,r,1),!0)},nt.prototype.get=function(t){var e=this.__data__,r=it(e,t);return r<0?void 0:e[r][1]},nt.prototype.has=function(t){return it(this.__data__,t)>-1},nt.prototype.set=function(t,e){var r=this.__data__,n=it(r,t);return n<0?r.push([t,e]):r[n][1]=e,this},ot.prototype.clear=function(){this.__data__={hash:new rt,map:new(N||nt),string:new rt}},ot.prototype.delete=function(t){return pt(this,t).delete(t)},ot.prototype.get=function(t){return pt(this,t).get(t)},ot.prototype.has=function(t){return pt(this,t).has(t)},ot.prototype.set=function(t,e){return pt(this,t).set(t,e),this},ct.prototype.clear=function(){this.__data__=new nt},ct.prototype.delete=function(t){return this.__data__.delete(t)},ct.prototype.get=function(t){return this.__data__.get(t)},ct.prototype.has=function(t){return this.__data__.has(t)},ct.prototype.set=function(t,e){var r=this.__data__;if(r instanceof nt){var n=r.__data__;if(!N||n.length<199)return n.push([t,e]),this;r=this.__data__=new ot(n)}return r.set(t,e),this};var yt=C?w(C,Object):function(){return[]},ht=function(t){return P.call(t)};function dt(t,e){return!!(e=null==e?9007199254740991:e)&&("number"==typeof t||i.test(t))&&t>-1&&t%1==0&&t<e}function jt(t){var e=t&&t.constructor;return t===("function"==typeof e&&e.prototype||S)}function vt(t){if(null!=t){try{return E.call(t)}catch(t){}try{return"".concat(t)}catch(t){}}return""}function gt(t,e){return t===e||t!=t&&e!=e}(L&&"[object DataView]"!=ht(new L(new ArrayBuffer(1)))||N&&ht(new N)!=o||q&&"[object Promise]"!=ht(q.resolve())||G&&ht(new G)!=c||H&&"[object WeakMap]"!=ht(new H))&&(ht=function(t){var e=P.call(t),r="[object Object]"==e?t.constructor:void 0,n=r?vt(r):void 0;if(n)switch(n){case K:return"[object DataView]";case Q:return o;case X:return"[object Promise]";case Y:return c;case Z:return"[object WeakMap]"}return e});var wt=Array.isArray;function At(t){return null!=t&&function(t){return"number"==typeof t&&t>-1&&t%1==0&&t<=9007199254740991}(t.length)&&!Ot(t)}var mt=T||function(){return!1};function Ot(t){var e=xt(t)?P.call(t):"";return e==r||e==n}function xt(e){var r=t(e);return!!e&&("object"==r||"function"==r)}function St(t){return At(t)?at(t):function(t){if(!jt(t))return z(t);var e=[];for(var r in Object(t))F.call(t,r)&&"constructor"!=r&&e.push(r);return e}(t)}module.exports=function(t){return ft(t,!0,!0)};
},{isPage:false,isComponent:false,currentFile:'modules/me/copy-thirdparty/libs/lodash.clonedeep.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/copy-thirdparty/libs/qqmap-wx-jssdk.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.Utils=void 0;var t,e,i,s,o,r,n,a,l=require("../../../../@babel/runtime/helpers/objectSpread2"),d=require("../../../../@babel/runtime/helpers/objectWithoutProperties"),c=require("../../../../@babel/runtime/helpers/classCallCheck"),u=require("../../../../@babel/runtime/helpers/createClass"),g=["success","fail","complete"],h=310,f="请求参数信息有误",m=600,p="系统错误",y=1e3,v=200,_="driving",b="transit",k=exports.Utils={safeAdd:function(t,e){var i=(65535&t)+(65535&e);return(t>>16)+(e>>16)+(i>>16)<<16|65535&i},bitRotateLeft:function(t,e){return t<<e|t>>>32-e},md5cmn:function(t,e,i,s,o,r){return this.safeAdd(this.bitRotateLeft(this.safeAdd(this.safeAdd(e,t),this.safeAdd(s,r)),o),i)},md5ff:function(t,e,i,s,o,r,n){return this.md5cmn(e&i|~e&s,t,e,o,r,n)},md5gg:function(t,e,i,s,o,r,n){return this.md5cmn(e&s|i&~s,t,e,o,r,n)},md5hh:function(t,e,i,s,o,r,n){return this.md5cmn(e^i^s,t,e,o,r,n)},md5ii:function(t,e,i,s,o,r,n){return this.md5cmn(i^(e|~s),t,e,o,r,n)},binlMD5:function(t,e){var i,s,o,r,n;t[e>>5]|=128<<e%32,t[14+(e+64>>>9<<4)]=e;var a=1732584193,l=-271733879,d=-1732584194,c=271733878;for(i=0;i<t.length;i+=16)s=a,o=l,r=d,n=c,a=this.md5ff(a,l,d,c,t[i],7,-680876936),c=this.md5ff(c,a,l,d,t[i+1],12,-389564586),d=this.md5ff(d,c,a,l,t[i+2],17,606105819),l=this.md5ff(l,d,c,a,t[i+3],22,-1044525330),a=this.md5ff(a,l,d,c,t[i+4],7,-176418897),c=this.md5ff(c,a,l,d,t[i+5],12,1200080426),d=this.md5ff(d,c,a,l,t[i+6],17,-1473231341),l=this.md5ff(l,d,c,a,t[i+7],22,-45705983),a=this.md5ff(a,l,d,c,t[i+8],7,1770035416),c=this.md5ff(c,a,l,d,t[i+9],12,-1958414417),d=this.md5ff(d,c,a,l,t[i+10],17,-42063),l=this.md5ff(l,d,c,a,t[i+11],22,-1990404162),a=this.md5ff(a,l,d,c,t[i+12],7,1804603682),c=this.md5ff(c,a,l,d,t[i+13],12,-40341101),d=this.md5ff(d,c,a,l,t[i+14],17,-1502002290),l=this.md5ff(l,d,c,a,t[i+15],22,1236535329),a=this.md5gg(a,l,d,c,t[i+1],5,-165796510),c=this.md5gg(c,a,l,d,t[i+6],9,-1069501632),d=this.md5gg(d,c,a,l,t[i+11],14,643717713),l=this.md5gg(l,d,c,a,t[i],20,-373897302),a=this.md5gg(a,l,d,c,t[i+5],5,-701558691),c=this.md5gg(c,a,l,d,t[i+10],9,38016083),d=this.md5gg(d,c,a,l,t[i+15],14,-660478335),l=this.md5gg(l,d,c,a,t[i+4],20,-405537848),a=this.md5gg(a,l,d,c,t[i+9],5,568446438),c=this.md5gg(c,a,l,d,t[i+14],9,-1019803690),d=this.md5gg(d,c,a,l,t[i+3],14,-187363961),l=this.md5gg(l,d,c,a,t[i+8],20,1163531501),a=this.md5gg(a,l,d,c,t[i+13],5,-1444681467),c=this.md5gg(c,a,l,d,t[i+2],9,-51403784),d=this.md5gg(d,c,a,l,t[i+7],14,1735328473),l=this.md5gg(l,d,c,a,t[i+12],20,-1926607734),a=this.md5hh(a,l,d,c,t[i+5],4,-378558),c=this.md5hh(c,a,l,d,t[i+8],11,-2022574463),d=this.md5hh(d,c,a,l,t[i+11],16,1839030562),l=this.md5hh(l,d,c,a,t[i+14],23,-35309556),a=this.md5hh(a,l,d,c,t[i+1],4,-1530992060),c=this.md5hh(c,a,l,d,t[i+4],11,1272893353),d=this.md5hh(d,c,a,l,t[i+7],16,-155497632),l=this.md5hh(l,d,c,a,t[i+10],23,-1094730640),a=this.md5hh(a,l,d,c,t[i+13],4,681279174),c=this.md5hh(c,a,l,d,t[i],11,-358537222),d=this.md5hh(d,c,a,l,t[i+3],16,-722521979),l=this.md5hh(l,d,c,a,t[i+6],23,76029189),a=this.md5hh(a,l,d,c,t[i+9],4,-640364487),c=this.md5hh(c,a,l,d,t[i+12],11,-421815835),d=this.md5hh(d,c,a,l,t[i+15],16,530742520),l=this.md5hh(l,d,c,a,t[i+2],23,-995338651),a=this.md5ii(a,l,d,c,t[i],6,-198630844),c=this.md5ii(c,a,l,d,t[i+7],10,1126891415),d=this.md5ii(d,c,a,l,t[i+14],15,-1416354905),l=this.md5ii(l,d,c,a,t[i+5],21,-57434055),a=this.md5ii(a,l,d,c,t[i+12],6,1700485571),c=this.md5ii(c,a,l,d,t[i+3],10,-1894986606),d=this.md5ii(d,c,a,l,t[i+10],15,-1051523),l=this.md5ii(l,d,c,a,t[i+1],21,-2054922799),a=this.md5ii(a,l,d,c,t[i+8],6,1873313359),c=this.md5ii(c,a,l,d,t[i+15],10,-30611744),d=this.md5ii(d,c,a,l,t[i+6],15,-1560198380),l=this.md5ii(l,d,c,a,t[i+13],21,1309151649),a=this.md5ii(a,l,d,c,t[i+4],6,-145523070),c=this.md5ii(c,a,l,d,t[i+11],10,-1120210379),d=this.md5ii(d,c,a,l,t[i+2],15,718787259),l=this.md5ii(l,d,c,a,t[i+9],21,-343485551),a=this.safeAdd(a,s),l=this.safeAdd(l,o),d=this.safeAdd(d,r),c=this.safeAdd(c,n);return[a,l,d,c]},binl2rstr:function(t){var e,i="",s=32*t.length;for(e=0;e<s;e+=8)i+=String.fromCharCode(t[e>>5]>>>e%32&255);return i},rstr2binl:function(t){var e,i=[];for(i[(t.length>>2)-1]=void 0,e=0;e<i.length;e+=1)i[e]=0;var s=8*t.length;for(e=0;e<s;e+=8)i[e>>5]|=(255&t.charCodeAt(e/8))<<e%32;return i},rstrMD5:function(t){return this.binl2rstr(this.binlMD5(this.rstr2binl(t),8*t.length))},rstrHMACMD5:function(t,e){var i,s,o=this.rstr2binl(t),r=[],n=[];for(r[15]=n[15]=void 0,o.length>16&&(o=this.binlMD5(o,8*t.length)),i=0;i<16;i+=1)r[i]=909522486^o[i],n[i]=1549556828^o[i];return s=this.binlMD5(r.concat(this.rstr2binl(e)),512+8*e.length),this.binl2rstr(this.binlMD5(n.concat(s),640))},rstr2hex:function(t){var e,i,s="";for(i=0;i<t.length;i+=1)e=t.charCodeAt(i),s+="0123456789abcdef".charAt(e>>>4&15)+"0123456789abcdef".charAt(15&e);return s},str2rstrUTF8:function(t){return unescape(encodeURIComponent(t))},rawMD5:function(t){return this.rstrMD5(this.str2rstrUTF8(t))},hexMD5:function(t){return this.rstr2hex(this.rawMD5(t))},rawHMACMD5:function(t,e){return this.rstrHMACMD5(this.str2rstrUTF8(t),str2rstrUTF8(e))},hexHMACMD5:function(t,e){return this.rstr2hex(this.rawHMACMD5(t,e))},md5:function(t,e,i){return e?i?this.rawHMACMD5(e,t):this.hexHMACMD5(e,t):i?this.rawMD5(t):this.hexMD5(t)},getSig:function(t,e,i,s){var o=null,r=[];return Object.keys(t).sort().forEach((function(e){r.push(e+"="+t[e])})),"search"==i&&(o="/ws/place/v1/search?"+r.join("&")+e),"suggest"==i&&(o="/ws/place/v1/suggestion?"+r.join("&")+e),"reverseGeocoder"==i&&(o="/ws/geocoder/v1/?"+r.join("&")+e),"geocoder"==i&&(o="/ws/geocoder/v1/?"+r.join("&")+e),"getCityList"==i&&(o="/ws/district/v1/list?"+r.join("&")+e),"getDistrictByCityId"==i&&(o="/ws/district/v1/getchildren?"+r.join("&")+e),"calculateDistance"==i&&(o="/ws/distance/v1/?"+r.join("&")+e),"direction"==i&&(o="/ws/direction/v1/"+s+"?"+r.join("&")+e),o=this.md5(o)},location2query:function(t){if("string"==typeof t)return t;for(var e="",i=0;i<t.length;i++){var s=t[i];e&&(e+=";"),s.location&&(e=e+s.location.lat+","+s.location.lng),s.latitude&&s.longitude&&(e=e+s.latitude+","+s.longitude)}return e},rad:function(t){return t*Math.PI/180},getEndLocation:function(t){for(var e=t.split(";"),i=[],s=0;s<e.length;s++)i.push({lat:parseFloat(e[s].split(",")[0]),lng:parseFloat(e[s].split(",")[1])});return i},getDistance:function(t,e,i,s){var o=this.rad(t),r=this.rad(i),n=o-r,a=this.rad(e)-this.rad(s),l=2*Math.asin(Math.sqrt(Math.pow(Math.sin(n/2),2)+Math.cos(o)*Math.cos(r)*Math.pow(Math.sin(a/2),2)));return l*=6378136.49,l=Math.round(1e4*l)/1e4,parseFloat(l.toFixed(0))},getWXLocation:function(t,e,i){wx.getLocation({type:"gcj02",success:t,fail:e,complete:i})},getLocationParam:function(t){if("string"==typeof t){var e=t.split(",");t=2===e.length?{latitude:t.split(",")[0],longitude:t.split(",")[1]}:{}}return t},polyfillParam:function(t){t.success=t.success||function(){},t.fail=t.fail||function(){},t.complete=t.complete||function(){}},checkParamKeyEmpty:function(t,e){if(!t[e]){var i=this.buildErrorConfig(h,f+e+"参数格式有误");return t.fail(i),t.complete(i),!0}return!1},checkKeyword:function(t){return!this.checkParamKeyEmpty(t,"keyword")},checkLocation:function(t){var e=this.getLocationParam(t.location);if(!e||!e.latitude||!e.longitude){var i=this.buildErrorConfig(h,f+" location参数格式有误");return t.fail(i),t.complete(i),!1}return!0},buildErrorConfig:function(t,e){return{status:t,message:e}},handleData:function(t,e,i){if("search"==i){for(var s=e.data,o=[],r=0;r<s.length;r++)o.push({id:s[r].id||null,title:s[r].title||null,latitude:s[r].location&&s[r].location.lat||null,longitude:s[r].location&&s[r].location.lng||null,address:s[r].address||null,category:s[r].category||null,tel:s[r].tel||null,adcode:s[r].ad_info&&s[r].ad_info.adcode||null,city:s[r].ad_info&&s[r].ad_info.city||null,district:s[r].ad_info&&s[r].ad_info.district||null,province:s[r].ad_info&&s[r].ad_info.province||null});t.success(e,{searchResult:s,searchSimplify:o})}else if("suggest"==i){var n=e.data,a=[];for(r=0;r<n.length;r++)a.push({adcode:n[r].adcode||null,address:n[r].address||null,category:n[r].category||null,city:n[r].city||null,district:n[r].district||null,id:n[r].id||null,latitude:n[r].location&&n[r].location.lat||null,longitude:n[r].location&&n[r].location.lng||null,province:n[r].province||null,title:n[r].title||null,type:n[r].type||null});t.success(e,{suggestResult:n,suggestSimplify:a,subPois:e.sub_pois})}else if("reverseGeocoder"==i){var l=e.result,d={address:l.address||null,latitude:l.location&&l.location.lat||null,longitude:l.location&&l.location.lng||null,adcode:l.ad_info&&l.ad_info.adcode||null,city:l.address_component&&l.address_component.city||null,district:l.address_component&&l.address_component.district||null,nation:l.address_component&&l.address_component.nation||null,province:l.address_component&&l.address_component.province||null,street:l.address_component&&l.address_component.street||null,street_number:l.address_component&&l.address_component.street_number||null,recommend:l.formatted_addresses&&l.formatted_addresses.recommend||null,rough:l.formatted_addresses&&l.formatted_addresses.rough||null};if(l.pois){var c=l.pois,u=[];for(r=0;r<c.length;r++)u.push({id:c[r].id||null,title:c[r].title||null,latitude:c[r].location&&c[r].location.lat||null,longitude:c[r].location&&c[r].location.lng||null,address:c[r].address||null,category:c[r].category||null,adcode:c[r].ad_info&&c[r].ad_info.adcode||null,city:c[r].ad_info&&c[r].ad_info.city||null,district:c[r].ad_info&&c[r].ad_info.district||null,province:c[r].ad_info&&c[r].ad_info.province||null});t.success(e,{reverseGeocoderResult:l,reverseGeocoderSimplify:d,pois:c,poisSimplify:u})}else t.success(e,{reverseGeocoderResult:l,reverseGeocoderSimplify:d})}else if("geocoder"==i){var g=e.result,h={title:g.title||null,latitude:g.location&&g.location.lat||null,longitude:g.location&&g.location.lng||null,adcode:g.ad_info&&g.ad_info.adcode||null,province:g.address_components&&g.address_components.province||null,city:g.address_components&&g.address_components.city||null,district:g.address_components&&g.address_components.district||null,street:g.address_components&&g.address_components.street||null,street_number:g.address_components&&g.address_components.street_number||null,level:g.level||null};t.success(e,{geocoderResult:g,geocoderSimplify:h})}else if("getCityList"==i){var f=e.result[0],m=e.result[1],p=e.result[2];t.success(e,{provinceResult:f,cityResult:m,districtResult:p})}else if("getDistrictByCityId"==i){var y=e.result[0];t.success(e,y)}else if("calculateDistance"==i){var v=e.result.elements,_=[];for(r=0;r<v.length;r++)_.push(v[r].distance);t.success(e,{calculateDistanceResult:v,distance:_})}else if("direction"==i){var b=e.result.routes;t.success(e,b)}else t.success(e)},buildWxRequestConfig:function(t,e,i){var s=this;return e.header={"content-type":"application/json"},e.method="GET",e.success=function(e){var o=e.data;0===o.status?s.handleData(t,o,i):t.fail(o)},e.fail=function(e){e.statusCode=y,t.fail(s.buildErrorConfig(y,e.errMsg))},e.complete=function(e){switch(+e.statusCode){case y:t.complete(s.buildErrorConfig(y,e.errMsg));break;case v:var i=e.data;0===i.status?t.complete(i):t.complete(s.buildErrorConfig(i.status,i.message));break;default:t.complete(s.buildErrorConfig(m,p))}},e},locationProcess:function(t,e,i,s){var o=this;if(i=i||function(e){e.statusCode=y,t.fail(o.buildErrorConfig(y,e.errMsg))},s=s||function(e){e.statusCode==y&&t.complete(o.buildErrorConfig(y,e.errMsg))},t.location){if(o.checkLocation(t)){e(k.getLocationParam(t.location))}}else o.getWXLocation(e,i,s)}},C=function(){function h(l){if(c(this,h),!l.key)throw Error("key值不能为空");this.key=l.key,this.api=l.api,t=this.api?"/dd/api/v1/map/proxy/ws/":"https://apis.map.qq.com/ws/",e=t+"place/v1/search",i=t+"place/v1/suggestion",s=t+"geocoder/v1/",o=t+"district/v1/list",r=t+"district/v1/getchildren",n=t+"distance/v1/",a=t+"direction/v1/"}return u(h,[{key:"request",value:function(t){if(this.api){var e=t.success,i=t.fail,s=t.complete,o=d(t,g);this.api.request(l({},o)).then((function(t){e&&e(t),s&&s(t)})).catch((function(t){i&&i(t),s&&s(t)}))}else wx.request(t)}},{key:"search",value:function(t){var i=this;if(t=t||{},k.polyfillParam(t),k.checkKeyword(t)){var s={keyword:t.keyword,orderby:t.orderby||"_distance",page_size:t.page_size||10,page_index:t.page_index||1,output:"json",key:i.key};t.address_format&&(s.address_format=t.address_format),t.filter&&(s.filter=t.filter);var o=t.distance||"1000",r=t.auto_extend||1,n=null,a=null;t.region&&(n=t.region),t.rectangle&&(a=t.rectangle);k.locationProcess(t,(function(l){n&&!a?(s.boundary="region("+n+","+r+","+l.latitude+","+l.longitude+")",t.sig&&(s.sig=k.getSig(s,t.sig,"search"))):a&&!n?(s.boundary="rectangle("+a+")",t.sig&&(s.sig=k.getSig(s,t.sig,"search"))):(s.boundary="nearby("+l.latitude+","+l.longitude+","+o+","+r+")",t.sig&&(s.sig=k.getSig(s,t.sig,"search"))),i.request(k.buildWxRequestConfig(t,{url:e,data:s},"search"))}))}}},{key:"getSuggestion",value:function(t){var e=this;if(t=t||{},k.polyfillParam(t),k.checkKeyword(t)){var s={keyword:t.keyword,region:t.region||"全国",region_fix:t.region_fix||0,policy:t.policy||0,page_size:t.page_size||10,page_index:t.page_index||1,get_subpois:t.get_subpois||0,output:"json",key:e.key};if(t.address_format&&(s.address_format=t.address_format),t.filter&&(s.filter=t.filter),t.location){k.locationProcess(t,(function(o){s.location=o.latitude+","+o.longitude,t.sig&&(s.sig=k.getSig(s,t.sig,"suggest")),e.request(k.buildWxRequestConfig(t,{url:i,data:s},"suggest"))}))}else t.sig&&(s.sig=k.getSig(s,t.sig,"suggest")),e.request(k.buildWxRequestConfig(t,{url:i,data:s},"suggest"))}}},{key:"reverseGeocoder",value:function(t){var e=this;t=t||{},k.polyfillParam(t);var i={coord_type:t.coord_type||5,get_poi:t.get_poi||0,output:"json",key:e.key};t.poi_options&&(i.poi_options=t.poi_options);k.locationProcess(t,(function(o){i.location=o.latitude+","+o.longitude,t.sig&&(i.sig=k.getSig(i,t.sig,"reverseGeocoder")),e.request(k.buildWxRequestConfig(t,{url:s,data:i},"reverseGeocoder"))}))}},{key:"geocoder",value:function(t){if(t=t||{},k.polyfillParam(t),!k.checkParamKeyEmpty(t,"address")){var e={address:t.address,output:"json",key:this.key};t.region&&(e.region=t.region),t.sig&&(e.sig=k.getSig(e,t.sig,"geocoder")),this.request(k.buildWxRequestConfig(t,{url:s,data:e},"geocoder"))}}},{key:"getCityList",value:function(t){t=t||{},k.polyfillParam(t);var e={output:"json",key:this.key};t.sig&&(e.sig=k.getSig(e,t.sig,"getCityList")),this.request(k.buildWxRequestConfig(t,{url:o,data:e},"getCityList"))}},{key:"getDistrictByCityId",value:function(t){if(t=t||{},k.polyfillParam(t),!k.checkParamKeyEmpty(t,"id")){var e={id:t.id||"",output:"json",key:this.key};t.sig&&(e.sig=k.getSig(e,t.sig,"getDistrictByCityId")),this.request(k.buildWxRequestConfig(t,{url:r,data:e},"getDistrictByCityId"))}}},{key:"calculateDistance",value:function(t){var e=this;if(t=t||{},k.polyfillParam(t),!k.checkParamKeyEmpty(t,"to")){var i={mode:t.mode||"walking",to:k.location2query(t.to),output:"json",key:e.key};if(t.from&&(t.location=t.from),"straight"==i.mode){var s=function(e){for(var s=k.getEndLocation(i.to),o={message:"query ok",result:{elements:[]},status:0},r=0;r<s.length;r++)o.result.elements.push({distance:k.getDistance(e.latitude,e.longitude,s[r].lat,s[r].lng),duration:0,from:{lat:e.latitude,lng:e.longitude},to:{lat:s[r].lat,lng:s[r].lng}});var n=o.result.elements,a=[];for(r=0;r<n.length;r++)a.push(n[r].distance);return t.success(o,{calculateResult:n,distanceResult:a})};k.locationProcess(t,s)}else{s=function(s){i.from=s.latitude+","+s.longitude,t.sig&&(i.sig=k.getSig(i,t.sig,"calculateDistance")),e.request(k.buildWxRequestConfig(t,{url:n,data:i},"calculateDistance"))};k.locationProcess(t,s)}}}},{key:"direction",value:function(t){var e=this;if(t=t||{},k.polyfillParam(t),!k.checkParamKeyEmpty(t,"to")){var i={output:"json",key:e.key};"string"==typeof t.to?i.to=t.to:i.to=t.to.latitude+","+t.to.longitude;var s;t.mode=t.mode||_,s=a+t.mode,t.from&&(t.location=t.from),t.mode==_&&(t.from_poi&&(i.from_poi=t.from_poi),t.heading&&(i.heading=t.heading),t.speed&&(i.speed=t.speed),t.get_speed&&(i.get_speed=t.get_speed),t.accuracy&&(i.accuracy=t.accuracy),t.road_type&&(i.road_type=t.road_type),t.to_poi&&(i.to_poi=t.to_poi),t.from_track&&(i.from_track=t.from_track),t.waypoints&&(i.waypoints=t.waypoints),t.policy&&(i.policy=t.policy),t.plate_number&&(i.plate_number=t.plate_number)),t.mode==b&&(t.departure_time&&(i.departure_time=t.departure_time),t.policy&&(i.policy=t.policy));k.locationProcess(t,(function(o){i.from=o.latitude+","+o.longitude,t.sig&&(i.sig=k.getSig(i,t.sig,"direction",t.mode)),e.request(k.buildWxRequestConfig(t,{url:s,data:i},"direction"))}))}}}]),h}();module.exports=C;
},{isPage:false,isComponent:false,currentFile:'modules/me/copy-thirdparty/libs/qqmap-wx-jssdk.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/copy-thirdparty/libs/timer.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.Timer=void 0;var e=require("../../../../@babel/runtime/helpers/classCallCheck"),t=require("../../../../@babel/runtime/helpers/createClass"),u=0,n=function(e){var t=(new Date).getTime(),n=Math.max(0,16-(t-u)),a=setTimeout((function(){e(t+n)}),n);return u=t+n,a},a=function(){function u(){var t=this;e(this,u),this.auto=function(e,u){u.tick(e-u.stamp),u.stamp=e,u.id=n((function(e){return t.auto(e,u)}))}}return t(u,[{key:"enable",value:function(e){var t=this;e.paused=!1,e.stamp=0,e.id=n((function(u){return t.auto(u,e)}))}},{key:"disable",value:function(e){var t;t=e.id,clearTimeout(t)}}]),u}();exports.Timer=function(){function u(){e(this,u),this.paused=!0,this.queue=new Map,this.raf=new a,this.raf.enable(this)}return t(u,[{key:"clear",value:function(){return this.delete.apply(this,arguments)}},{key:"setTimeout",value:function(e,t){var u=arguments.length>2&&void 0!==arguments[2]?arguments[2]:Symbol("timeoutID");return this.queue.set(u,{fn:e,type:0,paused:0,elapsed:0,delay:t}),u}},{key:"clearTimeout",value:function(){return this.delete.apply(this,arguments)}},{key:"setInterval",value:function(e,t){var u=arguments.length>2&&void 0!==arguments[2]?arguments[2]:Symbol("intervalID");return this.queue.set(u,{fn:e,type:1,paused:0,elapsed:0,delay:t}),u}},{key:"clearInterval",value:function(){return this.delete.apply(this,arguments)}},{key:"set",value:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},u=this.queue.get(e)||{};for(var n in t)u[n]=t[n];return!0}},{key:"delete",value:function(){for(var e=this,t=arguments.length,u=new Array(t),n=0;n<t;n++)u[n]=arguments[n];return u.every((function(t){return e.queue.delete(t)}))}},{key:"pause",value:function(e){if(e){var t=this.queue.get(e);t&&(t.paused=1)}else this.pauseAll();return!0}},{key:"resume",value:function(e){return this.play(e)}},{key:"play",value:function(e){if(e){var t=this.queue.get(e);t&&(t.paused=0)}else this.playAll();return!0}},{key:"clean",value:function(){return this.queue=new Map,!0}},{key:"pauseAll",value:function(){return this.queue.forEach((function(e){return e.paused=1})),!0}},{key:"playAll",value:function(){return this.queue.forEach((function(e){return e.paused=0})),!0}},{key:"reset",value:function(e){if(e){var t=this.queue.get(e);t&&(t.elapsed=0)}else this.resetAll()}},{key:"resetAll",value:function(){this.queue.forEach((function(e){return e.elapsed=0}))}},{key:"tick",value:function(e){this.paused||this.updateQueue(e)}},{key:"updateQueue",value:function(e){var t=this;this.queue.forEach((function(u,n){1!==u.paused&&(u.elapsed+=e,u.elapsed>=u.delay&&(u.fn&&"function"==typeof u.fn?u.fn():console.error("item.fn=",u.fn),0===u.type?t.delete(n):u.elapsed=0))}))}},{key:"disable",value:function(){this.raf&&this.raf.disable(this)}}]),u}();
},{isPage:false,isComponent:false,currentFile:'modules/me/copy-thirdparty/libs/timer.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/copy-tms-ui/pay-result/entity.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=getApp({allowDefault:!0}).tms,n=t.getConfig,o=t.getLocationManager,a=t.getReporter,i={getConfig:n},r=a().report,c={wash:"/modules/wash/pages/order/order",refuel:"/modules/refuel/pages/order/order",refuelCard:"/modules/refuelcard/pages/order/order",fuelConsumption:"/modules/refuelconsumption/pages/index/index",recharge:"/modules/refuelcard/pages/recharge/recharge"},s={bussinessType:{type:String,value:""},bussinessInfo:{type:Object},destination:{type:Object,value:{}},orderId:{type:String,value:""},bannerId:{type:String,value:""},phone:{type:String,value:""},isCustomNavBar:{type:Boolean,value:!0},useViceStaticData:{type:Boolean,value:!1},showCommentEntry:{type:Boolean,value:!1,observer:function(e){e&&u(1,this.data)}},navbarHeight:{type:Number,value:0},payActionsBtnsStyle:{type:String,value:"rounded"},extraConfAttr:{type:Object,value:{}}},l={wash:{icon:"https://static.img.tai.qq.com/mp/paycallback/wash.png",title:"请在前往门店前致电商户预约",subTitle:"为保证您的权益请勿与商户线下交易",viceData:{title:"24小时之内前往约定网点洗车",subTitle:["网点可自动识别车牌，","请勿驾驶与订单不符的车辆前往"],payActions:[{icon:"",title:"查看订单",type:"toDetail"}]},bussActions:[{icon:"https://static.img.tai.qq.com/mp/paycallback/nav.png",title:"导航前往",type:"nav"},{icon:"https://static.img.tai.qq.com/mp/paycallback/tel.png",title:"致电商户",type:"tel"}],payActions:[{icon:"",title:"查看券码",type:"toDetail"}]},refuel:{icon:"https://static.img.tai.qq.com/mp/paycallback/refuel.png",title:"请告知加油员已支付成功",subTitle:"驶离加油站时请减速慢行",bussActions:[],payActions:[{icon:"",title:"记油耗",type:"toFuelConsumption"},{icon:"",title:"查看订单",type:"toDetail"},{icon:"",title:"去评价",type:"toCommentPage"}]},refuelCard:{icon:"https://static.img.tai.qq.com/mp/paycallback/refuelcard.png",title:"充值结果将通过服务通知告诉你",subTitle:"到账后需在加油站圈存后才可使用",bussActions:[],payActions:[{icon:"",title:"查看订单",type:"toDetail"},{icon:"",title:"再来一单",type:"toRecharge"}]}},u=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0,t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},n=t.bussinessType,o=t.orderId;r({27:"K032",37:n||"",38:o||"",39:e})};exports.default={nav:function(e){wx.openLocation(e)},data:{bussinessInfo:{},static:{},dynamic:{},ready:!1,hasBanner:!0},toDetail:function(e,t){var n="".concat(c[e],"?orderId=").concat(t,"&from=paySuccess");wx.navigateTo({url:n}),r({27:"K025",38:e,39:t})},toRecharge:function(e,t){var n="".concat(c.recharge,"?from=paySuccess");wx.redirectTo({url:n}),r({27:"K051",38:e,39:t})},toTarget:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.dynamic,n=e.bussinessType,o=e.orderId,a=t.link,i=t.mpAppId;r({27:"K023",38:n,39:o}),a&&i?wx.navigateToMiniProgram({appId:i,path:a}):null!=a&&a.startsWith("http")?wx.navigateTo({url:"/modules/x/webcontainer/webcontainer?url=".concat(a)}):a&&wx.navigateTo({url:a})},makePhoneCall:function(e){if(e){var t=e.replace(/[\s;,；，]/g,";").split(";").filter((function(e){return!!/[0-9]{1,}/.test(e)}));0===t.length?wx.showToast({title:"暂无商家电话",icon:"none"}):1===t.length?wx.makePhoneCall({phoneNumber:t.shift()}):wx.showActionSheet({itemList:t,success:function(e){wx.makePhoneCall({phoneNumber:t[e.tapIndex]})}})}else wx.showToast({title:"暂无商家电话",icon:"none"})},properties:s,reportAction:u,reportAttached:function(e,t){r({27:"K045",38:e||"",39:t||""})},reportStayTime:function(e,t,n,o,a,i,c){r({27:"K149",34:e,35:t,36:n,37:o,38:a,39:i,40:c})},toCommentPage:function(e,t){var n=e.bussinessType,o=e.orderId,a="/modules/me/pages/comment/comment?mode=add&type=".concat(n,"&from=paySuccess&orderId=").concat(o);wx.navigateTo({url:a,events:{commentComplete:function(e){var n=e.status;t(n)}}}),u(2,e)},getStaticData:function(e){return l[e]},getDynamicData:function(t,n){return o().getLocationDetail().then((function(o){var a=e({city:o.cityName},n||{});return i.getConfig("/${client}/pay/callback/".concat(t),a)})).then((function(e){return t=e,n=Object.assign({},t),o=n.subTitle,a=n.subTitleColors,n.subTitle=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[],n=/(<h>.*?<\/h>|[^</>]{1,})/gi,o=/^<h>.*?<\/h>$/gi,a=/(<h>|<\/h>)/gi,i=e.match(n);if(!i||1===i.length)return[{text:e,color:""}];var r=-1;return i.map((function(e){return o.test(e)?(r+=1,{text:e.replace(a,""),color:t[r]||""}):{text:e,color:""}}))}(o,a),{dynamic:n,ready:!0};var t,n,o,a})).then((function(e){return function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1?arguments[1]:void 0,n=e.dynamic;n&&r({27:"K024",38:t,39:n.title||""})}(e,t),e})).catch((function(){return Promise.resolve({})}))},toFuelConsumption:function(e){var t="".concat(c.fuelConsumption,"?orderId=").concat(e,"&toedit=true&from=refuelPaySuccess");wx.navigateTo({url:t}),r({27:"K044",38:"refuel",39:e})}};
},{isPage:false,isComponent:false,currentFile:'modules/me/copy-tms-ui/pay-result/entity.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/copy-tms-ui/utils/classnames.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports=function(t,u){var e=[];return u&&e.push(u),t&&Object.keys(t).forEach((function(u){t[u]&&e.push(u)})),e.join(" ")};
},{isPage:false,isComponent:false,currentFile:'modules/me/copy-tms-ui/utils/classnames.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/copy-tms-ui/utils/inputBehavior.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e={properties:{customStyle:String,confirmType:String,confirmHold:Boolean,placeholder:String,placeholderStyle:String,disabled:Boolean,readonly:Boolean,autoFocus:Boolean,focus:Boolean,maxlength:{type:Number,value:-1},customValue:{type:String,value:""},cursorSpacing:{type:Number,value:50},textAlign:{type:String,value:"left"},type:{type:String,value:"text"},clearable:{type:Boolean,value:!0},invalid:{type:Boolean,value:!1},cursor:{type:Number,value:-1},adjustPosition:{type:Boolean,value:!0},holdKeyboard:Boolean,selectionStart:{type:Number,value:-1},selectionEnd:{type:Number,value:-1}},data:{content:"",placeholderClass:"placeholder-class",focused:!1},attached:function(){this.updateValue()},methods:{updateValue:function(){this.setData({content:this.data.customValue||""})},clearInput:function(){var e=this.data,t=e.disabled,a=e.readonly;t||a||(this.setData({content:""}),this.triggerEvent("clear-input"))},onInputChange:function(e){var t=this.data,a=t.type,n=t.content,o=e.detail.value;return/number|idcard/.test(a)&&!/^\d*$/.test(o)?n:"digit"!==a||/^[0-9]*(\.?[0-9]*)?$/.test(o)?(this.setData({content:o}),void this.triggerEvent("content-change",e.detail)):n},onClick:function(e){this.triggerEvent("click",e.detail)},onBlur:function(e){this.setData({focused:!1}),this.triggerEvent("blur",e.detail)},onFocus:function(e){this.setData({focused:!0}),this.triggerEvent("focus",e.detail)},onConfirm:function(e){this.triggerEvent("confirm",e.detail)},onKeyboardHeightChange:function(e){this.triggerEvent("keyboardheightchange",e.detail)}},observers:{customValue:function(){this.updateValue()}}};exports.default=e;
},{isPage:false,isComponent:false,currentFile:'modules/me/copy-tms-ui/utils/inputBehavior.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/copy-tms-ui/utils/rect.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getRect=function(e,t){return new Promise((function(n){wx.createSelectorQuery().in(e).select(t).boundingClientRect(n).exec()}))},exports.getRectAll=function(e,t){return new Promise((function(n){wx.createSelectorQuery().in(e).selectAll(t).boundingClientRect(n).exec()}))},exports.getSystemInfoSync=function(){e||(e=wx.getSystemInfoSync());return e};var e=null;
},{isPage:false,isComponent:false,currentFile:'modules/me/copy-tms-ui/utils/rect.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/copy-tms-ui/utils/style.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getNumberUnit=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"px",i=Number(e.replace(/[^0-9]/gi,"")||t),n=e.replace(/[0-9]/gi,"")||r;return[i,n]};
},{isPage:false,isComponent:false,currentFile:'modules/me/copy-tms-ui/utils/style.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/comment/logic/Comment.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e,r=require("../../../../../@babel/runtime/helpers/objectWithoutProperties"),t=require("../../../../../@babel/runtime/helpers/defineProperty"),n=require("../../../../../@babel/runtime/helpers/slicedToArray"),a=(e=require("../../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},u=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),o=require("../../../../../@babel/runtime/helpers/objectSpread2"),s=["text","count","tags"];var c=["太差了","不太好","一般般","满意","非常好"],i="",d="",p="",l="",f={},v=0,m=[],b={},h=null,x=null,g={AB001:{27:"AB001"},AB002:{27:"AB002"},AB003:{27:"AB003"},AB004:{27:"AB004"},AB005:{27:"AB005"}},w=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!h){var t,n,a=getApp({allowDefault:!0}),u=null===(t=a.tms)||void 0===t?void 0:t.getReporter;h=u&&(null===(n=u())||void 0===n?void 0:n.report)}if(h&&e&&g[e]){var s={26:"AB",30:d,40:i};h(o(o(o({},s),g[e]),r))}},y=function(e,r){var t=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"get";if(!x){var n,a=getApp({allowDefault:!0}),u=null===(n=a.tms)||void 0===n?void 0:n.createRequest;x=u&&u()}return x?x[t]?x[t](e,r,t):Promise.reject("No ".concat(t," method on instance generated by app.tms.createRequest()")):Promise.reject("app.tms.createRequest not defined")},I=function(){return"refuel"===i?3:1},k=function(){switch(i){case"wash":return 1;case"sswash":return 2;default:return 0}},A=function(e){return e.map((function(e){var r=o({},e);return r.count=0,r.text="",r}))},B=function(){var e=u(a.default.mark((function e(){var r,t,n,u,o,s;return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,y("user/comment/labels",{buss:I(),washType:k()});case 2:if(t=e.sent,n=t.errCode,u=t.resData,!(0===n&&(null==u||null===(r=u.labels)||void 0===r?void 0:r.length)>0)){e.next=8;break}return o=u.labels,s=void 0===o?[]:o,e.abrupt("return",m=A(s));case 8:return e.abrupt("return",Promise.reject());case 9:case"end":return e.stop()}}),e)})));return function(){return e.apply(this,arguments)}}(),S=function(){var e=u(a.default.mark((function e(){var r,t,u,o,s,c,i,d,p,f,v,m;return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,y("wash/order/detail",{orderId:l},"post");case 2:if(r=e.sent,t=r.errCode,u=r.resData,o=void 0===u?{}:u,0!==t){e.next=9;break}return s=o.shopCode,c=o.shopDigest,i=c.id,d=c.name,p=c.logo,f=n(o.productList,1),v=f[0].name,m=o.spSource.spId,e.abrupt("return",{logo:p,shopName:d,productName:v,storePoiId:i,spStoreId:s,spCode:m});case 9:return e.abrupt("return",Promise.reject());case 10:case"end":return e.stop()}}),e)})));return function(){return e.apply(this,arguments)}}(),P=function(){var e=u(a.default.mark((function e(){var r,t,n,u,o,s,c,i,d,p,f,v;return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,y("refuel/order/detail",{orderId:l});case 2:if(r=e.sent,t=r.errCode,n=r.resData,u=void 0===n?{}:n,0!==t){e.next=9;break}return o=u.oilName,s=u.litre,c=u.name,i=u.spInfo.spId,d=u.gasId,p=u.spStationId,f=u.pic,v=void 0===f?{}:f,e.abrupt("return",{logo:v.small||"https://static.img.tai.qq.com/mp/comment/gas-station.png",shopName:c,productName:"".concat(o,"汽油 ").concat(Number(s/1e3).toFixed(2),"L"),storePoiId:d,spStoreId:p,spCode:i});case 9:return e.abrupt("return",{});case 10:case"end":return e.stop()}}),e)})));return function(){return e.apply(this,arguments)}}(),C=function(){var e=u(a.default.mark((function e(){return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if("refuel"!==i){e.next=4;break}return e.next=3,P();case 3:return e.abrupt("return",f=e.sent);case 4:return e.next=6,S();case 6:return e.abrupt("return",f=e.sent);case 7:case"end":return e.stop()}}),e)})));return function(){return e.apply(this,arguments)}}(),j=function(){var e=u(a.default.mark((function e(){var r,t,n,u,s;return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,y("user/comment/fromorder",{orderId:l,buss:I()});case 2:if(r=e.sent,t=r.errCode,n=r.resData,u=void 0===n?{}:n,0!==t){e.next=10;break}return s=u.comments,b=s,e.abrupt("return",(a=s,i=void 0,d=void 0,i={},d=Math.round(a.score/10),i.starsCount=d,i.starsText=c[d-1],i.subStars=a.categorys.map((function(e){var r=o({},e),t=Math.round(e.score/10);return r.count=t,r.text=c[t-1],r})),i));case 10:return e.abrupt("return",Promise.reject());case 11:case"end":return e.stop()}var a,i,d}),e)})));return function(){return e.apply(this,arguments)}}(),q=function(){var e=u(a.default.mark((function e(r){var t,n,u,s,c,v,h,x,g,y;return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t=r.type,i=void 0===t?"":t,n=r.from,d=void 0===n?"":n,u=r.orderId,l=void 0===u?"":u,e.prev=6,e.next=9,C();case 9:return f=e.sent,e.next=12,j();case 12:return s=e.sent,e.next=15,B();case 15:if(v=(c=b).score,h=void 0===v?0:v,x=c.categorys,g=void 0===x?[]:x,y={display:!1,orderDetail:f},0!==h||0!==g.length){e.next=21;break}return w("AB001"),p="add",e.abrupt("return",o(o({},y),{},{display:!0,mode:p,subStars:m}));case 21:return w("AB002"),p="show",e.abrupt("return",o(o({},y),{},{display:!0,title:"评价详情",mode:p},s));case 26:return e.prev=26,e.t0=e.catch(6),e.abrupt("return",Promise.reject(e.t0));case 29:case"end":return e.stop()}}),e,null,[[6,26]])})));return function(r){return e.apply(this,arguments)}}(),D=function(e){var t=m.map((function(e){e.text;var t=e.count,n=e.tags,a=r(e,s);a.score=10*t;var u=n.filter((function(e){return e.selected}));return a.labels=u,a})),n={};return n.buss=I(),n.washType=k(),n.orderId=l,n.userNickname=encodeURIComponent(e.nickName),n.userAvatar=e.avatarUrl,n.score=10*v,n.storePoiId=f.storePoiId,n.spStoreId=f.spStoreId,n.spCode=f.spCode,n.categorys=t,n},N=function(){var e=u(a.default.mark((function e(r){var t,n;return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return w("AB003"),t=D(r),e.prev=2,e.next=5,y("user/comment/fororder",t,"post");case 5:if(n=e.sent,0!==n.errCode){e.next=10;break}return w("AB004"),e.abrupt("return",{feedbackShow:!0,userInfo:r});case 10:return e.abrupt("return",Promise.reject());case 13:return e.prev=13,e.t0=e.catch(2),e.abrupt("return",Promise.reject(e.t0));case 16:case"end":return e.stop()}}),e,null,[[2,13]])})));return function(r){return e.apply(this,arguments)}}();exports.default={checkBackNavStatus:function(){return"add"===p&&0!==v},renderDetail:q,changeStar:function(e,r){var t;-1===e?t={starsCount:v=r,starsText:c[r-1]}:(m[e].count=r,m[e].text=c[r-1],r>0&&(m[e].tags=function(e,r){return m[e].labelDetailList.filter((function(e){return e.score===10*r}))}(e,r)),t={subStars:m});var n,a=(n=m.every((function(e){return e.count>0})),!(v>0&&n)),u=v<=2||-1!==m.findIndex((function(e){return e.count<=2}))?2:1;return o(o({},t),{},{submitDisabled:a,feedbackStyle:u})},changeTagStatus:function(e,r){var n=!m[e].tags[r].selected;m[e].tags[r].selected=n;var a="subStars[".concat(e,"]tags[").concat(r,"]selected");return t({},a,n)},submit:N,report:w};
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/comment/logic/Comment.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/coupons/entity.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0,require("../../../../@babel/runtime/helpers/Arrayincludes");var e,t=c(require("../../../../@babel/runtime/regenerator")),r=require("../../../../@babel/runtime/helpers/toConsumableArray"),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../../@babel/runtime/helpers/classCallCheck"),o=require("../../../../@babel/runtime/helpers/createClass"),u=c(require("../../common/TimeUtils")),s=c(require("../../common/NumUtils")),i=c(require("../../common/PlatformUtils"));function c(e){return e&&e.__esModule?e:{default:e}}var p={coupons:[],tabIndex:1,loadingText:"加载中",showLoading:!0,readyRender:!1,instructions:{visible:!1,list:[]},isMycar:i.default.isMycar()},l={1:{pageNum:1,coupons:[],cacheed:!1,hasNextPage:!0},2:{pageNum:1,coupons:[],cacheed:!1,hasNextPage:!0},3:{pageNum:1,coupons:[],cacheed:!1,hasNextPage:!0}},d={},f=exports.default=function(){function e(){a(this,e)}var c,f,g;return o(e,null,[{key:"request",value:function(t,r){var n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"get";if(!e.requester){var a,o=getApp({allowDefault:!0}),u=null===(a=o.tms)||void 0===a?void 0:a.createRequest;e.requester=null==u?void 0:u()}return e.requester?e.requester[n](t,r):Promise.reject("app.tms.createRequest not defined")}},{key:"report",value:function(t){if(!e.reporter){var r,n,a=null===(r=getApp({allowDefault:!0}).tms)||void 0===r?void 0:r.getReporter;e.reporter=null==a||null===(n=a())||void 0===n?void 0:n.report}return e.reporter?e.reporter(t):Promise.reject("app.tms.getReporter not defined")}},{key:"formatPageTitle",value:function(e){var t;switch(e){case"wash":t="洗车代金券";break;case"refuel":t="优惠加油代金券";break;case"refuelCard":t="油卡充值代金券";break;default:t="我的卡券"}return t}},{key:"getCoupons",value:(g=n(t.default.mark((function n(){var a,o,u,s,i,c,p=arguments;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=p.length>0&&void 0!==p[0]?p[0]:"",o=p.length>1&&void 0!==p[1]?p[1]:"",u=p.length>2&&void 0!==p[2]?p[2]:1,t.prev=3,s=e.couponCache[u].pageNum,t.next=7,e.fetchCouponList(a,o,u,s,10);case 7:return i=t.sent,c=e.formatCoupons(i),e.couponCache[u].coupons=[].concat(r(e.couponCache[u].coupons),r(c)),e.couponCache[u].cacheed=!0,e.couponCache[u].pageNum=s+1,e.couponCache[u].hasNextPage=!(c.length<10),t.abrupt("return",{coupons:e.couponCache[u].coupons,exHanppend:!1,showLoading:!1,readyRender:!0,hasNextPage:e.couponCache[u].hasNextPage});case 16:return t.prev=16,t.t0=t.catch(3),t.abrupt("return",{coupons:e.couponCache[u].coupons,exHanppend:!0,showLoading:!1,readyRender:!0});case 19:case"end":return t.stop()}}),n,null,[[3,16]])}))),function(){return g.apply(this,arguments)})},{key:"fetchCouponList",value:(f=n(t.default.mark((function r(n,a){var o,u,s,i,c,p,l,d,f=arguments;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return o=f.length>2&&void 0!==f[2]?f[2]:1,u=f.length>3&&void 0!==f[3]?f[3]:1,s=f.length>4&&void 0!==f[4]?f[4]:10,i={bussClassify:n&&{wash:1,refuel:3,refuelCard:6}[n]||0,creatorSpCodes:a,status:o,pageNum:u,pageSize:s},t.next=7,e.request("user/coupon/list",i);case 7:if(c=t.sent,l=(p=c||{}).errCode,d=p.resData,0!==l){t.next=11;break}return t.abrupt("return",d.list||[]);case 11:return t.abrupt("return",Promise.reject(c));case 12:case"end":return t.stop()}}),r)}))),function(e,t){return f.apply(this,arguments)})},{key:"fetchCouponInstruction",value:(c=n(t.default.mark((function r(n,a){var o,u,s;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!d[a]){t.next=2;break}return t.abrupt("return",d[a]);case 2:return t.next=4,e.request("user/coupon/info",{stockId:n,couponId:a});case 4:return o=t.sent,u=o.resData,(s=null==u?void 0:u.instructions)&&(d[a]=s),t.abrupt("return",s||(null==u?void 0:u.desc)||"");case 9:case"end":return t.stop()}}),r)}))),function(e,t){return c.apply(this,arguments)})},{key:"formatInstructions",value:function(e){return e.split(/<br\/?>/).map((function(e){return"· ".concat(e)}))}},{key:"formatCoupons",value:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],n=r(t);return n.map((function(t){var r=t.couponId,n=t.stockId,a=t.name,o=t.desc,i=t.startTime,c=t.endTime,p=t.lockStatus,l=t.bussClassify,d=t.spId,f=t.spIds,g=t.spInfo,h=t.couponType,m=t.amount,v=t.discountPercentage,y=t.useRule,x=t.availableShops,b=t.status;1===p&&1===b&&(b=2);var C,k=e.formatExpireTime(i,c,b),T=k.desc,P=k.style,w="",S="";3===h?(C=s.default.roundStr(v/10,1,!0))>0?S="折":C="--":(C=s.default.roundStr(m/100,2,!0),w="￥");var I={couponId:r,stockId:n,name:a,desc:o,status:b,bussClassify:l,couponType:h,spId:d,spIds:f,spInfo:g,availableShops:x,symbol:w,unit:S,amount:C,useRule:y,endTime:T,endTimeStyle:P,bgClass:["using","used","expired"][b-1]};return 2===b&&(I.useTime="使用时间 ".concat(u.default.dateToString(t.useTime||t.lockTime,!1,!1,"."))),I.btnText=e.formatBtnText(b,h,l),I}))}},{key:"formatBtnText",value:function(e,t,r){return 1===e?5===t?"去兑换":{3:"去加油",39:"去打车"}[r]||"去使用":2===e?5===t?"已兑换":"已使用":"已过期"}},{key:"formatExpireTime",value:function(e,t,r){var n=Date.now();if("number"==typeof e&&e>n)return{desc:"".concat(u.default.dateToString(e,!1,!1,".")," 生效"),style:""};if("number"!=typeof t||t<=0)return{desc:"",style:""};var a=t-Date.now();if(a<=0)return 3===r?{desc:"过期时间 ".concat(u.default.dateToString(t,!1,!1,".")),style:""}:{desc:"已过期",style:"strong"};if(a<864e5)return{desc:"今日过期",style:"strong"};if(a<1728e5)return{desc:"明日过期",style:"strong"};var o=Math.floor(a/24/36e5);return o<=5?{desc:"".concat(o,"天后过期"),style:"strong"}:{desc:"有效期至 ".concat(u.default.dateToString(t,!1,!1,".")),style:""}}},{key:"toUse",value:function(t,r,n,a,o){var u=arguments.length>5&&void 0!==arguments[5]?arguments[5]:"",s=arguments.length>6&&void 0!==arguments[6]?arguments[6]:[],c=e.getUsePagePath(n,a,o,s),p=c.path,l=void 0===p?"":p,d=c.appId,f=void 0===d?"":d;if(l){e.report({26:"T",27:"T033",38:t,39:r,40:n});var g=/[?&]?from=/.test(u)?u:"".concat(u,"&from=me_coupon");/^[?&]/.test(g)&&(g=g.substring(1));var h="".concat(l).concat(l.includes("?")?"&":"?").concat(g);f?wx.navigateToMiniProgram({appId:f,path:h}):i.default.openEmbeddedSinanMp(h)}else wx.showToast({title:"暂不支持该种类型券的跳转",icon:"none"})}},{key:"getTuhuPluginPath",value:function(e){var t={1:"/modules/tires/proxy/auth/index?businessType=wash",13:"/modules/tires/proxy/auth/index?businessType=maintain"}[e];return t?{path:t}:{}}},{key:"getUsePagePath",value:function(t,r,n,a){if("1001002"===(null==r?void 0:r.createSpCode))return e.getTuhuPluginPath(t);if("2"===String(t)&&"60446"===(null==r?void 0:r.createSpCode))return e.getJumpAppidAndPath(n);if("1"===String(t)){var o=e.parseUseRule(n);if(a.length)return{path:"/modules/wash/storeschema/pages/homepage/homepage"};if(1===o.type||!a.length)return{path:"/modules/wash/storeschema/pages/list/list"}}var u={3:"/modules/refuel/pages/stations/stations",6:"/modules/refuelcard/pages/recharge/recharge",9:"/modules/movecar/pages/intro/intro",12:"/modules/aggredriving/pages/index/index",13:"/modules/maintain/provider/pages/index/index",20:"/modules/operating/monthlycard/pages/center/center",24:"/modules/aggrerent/pages/index/index?from=travel_main",26:"/modules/home/pages/index/index?tab=5",27:"/modules/home/pages/index/index?tab=6",28:"/modules/valetparking/pages/index/index",34:"/modules/sinan-fm/pages/prizeverify/prizeverify",35:"/modules/violationticket/pages/index/index",53:"/modules/violation/pages/guide/guide",39:"/modules/aggretakecar/pages/index/index?from=mecoupons&recHeight=0&visible=true"};return"60506"===(null==r?void 0:r.createSpCode)&&(u[39]+="&serverTag=uben"),u[t]?{path:u[t]}:{}}},{key:"getJumpAppidAndPath",value:function(t){var r=e.parseUseRule(t),n={path:r.jumpUrl?"".concat(null==r?void 0:r.jumpUrl,"?jumpType=coupon"):"",appId:(null==r?void 0:r.targetAppId)||""};return 1===r.jumpType&&null!=r&&r.targetAppId?n:{}}},{key:"parseUseRule",value:function(e){if(!e)return{};var t;try{t=JSON.parse(e)}catch(e){t={}}return t||{}}},{key:"showToast",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";wx.showToast({title:e||"加载失败，请稍后重试",icon:"none",mask:!0})}},{key:"hasNextPage",value:function(t){return e.couponCache[t].hasNextPage}},{key:"hasCache",value:function(t){return e.couponCache[t].cacheed}},{key:"getCache",value:function(t){return{coupons:e.couponCache[t].coupons}}},{key:"reset",value:function(){e.initData=e.deepCopy(p),e.couponCache=e.deepCopy(l)}},{key:"deepCopy",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return JSON.parse(JSON.stringify(e))}}]),e}();e=f,f.initData=e.deepCopy(p),f.couponCache=e.deepCopy(l),f.requester=null,f.reporter=null;
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/coupons/entity.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/faq/logic/data.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.hotList=exports.faqList=exports.category=void 0;exports.category={wecar02:{name:"账号",icon:"https://static.img.tai.qq.com/mp/me/faq/faq-wecar02.png"},c02:{name:"洗车",icon:"https://static.img.tai.qq.com/mp/me/faq/faq-c02.png"},wecar04:{name:"油卡充值",icon:"https://static.img.tai.qq.com/mp/me/faq/faq-wecar04.png"},wecar05:{name:"集结",icon:"https://static.img.tai.qq.com/mp/me/faq/faq-wecar05.png"},wecar06:{name:"优惠加油",icon:"https://static.img.tai.qq.com/mp/me/faq/faq-c01.png"},wecar07:{name:"驾照翻译",icon:"https://static.img.tai.qq.com/mp/me/faq/faq-wecar07.png"},c18:{name:"挪车码",icon:"https://static.img.tai.qq.com/mp/me/faq/faq-c18.png"},wecar09:{name:"爱趣听",icon:"https://static.img.tai.qq.com/mp/me/faq/faq-wecar09.png"}},exports.hotList=["c0201","wecar0601","wecar0404","1820","wecar0220","wecar0221","wecar0222"],exports.faqList=[{id:"c0401",category:"c04",q:"什么是违章代缴？",a:"用户可以通过“违章代缴”缴纳违章罚款，在家即可在线一键处理违章，省事省心；违章缴费由合作第三方提供线下服务，所以缴款时会按条收取一定服务费用"},{id:"c0402",category:"c04",q:"违章代缴的办理周期是？",a:"交通违法代缴的办理周期为1-2个工作日，部分地区2-5个工作日；无法缴纳的订单，将全额退款"},{id:"c0403",category:"c04",q:"为什么订单显示处理完成，还能查询到违章记录？",a:"办理完成后，由于各省交警部门办事流程和交警系统网络传输原因，您还有可能查询到您的违章记录。数据是由本省的交警上传到省厅，再由省厅传输到车辆所在地，短则3-5个工作日，长则半个月或更多时间，部分省份和地区会有延迟，请耐心等待或五个工作日后再查。"},{id:"c0404",category:"c04",q:"支付金额怎么和违章罚款不一致？",a:"订单中的支付金额包括罚款本金和服务费用"},{id:"c0405",category:"c04",q:"关于退单退款",a:"正在办理中的订单无法退单。如果违章处理失败，罚款本金和服务费用会一起退还。"},{id:"c0406",category:"c04",q:"办理完成后有没有缴费凭证？",a:"暂时不提供缴费凭证"},{id:"c0407",category:"c04",q:"办理完成后可否提供发票？",a:"因罚款代缴均为系统办理非人工处理因此无法提供发票"},{id:"c0408",category:"c04",q:"订单退单后退款到哪里？",a:"您的退款将于订单处理完毕后/被取消后 3-5 个工作日内退回原支付账户，请您注意查收。"},{id:"c0409",category:"c04",q:"违章查询已消除好几天，为何一直显示违章查询未处理？",a:"您好，小程序可能有1天左右的延迟，您可以次日再进行查看。如果小程序仍显示未处理，您可以提供车牌号发送给在线客服，客服人员会尽快帮您解决问题。"},{id:"c0410",category:"c04",q:"小程序查违章查询，为何显示'行驶证信息有误'？",a:"您好，首先需要您检查提交的行驶证信息是否有误。其次，如果您是新买的车或者刚过户的车，交管网信息可能还没有更新，存在30天左右的延迟。如果两种情况都排除，请您提供车牌号、车架号、手机号信息，客服人员会尽快帮您解决问题。"},{id:"c0411",category:"c04",q:"为什么有的地方查不到违章查询信息？",a:"您好，目前有些地区暂不支持违章查询，后期这些地区会陆续开放，您也可以给我们留言您所在城市，我们会尽快上线。"},{id:"c0412",category:"c04",q:"怎么查询违章？",a:"您好，您可以点击车主服务--违章查询来查看您的车辆情况。如果您查询过违章查询记录时将显示： ①违章查询状态：待处理、待交罚款、已扣分； ②上次查询时间； ③罚款金额和扣分数"},{id:"wecar0201",category:"wecar02",q:"腾讯车联是什么？",a:"腾讯车联致力于成为“智趣出行生活的创造者”，将用户喜爱、熟知的移动互联网服务生态连接到汽车空间内，实现用户兴趣、车端场景和生态服务的智能匹配，真正做到云端轻量化的、场景驱动的“服务找人”，创造智趣出行的生活体验。"},{id:"wecar0202",category:"wecar02",q:"如何解除小程序中的车辆绑定？",a:"您好，您可以在小程序左上角找到'我'--车辆管理--单击账号--删除，即可完成车辆解绑。"},{id:"wecar0203",category:"wecar02",q:"车牌号被占用怎么办？",a:"①车机端腾讯地图添加车牌号提示占用，如果手机端小程序绑定过车信息，需要您把手机端小程序车信息删除，再在车机端绑定即可。②手机端认证车信息提示占用，请确认您之前是否微信扫码登录绑定车机端，如果是，请直接微信扫码登录车机端即可。以上操作不能解决问题，您确认是否升级过地图导航/更换过车机，并将手机号、车牌号、被占用截图等信息发送给在线客服，客服人员会尽快帮您解决问题"},{id:"wecar0204",category:"wecar02",q:"怎么绑定我的车小程序？",a:"您好，在车机中找到腾讯地图APP，打开绑定微信二维码--手机微信扫码登录--点击车主认证模板消息通知--绑定车相关信息即可。"},{id:"wecar0205",category:"wecar02",q:"怎么修改车辆信息？",a:"您好，您可以在小程序左上角找到“我”--车辆管理--点击修改即可。"},{id:"wecar0206",category:"wecar02",q:"一辆车可以两个手机号/微信号绑定使用吗？",a:"您好，是不可以的。一辆车只可绑定一个微信号/手机号。"},{id:"wecar0207",category:"wecar02",q:"如何注销账号？",a:"您好，您可以在首页点击头像进入到我的页面→点击头像→进入用户信息页面→点击注销账号，进行账号注销。"},{id:"wecar0208",category:"wecar02",q:"小程序显示当前链接已失效怎么办？",a:"您好，请重新扫描车机中腾讯地图app二维码进行绑定即可。"},{id:"wecar0209",category:"wecar02",q:"为何小程序自动退出登录？",a:"您好，为避免个人隐私长期暴露在车辆设备中，需要满足TAI账号（含：微信及QQ登录）授权登录时间限制的基本安全要求。"},{id:"wecar0210",category:"wecar02",q:"绑定小程序时，手机号已被注册无法进入小程序怎么办？",a:"您好，请提供：手机号、车牌号、车型并发送给在线客服，方便后台查询原因，快速帮您解决问题。"},{id:"wecar0211",category:"wecar02",q:"小程序绑定信息，显示'提交失败，请稍后重试'怎么办？",a:"您好，请提供车牌号发送给在线客服，客服人员会尽快帮您解决问题。"},{id:"wecar0212",category:"wecar02",q:"为何小程序车牌号绑定不了，输入车牌提交还是没有更新？",a:"您好，请提供：手机号、车型、车牌号等信息发送给在线客服，客服人员会尽快帮您解决问题。"},{id:"wecar0213",category:"wecar02",q:"一个微信号可以绑定几辆车？",a:"您好，一个微信号可以绑定5辆车。"},{id:"wecar0214",category:"wecar02",q:"如何修改手机号？",a:"您好，您可以在小程序左上角找到“我”--用户信息下方的“修改手机号”进行修改。"},{id:"wecar0215",category:"wecar02",q:"发送位置车机收不到怎么办？",a:"您好，您需要提供一下，车牌号、手机号、发送位置的时间给在线客服，客服人员会尽快帮您解决问题。"},{id:"wecar0216",category:"wecar02",q:"绑定小程序时车主验证显示“验证失败，该车机暂未激活，暂时无法绑定”？",a:"无法绑定的情况是由于汽车厂商发出的系统版本有问题，导致车联的SDK获取的不是正式的vin码，您可以联系车场刷真实的vin码，升级后即可正常使用。"},{id:"wecar0217",category:"wecar02",q:"小程序里的车辆信息是否可以修改？",a:"您好，小程序车辆信息里面的所有内容都是可以修改的。"},{id:"wecar0218",category:"wecar02",q:"如何获取wecarid？",a:"您好，请在车机中找到腾讯地图APP，进入设置页面--设置--关于--长按关于，即可获取您的wecarid信息。"},{id:"wecar0219",category:"wecar02",q:"QQ音乐如何发送到车机上？",a:"1.首先，将歌曲发送给微信联系人;2.长按音乐--打开--我的车发送;3.在车机上接收音乐并播放。"},{id:"wecar0220",category:"wecar02",q:"我是宝马车主，我想注册腾讯我的车时提示车牌被占用怎么办？",a:"由于您的车是宝马车型，腾讯侧与宝马有过协议约定：如用户已在宝马开通服务后，将无法在【腾讯我的车】注册信息。您可以根据自己使用需求，选择宝马App智慧停车功能，或者关闭智慧停车功能，注册使用【腾讯我的车】小程序相关服务。"},{id:"wecar0221",category:"wecar02",q:"途迹为什么不更新了？",a:"您好，请确认以下影响途迹更新的关键点 ：① 车机端登录的账号和小程序上登录的账号是否一致 ② 车机是否无网络信号 ③车机端的轨迹记录开关是否未打开。"},{id:"wecar0222",category:"wecar02",q:"如何使用途迹功能？",a:"您好，在车机中找到腾讯地图，腾讯随行，爱趣听，车载微信（该APP都是出厂自带，暂不支持自行下载，如果没有这些小场景代表该车型暂时不支持途迹功能，后续会完善更多车型）打开微信扫描上面的二维码，→手机微信扫码登录→点击车主认证模板消息通知→绑定车相关信息，然后将车机端上腾讯地图APP→设置→轨迹记录的开关打开，在”腾讯我的车“小程序中，途迹功能处点击激活即可。"},{id:"c0201",category:"c02",q:"平台购买得洗车券到店无法核销怎么办？",a:"您好，非常抱歉给您带来的不便，您可以拨打页面上的客服电话，或者直接发给我们您的订单截图，我们核实后会主动与您联系！"},{id:"c0202",category:"c02",q:"优惠洗车服务怎么用？",a:"您好，您可以在门店详情中购买洗车券，致电商家预约后，即可到店洗车。"},{id:"c0203",category:"c02",q:"洗车订单出现问题怎么办？",a:"您好，您可以直接拨打详情页的客服电话沟通退款事宜。"},{id:"c0204",category:"c02",q:"洗车费用怎么支付？",a:"您好，请您在门店详情选择符合您车型的洗车券后完成支付。"},{id:"c0205",category:"c02",q:"怎么查询周边洗车网点？",a:"您好，您可以点击车主服务-优惠洗车来查看附近的洗车网点，洗车网点详情页显示该店铺提供的服务列表及价格，下单成功可导航至洗车店进行洗车服务。"},{id:"c0206",category:"c02",q:"洗车订单在哪里？",a:"您好，您可以在服务订单中查看您的洗车订单。"},{id:"wecar0401",category:"wecar04",q:"加油卡充值每天充值次数有限制吗？",a:"您好，中石化同IC卡账号，每日最多充值9次，超出充值次数IC卡账户会被官方系统限制，无法充值成功；中石油暂无限制。"},{id:"wecar0402",category:"wecar04",q:"加油卡充值充错账号怎么办？",a:"您好，如充错账号，支付资金无法返还，请慎重充值。"},{id:"wecar0403",category:"wecar04",q:"加油卡充值多久可以到账？",a:"您好，一般1-30分钟左右即可到账，成功后用户需在加油站完成圈存后加油使用（多用户IC卡需要先办理预分配，再圈存）。"},{id:"wecar0404",category:"wecar04",q:"加油卡充值状态为充值中迟迟没有到账？",a:"您好，如超过24小时仍未到账，可能为中石化官方系统数据传输问题或官方维护导致，请您直接通过客服热线4001117500与我们客服联系，或直接联系中石化官方客服热线区号+95105888/91505988。"},{id:"wecar0405",category:"wecar04",q:"油卡充值失败，退款没有到账？",a:"您好，如充值失败，退款将在7个工作日内退还至原支付通道，如对充值或退款有任何疑问，可联系服务商客服热线：4001117500。"},{id:"wecar0406",category:"wecar04",q:"加油怎么开发票？",a:"您好，在加油'订单详情'页内，可开具电子发票，点击'电子发票'按钮跳转至'开票'页，可根据个人或者企业开具电子发票。"},{id:"wecar0407",category:"wecar04",q:"加油订单怎么退款？",a:"您好，详情页可以拨打客服电话沟通退款事宜。"},{id:"wecar0408",category:"wecar04",q:"加油卡充值是否可以开具发票？",a:"您好，本代充值服务由代理商为您提供，代充服务暂无法提供发票，充值成功无法提供退款服务，请慎重充值。"},{id:"wecar0409",category:"wecar04",q:"加油卡充值支持什么类型的加油卡？",a:"您好，中石化仅支持状态正常的主卡充值，副卡、损坏卡、挂失卡、卡号不存在等无法充值；中石油仅支持90开头个人记名卡充值。"},{id:"wecar0410",category:"wecar04",q:"加油订单信息怎么看？",a:"您好，请您在小程序中找到“我”--服务订单，查看您的加油订单情况。"},{id:"wecar0411",category:"wecar04",q:"怎么开通加油免密支付？",a:"您好，请您在小程序中找到“我”--车辆管理--加油服务管理--打开智慧加油免密支付开关即可。"},{id:"wecar0412",category:"wecar04",q:"智慧加油服务怎么开通？",a:"您好，请在我的车小程序中找到智慧加油服务，点击立即开通并同意账号授权，即可完成开通服务。"},{id:"wecar0413",category:"wecar04",q:"怎么关闭加油服务？",a:"您好，请您在小程序中找到“我”--车辆管理--加油服务管理--关闭加油服务即可。"},{id:"wecar0414",category:"wecar04",q:"加油金额可以设置么？我每次想加油200元，可以设置吗？",a:"您好，请您在小程序中找到“我”--车辆管理--加油服务管理--设置默认加油金额即可。"},{id:"wecar0415",category:"wecar04",q:"智慧加油服务可以设置油品吗？",a:"您好，请请您在小程序中找到“我”--车辆管理--加油服务管理--选择默认油品即可。"},{id:"wecar0501",category:"wecar05",q:"怎么发起集结？",a:"您好，您可以通过小程序或车机发起集结。通过车机创建集结后，手机可收到模板消息，点击模板消息，加入共享。"},{id:"wecar0502",category:"wecar05",q:"集结怎么邀请好友？",a:"您好，您可以点击邀请图标后，从联系人列表中选择好友或群组，发送集结邀请，邀请以小程序形式发送到微信对话中，好友通过点击小程序可以加入集结。"},{id:"wecar0503",category:"wecar05",q:"集结有效期多久？",a:"您好，集结的有限期限是1天。"},{id:"wecar0504",category:"wecar05",q:"手机和车机端集结位置不太一样怎么办？",a:"您好，如果手机和车机端同时加入集结，以车机端位置为准。"},{id:"wecar0601",category:"wecar06",q:"优惠加油如何使用？",a:"您好，您可以根据油号选择合适的油站，导航驾车前往到油站后向加油员确认油枪与金额后进行加油。"},{id:"wecar0602",category:"wecar06",q:"如何购买优惠加油？",a:"您好，您可以在小程序中选择油号油枪--选择油枪--输入金额--完成支付享受优惠折扣--导航前往油站加油。"},{id:"wecar0603",category:"wecar06",q:"优惠加油服务个人发票如何开取？",a:"您好，点击左上角“我”中的服务订单--选择“加油”--选择需要开发票的订单--选择“申请发票”--选择“个人”--填写发票抬头--选择发票内容--提交申请--填写发票接收邮箱--实时接收电子发票。"},{id:"wecar0604",category:"wecar06",q:"优惠加油服务企业发票如何开取？",a:"您好，点击左上角“我”中的服务订单--选择“加油”--选择需要开发票的订单--选择“申请发票”--选择“企业”--填写发票抬头--填写税号--选择发票内容--提交申请--填写发票接收邮箱--实时接收电子发票。"},{id:"wecar0605",category:"wecar06",q:"优惠加油服务申请退款什么时候到账？",a:"您好，您的退款将于订单处理完毕后/被取消后 1-7 个工作日内退回原支付账户，请您注意查收。"},{id:"wecar0606",category:"wecar06",q:"如何申请退款？",a:"您好，点击左上角“我”中的服务订单--选择“加油”--选择需要申请退款的订单--选择申请退款--1-7个工作日退还到支付方请您注意查收。"},{id:"wecar0701",category:"wecar07",q:"驾照国际翻译件与新西兰当地办理得NZTA翻译认证件有什么不一样？",a:"与本地办理的完全一样，租租车在新西兰旅游局和交通部调整新政后，第一时间与NZTA翻译认证取得联系，称为国内首家与NZTA合作的平台。"},{id:"wecar0702",category:"wecar07",q:"我在国外买了车，可以拿着驾照国际翻译件上路吗？",a:"驾照国际翻译件仅供境外租车使用，在国外买车或长期居住建议您考取当地的驾驶执照。"},{id:"wecar0703",category:"wecar07",q:"如果境外车行不认可驾照国际翻译件，取车被拒怎么办？",a:"若您在租租车预订车辆，由于支持驾照国际翻译件的境外车行（租车详情页-租车流程-查看租车必备材料里查阅）不认可导致取车被拒，租租车承诺免费为您从其它车行租赁同等级同时间同保险套餐得车辆，产生额外租金实际费用由租租车承担。"},{id:"wecar0704",category:"wecar07",q:"驾照国际翻译件适用于那些用户？",a:"驾照国际翻译件仅适用于短期海外旅游租车的中国公民。长期旅居海外用户，如华侨、留学生等不适用。"},{id:"wecar0705",category:"wecar07",q:"我已经办理驾照国际译件，是否需要重新办理？",a:"若您出行目的地非新西兰，持有旧版驾照国际翻译件可以正常租车自驾。（查询使用范围）若您将前往新西兰自驾，需要重新申请办理含有NZTA翻译认证的驾照国际翻译件。已办理的用户可免费重新办理，仅需支付邮费即可。"},{id:"wecar0706",category:"wecar07",q:"我是可以直接用驾照国际翻译件租车吗？",a:"不可以，驾照国际翻译件是您所持本国驾照的规范多国文字翻译件，需要和您的有效中国驾照原件一同初试，才能再门店成功取车，缺一不可。*驾照国际翻译件是对您所持本国驾照的规范多国文字翻译件，在任何情况下都不能代替您本国驾照得行驶许可资格和受管辖责任。"},{id:"wecar0707",category:"wecar07",q:"快递地址和驾照地址是要填一样的吗？",a:"快递地址是您的收件地址，驾照地址是您驾照上的地址。"},{id:"wecar0708",category:"wecar07",q:"什么是驾照国际翻译件，有什么用途？",a:"驾照国际翻译件，是由境外自驾游互联网平台租租车推出，由NAATI（澳大利亚翻译资格认可局）、NZTA（新西兰交通部）、德国高级法院、法国上诉法院、西班牙外交部联合翻译认证，依据《联合国道路交通公约》并严格按照国际标准将中国驾照翻译成9国语言的标准驾照翻译文件。持有此份驾照国际翻译件的用户，可凭中国大陆驾照原件及该驾照国际翻译件再全球200多个国家轻松租车。"},{id:"wecar0709",category:"wecar07",q:"我没有租车，可以预订驾照国际翻译件吗？",a:"您不租车您也可以领取驾照国际翻译件。但本证需配合您的有效中国驾照原件一同出示，且仅供境外租车使用。"},{id:"wecar0710",category:"wecar07",q:"驾照国际翻译件可以在哪些国家和地区使用呢？",a:"在租租车预订近200个国家和地区得车辆（香港、澳门、日韩、印度、斯里兰卡、捷克等地区与台湾部分车行不适用）。*具体车行支持可在租车详情页-租车流程-查看租车必备材料里查阅。"},{id:"wecar0711",category:"wecar07",q:"驾照国际翻译件上的NZTA翻译认证有何作用？",a:"NZTA是新西兰交通部的简称，带有NZTA翻译认证的照国际翻译件是受新西兰交通部第一批认证的驾照翻译件。持有驾照原件+驾照国际翻译件（含NZTA翻译认证）可在新西兰全地区合法租车自驾。"},{id:"wecar0712",category:"wecar07",q:"收到驾照国际翻译件后，我还需要有什么操作嘛？",a:"打开驾照国际翻译件最后一页，在PHOTO区粘贴驾驶员的免冠白底证件照（一寸或两寸均可），DRIVER'S SIGNATURE  上方签署驾驶员中文姓名。"},{id:"wecar0713",category:"wecar07",q:"驾照翻译件需要提前多少天预订呢？",a:"根据制作时间及快递寄送时间，普通配送在7个工作日内发送，加急配送24小时内发送。"},{id:"wecar0714",category:"wecar07",q:"驾照轨迹翻译件有效期多久？",a:"国驾照国际翻译件有效期与驾驶证有效期一致。到期后可免费续领，只需要支付快递费用。"},{id:"wecar0715",category:"wecar07",q:"国家驾照和驾照国际翻译件有什么区别？",a:"国际驾照不等同驾照国际翻译件，但两者都是驾照的辅助翻译认证文件，在境外使用时均需配合驾照原件同时使用。（1）'国际驾照'（Internet Driver Permit)本身只是一份本国有效驾照的翻译文件，是本国驾驶员在它拥有驾驶资格的证明。根据《联合国道路交通公约》（CONVENTION ON ROAD TRAFFIC),授权相关得国际组织签发给已经在本国拥有驾照的驾驶员。其主要目的是消除驾驶员在他国驾车时，由于语言和各国对驾照有不同要求而遇到的障碍，同时有效的帮助其他国家相关执法人员读懂该驾驶员的姓名、地址、准驾车型等必要信息。IDP必须由驾驶员同时持有效得本国驾照一并出示才有效，且仅限于在《联合国道路交通公约》的缔约方之间使用。（2）由于历史原因，中国大陆并未加入《联合国道路交通公约》，因此国人无法取得'国际驾照IDP'。但除了'国际驾照IDP'以外，各个国家和地区也支持使用其它的翻译认证方式配合中国驾照在当地使用，驾照国际翻译件正式在此基础上退出，经多项权威翻译认证，取得了全球多国旅游局和交通管理部门的认可，确保用户使用无忧，目前国际驾照翻译件已经帮助超过1000万的中国游客顺利在全球200个国家和地区租车自驾。"},{id:"1801",category:"c18",q:"如何申请线下纸质版挪车码？",a:"您好，请在【腾讯我的车】小程序首页--点击挪车码--直接购买即可。"},{id:"1802",category:"c18",q:"如何查看物流信息？",a:"下单后约在2~3个工作日左右发货，周末及节假日顺延，若遇特殊情况，如疫情、汛情、收货地物流网点异常、活动促销等情况，发货时间可能延长，查看订单及物流状态：点击“小程序左上角头像标识——我的订单——挪车码订单”，即可查看订单状态，以及物流单号；发货后，“微信服务通知——微信物流助手”也会为你推送物流进展。"},{id:"1803",category:"c18",q:"订单支付成功可以申请退款吗？",a:"您好，由于挪车码属于免费申请，您支付的费用为快递费，因此快递已发出后，暂不支持退款。"},{id:"1804",category:"c18",q:"小程序申请的挪车码订单在哪查看？",a:"您好，完成线上申请后，可点击【腾讯我的车】小程序左上角头像标识--服务订单里查看详情。"},{id:"1805",category:"c18",q:"申请后地址如何修改？",a:"需在【腾讯我的车】小程序左上角头像标识--服务订单里查看挪车码订单当前状态。订单有物流信息后，请您将物流单号+需要修改的信息一并发送给客服，客服收到后会在第一时间为您修改收件信息。（没有物流单号无法修改收件信息）"},{id:"1806",category:"c18",q:"实体挪车码卡片上找不到挪车码？",a:"您好，您收到的挪车码中的二维码就是您的挪车二维码，使用前请扫码绑定车辆激活。"},{id:"1807",category:"c18",q:"如何绑定挪车码？",a:"用手机微信扫挪车帖上的二维码，根据提示填写相关信息即可完成绑定,我们建议将挪车码帖在前挡玻璃内侧，推荐左下方（驾驶员视角），不遮挡视线，他人也容易找到。"},{id:"1809",category:"c18",q:"如何通知您挪车？",a:"他人使用微信扫描挪车帖上的二维码，系统会通过虚拟电话的方式，拨通您绑定的电话号码，双方号码互不可见，充分保证了双方的隐私。"},{id:"1810",category:"c18",q:"绑定信息可以修改吗？",a:"您好，当您需要修改信息时，只需进入“已激活挪车码”页修改即可。"},{id:"1811",category:"c18",q:"挪车码绑定后如何解绑？",a:"您好，可以解绑。需要您在“腾讯我的车”小程序中找到挪车码→点击卡片右上角“...”→选择编辑绑定信息→页面下方点击“解绑挪车码”即可完成解绑。"},{id:"1812",category:"c18",q:"使用腾讯挪车码会产生额外费用吗？",a:"您好，腾讯挪车码在使用过程中没有额外费用 ，仅会在拨叫过程中拨叫方产生正常通话资费。"},{id:"1814",category:"c18",q:"在线DIY打印的挪车码和邮寄的挪车码是不是同一个？",a:"您好，不是。在线DIY打印的挪车码和邮寄的挪车码是两个不同编号的挪车码，如果已经绑定了DIY打印的挪车码，再想使用邮寄的挪车码，则需要使用微信重新扫码绑定。"},{id:"1815",category:"c18",q:"在线DIY打印的码和购买的码有何不同？",a:"购买挪车码为特殊材料制作，采用静电帖不粘胶，不损坏车挡玻璃的内帖膜，在线DIY生成的挪车码，需要自行打印，而一般纸质容易损坏。"},{id:"1816",category:"c18",q:"在线DIY打印挪车码可以打印多次吗？",a:"可以的。如果纸张损坏了，可以再次用同一张图片打印使用。"},{id:"1817",category:"c18",q:"在线DIY打印的挪车码激活之后，打印的图片丢失，在哪里可以找回当初的挪车码图片？",a:"可以在小程序- 挪车码中，点击挪车码卡片的右上角“更多”，选择“查看挪车码图片”，再次保存后打印使用。"},{id:"1818",category:"c18",q:"单个用户可以申请多个DIY挪车码吗？",a:"可以的，但是需要用户先将首次申请的挪车码激活后，才能继续申请新的DIY挪车码"},{id:"1819",category:"c18",q:"挪车电话如何进行回拨？",a:"微信-我-支付-出行服务-点击蓝色车卡“爱车详情'-找到“挪车码”卡片进入回拨页面。为了双方隐私，所展示电话均为虚拟号，且只有2个小时左右的有效期。如有需要请尽快回拨~"},{id:"1820",category:"c18",q:"在线打印的DIY挪车码和邮寄的挪车码是不是同一个？",a:"您好，不是。在线打印DIY码激活后，再次申领的邮寄挪车码是全新的码，到手后需要使用微信重新扫码绑定。"},{id:"wecar0901",category:"wecar09",q:"爱趣听会员都有什么权益？",a:"您好，爱趣听会员目前包含QQ音乐会员，购买之后，可以手机车机同享QQ音乐豪华绿钻，畅享会员曲库，收听SQ和HQ无损音乐。"},{id:"wecar0902",category:"wecar09",q:"如何购买爱趣听会员？",a:"您好，有两种购买方法：\n1、手机：在'腾讯我的车'微信小程序里，点击'头像-爱趣听会员'，即可进入购买页面。\n2、车机：如果爱趣听版本大于V2.6及以上，在车机上点击'头像-立即登录'，登录后点击'立即开通/立即续费'，会弹出'会员购买二维码'，使用'手机'微信扫码即可购买；如果版本小于V2.6，暂不支持车机购买，建议您使用手机购买，购买后'重启爱趣听'即可畅听会员歌曲。\n*版本查看：点击'头像-关于我们'，或点击'头像-设置-关于爱趣听'。"},{id:"wecar0903",category:"wecar09",q:"为什么我无法购买爱趣听会员？",a:"您好，爱趣听支持所有安装用户购买会员，如无法购买，请在使用爱趣听之后，第2天再尝试购买。如无法解决，请您联系人工客服。"},{id:"wecar0904",category:"wecar09",q:"如何查看我的爱趣听会员有效期？",a:"在'腾讯我的车'微信小程序里，点击'头像-爱趣听会员'，即可进入会员页面，查看会员有效期；"},{id:"wecar0905",category:"wecar09",q:"如何在爱趣听找到'我在QQ音乐收藏的歌曲和歌单'？",a:"您好，请先登录爱趣听，在绑定QQ音乐账号时，请选择常用的'微信/QQ'号绑定，然后在爱趣听首页'我喜欢的歌'或者'收藏订阅'里，就可以找到本账号在QQ音乐收藏的歌曲。如无法解决，请您联系人工客服。"},{id:"wecar0906",category:"wecar09",q:"爱趣听如何切换绑定的QQ音乐/喜马拉雅/微信读书等账号？",a:"您好，请在车机上，点击'头像-服务绑定'，选择需要切换账号的服务，点击解除绑定后，再重新绑定新账号即可。如无法解决，请您联系人工客服。"},{id:"wecar0907",category:"wecar09",q:"登录爱趣听时，车机上'登录二维码无法显示'怎么办？",a:"您好，网络异常会影响二维码显示，请您先把车辆移动到网络较好的位置进行尝试，并在车机设置界面，将车机时间设置为与'网络时间'一致，重启车机，登录爱趣听；如问题仍未解决，请与4S店和运营商确认车机流量卡状态是否正常，或联系人工客服。"},{id:"wecar0908",category:"wecar09",q:"登录爱趣听时，手机上显示'二维码已过期'怎么办”？",a:"您好，您可以在车机设置界面，将车机时间设置为与'网络时间'一致，然后重启车机，重新登录爱趣听。如无法解决，请您联系人工客服。"},{id:"wecar0909",category:"wecar09",q:"登录爱趣听时，手机显示'切换账号'，但是无法切换怎么办？",a:"您好，请在车机上:\n1、如果爱趣听版本小于V2.7及以下版本，点击头像-设置-关于我们-长按'爱趣听图标'几秒，将带设备信息的页面拍照，联系人工客服，留言'爱趣听无法切换账号'，客服会为您切换账号。\n2、如果爱趣听版本大于V2.7版本，点击头像-设置-设备与隐私，将带设备信息的页面拍照，联系人工客服，留言'爱趣听无法切换账号'，客服会为您切换账号。\n*版本查看：点击'头像-关于我们'，或点击'头像-设置-关于爱趣听'。"},{id:"wecar0910",category:"wecar09",q:"登录爱趣听时，提示'QQ音乐账号绑定已过期'，扫码续绑成功后仍无法使用怎么办？",a:"您好，请在车机上:\n1、如果爱趣听版本小于2.7及以下版本，点击头像-设置-长按'爱趣听图标'几秒，将带设备信息的页面拍照，然后联系人工客服，留言'QQ音乐账号绑定过期'，客服会为您解决。 \n2、如果爱趣听版本大于2.7版本，点击头像-设置-设备与隐私，将带设备信息的页面拍照，然后联系人工客服，留言'QQ音乐账号绑定过期'，客服会为您解决。\n*版本查看：点击'头像-关于我们'，或点击'头像-设置-关于爱趣听'。"}];
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/faq/logic/data.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/faq/logic/data.test.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=function(e){if(e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=t();if(r&&r.has(e))return r.get(e);var n={},f=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o)){var i=f?Object.getOwnPropertyDescriptor(e,o):null;i&&(i.get||i.set)?Object.defineProperty(n,o,i):n[o]=e[o]}n.default=e,r&&r.set(e,n);return n}(require("./data"));function t(){if("function"!=typeof WeakMap)return null;var e=new WeakMap;return t=function(){return e},e}describe("",(function(){test("faqList是一个数组",(function(){expect(e.faqList).toBeInstanceOf(Array)}))}));
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/faq/logic/data.test.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/faq/logic/main.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t,e=require("../../../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../../../@babel/runtime/helpers/slicedToArray"),n=(t=require("../../../../../@babel/runtime/regenerator"))&&t.__esModule?t:{default:t},i=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),o=require("./data");var a,c=getApp({allowDefault:!0}).tms,s=c.createRequest(),u={getMergedLocation:c.getUserLocation},f=c.getRealtimeLogManager(),g=c.getReporter().report,h={getUserId:(a=i(n.default.mark((function t(){var e,r;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,c.getLoginInfo();case 2:return e=t.sent,r=e.userId,t.abrupt("return",r);case 5:case"end":return t.stop()}}),t)}))),function(){return a.apply(this,arguments)})};exports.default={category:{},hotList:[],faqList:[],initDat:function(){this.category=o.category,this.hotList=o.hotList,this.faqList=o.faqList},fetchConfig:function(){return i(n.default.mark((function t(){var e,i,o,a,c,g,d,l,p,v,y,L,m,b,x,q;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e={},t.prev=1,t.next=4,u.getMergedLocation();case 4:e=t.sent,t.next=11;break;case 7:t.prev=7,t.t0=t.catch(1),f.error("getMergedLocation err",t.t0),e={cityName:"",province:""};case 11:return console.log("getMergedLocation ",e),t.prev=12,t.next=15,h.getUserId();case 15:return i=t.sent,a=[o="/mycar/me/faq"],g=(c=e||{}).cityName,d=void 0===g?"":g,l=c.province,p=wx.getAccountInfoSync(),v=p.miniProgram.appId,y=JSON.stringify({city:d,appId:v,province:l}),t.next=23,s.post("marketing/config",{userId:i,configPaths:a,extendAttrs:y});case 23:return L=t.sent,m=L.resData,b=m.filter((function(t){return t.configPath===o})),x=r(b,1),q=x[0],t.abrupt("return",JSON.parse(q.configValue));case 29:return t.prev=29,t.t1=t.catch(12),f.error("FAQ fetchConfig Error:",t.t1),t.abrupt("return",null);case 33:case"end":return t.stop()}}),t,null,[[1,7],[12,29]])})))()},mergeConfig:function(t){var r=this,n=t.category,i=t.hotList,o=t.faqList;if(n&&Object.keys(n).length>0){var a={};Object.keys(n).forEach((function(t){a[t]=e(e({},r.category[t]),n[t])})),this.category=a}if(i&&i.length>0&&(this.hotList=i),o&&o.length>0){var c={};this.faqList.forEach((function(t){return c[t.id]=t})),o.forEach((function(t){void 0===c[t.id]?c[t.id]=t:t.delete?delete c[t.id]:c[t.id]=e(e({},c[t.id]),t),r.faqList=Object.keys(c).map((function(t){return c[t]}))}))}},fetchHotList:function(){var t=this,e={};this.faqList.filter((function(e){return t.hotList.indexOf(e.id)>=0})).forEach((function(t){e[t.id]=t}));var r=[];return this.hotList.forEach((function(t){void 0!==e[t]&&r.push(e[t])})),r},fetchCategory:function(){var t=this;return Object.keys(this.category).map((function(e){var r=t.category[e];return r.category=e,r}))},fetchCatInfo:function(t){return this.category[t]},fetchFaqList:function(t){return this.faqList.filter((function(e){return String(e.category)===String(t)}))},fetchDetail:function(t){var e=this.faqList.filter((function(e){return String(e.id)===String(t)})),n=r(e,1)[0];return n.categoryName=this.category[n.category],n},goDetail:function(t){wx.navigateTo({url:"detail?id=".concat(t)})},goCooperation:function(){wx.showModal({title:"提示",content:"商务合作请联系 tai@tencent.com\r\n请在邮件中说明合作服务类型、贵公司介绍及业务优势、联系方式",showCancel:!1,confirmText:"关闭",confirmColor:"#333333"}),this.report({26:"T",27:"T018"})},showLoading:function(){wx.showLoading({title:"加载中..."})},hideLoading:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:500;setTimeout((function(){wx.hideLoading()}),t)},report:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};void 0===t[26]&&(t[26]="I");var r=c.getCarManager().getCarInfo(),n=r.wecarId,i=r.channel;return g(e({4:n,11:i},t))}};
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/faq/logic/main.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/aggredriving/common/banner.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=a(require("../../../../../../@babel/runtime/regenerator")),r=require("../../../../../../@babel/runtime/helpers/asyncToGenerator"),n=a(require("./request/api")),t=require("./location/api"),i=require("./route/api");function a(e){return e&&e.__esModule?e:{default:e}}var o=function(e){return e[e.miniprogram=0]="miniprogram",e[e.h5=2]="h5",e[e.embeddedMiniProgram=3]="embeddedMiniProgram",e}(o||{});function u(){return(u=r(e.default.mark((function r(){var i,a,o,u;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,t.getUserLocation)();case 2:return i=e.sent,e.next=5,n.default.post({api:"marketing/banner/list",data:{holderCode:"DJ001",province:i.province,city:i.city},toastErr:!1,needPhone:!1});case 5:return a=e.sent,o=a.success,u=a.data,e.abrupt("return",o?u:null);case 9:case"end":return e.stop()}}),r)})))).apply(this,arguments)}module.exports={getBannerConfig:function(){return u.apply(this,arguments)},bannerJump:function(e){var r=e.redirectType,n=e.mpAppID,t=e.mpPath,a=e.toURL;if(r!==o.miniprogram)if(r!==o.h5){if(r!==o.embeddedMiniProgram)throw new Error("banner的redirectType配置错了吧：".concat(JSON.stringify(e)));(0,i.openEmbeddedMiniprogram)(n,t)}else(0,i.openH5Page)(a);else(0,i.openMiniprogram)(n,t)}};
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/aggredriving/common/banner.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/aggredriving/common/config/api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,r=require("../../../../../../../@babel/runtime/helpers/createForOfIteratorHelper"),t=require("../../../../../../../@babel/runtime/helpers/objectSpread2"),n=(e=require("../../../../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},a=require("../../../../../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../location/api"),u=require("./const"),s=require("../util");var o=getApp().tms,c=null,p=new Map;function l(){return f.apply(this,arguments)}function f(){return(f=a(n.default.mark((function e(){var r,t=arguments;return n.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!(r=t.length>0&&void 0!==t[0]?t[0]:null)){e.next=7;break}if(r.cityCode){e.next=5;break}return e.next=5,(0,i.completePoi)(r);case 5:e.next=10;break;case 7:return e.next=9,(0,i.getUserLocation)();case 9:r=e.sent;case 10:return e.abrupt("return",r.cityCode);case 11:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function d(){return(d=a(n.default.mark((function e(){var r,i,f,d,h=arguments;return n.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=h.length>0&&void 0!==h[0]?h[0]:null,e.next=3,l(r);case 3:return i=e.sent,p.has(i)||(f={shareTitle:"上微信叫代驾，帮你比价又快又省，收藏起来下次用！",shareImageUrl:"https://static.img.tai.qq.com/mp/ops/cdnImg/2022/9/1645608214952_1645608215.png",ignoreCouponNote:!1,addSpWaitTime:15,noticeOptions:null,maxAgreementVersion:u.DefaultProviders[u.DefaultProviders.length-1].id,providers:u.DefaultProviders},d=new Promise(function(){var e=a(n.default.mark((function e(r){var a,u,p,l,d,h,g;return n.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,o.getConfig("/sinan/drive/setting",{cityCode:i},f);case 2:for(a=e.sent,u=[],p=Object.keys(a.providers),l=0,d=p;l<d.length;l++)h=d[l],g=a.providers[h],u.push(t(t({},g),{},{id:Number(h),phone:(0,s.formatPhone)(g.phone)}));a.providers=u,c=a,r(a);case 9:case"end":return e.stop()}}),e)})));return function(r){return e.apply(this,arguments)}}()),p.set(i,d)),e.abrupt("return",p.get(i));case 6:case"end":return e.stop()}}),e)})))).apply(this,arguments)}var h=new Map;function g(){return(g=a(n.default.mark((function e(t){var i,u;return n.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=t.cityCode,h.has(i)||(u=new Promise(function(){var e=a(n.default.mark((function e(t){var a,u,s,c,p,l,f,d,h;return n.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,o.getConfig("/sinan/drive/config",{cityCode:i},[[]]);case 2:a=e.sent,u=new Set,s=r(a);try{for(s.s();!(c=s.n()).done;){p=c.value,l=r(p.showSP);try{for(l.s();!(f=l.n()).done;)d=f.value,h=Number(d.split("::")[0]),u.add(h)}catch(e){l.e(e)}finally{l.f()}}}catch(e){s.e(e)}finally{s.f()}t(Array.from(u.values()));case 7:case"end":return e.stop()}}),e)})));return function(r){return e.apply(this,arguments)}}()),h.set(i,u)),e.abrupt("return",h.get(i));case 3:case"end":return e.stop()}}),e)})))).apply(this,arguments)}var v=[];function m(){return(m=a(n.default.mark((function e(){var r,t;return n.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(0!==v.length){e.next=6;break}return r=[{id:"sus2E9eGhSfeY1Vv5VLR4I-eZdq8NICEUXF1x-3_F-8"},{id:"W06ijZxVzmv-U9mr7EsCKOmhPzQI4tFGeJ6-HTgbXEs"},{id:"6psbYHUc_ztuxeyQRfoglNISP3PShsNGPMgrugqZ9ZM"}],e.next=4,o.getConfig("/sinan/drive/temp",{scene:"on-create-order"},[r]);case 4:t=e.sent,v=t.map((function(e){return e.id}));case 6:return e.abrupt("return",v);case 7:case"end":return e.stop()}}),e)})))).apply(this,arguments)}module.exports={getDriveSetting:function(){return d.apply(this,arguments)},getOpenCitySpList:function(e){return g.apply(this,arguments)},getTemplateIds:function(){return m.apply(this,arguments)},getPageShareParams:function(){var e,r;return{title:(null===(e=c)||void 0===e?void 0:e.shareTitle)||"上微信叫代驾，这里可以领10元红包，收藏起来下次用！",imageUrl:(null===(r=c)||void 0===r?void 0:r.shareImageUrl)||"https://static.img.tai.qq.com/mp/driving/imgs/shareimage-01.png",path:"/launch/launch?target=aggredrivingIndex&from=share"}}};
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/aggredriving/common/config/api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/aggredriving/common/config/const.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var i=function(i){return i[i.unknown_0=0]="unknown_0",i[i.eDaiJia_1=1]="eDaiJia_1",i[i.didiDaiJia_2=2]="didiDaiJia_2",i[i.weiDaiJia_3=3]="weiDaiJia_3",i[i.anDaiJia_4=4]="anDaiJia_4",i[i.xiaotuDaiJia_5=5]="xiaotuDaiJia_5",i[i.xinjuDaiJia_6=6]="xinjuDaiJia_6",i[i.kuaimaDaiJia_10=10]="kuaimaDaiJia_10",i[i.hejunDaiJia_11=11]="hejunDaiJia_11",i[i.xiaokaDaiJia_12=12]="xiaokaDaiJia_12",i}(i||{}),e=[{id:i.eDaiJia_1,name:"e代驾",slogan:"老司机更安全",logo:"https://static.img.tai.qq.com/mp/driving/imgs/dr-splogo-1.png",agreementTitle:"《e代驾服务协议》",agreement:"https://aggretrip.map.qq.com/subdriving/protocol-serve/index.html",phone:"4008103939",priceRule:"https://h5.edaijia.cn/app/price.html?city=${city}"},{id:i.didiDaiJia_2,name:"滴滴代驾",slogan:"靠谱又放心",logo:"https://static.img.tai.qq.com/mp/driving/imgs/dr-splogo-2.png",agreementTitle:"《滴滴代驾服务、隐私政策及录音授权协议》",agreement:"https://page.udache.com/driver-activity-biz/baichuan-policy-agreement/index.html?mode=2&bc_appid=35014&bc_scene=daijiaopen&lang=zh-CN",phone:"4000111666",priceRule:"https://daijia.xiaojukeji.com/m/djpjifei.html?lat=${latitude}&lng=${longitude}"},{id:i.weiDaiJia_3,name:"微代驾",slogan:"更安全更低价",logo:"https://static.img.tai.qq.com/mp/driving/imgs/dr-splogo-3.png",agreementTitle:"《微代驾服务协议》",agreement:"https://m.weidaijia.cn/static/protocol/protocol_user.php",phone:"4000885858",priceRule:"https://m.weidaijia.cn/txpl.php?latitude=${latitude}&longitude=${longitude}"},{id:i.anDaiJia_4,name:"安代驾",slogan:"安全又实惠",logo:"https://static.img.tai.qq.com/mp/driving/imgs/dr-splogo-4.png",agreementTitle:"《安代驾服务协议》",agreement:"https://static.img.tai.qq.com/mp/agreement/driving-sp-4-1.html",phone:"4000093939",priceRule:"https://h5.andaijia.cn/rules/billingRulesTX/?latitude=${latitude}&longitude=${longitude}"},{id:i.xiaotuDaiJia_5,name:"小兔代驾",slogan:"安心到家",logo:"https://static.img.tai.qq.com/mp/driving/imgs/dr-splogo-5.png",agreementTitle:"《小兔代驾用户服务协议》",agreement:"https://static.img.tai.qq.com/mp/agreement/driving-sp-5-1.html",phone:"4001096138",priceRule:"https://xiaotudj.cyzl.com/rights/#/accountingRules?latitude=${latitude}&longitude=${longitude}"},{id:i.xinjuDaiJia_6,name:"新桔代驾",slogan:"安全又便宜",logo:"https://static.img.tai.qq.com/mp/driving/imgs/dr-splogo-6.png",agreementTitle:"《新桔代驾服务协议》",agreement:"https://page.udache.com/driver-activity-biz/baichuan-policy-agreement/index.html?mode=2&bc_appid=50082&bc_scene=daijiaopen&lang=zh-CN#/xpub?cid=110603&cnt_id=21092214213&s=op-json-WsRgqc5G2",phone:"4000000789",priceRule:"https://page.kuaidadi.com/m/newOrangePriceRule.html?lat=${latitude}&lng=${longitude}"},{id:i.kuaimaDaiJia_10,name:"快马联盟",slogan:"快马联盟安全到家",logo:"https://static.img.tai.qq.com/mp/driving/imgs/dr-splogo-10.png",agreementTitle:"《快马联盟服务协议》",agreement:"https://static.img.tai.qq.com/mp/agreement/driving-sp-10-1.html",phone:"4000710666",priceRule:"https://open.kuaimazhixing.com/km/open/charge/tx/rule.html?lat=${latitude}&lng=${longitude}&orderSourceType=${orderSourceType}"},{id:i.hejunDaiJia_11,name:"和骏代驾",slogan:"用心代驾放心回家",logo:"https://static.img.tai.qq.com/mp/driving/imgs/sp-default-logo.png",agreementTitle:"《和骏代驾服务协议》",agreement:"https://static.img.tai.qq.com/mp/agreement/driving-sp-11-1.html",phone:"057126206536",priceRule:"https://tx.heyuapp.cn/h5/team/feetemp?lat=${latitude}&lng=${longitude}&estimateId=${estimateId}&orderId=${orderId}"},{id:i.xiaokaDaiJia_12,name:"小咖代驾",slogan:"小咖联盟快捷安全",logo:"https://djimg.eysaas.com/FqEpWeFnQUDzXIQJCXNAUb-qga8M",agreementTitle:"《小咖代驾服务协议》",agreement:"https://djh5.rvaka.com/#/agreement/UURTMTk3ODIyOTY",phone:"02882733394",priceRule:"https://djh5.rvaka.com/#/charging?estimateId=${estimateId}&orderId=${orderId}"}],a=function(i){return i.image="image",i.h5="h5",i.miniprogram="miniprogram",i.embeddedMiniProgram="embeddedMiniProgram",i}(a||{});module.exports={ProviderId:i,DefaultProviders:e,NoticeRedirectType:a};
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/aggredriving/common/config/const.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/aggredriving/common/coupon/api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../@babel/runtime/helpers/slicedToArray"),t=c(require("../../../../../../../@babel/runtime/regenerator")),r=require("../../../../../../../@babel/runtime/helpers/createForOfIteratorHelper"),n=require("../../../../../../../@babel/runtime/helpers/asyncToGenerator"),u=require("../location/api"),a=require("../config/api"),o=require("../config/const"),i=c(require("../request/api")),s=require("./const");function c(e){return e&&e.__esModule?e:{default:e}}var p=(getApp().tms.getLaunchOptionsSync().query||{}).from,d=void 0===p?"":p;function l(){return f.apply(this,arguments)}function f(){return(f=n(t.default.mark((function e(){var n,u,a,o,c,p,d,l,f,y,m=arguments;return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=m.length>0&&void 0!==m[0]?m[0]:0,u=m.length>1&&void 0!==m[1]?m[1]:s.CouponStatus.all,a=!(m.length>2&&void 0!==m[2])||m[2],e.next=5,i.default.post({api:"dd/api/v2/coupon/list",data:{status:u,cityId:0===n?"":n,spCompanyId:0},toastErr:a,needPhone:!1});case 5:if(o=e.sent,c=o.success,p=o.data,c){e.next=10;break}return e.abrupt("return",[]);case 10:d=[],l=r(p.couponList),e.prev=12,y=t.default.mark((function e(){var r,n,u;return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:r=f.value,n=Number(r.type),u=[],r.spId?r.spId.split(",").forEach((function(e){return u.push(Number(e))})):u.push(Number(r.serviceProviderId)),d.push({discountType:n,spIds:u,name:r.name,remark:r.remark,sn:r.sn,amount:n===s.DiscountType.cash?Number(r.amount/100):Number(r.amount),unit:n===s.DiscountType.cash?"元":"折",couponFromType:Number(r.couponFromType),endTime:r.endTime,status:Number(r.status),stockId:r.stockId});case 5:case"end":return e.stop()}}),e)})),l.s();case 15:if((f=l.n()).done){e.next=19;break}return e.delegateYield(y(),"t0",17);case 17:e.next=15;break;case 19:e.next=24;break;case 21:e.prev=21,e.t1=e.catch(12),l.e(e.t1);case 24:return e.prev=24,l.f(),e.finish(24);case 27:return e.abrupt("return",d);case 28:case"end":return e.stop()}}),e,null,[[12,21,24,27]])})))).apply(this,arguments)}function y(){return(y=n(t.default.mark((function r(n){var i,c,p,d,f,y,m,v=arguments;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=v.length>1&&void 0!==v[1]?v[1]:o.ProviderId.unknown_0,t.next=3,(0,u.completePoi)(n);case 3:return t.next=5,Promise.all([(0,a.getDriveSetting)(n),l(n.cityCode,s.CouponStatus.enable,!1)]);case 5:if(c=t.sent,p=e(c,2),d=p[0],f=p[1],y=f,i!==o.ProviderId.unknown_0&&(y=f.filter((function(e){return e.spIds.includes(i)}))),0!==y.length&&!d.ignoreCouponNote){t.next=13;break}return t.abrupt("return",null);case 13:if(!(m=y.filter((function(e){return e.discountType===s.DiscountType.cash}))).length){t.next=17;break}return m.sort((function(e,t){return t.amount-e.amount})),t.abrupt("return",m[0]);case 17:return m.sort((function(e,t){return e.amount-t.amount})),t.abrupt("return",m[0]);case 19:case"end":return t.stop()}}),r)})))).apply(this,arguments)}function m(){return(m=n(t.default.mark((function e(r,n){var u,a,o;return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,i.default.post({api:"dd/api/v2/coupon/getActivityDetail",data:{from:d,activityId:n,cityId:r.cityCode},toastErr:!1,needPhone:!1});case 2:if(u=e.sent,a=u.success,o=u.data,a){e.next=7;break}return e.abrupt("return",null);case 7:return e.abrupt("return",{name:o.name,activityId:o.activityId,couponCategory:o.couponCategory,couponFromType:o.couponFromType});case 8:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function v(){return(v=n(t.default.mark((function e(r,n){var u,a,o;return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return u=n.couponCategory===s.CouponCategory.single?"dd/api/v2/coupon/queryMcCouponBind":"dd/api/v2/coupon/queryBatchCoupon",e.next=3,i.default.post({api:u,data:{from:d,cityId:r.cityCode,requestId:Date.now(),activityId:n.activityId},toastErr:!1,needPhone:!0});case 3:if(a=e.sent,o=a.success,210004!==a.errCode){e.next=8;break}return e.abrupt("return",!0);case 8:return e.abrupt("return",!o&&null);case 9:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function h(){return(h=n(t.default.mark((function e(r,n){var u,a,o;return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return u=n.couponCategory===s.CouponCategory.single?"dd/api/v2/coupon/bindMcCoupon":"dd/api/v2/coupon/batchCouponBind",e.next=3,i.default.post({api:u,data:{from:d,cityId:r.cityCode,requestId:Date.now(),activityId:n.activityId},toastErr:!1,needPhone:!0});case 3:return a=e.sent,o=a.success,e.abrupt("return",o);case 6:case"end":return e.stop()}}),e)})))).apply(this,arguments)}module.exports={getMaxCoupon:function(e){return y.apply(this,arguments)},getAllCoupons:l,getActivityDetail:function(e,t){return m.apply(this,arguments)},isBindCoupon:function(e,t){return v.apply(this,arguments)},bindCoupon:function(e,t){return h.apply(this,arguments)}};
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/aggredriving/common/coupon/api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/aggredriving/common/coupon/const.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=function(e){return e[e.sp=0]="sp",e[e.business=1]="business",e}(e||{}),n=function(e){return e[e.single=1]="single",e[e.batch=2]="batch",e}(n||{}),s=function(e){return e[e.enable=1]="enable",e[e.used=2]="used",e[e.expire=3]="expire",e[e.all=4]="all",e}(s||{}),u=function(e){return e[e.cash=1]="cash",e[e.discount=2]="discount",e}(u||{});module.exports={CouponFromType:e,CouponStatus:s,DiscountType:u,CouponCategory:n};
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/aggredriving/common/coupon/const.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/aggredriving/common/driver/api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=a(require("../../../../../../../@babel/runtime/regenerator")),r=require("../../../../../../../@babel/runtime/helpers/asyncToGenerator"),t=require("../location/api"),n=a(require("../request/api")),u=require("../order/const"),i=require("../util");function a(e){return e&&e.__esModule?e:{default:e}}function d(){return(d=r(e.default.mark((function r(u){var i,a,d,o,s,c,p,l;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,t.completePoi)(u);case 2:return e.next=4,n.default.post({api:"dd/api/v2/driver/getIdleList",data:{cityCode:u.cityCode,latitude:u.latitude,longitude:u.longitude,limit:10,radius:5e3},toastErr:!1,needPhone:!0});case 4:if(i=e.sent,a=i.success,d=i.data,a){e.next=9;break}return e.abrupt("return",null);case 9:if(o=d.minutesToArrive,s=d.driverNumbers,c=d.idleDriverList,!o&&!s){e.next=15;break}return p=c.map((function(e){return{latitude:Number(e.latitude),longitude:Number(e.longitude)}})),l="",o>0?l="司机最快".concat(o,"分钟到达"):s>0&&(l="附近有".concat(s,"个司机")),e.abrupt("return",{minutesToArrive:o,driverNumbers:s,text:l,driverPoints:p});case 15:return e.abrupt("return",null);case 16:case"end":return e.stop()}}),r)})))).apply(this,arguments)}function o(){return(o=r(e.default.mark((function r(t,a,d){var o,s,c,p,l,f;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,n.default.post({api:"dd/api/v2/driver/rideInfo",data:{saasCode:a,spCompanyId:t,orderSourceType:d},toastErr:!0,needPhone:!1});case 2:if(o=e.sent,s=o.success,c=o.data,s){e.next=7;break}return e.abrupt("return",null);case 7:return p={spId:c.serviceProviderId,spCompanyId:c.serviceProviderCompanyId,rideAptitudeUrl:c.rideAptitudeUrl,rideName:c.rideName,servicePhone:(0,i.formatPhone)(c.servicePhone)},d===u.OrderSourceType.driver_1&&(l=c.driverInfo,f=(f=l.labels.split(",").map((function(e){return e.trim()}))).filter((function(e){return e})),p.driverInfo={driverId:l.driverId,driverName:l.driverName,orderNumber:Number(l.orderNumber),newLevel:l.newLevel,pictureUrl:l.pictureUrl,year:Number(l.year),labels:f}),e.abrupt("return",p);case 10:case"end":return e.stop()}}),r)})))).apply(this,arguments)}function s(){return(s=r(e.default.mark((function r(t,u){var i,a;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,n.default.post({api:"dd/api/v2/order/submitDriverScore",data:{orderId:t,orderDriverScore:u},toastErr:!0,needPhone:!1});case 2:return i=e.sent,a=i.success,e.abrupt("return",a);case 5:case"end":return e.stop()}}),r)})))).apply(this,arguments)}module.exports={getIdleDrivers:function(e){return d.apply(this,arguments)},getDriverInfo:function(e,r,t){return o.apply(this,arguments)},submitDriverScore:function(e,r){return s.apply(this,arguments)}};
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/aggredriving/common/driver/api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/aggredriving/common/follow.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=r(require("../../../../../../@babel/runtime/regenerator")),t=require("../../../../../../@babel/runtime/helpers/asyncToGenerator"),n=r(require("./request/api"));function r(e){return e&&e.__esModule?e:{default:e}}var a=getApp().tms.getEnvInfo().client,i={sinan:"wx114696d4586cfa7f",mycar:"wx8328f7e3b01ba169"}[a];function c(){return(c=t(e.default.mark((function t(){var r,a,c;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,n.default.get({api:"user/official/followstatus",data:{appId:i},toastErr:!1,needPhone:!1});case 2:return r=e.sent,a=r.success,c=r.data,e.abrupt("return",a?c.followStatus:null);case 6:case"end":return e.stop()}}),t)})))).apply(this,arguments)}module.exports={getFollowStatus:function(){return c.apply(this,arguments)},getFollowInfo:function(){return{sinan:{notice:"关注公众号，领代驾优惠券包",bannerTitle:"关注腾讯出行服务公众号",bannerSubtitle:"及时掌握最新活动消息和订单情况",bannerImg:"https://aggretrip.map.qq.com/ruqi/img/icon_banner_public.png",h5Url:"https://mp.weixin.qq.com/s/nHYvH6JA43ABhXisj0v85A"},mycar:{notice:"关注公众号，领代驾优惠券包",bannerTitle:"关注「腾讯我的车」公众号",bannerSubtitle:"随时掌握最新活动讯息及订单情况",bannerImg:"https://aggretrip.map.qq.com/subdriving/img/icon_banner_public_mycar.png",h5Url:"https://mp.weixin.qq.com/s?__biz=MzAxMjQ4NjkwMA==&mid=100003137&idx=1&sn=a9dae8a6e8e2c6dc7f78ab31da81aec6&chksm=1bb05cda2cc7d5cc7a042f059861831e3fef122898511d172804ccd611b09de65ec0cf14f1f0#rd"}}[a]}};
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/aggredriving/common/follow.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/aggredriving/common/location/api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=(t=require("../../../../../../../@babel/runtime/regenerator"))&&t.__esModule?t:{default:t},r=require("../../../../../../../@babel/runtime/helpers/asyncToGenerator");var n=getApp().tms.getLocationManager();function i(){for(var t=arguments.length,e=new Array(t),r=0;r<t;r++)e[r]=arguments[r];return e.find((function(t){return t}))}function o(){return(o=r(e.default.mark((function t(){return e.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,n.getLocationDetail();case 3:return t.abrupt("return",t.sent);case 6:return t.prev=6,t.t0=t.catch(0),console.error(t.t0),t.abrupt("return",n.locForNoAuth);case 10:case"end":return t.stop()}}),t,null,[[0,6]])})))).apply(this,arguments)}module.exports={completePoi:function(t){return new Promise((function(e){var r,o=t.latitude,a=t.longitude;t.title=i(t.title,t.name,null===(r=t.poi)||void 0===r?void 0:r.title),t.address=i(t.address,t.title),t.cityName=i(t.cityName,t.city),t.cityCode&&t.cityName&&t.title?e(t):n.getPoiInfo(o,a,1).then((function(r){t.title=i(t.title,r.poi.title,"未知位置"),t.address=i(t.address,t.title),t.cityName=i(t.cityName,r.cityName),t.cityCode=i(t.cityCode,r.cityCode),e(t)})).catch((function(r){console.error(r),t.title=i(t.title,"未知位置"),t.address=i(t.address,t.title),e(t)}))}))},getUserLocation:function(){return o.apply(this,arguments)},cachedHistory:function(t){var e="aggredrive@key_destination",r=wx.getStorageSync(e),n=[];for(r&&(n=JSON.parse(r)),(n=n.filter((function(e){return e.title!==t.title}))).push(t);n.length>5;)n.shift();wx.setStorageSync(e,JSON.stringify(n))}};
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/aggredriving/common/location/api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/aggredriving/common/navbar.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp().tms,n=null;function e(){if(!n){var e=t.getSystemInfoSync(),i=wx.getMenuButtonBoundingClientRect(),g=i.top,o=i.top-e.statusBarHeight,a=e.windowWidth-i.right,d=a,p=i.height;n={paddingTop:g,paddingRight:d,paddingBottom:o,paddingLeft:a,contentHeight:p,offsetHeight:p+g+o}}return n}module.exports={getNavbarStyle:function(){var t=e(),n="height: ".concat(t.contentHeight,"px; ");return n+="padding: ".concat(t.paddingTop,"px ").concat(t.paddingRight,"px ").concat(t.paddingBottom,"px ").concat(t.paddingLeft,"px;")},getNavbarOffsetHeight:function(){return e().offsetHeight}};
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/aggredriving/common/navbar.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/aggredriving/common/order/api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=s(require("../../../../../../../@babel/runtime/regenerator")),r=require("../../../../../../../@babel/runtime/helpers/slicedToArray"),t=require("../../../../../../../@babel/runtime/helpers/createForOfIteratorHelper"),n=require("../../../../../../../@babel/runtime/helpers/asyncToGenerator"),a=s(require("../request/api")),i=require("../location/api"),u=require("../config/api"),o=require("./const"),d=s(require("./util"));function s(e){return e&&e.__esModule?e:{default:e}}var c=getApp().tms,l=c.getReporter();function p(){return(p=n(e.default.mark((function t(){var n,a,i,u;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,Promise.all([f(),m()]);case 2:return n=e.sent,a=r(n,2),i=a[0],u=a[1],(null==i?void 0:i.orderId)!==(null==u?void 0:u.orderId)&&(console.error("undone_order_diff",null==i?void 0:i.orderId,null==u?void 0:u.orderId),l.report2("undone_order_diff",null==i?void 0:i.orderId,null==u?void 0:u.orderId)),e.abrupt("return",i||u);case 8:case"end":return e.stop()}}),t)})))).apply(this,arguments)}function f(){return v.apply(this,arguments)}function v(){return(v=n(e.default.mark((function r(){var t,n,i,u;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,a.default.post({api:"dd/api/v2/order/undoneList",data:{},toastErr:!1,needPhone:!0});case 2:if(t=e.sent,n=t.success,i=t.data,n&&0!==i.orderList.length){e.next=7;break}return e.abrupt("return",null);case 7:return u=i.orderList[0],e.abrupt("return",{orderId:u.orderId,orderState:u.orderState,statusText:d.default.getUndoneOrderStateText(u.orderState)});case 9:case"end":return e.stop()}}),r)})))).apply(this,arguments)}function m(){return h.apply(this,arguments)}function h(){return(h=n(e.default.mark((function r(){var t,n;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,b(1,1);case 2:if((t=e.sent)&&0!==t.length){e.next=5;break}return e.abrupt("return",null);case 5:if(n=t[0],-1!==[o.OrderState.pending_201,o.OrderState.accepted_301,o.OrderState.arrived_401,o.OrderState.startTrip_501,o.OrderState.endTrip_601,o.OrderState.driverReport_701,o.OrderState.cancellationNotPaid_905].indexOf(n.orderState)){e.next=8;break}return e.abrupt("return",null);case 8:return e.abrupt("return",{orderId:n.orderId,orderState:n.orderState,statusText:d.default.getUndoneOrderStateText(n.orderState)});case 9:case"end":return e.stop()}}),r)})))).apply(this,arguments)}function b(e,r){return g.apply(this,arguments)}function g(){return(g=n(e.default.mark((function r(n,i){var u,o,s,c,l,p,f,v;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,a.default.post({api:"dd/api/v2/order/list",data:{pageIndex:n,pageSize:i,orderState:[]},toastErr:!0,needPhone:!0});case 2:if(u=e.sent,o=u.success,s=u.data,o){e.next=7;break}return e.abrupt("return",null);case 7:c=s.orderList,l=[],p=t(c);try{for(p.s();!(f=p.n()).done;)v=f.value,l.push({orderId:v.orderId,createTime:d.default.formatOrderTime(v.createTime),spName:v.serviceProvider||"腾讯代驾出行",origin:v.origin.name,destination:v.destination.name,orderState:v.orderState,stateText:d.default.getOrderStateText(v.orderState,v.orderDriverScore),price:d.default.getOrderPrice(v.orderState,v.settleAmount)})}catch(e){p.e(e)}finally{p.f()}return e.abrupt("return",l);case 12:case"end":return e.stop()}}),r)})))).apply(this,arguments)}function S(){return(S=n(e.default.mark((function t(n){var o,d,s,l,p,f,v,m,h,b,g,S,x,I;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,a.default.post({api:"dd/api/v2/order/detail",data:{orderId:n},toastErr:!1,needPhone:!1});case 2:if(d=e.sent,s=d.success,l=d.data,s){e.next=7;break}return e.abrupt("return",null);case 7:return e.next=9,Promise.all([(0,u.getDriveSetting)(l.origin),(0,i.completePoi)(l.origin),(0,i.completePoi)(l.destination)]);case 9:return p=e.sent,f=r(p,3),v=f[0],m=f[1],h=f[2],b=l.serviceProviderId,g=v.providers.find((function(e){return e.id===b}))||{},S=l.driverInfo,x=(x=S.labels||"").split(",").map((function(e){return e.trim()})),I={distance:Number(S.distance),driverId:S.driverId,driverName:S.driverName,driverPhone:S.driverPhone,labels:x.filter((function(e){return e})),latitude:S.latitude,longitude:S.longitude,newLevel:S.newLevel,orderNumber:S.orderNumber,pictureUrl:S.pictureUrl,serviceProviderId:S.serviceProviderId,year:S.year},e.abrupt("return",{orderId:l.orderId,orderSourceType:l.orderSourceType,orderState:l.orderState,cancelTime:l.cancelTime,cancelTimeFormat:c.formatDateTime(1e3*l.cancelTime),createTime:l.createTime,createTimeFormat:c.formatDateTime(1e3*l.createTime),origin:m,destination:h,orderDriverScore:l.orderDriverScore,settleAmount:Number(l.settleAmount/100),spId:b,spName:l.serviceProvider,spPhone:(null===(o=l.customerServiceInfo)||void 0===o?void 0:o.phone)||g.phone,spLogo:l.serviceProviderLogoUrl||g.logo,driverInfo:b?I:null});case 21:case"end":return e.stop()}}),t)})))).apply(this,arguments)}function x(){return(x=n(e.default.mark((function r(t){var n,i,u;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,a.default.post({api:"dd/api/v2/order/status",data:{orderId:t},toastErr:!1,needPhone:!1});case 2:if(n=e.sent,i=n.success,u=n.data,!i){e.next=7;break}return e.abrupt("return",u.orderState);case 7:return e.abrupt("return",null);case 8:case"end":return e.stop()}}),r)})))).apply(this,arguments)}function I(){return(I=n(e.default.mark((function r(t){var n,i,u,o;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,a.default.post({api:"dd/api/v2/charge/billDetail",data:{orderId:t},toastErr:!0,needPhone:!1});case 2:if(n=e.sent,i=n.success,u=n.data,i){e.next=7;break}return e.abrupt("return",null);case 7:return o={1:"未支付",3:"微信支付",5:"线下支付"},e.abrupt("return",{spId:u.serviceProviderId,endTripTime:c.formatDateTime(1e3*u.endTripTime),payStatus:o[u.payStatus],settleAmount:Number(u.settleAmount/100),chargeInfoList:u.chargeInfoList});case 9:case"end":return e.stop()}}),r)})))).apply(this,arguments)}function T(){return(T=n(e.default.mark((function r(t,n){var i,u,o,d,s,c,l;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,a.default.post({api:"dd/api/v2/order/trace",data:{orderId:t,start:n?n+1:0},toastErr:!1,needPhone:!1});case 2:if(i=e.sent,u=i.success,o=i.data,u){e.next=7;break}return e.abrupt("return",{arrivePoints:[],awaitPoints:[],drivePoints:[],allPoints:[]});case 7:return d=P(o.arrive),s=P(o.await),c=P(o.drive),l=[].concat(d,s,c),e.abrupt("return",{arrivePoints:d,awaitPoints:s,drivePoints:c,allPoints:l});case 12:case"end":return e.stop()}}),r)})))).apply(this,arguments)}function P(e){if(!e)return[];var r,n=e.slice(e.length-50),a=[],i=t(n);try{for(i.s();!(r=i.n()).done;){var u=r.value;a.push({latitude:Number(u.lat),longitude:Number(u.lng),time:u.time})}}catch(e){i.e(e)}finally{i.f()}return a}module.exports={getUndoneOrder:function(){return p.apply(this,arguments)},getOrders:b,getOrderDetail:function(e){return S.apply(this,arguments)},getOrderState:function(e){return x.apply(this,arguments)},getOrderBillDetail:function(e){return I.apply(this,arguments)},getTripTrack:function(e,r){return T.apply(this,arguments)}};
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/aggredriving/common/order/api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/aggredriving/common/order/cancel.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../@babel/runtime/helpers/slicedToArray"),r=u(require("../../../../../../../@babel/runtime/regenerator")),t=require("../../../../../../../@babel/runtime/helpers/asyncToGenerator"),n=u(require("../request/api")),a=require("../user");function u(e){return e&&e.__esModule?e:{default:e}}function s(){return(s=t(r.default.mark((function e(t,a){var u,s;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,n.default.post({api:"dd/api/v2/order/submitCancelReason",data:{orderId:t,cancelReason:a},toastErr:!0,needPhone:!1});case 2:return u=e.sent,s=u.success,e.abrupt("return",s);case 5:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function c(){return(c=t(r.default.mark((function t(){var u,s,c,o,i;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.next=2,Promise.all([n.default.post({api:"dd/api/v2/order/queryTodayCancelNum",data:{},toastErr:!1,needPhone:!0}),(0,a.getUserId)()]);case 2:if(u=r.sent,s=e(u,2),c=s[0],o=s[1],i=-1!==["417735388","417261746","445875394","1230755","1230722","1233679","48946806","352816598","1218857","1224107"].indexOf(o)?100:5,c.success){r.next=10;break}return r.abrupt("return",{maxCount:i,currCount:0});case 10:return r.abrupt("return",{maxCount:i,currCount:c.data.cancelNum});case 11:case"end":return r.stop()}}),t)})))).apply(this,arguments)}function o(){return(o=t(r.default.mark((function e(t){var a,u,s;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,n.default.post({api:"dd/api/v2/charge/getCancelFee",data:{orderId:t},toastErr:!1,needPhone:!0});case 2:if(a=e.sent,u=a.success,s=a.data,u){e.next=7;break}return e.abrupt("return",null);case 7:return e.abrupt("return",s.settleAmount);case 8:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function i(){return(i=t(r.default.mark((function e(t){var a,u;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,n.default.post({api:"dd/api/v2/order/confirmCancel",data:{orderId:t},toastErr:!0,needPhone:!1});case 2:return a=e.sent,u=a.success,e.abrupt("return",u);case 5:case"end":return e.stop()}}),e)})))).apply(this,arguments)}module.exports={submitCancelReason:function(e,r){return s.apply(this,arguments)},getTodayCancelCount:function(){return c.apply(this,arguments)},getCancelFee:function(e){return o.apply(this,arguments)},cancelOrder:function(e){return i.apply(this,arguments)}};
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/aggredriving/common/order/cancel.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/aggredriving/common/order/const.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,r,n=require("../../../../../../../@babel/runtime/helpers/defineProperty"),i=function(e){return e[e.unknown_0=0]="unknown_0",e[e.estimating_1=1]="estimating_1",e[e.pending_201=201]="pending_201",e[e.accepted_301=301]="accepted_301",e[e.arrived_401=401]="arrived_401",e[e.startTrip_501=501]="startTrip_501",e[e.endTrip_601=601]="endTrip_601",e[e.driverReport_701=701]="driverReport_701",e[e.cancellationNotPaid_905=905]="cancellationNotPaid_905",e[e.passengerCancelled_910=910]="passengerCancelled_910",e[e.driverCancelled_920=920]="driverCancelled_920",e[e.serviceCancelled_930=930]="serviceCancelled_930",e[e.dispatchFailed_950=950]="dispatchFailed_950",e[e.finished_999=999]="finished_999",e}(i||{}),d=function(e){return e[e.unknown_0=0]="unknown_0",e[e.driver_1=1]="driver_1",e[e.shop_2=2]="shop_2",e}(d||{}),_=function(e){return e[e.unpaid=130007]="unpaid",e[e.undone=130009]="undone",e}(_||{}),a=function(e){return e[e.unknown=0]="unknown",e[e.user=1]="user",e[e.driver=2]="driver",e[e.system=3]="system",e[e.service=4]="service",e}(a||{}),t=function(e){return e[e.unknown_0=0]="unknown_0",e[e.manualOrder_1=1]="manualOrder_1",e[e.fastOrder_2=2]="fastOrder_2",e[e.pollingOrder_3=3]="pollingOrder_3",e}(t||{}),s=function(e){return e[e.finishEstimate_130=130]="finishEstimate_130",e[e.userCancel_180=180]="userCancel_180",e[e.submitOrder_190=190]="submitOrder_190",e}(s||{}),c=(n(n(n(n(n(n(n(n(n(n(e={},i.pending_201,"派单中"),i.accepted_301,"进行中"),i.arrived_401,"进行中"),i.startTrip_501,"进行中"),i.endTrip_601,"待支付"),i.driverReport_701,"待支付"),i.cancellationNotPaid_905,"已取消"),i.passengerCancelled_910,"已取消"),i.driverCancelled_920,"已取消"),i.serviceCancelled_930,"已取消"),n(n(e,i.dispatchFailed_950,"已取消"),i.finished_999,"已完成")),l=(n(n(n(n(n(n(n(n(n(n(r={},i.pending_201,"行程正在呼叫司机"),i.accepted_301,"司机正在赶来"),i.arrived_401,"司机已到达"),i.startTrip_501,"你有1个行程进行中"),i.endTrip_601,"行程账单获取中"),i.driverReport_701,"行程结束，订单待支付"),i.cancellationNotPaid_905,"行程已取消"),i.passengerCancelled_910,"行程已取消"),i.driverCancelled_920,"行程已取消"),i.serviceCancelled_930,"行程已取消"),n(n(r,i.dispatchFailed_950,"行程已取消"),i.finished_999,"行程已完成"));module.exports={CreateErrorCode:_,OrderState:i,OrderSourceType:d,OrderStateText:c,OrderText:l,CancelSource:a,FastOrderType:t,FastOrderState:s};
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/aggredriving/common/order/const.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/aggredriving/common/order/create.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=i(require("../../../../../../../@babel/runtime/regenerator")),r=require("../../../../../../../@babel/runtime/helpers/asyncToGenerator"),t=i(require("../request/api")),a=require("../location/api"),n=require("../config/const"),d=require("./const");function i(e){return e&&e.__esModule?e:{default:e}}var s=getApp().tms,o=s.getEnvInfo().wxAppId;function u(){return(u=r(e.default.mark((function r(n){var i,u,c,l,m,f,y,v,I,g,x,h,C,S,b;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=n.estimateParams,u=n.spList,c=n.qqMapUserId,l=i.startAddress,m=i.endAddress,f=p(u),e.next=5,(0,a.getUserLocation)();case 5:return y=e.sent,v=s.getLaunchOptionsSync().query||{},I=v.from,g=void 0===I?"":I,e.next=9,t.default.post({api:"dd/api/v2/order/create",data:{appId:o,from:g,estimateSpList:f,agreementVersion:0,mapUserId:c,cityId:l.cityCode,publishLat:y.latitude,publishLng:y.longitude,origin:{address:l.address,latitude:l.latitude,longitude:l.longitude,name:l.title},destination:{address:m.address,latitude:m.latitude,longitude:m.longitude,name:m.title},orderSourceType:i.orderSourceType,saasCode:i.saasCode,saasCodeSpId:i.spId},toastErr:!1,needPhone:!0});case 9:return x=e.sent,h=x.success,C=x.errCode,S=x.errMsg,b=x.data,e.abrupt("return",{success:h,errCode:C,errMsg:S,orderId:null==b?void 0:b.orderId,isUndone:C===d.CreateErrorCode.undone,isUnpaid:C===d.CreateErrorCode.unpaid});case 15:case"end":return e.stop()}}),r)})))).apply(this,arguments)}function p(e){return e.map((function(e){var r=e.rawData,t={bonusSn:r.bonusSn,feeMax:r.feeMax,dynamicFee:r.dynamicFee,dynamicRate:r.dynamicRate,dynamicType:r.dynamicType,estimateId:r.estimateId,isFixedPrice:r.isFixedPrice,estimateSpId:r.serviceProviderId,serviceProviderCompanyId:r.serviceProviderCompanyId};return t.estimateSpId===n.ProviderId.eDaiJia_1&&(t.feeMax=t.feeMax/100,t.dynamicFee=t.dynamicFee/100),t}))}function c(){return(c=r(e.default.mark((function r(a,n){var d,i,s;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return d=p(n),e.next=3,t.default.post({api:"dd/api/v2/order/supplyOrderSpRecord",data:{orderId:a,estimateSpList:d},toastErr:!0,needPhone:!0});case 3:return i=e.sent,s=i.success,e.abrupt("return",s);case 6:case"end":return e.stop()}}),r)})))).apply(this,arguments)}module.exports={createOrder:function(e){return u.apply(this,arguments)},supplyOrderSpRecord:function(e,r){return c.apply(this,arguments)}};
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/aggredriving/common/order/create.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/aggredriving/common/order/estimate.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../@babel/runtime/helpers/objectSpread2"),t=i(require("../../../../../../../@babel/runtime/regenerator")),r=require("../../../../../../../@babel/runtime/helpers/asyncToGenerator"),a=i(require("../request/api")),s=require("../config/api"),n=i(require("./util"));function i(e){return e&&e.__esModule?e:{default:e}}function d(){return(d=r(t.default.mark((function e(r){var i,d,u,o,c;return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!r.spId){e.next=4;break}i=[r.spId],e.next=10;break;case 4:if(!r.checkOpenCity){e.next=10;break}return e.next=7,(0,s.getOpenCitySpList)(r.startAddress);case 7:if(0!==(i=e.sent).length){e.next=10;break}return e.abrupt("return",{notOpenCity:!0,serviceError:!1,items:[]});case 10:return e.next=12,a.default.post({api:"dd/api/v2/charge/estimate",data:{cityId:r.startAddress.cityCode,origin:r.startAddress,destination:r.endAddress,isUseBonus:1,estimateDistance:r.distance,estimateDuration:60*r.duration,estimateAllSp:1,estimateSettledSpIdList:i,orderSourceType:r.orderSourceType,saasCode:r.saasCode},toastErr:!1,needPhone:!0});case 12:if(d=e.sent,u=d.success,o=d.data,u){e.next=17;break}return e.abrupt("return",{notOpenCity:!1,serviceError:!0,items:[]});case 17:return e.next=19,n.default.formatEstimateResult(r.startAddress,o.detail);case 19:return(c=e.sent).sort((function(e,t){return e.cost-t.cost})),e.abrupt("return",{notOpenCity:!1,serviceError:!1,items:c});case 22:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function u(){return(u=r(t.default.mark((function r(s,i){var d,u,o,c,p,m,f,l,y;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,a.default.post({api:"dd/api/v2/charge/confirmEstimate",data:{cityId:s.startAddress.cityCode,origin:s.startAddress,destination:s.endAddress,isUseBonus:1,estimateDistance:s.distance,estimateDuration:60*s.duration,estimateAllSp:1,estimateSettledSpIdList:i.map((function(e){return e.spId})),estimateSpList:i.map((function(t){return e(e({},t.rawData),{},{estimateSpId:t.spId})})),orderSourceType:s.orderSourceType,saasCode:s.saasCode},toastErr:!1,needPhone:!0});case 2:if(d=t.sent,u=d.success,o=d.data,u){t.next=7;break}return t.abrupt("return",!1);case 7:return c=o.detail,t.next=10,n.default.formatEstimateResult(s.startAddress,o.detail);case 10:for(p=t.sent,m=0;m<i.length;m++)f=i[m],l=p[m],f.dynamicFee=l.dynamicFee,f.dynamicRate=l.dynamicRate,y=c[m],f.rawData.dynamicType=y.dynamicType,f.rawData.dynamicFee=y.dynamicFee,f.rawData.dynamicRate=y.dynamicRate,f.rawData.feeMax=y.feeMax;return t.abrupt("return",!0);case 13:case"end":return t.stop()}}),r)})))).apply(this,arguments)}module.exports={getEstimate:function(e){return d.apply(this,arguments)},confirmEstimate:function(e,t){return u.apply(this,arguments)},cacheEstimateInfo:function(e,t,r){var a={orderId:e,params:t,items:r,createTime:Math.floor(Date.now()/1e3)};wx.setStorageSync("aggredriving_order_estimate_result",a)},getEstimateInfoCache:function(e){var t=wx.getStorageSync("aggredriving_order_estimate_result");return(null==t?void 0:t.orderId)===e?{params:t.params,items:t.items,createTime:t.createTime}:{params:null,items:[],createTime:0}}};
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/aggredriving/common/order/estimate.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/aggredriving/common/order/fast.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../@babel/runtime/helpers/slicedToArray"),t=u(require("../../../../../../../@babel/runtime/regenerator")),r=require("../../../../../../../@babel/runtime/helpers/asyncToGenerator"),a=u(require("../request/api")),n=require("../location/api"),s=u(require("./util"));function u(e){return e&&e.__esModule?e:{default:e}}var d=getApp().tms,o=d.getEnvInfo().wxAppId;function i(){return(i=r(t.default.mark((function e(){var r,n,s;return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,a.default.post({api:"dd/api/v2/order/unDoneFastCreateOrder",data:{},toastErr:!1,needPhone:!0});case 2:if(r=e.sent,n=r.success,s=r.data,n&&s.haveUnDoneFastCreateOrder){e.next=7;break}return e.abrupt("return",null);case 7:return e.abrupt("return",{fastOrderId:s.fastCreateOrderId,orderSourceType:s.orderSourceType,spId:s.saasCodeSpId,saasCode:s.saasCode});case 8:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function p(){return(p=r(t.default.mark((function e(r){var n,s,u,d;return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=r.startAddress,e.next=3,a.default.post({api:"dd/api/v2/order/fastCreate",data:{cityId:n.cityCode,origin:{address:n.address,latitude:n.latitude,longitude:n.longitude,name:n.title},appId:o,orderSourceType:r.orderSourceType,saasCodeSpId:r.spId,saasCode:r.saasCode,publishLat:n.latitude,publishLng:n.longitude,serviceProviderCompanyId:r.spCompanyId},toastErr:!0,needPhone:!0});case 3:return s=e.sent,u=s.success,d=s.data,e.abrupt("return",u?d.fastCreateOrderId:null);case 7:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function c(){return(c=r(t.default.mark((function e(r){var n,s,u;return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,a.default.post({api:"dd/api/v2/order/pollingFastCreate",data:{fastCreateOrderId:r},toastErr:!1,needPhone:!0});case 2:if(n=e.sent,s=n.success,u=n.data,s){e.next=7;break}return e.abrupt("return",null);case 7:return e.abrupt("return",u.orderState);case 8:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function f(){return(f=r(t.default.mark((function e(r){var n,s;return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,a.default.post({api:"dd/api/v2/order/modifyFastCreate",data:{fastCreateOrderId:r},toastErr:!0,needPhone:!0});case 2:return n=e.sent,s=n.success,e.abrupt("return",s);case 5:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function l(){return(l=r(t.default.mark((function r(u){var d,o,i,p,c,f;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,a.default.post({api:"dd/api/v2/order/queryFastCreateEstimateResult",data:{fastCreateOrderId:u},toastErr:!1,needPhone:!0});case 2:if(d=t.sent,o=d.success,i=d.data,o){t.next=7;break}return t.abrupt("return",null);case 7:return t.next=9,s.default.formatEstimateResult(null,[i]);case 9:return p=t.sent,c=e(p,1),f=c[0],t.next=14,Promise.all([(0,n.completePoi)(f.rawData.origin),(0,n.completePoi)(f.rawData.destination)]);case 14:return t.abrupt("return",f);case 15:case"end":return t.stop()}}),r)})))).apply(this,arguments)}function h(){return(h=r(t.default.mark((function e(r){var n,s;return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,a.default.post({api:"dd/api/v2/order/cancelFastCreate",data:{fastCreateOrderId:r},toastErr:!0,needPhone:!0});case 2:return n=e.sent,s=n.success,e.abrupt("return",s);case 5:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function y(){return(y=r(t.default.mark((function e(r){var s,u,i,p,c,f,l,h,y,m,C,v;return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return s=r.fastOrderId,u=r.estimateInfo,i=u.rawData,p=i.origin,c=i.destination,e.next=4,(0,n.getUserLocation)();case 4:return f=e.sent,l=d.getLaunchOptionsSync().query||{},h=l.from,y=void 0===h?"":h,e.next=8,a.default.post({api:"dd/api/v2/order/confirmFastCreate",data:{appId:o,from:y,orderId:s,estimateInfo:u.rawData,cityId:p.cityCode,publishLat:f.latitude,publishLng:f.longitude,origin:p,destination:c,orderSourceType:r.orderSourceType,saasCode:r.saasCode,saasCodeSpId:r.spId,serviceProviderCompanyId:r.spCompanyId},toastErr:!0,needPhone:!0});case 8:return m=e.sent,C=m.success,v=m.data,e.abrupt("return",C?v.orderId:null);case 12:case"end":return e.stop()}}),e)})))).apply(this,arguments)}module.exports={getUndoneFastOrder:function(){return i.apply(this,arguments)},fastCreate:function(e){return p.apply(this,arguments)},getFastOrderState:function(e){return c.apply(this,arguments)},modifyFastOrder:function(e){return f.apply(this,arguments)},getFastEstimate:function(e){return l.apply(this,arguments)},cancelFastOrder:function(e){return h.apply(this,arguments)},confirmFastCreate:function(e){return y.apply(this,arguments)}};
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/aggredriving/common/order/fast.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/aggredriving/common/order/mockdata.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/aggredriving/common/order/mockdata.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/aggredriving/common/order/pay.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=n(require("../../../../../../../@babel/runtime/regenerator")),r=require("../../../../../../../@babel/runtime/helpers/asyncToGenerator"),t=n(require("../request/api"));function n(e){return e&&e.__esModule?e:{default:e}}var a=getApp().tms,p=a.getEnvInfo().wxAppId;function u(){return(u=r(e.default.mark((function r(n){var u,i,s,c;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,a.getMycarPubOpenId();case 2:return u=e.sent,e.next=5,t.default.post({api:"dd/api/v2/pay/apply/weixin",data:{appId:p,orderId:n,wxOpenId:u},toastErr:!0,needPhone:!1});case 5:if(i=e.sent,s=i.success,c=i.data,s){e.next=10;break}return e.abrupt("return",null);case 10:return e.abrupt("return",{nonceStr:c.nonceStr,paySign:c.paySign,signType:c.signType,timeStamp:c.timeStamp,package:"prepay_id=".concat(c.prepayId)});case 11:case"end":return e.stop()}}),r)})))).apply(this,arguments)}module.exports={getPayInfo:function(e){return u.apply(this,arguments)}};
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/aggredriving/common/order/pay.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/aggredriving/common/order/util.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e,r=(e=require("../../../../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},t=require("../../../../../../../@babel/runtime/helpers/createForOfIteratorHelper"),a=require("../../../../../../../@babel/runtime/helpers/asyncToGenerator"),n=require("./const"),i=require("../config/api");var o=getApp().tms;function u(){return(u=a(r.default.mark((function e(a,n){var o,u,c,d,s;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,i.getDriveSetting)(a);case 2:o=e.sent,u=[],c=t(n),e.prev=5,s=r.default.mark((function e(){var t,a,n,i,c;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:t=d.value,a=t.serviceProviderId,n=o.providers.find((function(e){return e.id===a}))||{},i=t.serviceProviderSlogan||n.slogan,c=t.serviceProviderLogoUrl||n.logo,u.push({spId:a,index:0,select:!1,logo:c,spName:t.serviceProvider,slogan:i,isFixedPrice:1===t.isFixedPrice,cost:Math.round(t.estimatePrice/100),isDynamicPrice:t.dynamicFee>0||t.dynamicRate>0,dynamicFee:Number((t.dynamicFee/100).toFixed(1)),dynamicRate:t.dynamicRate>0?t.dynamicRate+1:0,discount:Number(Math.abs((t.couponDeductAmount||0)/100).toFixed(2)),rawData:t});case 6:case"end":return e.stop()}}),e)})),c.s();case 8:if((d=c.n()).done){e.next=12;break}return e.delegateYield(s(),"t0",10);case 10:e.next=8;break;case 12:e.next=17;break;case 14:e.prev=14,e.t1=e.catch(5),c.e(e.t1);case 17:return e.prev=17,c.f(),e.finish(17);case 20:return u.sort((function(e,r){return e.cost-r.cost})),u.forEach((function(e,r){return e.index=r})),e.abrupt("return",u);case 23:case"end":return e.stop()}}),e,null,[[5,14,17,20]])})))).apply(this,arguments)}exports.default={getUndoneOrderStateText:function(e){return n.OrderText[e]},getOrderStateText:function(e,r){return e===n.OrderState.finished_999?r>0?"已完成":"待评价":n.OrderStateText[e]},getOrderPrice:function(e,r){return r&&(e===n.OrderState.driverReport_701||e===n.OrderState.finished_999||e===n.OrderState.cancellationNotPaid_905)?r/100:0},formatOrderTime:function(e){var r=new Date(1e3*e);return r.getFullYear()===(new Date).getFullYear()?o.formatDateTime(r,"MM月dd日 hh:mm"):o.formatDateTime(r,"yy年MM月dd日 hh:mm")},formatEstimateResult:function(e,r){return u.apply(this,arguments)}};
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/aggredriving/common/order/util.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/aggredriving/common/request/api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e,t=require("../../../../../../../@babel/runtime/helpers/objectSpread2"),r=(e=require("../../../../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},a=require("../../../../../../../@babel/runtime/helpers/asyncToGenerator"),s=require("../sign"),n=require("./const");var u=getApp().tms,o=u.createRequest(),c=u.getRealtimeLogManager(),d="";function i(){return p.apply(this,arguments)}function p(){return(p=a(r.default.mark((function e(){return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!d){e.next=2;break}return e.abrupt("return",d);case 2:return e.prev=2,e.next=5,u.getPhone();case 5:d=e.sent,e.next=11;break;case 8:e.prev=8,e.t0=e.catch(2),console.error(e.t0);case 11:return e.abrupt("return",d);case 12:case"end":return e.stop()}}),e,null,[[2,8]])})))).apply(this,arguments)}function l(e,t){return f.apply(this,arguments)}function f(){return(f=a(r.default.mark((function e(a,u){var o,c,d,p;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!a.needPhone){e.next=9;break}return e.next=3,i();case 3:if(o=e.sent){e.next=8;break}return c={success:!1,errCode:n.StatusCode.missingPhone,errMsg:n.StatusMsg.missingPhone,data:null},a.toastErr&&wx.showToast({title:c.errMsg,icon:"none",mask:!0}),e.abrupt("return",c);case 8:a.data=t(t({},a.data),{},{userPhone:o});case 9:if(!b(a.api)){e.next=15;break}return d=(0,s.getHeaderSign)(),e.next=13,(0,s.getDirectCommonParams)();case 13:p=e.sent,a.data=t(t({},a.data),p);case 15:return e.abrupt("return",g(a,u,d));case 16:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function g(e,t,r){return x.apply(this,arguments)}function x(){return(x=a(r.default.mark((function e(t,a,s){var n;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(e.prev=0,"get"!==a){e.next=7;break}return e.next=4,o.execGet(t.api,t.data,s);case 4:n=e.sent,e.next=10;break;case 7:return e.next=9,o.execPost(t.api,t.data,s);case 9:n=e.sent;case 10:e.next=15;break;case 12:return e.prev=12,e.t0=e.catch(0),e.abrupt("return",m(t,e.t0));case 15:return e.abrupt("return",h(t,n));case 16:case"end":return e.stop()}}),e,null,[[0,12]])})))).apply(this,arguments)}function b(e){return/^dd\//g.test(e)}function h(e,t){return b(e.api)&&t.data.errCode===n.StatusCode.success&&(-1!==e.api.indexOf("dd/api/v1/map/")&&(t.data.resData.code=t.data.resData.status,t.data.resData.data=t.data.resData.result,delete t.data.resData.status,delete t.data.resData.result),t.data.errCode=t.data.resData.code,t.data.errMsg=t.data.resData.message,t.data.resData=t.data.resData.data),t.data.errCode!==n.StatusCode.success?m(e,t.data):{success:!0,errCode:n.StatusCode.success,errMsg:n.StatusMsg.success,data:t.data.resData}}function m(e,t){c.error("代驾接口报错",e,t),console.error("代驾接口报错",e,t);var r,a=t.errCode||n.StatusCode.networkErr,s={success:!1,errCode:a,errMsg:r=a===n.StatusCode.networkErr?n.StatusMsg.networkErr:t.errMsg||n.StatusMsg.serverErr,data:t.resData};return e.toastErr&&wx.showToast({title:r,icon:"none",mask:!0}),s}exports.default={post:function(e){return l(e,"post")},get:function(e){return l(e,"get")},getPhone:i,setPhone:function(e){d=e}};
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/aggredriving/common/request/api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/aggredriving/common/request/const.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=function(r){return r[r.success=0]="success",r[r.networkErr=-1]="networkErr",r[r.serverErr=-2]="serverErr",r[r.missingPhone=-3]="missingPhone",r}(r||{}),s=function(r){return r.success="",r.networkErr="网络错误，请稍后重试",r.serverErr="服务器错误，请稍后重试",r.missingPhone="请先绑定手机号码",r}(s||{});module.exports={StatusCode:r,StatusMsg:s};
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/aggredriving/common/request/const.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/aggredriving/common/request/qqmap.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,r=require("../../../../../../../@babel/runtime/helpers/classCallCheck"),t=require("../../../../../../../@babel/runtime/helpers/createClass"),a=(e=require("./api"))&&e.__esModule?e:{default:e};var u=function(){function e(){r(this,e)}return t(e,[{key:"request",value:function(e){var r={api:e.url.replace(/^\/dd\//g,"dd/"),data:e.data,toastErr:!1,needPhone:!1};return new Promise((function(t){("get"===e.method.toLowerCase()?a.default.get(r):a.default.post(r)).then((function(e){t({code:e.errCode,data:{status:e.errCode,message:e.errMsg,result:e.data}})}))}))}}]),e}();module.exports={mapKey:"XFRBZ-Z4EKS-GXNOO-6H3GD-ZQTFJ-NVFCQ",Request:u};
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/aggredriving/common/request/qqmap.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/aggredriving/common/route/api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,n=require("./const"),o=(e=require("../../../../../common/PlatformUtils"))&&e.__esModule?e:{default:e};var a=getApp().tms,t=a.getEnvInfo().wxAppId;function d(e){var n=getCurrentPages(),a=n.find((function(n){return"/".concat(n.route)===e})),t=n.indexOf(a);-1!==t?wx.navigateBack({delta:n.length-t-1}):o.default.openEmbeddedSinanMp(e)}module.exports={PageUrl:n.PageUrl,openH5Page:function(e){var a=["pageType=h5","pageUrl=".concat(encodeURIComponent(e))],t="".concat(n.PageUrl.web,"?").concat(a.join("&"));o.default.openEmbeddedSinanMp(t)},openImagePage:function(e){var a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",t=["pageType=image","pageUrl=".concat(encodeURIComponent(e)),"pageTitle=".concat(encodeURIComponent(a))],d="".concat(n.PageUrl.web,"?").concat(t.join("&"));o.default.openEmbeddedSinanMp(d)},openMiniprogram:function(e,n){e&&e!==t?wx.navigateToMiniProgram({appId:e,path:n}):o.default.openEmbeddedSinanMp(n)},openEmbeddedMiniprogram:function(e,n){e&&e!==t?wx.openEmbeddedMiniProgram?wx.openEmbeddedMiniProgram({appId:e,path:n}):wx.navigateToMiniProgram({appId:e,path:n}):o.default.openEmbeddedSinanMp(n)},gotoDrivingHome:function(){d(n.PageUrl.index)},gotoMiniprogramHome:function(){d(a.getHomePage().path)}};
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/aggredriving/common/route/api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/aggredriving/common/route/const.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=function(e){return e[e.unknown=0]="unknown",e[e.redirectTo=1]="redirectTo",e[e.navigateTo=2]="navigateTo",e}(e||{}),g=function(e){return e.address="/modules/aggredriving/pages/address/index",e.agreement="/modules/aggredriving/pages/agreement/index",e.callpolice="/modules/aggredriving/pages/callpolice/index",e.cancelafter="/modules/aggredriving/pages/cancelafter/index",e.cancelconfirm="/modules/aggredriving/pages/cancelconfirm/index",e.costdetail="/modules/aggredriving/pages/costdetail/index",e.coupons="/modules/aggredriving/pages/coupons/index",e.driver="/modules/aggredriving/pages/driver/index",e.help="/modules/aggredriving/pages/help/index",e.index="/modules/aggredriving/pages/index/index",e.journey="/modules/aggredriving/pages/journey/index",e.me="/modules/aggredriving/pages/me/index",e.orders="/modules/aggredriving/pages/orders/index",e.safe="/modules/aggredriving/pages/safe/index",e.web="/modules/aggredriving/pages/web/index",e}(g||{});module.exports={NavigateType:e,PageUrl:g};
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/aggredriving/common/route/const.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/aggredriving/common/sign.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,n=(e=require("../../../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},t=require("../../../../../../@babel/runtime/helpers/asyncToGenerator");var r=getApp().tms,a=r.getEnvInfo(),o=a.client,s=a.appEnv,c={sinan:{development:"wZWy0MJluLW8j8yJl57MS4MEFFIOhbtp",test:"wZWy0MJluLW8j8yJl57MS4MEFFIOhbtp",predist:"hwQmyKqsDyQpJPCD5Q9TnUJ6jnQSql2m",production:"hwQmyKqsDyQpJPCD5Q9TnUJ6jnQSql2m"},mycar:{development:"bbMWH2FkhkUL8bUHjENmuFaq8fQbUsw2",test:"bbMWH2FkhkUL8bUHjENmuFaq8fQbUsw2",predist:"m9TKPV1gc0iq457Jh29sRIVgBFYBz6wV",production:"m9TKPV1gc0iq457Jh29sRIVgBFYBz6wV"}}[o][s],u={sinan:43599,mycar:46879}[o];function i(){return"".concat(u).concat(2).concat(function(){for(var e=[],n=0;n<36;n++)e[n]="0123456789abcdef".substring(Math.floor(16*Math.random()),1);return e[8]="-",e[13]="-",e[14]="4",e[18]="-",e[19]="0123456789abcdef".substring(3&e[19]|8,1),e[23]="-",e.join("")}())}function p(){return(p=t(n.default.mark((function e(){var t,a,o;return n.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,r.getLoginInfo();case 2:return t=e.sent,a=t.userId,o=t.openId,e.abrupt("return",{userOpenId:o,travelUserId:a,busiType:3,userSource:u,loginPlatform:2,openType:2});case 6:case"end":return e.stop()}}),e)})))).apply(this,arguments)}module.exports={getHeaderSign:function(){var e=Date.now(),n=i(),t="accessKey=".concat(c,"&nonce=").concat(n,"&timestamp=").concat(e);return{timestamp:e,nonce:n,sign:r.md5(t).toLocaleUpperCase(),source:u}},getDirectCommonParams:function(){return p.apply(this,arguments)}};
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/aggredriving/common/sign.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/aggredriving/common/user.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../../../@babel/runtime/helpers/Objectvalues");var e=require("../../../../../../@babel/runtime/helpers/slicedToArray"),r=require("../../../../../../@babel/runtime/helpers/createForOfIteratorHelper"),t=s(require("../../../../../../@babel/runtime/regenerator")),n=require("../../../../../../@babel/runtime/helpers/asyncToGenerator"),a=s(require("./request/api")),u=require("./config/api");function s(e){return e&&e.__esModule?e:{default:e}}var i=getApp().tms;function c(){return(c=n(t.default.mark((function e(){var r;return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,a.default.getPhone();case 2:return r=e.sent,e.abrupt("return",i.hidePhoneCenter(r));case 4:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function o(){return(o=n(t.default.mark((function e(r,n){var u,s,i;return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,a.default.post({api:"user/phone/regist",data:{iv:n,isCipher:1,phoneno:r},toastErr:!0,needPhone:!1});case 2:return u=e.sent,s=u.success,i=u.data,s&&a.default.setPhone(i.phoneno),e.abrupt("return",s);case 7:case"end":return e.stop()}}),e)})))).apply(this,arguments)}var p=0;function f(){return l.apply(this,arguments)}function l(){return(l=n(t.default.mark((function e(){var n,u,s,i,c,o;return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!p){e.next=2;break}return e.abrupt("return",p);case 2:return e.next=4,a.default.post({api:"dd/api/v2/agreement/list",data:{},toastErr:!1,needPhone:!1});case 4:if(n=e.sent,u=n.success,s=n.data,!u){e.next=11;break}i=r(s.agreementInfoList);try{for(i.s();!(c=i.n()).done;)o=c.value,p=Math.max(p,o.agreementVersion)}catch(e){i.e(e)}finally{i.f()}return e.abrupt("return",p);case 11:return e.abrupt("return",0);case 12:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function d(){return(d=n(t.default.mark((function e(n){var a,s,i,c,o,p;return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,u.getDriveSetting)();case 2:return a=e.sent,s=a.maxAgreementVersion,e.next=6,f();case 6:i=e.sent,c=r(n),e.prev=8,c.s();case 10:if((o=c.n()).done){e.next=16;break}if(p=o.value,!(Math.min(p,s)>i)){e.next=14;break}return e.abrupt("return",!1);case 14:e.next=10;break;case 16:e.next=21;break;case 18:e.prev=18,e.t0=e.catch(8),c.e(e.t0);case 21:return e.prev=21,c.f(),e.finish(21);case 24:return e.abrupt("return",!0);case 25:case"end":return e.stop()}}),e,null,[[8,18,21,24]])})))).apply(this,arguments)}function h(){return(h=n(t.default.mark((function r(){var n,s,i,c,o,l,d,h,b=arguments;return t.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return n=!(b.length>0&&void 0!==b[0])||b[0],r.next=3,Promise.all([(0,u.getDriveSetting)(),f()]);case 3:if(s=r.sent,i=e(s,2),c=i[0],o=i[1],l=c.maxAgreementVersion,!(o>=l)){r.next=10;break}return r.abrupt("return",!0);case 10:return r.next=12,a.default.post({api:"dd/api/v2/agreement/authorize",data:{agreementVersion:l},toastErr:n,needPhone:!1});case 12:return d=r.sent,(h=d.success)&&(p=l),r.abrupt("return",h);case 16:case"end":return r.stop()}}),r)})))).apply(this,arguments)}var b=!1;function v(){return(v=n(t.default.mark((function e(){var r;return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!b){e.next=2;break}return e.abrupt("return");case 2:return e.next=4,(0,u.getTemplateIds)();case 4:return r=e.sent,e.abrupt("return",new Promise((function(e){wx.requestSubscribeMessage({tmplIds:r,success:function(r){b=Object.values(r).includes("accept"),e()},fail:function(){return e()}})})));case 6:case"end":return e.stop()}}),e)})))).apply(this,arguments)}var g=0;function m(){return(m=n(t.default.mark((function e(){var r;return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(g){e.next=5;break}return e.next=3,i.getLoginInfo();case 3:r=e.sent,g=r.userId;case 5:return e.abrupt("return",g);case 6:case"end":return e.stop()}}),e)})))).apply(this,arguments)}module.exports={getPhone:function(){return a.default.getPhone()},getUserId:function(){return m.apply(this,arguments)},getEncodePhone:function(){return c.apply(this,arguments)},registPhone:function(e,r){return o.apply(this,arguments)},getAgreementVersion:f,signAgreement:function(){return h.apply(this,arguments)},subscribeMessage:function(){return v.apply(this,arguments)},checkProviderAgreement:function(e){return d.apply(this,arguments)}};
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/aggredriving/common/user.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/aggredriving/common/util.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t="ios"===getApp().tms.getSystemInfoSync().platform;module.exports={formatPhone:function(t){var c=t.toString();return 10===c.length&&"400"===c.slice(0,3)?"".concat(c.slice(0,3),"-").concat(c.slice(3,7),"-").concat(c.slice(7,10)):t},isIOS:t};
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/aggredriving/common/util.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/aggredriving/components/driving-map/logic/const.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=function(r){return r[r.start=1]="start",r[r.end=2]="end",r[r.driver=3]="driver",r}(r||{});module.exports={MarkerId:r};
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/aggredriving/components/driving-map/logic/const.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/aggredriving/components/driving-map/logic/controller.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=d(require("../../../../../../../../@babel/runtime/regenerator")),e=require("../../../../../../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../../../../../../@babel/runtime/helpers/classCallCheck"),i=require("../../../../../../../../@babel/runtime/helpers/createClass"),s=require("../../../common/order/const"),n=require("../../../common/order/api"),a=require("./direction"),u=require("./snap2Road"),o=d(require("./util"));function d(t){return t&&t.__esModule?t:{default:t}}var h=function(){function d(t){var e=t.orderId,i=t.orderState,n=t.startAddress,a=t.endAddress,u=t.mapCtx,h=t.includePoints,l=t.updatePolylines,c=t.updateMarkers;r(this,d),this.allPoints=[],this.trafficPoints=[],this.lastDriverUpdateTime=0,this.driverPoints=[],this.lastAttractIndex=0,this.orderId=e,this.isComing=i===s.OrderState.accepted_301,this.isWaiting=i===s.OrderState.arrived_401,this.isStartTrip=s.OrderState===s.OrderState.startTrip_501,this.startAddress=n,this.endAddress=a,this.mapCtx=u,this.includePointsFunc=h,this.updatePolylinesFunc=l,this.updateMarkersFunc=c,this.startMarker=o.default.getMarker(o.default.MarkerId.start,n),this.endMarker=o.default.getMarker(o.default.MarkerId.end,a)}var h,l,c,v,f;return i(d,[{key:"resumeDriving",value:function(){var t=this;this.timer||(this.directionForDriving(),this.timer=setInterval((function(){return t.directionForDriving()}),3e3))}},{key:"pauseDriving",value:function(){this.timer&&(clearInterval(this.timer),this.timer=0)}},{key:"initDriverMarker",value:function(t){return this.driverMarker?Object.assign(this.driverMarker,t):this.driverMarker=o.default.getMarker(o.default.MarkerId.driver,t),this.driverMarker}},{key:"directionForDriving",value:(f=e(t.default.mark((function e(){return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(this.requesting){t.next=5;break}return this.requesting=!0,t.next=4,this.doDirectionForDriving();case 4:this.requesting=!1;case 5:case"end":return t.stop()}}),e,this)}))),function(){return f.apply(this,arguments)})},{key:"doDirectionForDriving",value:(v=e(t.default.mark((function e(){var r,i,s,a,u=this;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,(0,n.getTripTrack)(this.orderId,this.lastDriverUpdateTime);case 2:if(r=t.sent,!this.isPause){t.next=5;break}return t.abrupt("return");case 5:if(i=this.isComing?r.arrivePoints:this.isWaiting?r.awaitPoints:r.drivePoints,(s=i[i.length-1])&&(this.lastDriverUpdateTime=s.time),a=this.driverPoints[this.driverPoints.length-1],o.default.comparePoint(s,a)&&(s=null),s){t.next=15;break}if(0!==this.allPoints.length){t.next=14;break}return t.next=14,this.resetDrivingRoute(null);case 14:return t.abrupt("return");case 15:return i.forEach((function(t){var e=u.driverPoints[u.driverPoints.length-1];o.default.comparePoint(t,e)||u.driverPoints.push(t)})),t.next=18,this.onDriverPointUpdate(s);case 18:case"end":return t.stop()}}),e,this)}))),function(){return v.apply(this,arguments)})},{key:"onDriverPointUpdate",value:(c=e(t.default.mark((function e(r){var i;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(0!==this.allPoints.length){t.next=4;break}return t.next=3,this.resetDrivingRoute(r);case 3:return t.abrupt("return");case 4:if(!((i=(0,u.attractPointToLine)(r,this.lastDriverPoint,this.allPoints)).index<0)){t.next=9;break}return t.next=8,this.resetDrivingRoute(r);case 8:return t.abrupt("return");case 9:return t.next=11,this.onDriverLocationChange(r,i.index);case 11:case"end":return t.stop()}}),e,this)}))),function(t){return c.apply(this,arguments)})},{key:"resetDrivingRoute",value:(l=e(t.default.mark((function e(r){var i,s,n,u,o;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return this.isComing?r?(i=r,s=this.initDriverMarker(r),n=this.startAddress,u=this.startMarker):(i=this.startAddress,s=this.startMarker,n=this.endAddress,u=this.endMarker):(r?(i=r,s=this.initDriverMarker(r)):(i=this.startAddress,s=this.initDriverMarker(this.startAddress)),n=this.endAddress,u=this.endMarker),t.next=3,(0,a.getDrivingRoute)(i,n,this.driverPoints,!0);case 3:if(o=t.sent,!this.isPause){t.next=6;break}return t.abrupt("return");case 6:return this.allPoints=o.allPoints,this.trafficPoints=o.trafficPoints,this.updatePolylinesFunc(o.polylines),this.updateMarkersFunc([s,u]),t.next=12,this.includePointsFunc();case 12:this.lastDriverPoint=r,this.lastAttractIndex=0;case 14:case"end":return t.stop()}}),e,this)}))),function(t){return l.apply(this,arguments)})},{key:"onDriverLocationChange",value:(h=e(t.default.mark((function e(r,i){var s,n,u,o,d,h,l;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:s=this.lastAttractIndex,n=2500/(i-s),u=s;case 4:if(!(u<=i)){t.next=11;break}return o=this.allPoints[u],t.next=8,this.translateDriverMarker(o,n);case 8:u++,t.next=4;break;case 11:return d=this.initDriverMarker(this.allPoints[i]),h=this.isComing?this.startMarker:this.endMarker,l=(0,a.drawPolylines)({allPoints:this.allPoints,startIndex:i,trafficPoints:this.trafficPoints,showTraffic:!0}),this.updatePolylinesFunc(l),this.updateMarkersFunc([d,h]),t.next=18,this.includePointsFunc();case 18:this.lastAttractIndex=i,this.lastDriverPoint=r;case 20:case"end":return t.stop()}}),e,this)}))),function(t,e){return h.apply(this,arguments)})},{key:"translateDriverMarker",value:function(t,e){var r=this;return new Promise((function(i){r.mapCtx.translateMarker({markerId:o.default.MarkerId.driver,destination:t,duration:e,autoRotate:!1,rotate:0,animationEnd:i})}))}}]),d}();module.exports={Controller:h};
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/aggredriving/components/driving-map/logic/controller.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/aggredriving/components/driving-map/logic/direction.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../../../../../@babel/runtime/helpers/createForOfIteratorHelper"),i=(e=require("../../../../../../copy-thirdparty/libs/qqmap-wx-jssdk"))&&e.__esModule?e:{default:e},r=require("../../../common/request/qqmap"),n=require("../../../logic/util");var o=getApp().tms,a=o.getRealtimeLogManager(),l=new i.default({key:r.mapKey,api:new r.Request}),u=new Map([[0,"#608df2"],[1,"#ffbf13"],[2,"#fb5854"],[3,"#4f7af1"],[4,"#771919"],[-1,"#4f7af1"]]);function s(e){return u.get(e)||"#608df2"}var f=function(e){return e.driving="driving",e.walking="walking",e}(f||{});function d(e,t,i){var r=(0,n.convertDistanceInfo)(t.distance,t.duration),o=function(e){if(0===e.length)return[];for(var t=[e[0],e[1]],i=2;i<e.length;i++)t.push(t[i-2]+e[i]/1e6);for(var r=[],n=0;n<t.length;n+=2)r.push({latitude:t[n],longitude:t[n+1]});return r}(t.polyline),a=[];e&&e.forEach((function(e){a.push({level:e.level,begin:Math.floor(e.polyline_idx[0]/2),end:Math.floor(e.polyline_idx[1]/2)})}));var l=c({allPoints:o,trafficPoints:a,showTraffic:i,startIndex:0});return{distanceInfo:r,allPoints:o,trafficPoints:a,polylines:l}}function c(e){var t=e.allPoints,i=e.startIndex,r=e.trafficPoints;if(!e.showTraffic)return[{points:t.slice(i),color:"#608df2",arrowLine:!1,width:4}];var n=[];return r.forEach((function(e){var r=e.level,o=e.begin,a=e.end,l=o<=i&&a>=i;if(l||o>i){var u=l?i-1:o;n.push({points:t.slice(u,a+1),color:s(r),arrowLine:!0,width:8})}})),n}function p(e){if(0===e.length)return"";var i,r=[],n=t(e);try{for(n.s();!(i=n.n()).done;){var o=i.value,a=[];a.push(o.latitude),a.push(o.longitude),a.push(-1),a.push(-1),a.push(-1),a.push(-1),a.push(o.time||0),r.push(a.join(","))}}catch(e){n.e(e)}finally{n.f()}return r.join(";")}module.exports={getDrivingRoute:function(e,t,i,r){return new Promise((function(n){var u=function(i){var l="getDrivingRoute: qqMapWx.direction接口报错";a.error(l,i),console.error(l,i);var u=function(e,t,i,r){var n=1.3*o.calCoordinateDistance(e,t),a=30;i===f.driving?a=50:i===f.walking&&(a=15);var l=Math.ceil(n/(1e3*a/60));return d([],{distance:n,duration:l,polyline:[]},r)}(e,t,f.driving,r);n(u)};l.direction({from:{address:e.title,latitude:e.latitude,longitude:e.longitude},to:{address:t.title,latitude:t.latitude,longitude:t.longitude},mode:f.driving,policy:"PICKUP,NAV_POINT_FIRST,REAL_TRAFFIC",get_speed:r?1:0,from_track:p(i),success:function(e,t){if(0!==e.status||0===t.length)u(e);else{var i=e.result.routes[0].speed;n(d(i,t[0],r))}},fail:function(e){u(e)}})}))},drawPolylines:c};
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/aggredriving/components/driving-map/logic/direction.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/aggredriving/components/driving-map/logic/snap2Road.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../../../@babel/runtime/helpers/objectSpread2");function e(t,e){var i=t.longitude,n=t.latitude,a=e.longitude,d=e.latitude,u=n*Math.PI/180,o=d*Math.PI/180,r=u-o,l=i*Math.PI/180-a*Math.PI/180,s=2*Math.asin(Math.sqrt(Math.pow(Math.sin(r/2),2)+Math.cos(u)*Math.cos(o)*Math.pow(Math.sin(l/2),2)));return s*=6378.137,s=Math.round(1e4*s)/1e4}function i(i,n,a){var d=i.longitude,u=i.latitude,o=n.longitude,r=n.latitude,l=a.longitude,s=a.latitude,h=o===l?1e4:(s-r)/(l-o),g=-1,c=r-h*o,M={latitude:(h*h*u-h*g*d-g*c)/(h*h+1),longitude:(1*d-h*g*u-h*c)/(h*h+1),heading:i.heading};if(function(t,e,i){return(t.latitude-e.latitude)*(e.latitude-i.latitude)>0&&(t.longitude-e.longitude)*(e.longitude-i.longitude)>0}(n,M,a))return{point:M,isCenter:!0,distance:1e3*e(M,i)};var v=1e3*e(i,n),p=1e3*e(i,a);return v<p?{distance:v,isCenter:!1,point:t(t({},n),{},{heading:i.heading})}:{distance:p,isCenter:!1,point:t(t({},a),{},{heading:i.heading})}}function n(t,e){var i=Math.abs(t-e);return Math.min(i,Math.abs(360-i))}function a(t,e){var i=arguments.length>2&&void 0!==arguments[2]&&arguments[2],n=180*Math.atan2(e.latitude-t.latitude,e.longitude-t.longitude)/Math.PI;return i?n=-(n-=90):n-=90,n=(n+360)%360}module.exports={attractPointToLine:function(t,d,u){for(var o,r=arguments.length>3&&void 0!==arguments[3]?arguments[3]:70,l=t,s=99999999999,h=-1,g=null,c=1;c<u.length;c++){var M=i(t,u[c-1],u[c]),v=M.point,p=M.distance,f=M.isCenter,C=void 0,P=p;if(d){var b=a(d,t),I=a(u[c-1],u[c]);u[c-1].latitude===u[c].latitude&&u[c-1].longitude===u[c].longitude&&(I=999999),P+=.1*(C=n(b,I))}P<r&&P<s&&(s=P,h=c,l=v,g={i:c,score:P,point:v,distance:p,isCenter:f,angleScore:C,end:u[c],start:u[c-1],lineDistance:e(u[c-1],v)})}return{minData:g,point:l,distance:null===(o=g)||void 0===o?void 0:o.distance,index:h,isCenter:g?g.isCenter:null}}};
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/aggredriving/components/driving-map/logic/snap2Road.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/aggredriving/components/driving-map/logic/util.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e,t=(e=require("../../../../../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},r=require("../../../../../../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../../../../../../@babel/runtime/helpers/defineProperty"),n=require("../../../common/util"),a=require("../../../common/order/const"),o=require("../../../common/location/api"),d=require("../../../common/route/const"),u=require("./const");var c=getApp().tms,s={width:c.rpxToPx(62),height:c.rpxToPx(78)},l=i(i(i({},u.MarkerId.start,{width:s.width,height:s.height,iconPath:"./images/marker-start.png"}),u.MarkerId.end,{width:s.width,height:s.height,iconPath:"./images/marker-end.png"}),u.MarkerId.driver,{width:c.rpxToPx(62),height:c.rpxToPx(72),iconPath:"./images/marker-driver.png"});exports.default={MarkerId:u.MarkerId,MarkerSize:s,getMarker:function(e,t){var r=l[e];return{id:e,width:r.width,height:r.height,iconPath:r.iconPath,customCallout:{display:"ALWAYS"},latitude:t.latitude,longitude:t.longitude}},reselectAddress:function(e,i){var n={type:e?1:2,cityName:i.cityName,latitude:i.latitude,longitude:i.longitude,title:e?i.title:""},a=Object.keys(n).map((function(e){return"".concat(e,"=").concat(n[e])}));return new Promise((function(e){var n;wx.navigateTo({url:"".concat(d.PageUrl.address,"?").concat(a.join("&")),events:{onPlaceChose:(n=r(t.default.mark((function r(n){var a;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.navigateBack(),a=n.selectAddress,t.next=4,(0,o.completePoi)(a);case 4:a.title!==i.title&&e(a);case 5:case"end":return t.stop()}}),r)}))),function(e){return n.apply(this,arguments)})}})}))},getIncludePadding:function(e,t){var r=t.width/2+c.rpxToPx(4),i=e+t.height;return n.isIOS?[i,r,c.rpxToPx(160),r]:[Math.max(r,t.height)]},isRunning:function(e){return-1!==[a.OrderState.accepted_301,a.OrderState.arrived_401,a.OrderState.startTrip_501].indexOf(e)},comparePoint:function(e,t){return!(!e||!t)&&(e.latitude===t.latitude&&e.longitude===t.longitude)}};
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/aggredriving/components/driving-map/logic/util.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/aggredriving/components/estimate-card/util.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e,r=(e=require("../../../../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},t=require("../../../../../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../common/order/create"),u=require("../../common/user");function a(e,r){return s.apply(this,arguments)}function s(){return(s=t(r.default.mark((function e(t,n){var a;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!t){e.next=4;break}return e.next=3,(0,u.signAgreement)(!1);case 3:return e.abrupt("return",!0);case 4:return a=n.map((function(e){return e.spId})),e.next=7,(0,u.checkProviderAgreement)(a);case 7:return e.abrupt("return",e.sent);case 8:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function c(e,r,t,n){return i.apply(this,arguments)}function i(){return(i=t(r.default.mark((function e(t,u,s,c){var i,o;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,a(s,u);case 2:if(e.sent){e.next=5;break}return e.abrupt("return",{success:!1,agreementNotSigned:!0});case 5:return c&&wx.showLoading({title:"呼叫司机中...",mask:!0}),i=u.filter((function(e){return e.select})),e.next=9,(0,n.createOrder)({estimateParams:t,spList:i,qqMapUserId:s});case 9:return o=e.sent,c&&wx.hideLoading(),e.abrupt("return",o);case 12:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function o(){return(o=t(r.default.mark((function e(t,n,u,a){var s,i,o,f,p;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,c(t,n,u,a);case 2:if(!(s=e.sent).success){e.next=5;break}return e.abrupt("return",s);case 5:return i=s.errMsg,o=!1,f="",p="关闭",s.isUnpaid&&(i="您有未支付的订单",f="取消",p="去支付",o=!0),s.isUndone&&(i="您有正在进行中的订单",f="取消",p="查看",o=!0),e.abrupt("return",new Promise((function(e){wx.showModal({title:"温馨提示",content:i,showCancel:o,cancelText:f,confirmText:p,confirmColor:"#4f7af1",success:function(r){r.confirm?e(s):e({success:!1})}})})));case 12:case"end":return e.stop()}}),e)})))).apply(this,arguments)}exports.default={createNewOrder:function(e,r,t,n){return o.apply(this,arguments)}};
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/aggredriving/components/estimate-card/util.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/aggredriving/components/provider-selector/util.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e,r=(e=require("../../../../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},t=require("../../../../../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../common/config/const"),a=require("../../common/order/cancel"),c=require("../../common/order/estimate");function u(){return(u=t(r.default.mark((function e(){var t,n,c;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,a.getTodayCancelCount)();case 2:if(t=e.sent,n=t.currCount,c=t.maxCount,!(n>=c)){e.next=8;break}return wx.showModal({title:"下单失败",content:"今日取消次数已超过".concat(c,"次\n请在明日6:00后再来"),showCancel:!1,confirmText:"我知道了",confirmColor:"#4f7af1"}),e.abrupt("return",!1);case 8:return e.abrupt("return",!0);case 9:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function i(){return(i=t(r.default.mark((function e(t,a){var u,i;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!(u=a.filter((function(e){return e.select&&e.isDynamicPrice&&e.spId===n.ProviderId.didiDaiJia_2}))).length){e.next=4;break}return e.next=4,(0,c.confirmEstimate)(t,u);case 4:return i=a.filter((function(e){return e.select&&e.isDynamicPrice})),e.abrupt("return",{items:a,dynamicItems:i});case 6:case"end":return e.stop()}}),e)})))).apply(this,arguments)}exports.default={checkTodayCancelCount:function(){return u.apply(this,arguments)},checkDynamicPrice:function(e,r){return i.apply(this,arguments)}};
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/aggredriving/components/provider-selector/util.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/aggredriving/logic/const.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=function(e){return e.init="init",e.address="address",e.orderState="orderSate",e.size="size",e}(e||{});module.exports={MapUpdateType:e};
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/aggredriving/logic/const.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/aggredriving/logic/util.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,r=(e=require("../../../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},t=require("../../../../../../@babel/runtime/helpers/objectSpread2"),n=require("../../../../../../@babel/runtime/helpers/asyncToGenerator"),o=require("../common/order/const"),a=require("../common/order/pay"),d=require("../common/config/const");var s=getApp().tms.getReporter();function c(e){return i.apply(this,arguments)}function i(){return(i=n(r.default.mark((function e(n){var o;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,a.getPayInfo)(n);case 2:if(o=e.sent){e.next=6;break}return s.report2("getPayInfo_fail",n),e.abrupt("return",!1);case 6:return e.abrupt("return",new Promise((function(e){wx.requestPayment(t(t({},o),{},{success:function(){s.report2("wx_requestPayment_success",n),e(!0)},fail:function(r){s.report2("wx_requestPayment_fail",n,r),e(!1)}}))})));case 7:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function u(e,r){var t;if(e>100){var n=Number((e/1e3).toFixed(1));t="".concat(n,"公里")}else t="".concat(e,"米");return{distance:e,duration:r,text:"".concat(t," 约").concat(r,"分钟")}}module.exports={getPageInitData:function(e){console.log("行程页面打开参数",e);var r=e.orderId,t=void 0===r?"":r,n=e.fastOrderId,a=void 0===n?"":n;if(t||a)return{orderId:t,fastOrderId:a,orderState:o.OrderState.unknown_0,startAddress:null,endAddress:null,spId:d.ProviderId.unknown_0,saasCode:"",orderSourceType:o.OrderSourceType.unknown_0,qqMapUserId:"",qqMapSpIds:[],distanceInfo:null};if(e.estimatePayload){var s=decodeURIComponent(e.estimatePayload),c=JSON.parse(s),i=c.startAddress,p=c.endAddress,l=c.spId,f=void 0===l?d.ProviderId.unknown_0:l,m=c.saasCode,S=void 0===m?"":m,I=c.orderSourceType,_=void 0===I?o.OrderSourceType.unknown_0:I;return{orderId:"",fastOrderId:"",orderState:o.OrderState.estimating_1,startAddress:i,endAddress:p,spId:f,saasCode:S,orderSourceType:_,qqMapUserId:"",qqMapSpIds:[],distanceInfo:null}}if(e.qqMapEstimate){var w=decodeURIComponent(e.qqMapEstimate),O=JSON.parse(w),q=Number(O.distance),x=Number(O.duration);return{orderId:"",fastOrderId:"",orderState:o.OrderState.estimating_1,startAddress:O.start,endAddress:O.end,spId:d.ProviderId.unknown_0,saasCode:"",orderSourceType:o.OrderSourceType.unknown_0,qqMapUserId:O.map_userid,qqMapSpIds:O.sp_ids,distanceInfo:u(q,x)}}},isOnTrip:function(e){return-1!==[o.OrderState.pending_201,o.OrderState.accepted_301,o.OrderState.arrived_401,o.OrderState.startTrip_501,o.OrderState.endTrip_601,o.OrderState.driverReport_701,o.OrderState.cancellationNotPaid_905].indexOf(e)},isReorder:function(e,r){return e===o.OrderState.pending_201&&r===o.OrderState.passengerCancelled_910},callSpServicePhone:function(e){wx.showModal({title:"客服电话",content:e,showCancel:!0,cancelText:"取消",confirmText:"呼叫",confirmColor:"#4f7af1",success:function(r){r.confirm&&wx.makePhoneCall({phoneNumber:e})}})},callDriverPhone:function(e){wx.showModal({title:"温馨提示",content:"本次呼叫会保护您的手机号，请放心拨打。",showCancel:!0,cancelText:"取消",confirmText:"呼叫",confirmColor:"#4f7af1",success:function(r){r.confirm&&wx.makePhoneCall({phoneNumber:e})}})},checkPayState:function(e){return-1!==[o.OrderState.driverReport_701,o.OrderState.cancellationNotPaid_905].indexOf(e)},showPayModal:function(e){wx.showModal({title:"温馨提示",content:"您当前的订单未支付，请支付后再离开哦",showCancel:!0,cancelText:"联系客服",confirmText:"去支付",success:function(r){r.confirm?c(e.orderId):wx.makePhoneCall({phoneNumber:e.spPhone})}})},wxPayment:c,convertDistanceInfo:u};
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/aggredriving/logic/util.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/certtranslation/logic/Controller.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=n(require("../../../../../../@babel/runtime/regenerator")),r=require("../../../../../../@babel/runtime/helpers/asyncToGenerator"),t=require("../../../../../../@babel/runtime/helpers/classCallCheck"),a=require("../../../../../../@babel/runtime/helpers/createClass"),u=n(require("./Model"));function n(e){return e&&e.__esModule?e:{default:e}}var l=exports.default=function(){function n(){t(this,n)}var l;return a(n,null,[{key:"getOrderDetail",value:(l=r(e.default.mark((function r(t){var a,n;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,u.default.fetchOrderDetail(t);case 3:return a=e.sent,n=a.orderInfo,e.abrupt("return",n);case 8:e.prev=8,e.t0=e.catch(0),this.platform.logger.log(e.t0);case 11:return e.abrupt("return",{});case 12:case"end":return e.stop()}}),r,this,[[0,8]])}))),function(e){return l.apply(this,arguments)})}]),n}();l.platform=u.default.platform,l.report=u.default.report;
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/certtranslation/logic/Controller.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/certtranslation/logic/Model.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../../../../@babel/runtime/helpers/classCallCheck"),t=require("../../../../../../@babel/runtime/helpers/createClass"),u=getApp({allowDefault:!0}).tms,o=u.getReporter().report,n=u.createRequest(),s=u.getAccountInfoSync,i=exports.default=function(){function u(){r(this,u)}return t(u,null,[{key:"report",value:function(e){return o(e)}},{key:"request",value:function(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},u=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"post";return n[u](r,e(e({},t),{},{sourceId:this.getSourceId()})).then((function(e){return 0===e.errCode?e.resData:Promise.reject(e)}))}},{key:"fetchOrderDetail",value:function(e){return this.request("translation/order/detail",{orderId:e},"post")}},{key:"getSourceId",value:function(){if(this.sourceId)return this.sourceId;var e=s().miniProgram.appId;return this.sourceId="wx65cc950f42e8fff1"===e?8:9,this.sourceId}}]),u}();i.platform=e(e({},wx),{},{logger:wx.getLogManager()}),i.sourceId=0;
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/certtranslation/logic/Model.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/movecar/entity.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../../@babel/runtime/helpers/classCallCheck"),r=require("../../../../../@babel/runtime/helpers/createClass"),o=require("../../../../../@babel/runtime/helpers/defineProperty"),i=getApp({allowDefault:!0}),n=i.tms.createRequest({withAuth:!0}),a=i.tms.getReporter(),d=i.tms.getEnvInfo().client,s={refunding:6,refundFailed:7,refunded:8},u=o(o(o({},s.refunding,"https://static.img.tai.qq.com/mp/movecar/pendinged.png"),s.refundFailed,"https://static.img.tai.qq.com/mp/movecar/error.png"),s.refunded,"https://static.img.tai.qq.com/mp/movecar/successed.png"),c=o(o(o({},s.refunding,"退款中"),s.refundFailed,"退款失败"),s.refunded,"已退款"),m=o(o(o({},s.refunding,"预计1-5个工作日原路径退回"),s.refundFailed,"很抱歉您的订单退款失败，请联系人工客服为您处理"),s.refunded,"预计1-5个工作日原路径退回"),p=["","由于该地区优先防疫物资寄递服务，订单已取消。退款预计1-5个工作日原路径退回。感谢您的理解和支持！","物流收件地址有误无法识别，已为您取消订单。如有任何疑问可联系客服，感谢您的支持与理解！"],f=1,l=2,v=3,g=4,y=o(o(o(o({},f,"https://static.img.tai.qq.com/mp/movecar/successed.png"),l,"https://static.img.tai.qq.com/mp/movecar/mail-car.png"),v,"https://static.img.tai.qq.com/mp/movecar/recieved.png"),g,"https://static.img.tai.qq.com/mp/movecar/postman.png"),q=o(o(o(o({},f,"已支付"),l,"寄送中"),v,"已签收"),g,"派件中"),h=o(o(o(o({},f,"支付成功，等待物流公司取件"),l,"您的快递正快马加鞭奔来"),v,"快递已签收，如有疑问请联系客服"),g,"快递小哥派送中，请保持电话畅通");exports.default=function(){function o(){t(this,o)}return r(o,[{key:"loadData",value:function(t){var r=this;return n.post("movecar/order/detail",{orderId:t}).then((function(t){var o=t.resData||{},n=o.delivery,a=void 0===n?{}:n,d=o.receiver,s=void 0===d?{}:d,u=o.product,c=void 0===u?{}:u,m=o.postage,p=o.payFee,l=o.bookTime,v=o.payedTime,g=o.status,y=o.refundType,q=o.couponFee,h=o.orderSrcApp,b=c||{},k=b.oriPrice,T=void 0===k?1990:k,M=b.price,x=void 0===M?0:M,F=b.number,O=void 0===F?1:F,P=T*O,R=P-x*O,D=r.getDeliveryStatus(a),I=r.formatRefundOrder(g,D,y),S=I.isRefundOrder,C=I.reason,w=I.icon,A=I.statusText,j=I.desc,X=9===h?"腾讯我的车挪车码":"腾讯出行服务挪车码";return"14"===c.id&&(X="长城哈弗联名款挪车码"),{bookTime:l,delivery:e(e({},a),{},{hidden:S||D===f}),receiver:s,status:{icon:w,statusText:A,desc:j,reason:C},product:e(e({},c),{},{oriPrice:r.formatMoney(c.oriPrice),name:X}),fee:{goodsTotal:r.formatMoney(P),discount:r.formatMoney(R),postage:r.formatMoney(m),total:r.formatMoney(p-q),couponFee:r.formatMoney(q)},payedTime:i.tms.dateToString(new Date(v),!0,!0)}}))}},{key:"formatRefundOrder",value:function(e,t,r){var o=[s.refunding,s.refundFailed,s.refunded].indexOf(e)>-1;if(!o){var i=t||f;return{isRefundOrder:o,icon:y[i],statusText:q[i],desc:h[i],reason:""}}var n=parseInt(r,10);return{isRefundOrder:o,reason:n&&(p[n]||""),icon:u[e],statusText:c[e],desc:m[e]}}},{key:"getDeliveryStatus",value:function(e){var t=e||{},r=t.status,o=void 0===r?f:r,i=t.orderId;return o===f&&(void 0===i?"":i)?l:o}},{key:"getMovecarGoods",value:function(){return i.tms.getConfig("/".concat(d,"/movecar/goodsinfo"),{custom:"all"},{})}},{key:"formatMoney",value:function(e){return(e/100).toFixed(2)}},{key:"report",value:function(e){a.report(e)}}],[{key:"isMycar",value:function(){return"mycar"===d}},{key:"isIPX",value:function(){return i.tms.isIPX()}}]),o}();
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/movecar/entity.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/refuel/components/order/logic/controller.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../../@babel/runtime/helpers/classCallCheck"),t=require("../../../../../../../../@babel/runtime/helpers/createClass"),n=function(){function n(t){e(this,n),this.entity=t,this.loaded=!1,this.monitorOrderStatusProm=null}return t(n,[{key:"onLoad",value:function(e,t){var n=this;return this.loaded=!0,this.entity.presenter.resetPageData(),this.report({26:"8",27:"8005",38:t,39:e,40:"G"}),this.entity.getOrderDetail(e).then((function(){n.entity.presenter.viewModel.fuelConsumptionEntryVisible&&n.report({26:"8",27:"800M",40:"G"})}))}},{key:"onUnload",value:function(){this.entity.presenter.resetPageData(),this.loaded=!1,this.monitorOrderStatusProm=null}},{key:"needLoadQrcode",value:function(){var e=this.entity.presenter.viewModel,t=e.consumption,n=e.status,r=t||{},i=r.type,o=r.qrcode;return(2===i||3===i)&&-1===[5,6,7,8,32,34].indexOf(n)&&!o}},{key:"loadQrcode",value:function(e){var t=this;return new Promise((function(n,r){t.loadQrcodeTimer=setTimeout((function i(){return t.entity.refreshConsumption(e).catch((function(){return null})).then((function(){t.loaded?t.entity.presenter.viewModel.consumption.qrcode?n():t.loadQrcodeTimer=setTimeout(i,1e3):r("Page not loaded")}))}),1e3)}))}},{key:"needRefreshStatus",value:function(){var e=this.entity.presenter.viewModel,t=e.consumption.type,n=e.status;return(2===t||3===t)&&-1===[5,6,7,8,32,34].indexOf(n)}},{key:"monitorOrderStatus",value:function(e){var t=this;return this.monitorOrderStatusProm||(this.monitorOrderStatusProm=new Promise((function(n,r){t.refreshConsumptionStatusTimer=setTimeout((function i(){return t.entity.refreshOrderStatus(e).catch((function(){return null})).then((function(){if(!t.loaded)return r("Page not loaded"),void(t.monitorOrderStatusProm=null);var e=t.entity.presenter.viewModel.status;[5,6,7,8,32,34].indexOf(e)>-1?n():t.refreshConsumptionStatusTimer=setTimeout(i,1e3)}))}),1e3)}))),this.monitorOrderStatusProm}},{key:"needRefreshQrcode",value:function(){var e=this.entity.presenter.viewModel,t=e.consumption,n=t.qrcode,r=t.type,i=e.spId,o=e.status;return!(2!==r&&3!==r||!([3,11,31].indexOf(o)>-1))&&(3===r||["100306","100312"].indexOf(i)>-1&&/^http/.test(n))}},{key:"clearTimer",value:function(){clearTimeout(this.loadQrcodeTimer),clearTimeout(this.refreshConsumptionStatusTimer)}},{key:"refreshInvoiceData",value:function(e){return this.entity.refreshInvoiceData(e)}},{key:"refreshFuelConsumptionStatus",value:function(e){return this.entity.refreshFuelConsumptionStatus(e)}},{key:"refund",value:function(e,t,n){var r=this;return this.entity.refund(e,t).then((function(i){var o=r.entity.presenter.viewModel,s={name:o.gasName,price:o.realPrice},u={total:o.totalFee,paid:o.paidFee,discount:o.discountFee,service:o.serviceFee},a={name:o.stationName,lng:o.stationLng,lat:o.stationLat};return r.report({27:"G009",34:t,35:JSON.stringify(s),36:JSON.stringify(u),37:JSON.stringify(a),38:"".concat(n.longitude,",").concat(n.latitude),39:(new Date).getTime(),40:e}),i}))}},{key:"report",value:function(e){!e[26]&&e[27]&&(e[26]=e[27][0]),this.entity.gw.report(e)}}]),n}();module.exports=n;
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/refuel/components/order/logic/controller.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/refuel/components/order/logic/entity.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../../@babel/runtime/helpers/slicedToArray"),t=require("../../../../../../../../@babel/runtime/helpers/classCallCheck"),n=require("../../../../../../../../@babel/runtime/helpers/createClass"),r=function(){function r(e,n){t(this,r),this.gw=e,this.presenter=n}return n(r,[{key:"getOrderDetail",value:function(t){var n=this,r=this.gw.getOrderDetail(t),u=this.gw.getRefuelConsumptionStatus(t).catch((function(){return 0})),i=r.then((function(e){return e.gasId?n.gw.getStationDetail(e.gasId,e.spInfo.spId).catch((function(){return null})):null}));return Promise.all([r,u,i]).then((function(t){var r=e(t,3),u=r[0],i=r[1],s=r[2];n.presenter.setOrderDetail(u,i),s&&n.presenter.setStationDetail(s);var o=3===u.status||5===u.status?Number(u.amount):0;return n.getRemainTimes(o).catch((function(){}))}))}},{key:"refreshConsumption",value:function(e){var t=this;return this.gw.getOrderDetail(e).then((function(e){return t.presenter.updateConsumption(e)}))}},{key:"refreshOrderStatus",value:function(e){var t=this;return this.gw.getOrderDetail(e).then((function(e){return t.presenter.updateStatus(null==e?void 0:e.status)}))}},{key:"refund",value:function(e,t){var n=this;return this.gw.refund(e,t).then((function(){return n.presenter.updateStatus(6)}))}},{key:"refreshInvoiceData",value:function(e){var t=this;return this.gw.getOrderDetail(e).then((function(e){return t.presenter.refreshInvoiceData(e)}))}},{key:"refreshFuelConsumptionStatus",value:function(e){var t=this;return this.gw.getRefuelConsumptionStatus(e).then((function(e){return t.presenter.updateRefuelConsumptionStatus(e)}))}},{key:"getPromotionInfo",value:function(e){var t=this;return this.gw.getRemainTimes((null==e?void 0:e.promotionCode)||"fg4en0").then((function(n){return t.presenter.setPromotionInfo(e,n)}))}},{key:"getRemainTimes",value:function(e){var t=this;return this.gw.getPredefinedConf(e).then((function(e){return t.getPromotionInfo(e.promotion)}))}}]),r}();module.exports=r;
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/refuel/components/order/logic/entity.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/refuel/components/order/logic/gateway.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../../@babel/runtime/helpers/classCallCheck"),t=require("../../../../../../../../@babel/runtime/helpers/createClass"),r=u(require("../../../logic/requestUtils")),n=u(require("../../../logic/stationUtils"));function u(e){return e&&e.__esModule?e:{default:e}}var i=function(){function u(){e(this,u),this.getPredefinedConfProm=null}return t(u,[{key:"report",get:function(){return r.default.report}},{key:"getOrderDetail",value:function(e){return r.default.get("refuel/order/detail",{orderId:e})}},{key:"getStationDetail",value:function(e,t){return n.default.getStationDetail({id:e,spId:t,specificSp:!0,useCacheData:!0})}},{key:"refund",value:function(e,t){return r.default.post("refuel/order/refund",{orderId:e,reason:t})}},{key:"getRefuelConsumptionStatus",value:function(e){return r.default.get("refuelconsumption/querybyrefuelid",{orderId:e}).then((function(e){return e&&e.processStatus||0}))}},{key:"getPredefinedConf",value:function(e){var t=this;return r.default.getConfig("/${client}/refuel/order/conf",{amount:e},{}).catch((function(){return t.getPredefinedConfProm=null,{}}))}},{key:"getRemainTimes",value:function(){return r.default.get("marketing/luckydraw/info",{promotionCode:promotionCode}).then((function(e){var t=e.basic.endTime,r=e.user,n=r.totalDrawTimes,u=r.drawedTimes;return Number(new Date(t))-Number(new Date)>0?n-u:0}))}}]),u}();module.exports=i;
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/refuel/components/order/logic/gateway.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/refuel/components/order/logic/presenter.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../../@babel/runtime/helpers/typeof"),i=require("../../../../../../../../@babel/runtime/helpers/classCallCheck"),t=require("../../../../../../../../@babel/runtime/helpers/createClass"),n=u(require("../../../logic/dateTimeUtils")),o=u(require("../../../logic/numUtils")),a=u(require("../../../logic/platformUtils"));function u(e){return e&&e.__esModule?e:{default:e}}var s=function(){function u(){i(this,u),this.orderData={},this.viewModel=this.genInitViewModel(),this.station=null}return t(u,[{key:"resetPageData",value:function(){this.orderData={},this.viewModel=this.genInitViewModel()}},{key:"genInitViewModel",value:function(){return{deviceClass:a.default.getDeviceClass(),displayOrderId:"",orderId:"",status:-1,deleted:!1,fuelGun:"",stationName:"",stationAddr:"",stationLng:"",stationLat:"",gasName:"",refuelCount:"",createdTime:"",refundTime:"",price:"",realPrice:"",paidFee:"",couponFee:"",monthCardFee:"",totalFee:"",discountFee:"",serviceFee:"",refundEnabled:!1,spId:"",spName:"",spPhone:"",fuelConsumptionEntryVisible:!1,promotionInfo:{},invoiceEnabled:!1,invoiceStatus:0,invoiceStatusText:"",invoiceLimitFlag:0,invoiceLimitTime:0,invoiceLimitVolumn:0,invoiceLimitAmount:0,commentStatus:0,consumption:{type:1,qrcode:"",code:"",instruction:""}}}},{key:"setOrderDetail",value:function(e,i){this.orderData=e;var t=this.viewModel,n=e.spInfo,o=e.spDetailFlag,a=void 0===o?1:o,u=e.deleteFlag,s="1002001"!==n.spId;this.updateBasicInfo(e,s),this.updateConsumption(e),this.updateDetailInfo(e,s),this.refreshInvoiceData(e),t.deleted=1===u,t.spId=n.spId,t.spName=n.spName,t.spPhone=n.phone,t.spDetailOK=0!==a,t.refundEnabled=s&&[3,11,31].indexOf(e.status)>-1,t.commentStatus=e.commentStatus||0,this.updateRefuelConsumptionStatus(i)}},{key:"setStationDetail",value:function(e){this.station=e}},{key:"updateConsumption",value:function(e){var i=e.consumption,t=e.spInfo,n=i||{},o=n.type,a=void 0===o?1:o,u=n.qrcode,s=n.code,c=n.instruction,r=this.viewModel.consumption,l=r.type,d=r.qrcode,v=r.code,m=r.instruction,f=u||d,p="100306"===t.spId&&/^http/.test(f);this.viewModel.consumption={type:a||l,qrcode:f,code:p?"":s||v,instruction:c||m}}},{key:"updateBasicInfo",value:function(e,i){var t=this.viewModel,n=e.location,o=e.orderId,a=e.status,u=e.oilName,s=e.gunNumber,c=e.name,r=e.address,l=function(e,i){return e||i};t.orderId=l(o,""),t.displayOrderId=l(e.spOrderId,t.orderId),t.status=a,t.gasName=l(u,""),i&&!this.isQrcodeMode(e)&&s&&(t.fuelGun="".concat(s,"号")),t.stationName=l(c,""),t.stationAddr=l(r,""),t.stationLng=l(n.lng,"0"),t.stationLat=l(n.lat,"0")}},{key:"isQrcodeMode",value:function(e){var i,t=null==e||null===(i=e.consumption)||void 0===i?void 0:i.type;return 2===t||3===t}},{key:"updateDetailInfo",value:function(e,i){var t=this.viewModel,a=e.litre,u=e.gunPrice,s=e.userPrice,c=e.amount,r=e.actualAmount,l=e.couponFee,d=e.merchantCouponFee,v=e.serviceFee,m=void 0===v?0:v,f=e.monthCardFee,p=void 0===f?0:f,h=e.bookTime,y=e.refundTime;t.refuelCount="".concat((a/1e3).toFixed(2),"升"),t.createdTime=n.default.dateToString(h,!0,!1,"."),t.refundTime=y?n.default.dateToString(y,!0,!1,"."):"",t.price=i?"":"".concat(o.default.centToYuan(u,2),"元/升"),t.realPrice=i?"":"".concat(o.default.centToYuan(s,2),"元/升"),t.paidFee="".concat(o.default.centToYuan(r-l,2)),t.totalFee="".concat(o.default.centToYuan(c,2),"元"),t.discountFee="".concat(o.default.centToYuan(c-r-d+m,2),"元"),t.couponFee="".concat(o.default.centToYuan(l+d-p,2),"元"),t.monthCardFee="".concat(o.default.centToYuan(p,2),"元"),t.serviceFee="".concat(o.default.centToYuan(m,2),"元")}},{key:"updateRefuelConsumptionStatus",value:function(e){var i=this.viewModel.status,t=!e&&[3,5,11,31,34].indexOf(i)>-1;return this.viewModel.fuelConsumptionEntryVisible=t,{fuelConsumptionEntryVisible:t}}},{key:"setCommentDone",value:function(){this.viewModel.commentStatus=2}},{key:"setPromotionInfo",value:function(e,i){if(null!=e&&e.show){var t=i<1?null==e?void 0:e.no:null==e?void 0:e.able;this.viewModel.promotionInfo=Object.assign(t,{show:!0})}}},{key:"refreshInvoiceData",value:function(e){var i=e.spInfo,t=e.spDetailFlag,n=void 0===t?1:t,o="1002001"!==i.spId,a={invoiceStatus:e.invoiceType,invoiceEnabled:0===e.invoiceType&&[3,5,11,31,34].indexOf(e.status)>-1&&0!==n||o&&[1,2,3].indexOf(e.invoiceType)>-1,invoiceStatusText:this.getinvoiceStatusText(e.invoiceLimitFlag,e.invoiceType,o),invoiceLimitFlag:e.invoiceLimitFlag,invoiceLimitTime:e.invoiceLimitTime,invoiceLimitVolumn:e.invoiceLimitVolumn,invoiceLimitAmount:e.invoiceLimitAmount},u=this.viewModel;return Object.keys(a).forEach((function(e){u[e]=a[e]})),a}},{key:"getInvoiceLimitMsg",value:function(){var i,t=null===(i=this.station)||void 0===i?void 0:i.invoiceType,n=this.viewModel.serviceFee;if("number"==typeof t&&0!==t&&2!==t){var o=this.formatInvoiceLimitMsgBySpInvoiceType(t,n);if(o)return o}if(0===this.viewModel.invoiceLimitFlag)return"";var a={"-2":this.formatInvoiceLimitByStatus,"-1":"不可重复开具发票！",1:this.formatInvoiceLimitByVolumn,2:this.formatInvoiceLimitBySp,3:this.formatInvoiceLimitByTime,4:this.formatInvoiceLimitByAmount}[this.viewModel.invoiceLimitFlag];if(!a)return"";var u=e(a);return"string"===u?a:"function"===u?a.bind(this)():""}},{key:"formatInvoiceLimitMsgBySpInvoiceType",value:function(e,i){return 1===e||3===e?i>0?"请联系油站开具加油发票，服务费发票联系供应商客服开具":"请当场与加油站沟通开具发票":4===e?"请联系服务供应商客服开具电子发票！":""}},{key:"formatInvoiceLimitByStatus",value:function(){var e=this.viewModel,i=e.consumption,t=e.status;return[2,3].indexOf(null==i?void 0:i.type)>-1&&[3,11,31].indexOf(t)>-1?"请等待服务商核销完成后再开具电子发票！":"当前订单状态无法开具电子发票！"}},{key:"formatInvoiceLimitByVolumn",value:function(){var e=this.viewModel.invoiceLimitVolumn;return"加油量小于".concat((e/1e3).toFixed(2),"升，无法开具电子发票！")}},{key:"formatInvoiceLimitBySp",value:function(){var e=this.viewModel,i=e.spId,t=e.serviceFee;return["100305","100306","100308","100312","100314"].indexOf(i)>-1?"请联系服务供应商客服开具电子发票！":t>0?"请联系油站开具加油发票，服务费发票联系供应商客服开具":"请当场与加油站沟通开具发票"}},{key:"formatInvoiceLimitByTime",value:function(){var e=this.viewModel.invoiceLimitTime;return e>0?"下单已超过".concat(e,"天，无法开具电子发票！"):"订单久远，无法开具电子发票！"}},{key:"formatInvoiceLimitByAmount",value:function(){var e=this.viewModel.invoiceLimitAmount;return"加油金额小于".concat(o.default.centToYuan(e,2),"元，无法开具电子发票！")}},{key:"getinvoiceStatusText",value:function(e,i,t){var n="";switch(i){case 0:n=1!==e||t?"未开票":"过期未申请发票";break;case 1:n="已开纸质发票";break;case 2:n="已开电子发票";break;case 3:n="开票申请中"}return n}},{key:"updateStatus",value:function(e){var i;this.viewModel.status=e;var t=this.orderData||{};t.status=e;var n="1002001"!==(null===(i=t.spInfo)||void 0===i?void 0:i.spId);if(this.viewModel.refundEnabled=n&&[3,11,31].indexOf(t.status)>-1,0===this.viewModel.invoiceStatus){var o=0!==t.spDetailFlag,a=0===t.invoiceType&&[3,5,11,31,34].indexOf(t.status)>-1&&o||n&&[1,2,3].indexOf(t.invoiceType)>-1;this.viewModel.invoiceEnabled=a}}},{key:"showLoading",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",i=arguments.length>1?arguments[1]:void 0;wx.showLoading({title:e,mask:!!i})}},{key:"hideLoading",value:function(){wx.hideLoading()}},{key:"showFail",value:function(e){wx.showToast({title:e,icon:"none"})}}]),u}();module.exports=s;
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/refuel/components/order/logic/presenter.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/refuel/components/order/order.test.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("miniprogram-simulate"),r=require("path");describe("modules/refuel/component/order",(function(){test("copyOrderId",(function(){var t=e.load(r.join(__dirname,"./order")),o=e.render(t),n={orderId:"a",displayOrderId:"b"},a=new Promise((function(e){var r=o.querySelector(".order-id");global.wx.setClipboardData=jest.fn().mockImplementation((function(r){var t=r.data;(0,r.success)(),e(t)})),o.setData(n,(function(){return r.dispatchEvent("tap")}))}));return expect(a).resolves.toBe("腾讯：".concat(n.orderId,"\n服务商：").concat(n.displayOrderId))}))}));
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/refuel/components/order/order.test.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/refuel/logic/dateTimeUtils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t,e=(t=require("./platformUtils"))&&t.__esModule?t:{default:t};var a={dateToString:function(t){var a,n=arguments.length>1&&void 0!==arguments[1]&&arguments[1],r=arguments.length>2&&void 0!==arguments[2]&&arguments[2],o=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"-";return(null===(a=e.default.getTmsApiByName("dateToString"))||void 0===a?void 0:a(t,n,r,o))||""},formatTime:function(t,a){var n;return(null===(n=e.default.getTmsApiByName("formatDateTime"))||void 0===n?void 0:n(t,a))||""},countdownByTs:function(t,a){if(!t)return{};var n=t-Date.now();n<0&&(n=0);var r=e.default.getTmsApiByName("groupTimeDuration")(Math.floor(n/1e3),"day","second"),o={};return["day","hour","minute","second"].forEach((function(t){return o[t[0]]=a?"".concat(r[t]).padStart(2,"0"):r[t]})),o},getRecentDaysString:function(t){return t.toDateString()===(new Date).toDateString()?"今天":t.getDate()===(new Date).getDate()-1?"昨天":t.getDate()===(new Date).getDate()+1?"明天":""},getCurMonthDays:function(){var t=new Date;return new Date(t.getFullYear(),t.getMonth()+1,0).getDate()}};exports.default=a;
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/refuel/logic/dateTimeUtils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/refuel/logic/discountUtils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var n=require("../../../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../../../@babel/runtime/helpers/slicedToArray"),u=require("../../../../../../@babel/runtime/helpers/toConsumableArray"),r=o(require("./numUtils")),e=o(require("./platformUtils"));function o(n){return n&&n.__esModule?n:{default:n}}var a=function(n,t,u,e){var o=e||{},a=o.gunPrice,i=o.userPrice,s=o.activity,c=Math.round(100*parseFloat(a)),l=Math.round(100*parseFloat(i)),d=Math.round(100*parseFloat(n)),f=function(n){return!(isNaN(n)||n<=0)};if(!(f(d)&&f(c)&&f(l)))return{discount:0,count:0,real:n,normalDiscount:0,activityLitre:0,activityDiscount:0,activityAmount:0};var v=r.default.round(d/c,2);if(u){var m=r.default.round(n-t,2);return{count:v,discount:m,normalDiscount:m,real:t,activityDiscount:0,activityAmount:0,activityLitre:0}}var p=r.default.round(d*l/(100*c),2);if(!s||s.minOrderAmount>n||s.price>=i){var h=r.default.round((d-Math.round(100*p))/100,2);return{count:v,real:p,discount:h,activityLitre:0,activityAmount:0,activityDiscount:0,normalDiscount:h}}var b=s.price,g=s.maxLitre,y=Math.round(100*parseFloat(b));if(v<=g){var M=Math.round(y*v),U=Math.round(c-y*v),A=r.default.round(U/100,2);return{count:v,real:r.default.round(p-A,2),discount:A,activityAmount:r.default.round(M/100,2),activityDiscount:r.default.round(U/100,2),normalDiscount:0,activityLitre:v}}var D=r.default.round(g*y/100,2),I=r.default.round((l-y)*g/100,2),S=r.default.round((c-y)*g/100,2),T=r.default.round(p-I,2),P=r.default.round(n-T,2);return{count:v,real:T,discount:P,activityAmount:D,activityDiscount:S,normalDiscount:r.default.round(P-S,2),activityLitre:r.default.round(g,2)}},i=function(n){Array.isArray(n)&&n.sort((function(n,t){return n.amount!==t.amount?t.amount-n.amount:n.transactionMinimum!==t.transactionMinimum?t.transactionMinimum-n.transactionMinimum:n.endTime!==t.endTime?n.endTime-t.endTime:-1}))},s=function(n){var t=n.sharingUsable,r=n.sharingUnusable,e=n.unsharingUsable,o=n.unsharingUnusable,a=n.periodUnusable,i=n.stationUnusable;return[[].concat(u(t),u(e)),[].concat(u(r),u(o)),a,i].map((function(n){return n.sort((function(n,t){return n.endTime-t.endTime}))})).reduce((function(n,t){return[].concat(u(n),u(t))}),[])},c=function(n,t,r){var o=[].concat(u(n.sharingUsable),u(n.unsharingUsable));i(o);var a={};if(!e.default.isPluginEnv()){var c=t||{},l=c.checked,d=void 0!==l&&l,f=c.coupons,v=void 0===f?[]:f,m=c.initiative,p=c.selectedCoupon;if(d){var h=m?p:v.find((function(n){return r>=n.transactionMinimum})),b=h.couponAmount,g=h.transactionMinimum,y=h.stockId;a={selectedIndex:0,list:[{amount:b,transactionMinimum:g,stockId:y}],selected:{amount:b,transactionMinimum:g,stockId:y}}}else{var M=o[0],U=-1,A=s(n);M&&(U=A.findIndex((function(n){return n.couponId===M.couponId}))),a={selectedIndex:U,selected:M,list:A}}}return a},l=function(n,u,r,e,o,l,v,m,p,h){var b=arguments.length>10&&void 0!==arguments[10]?arguments[10]:{},g=b.ignoreTime,y=a(n,u,r,e),M=y.real,U=Math.round(100*n),A=Math.round(100*M),D=U-A,I=[],S=[];Array.isArray(l)&&l.forEach((function(n){n.platformRedPacket?I.push(n):S.push(n)}));var T=f(I,U,D,0,o,e,v,m,p,g),P=c(T,h,100*n),x=P.selected,C=P.selected,k=void 0===C?{}:C,R=k.amount,F=void 0===R?0:R,O=f(S,U,D,F,o,e,v,m,p,g),L=O.sharingUsable,q=O.sharingUnusable,_=O.unsharingUsable,E=O.unsharingUnusable,N=[T.sharingUsable.length,T.sharingUnusable.length,T.unsharingUsable.length,T.unsharingUnusable.length,L.length,q.length,_.length,E.length].reduce((function(n,t){return n+t}))>0;i(L),i(_);var j=L.length>0?L[0].amount+D:D,w=_.length>0?_[0].amount:0,B=[{discount:D+F,useCoupon:!1,coupon:null,discountDetail:y},{discount:j+F,useCoupon:!0,coupon:L[0],discountDetail:y},{discount:w+F,useCoupon:!0,coupon:_[0],discountDetail:y}].filter((function(n){return n.useCoupon^!n.coupon})).sort((function(n,t){return n.discount!==t.discount?t.discount-n.discount:n.useCoupon&&t.useCoupon?n.firstOrder^t.firstOrder?n.firstOrder?-1:1:n.coupon.transactionMinimum!==t.coupon.transactionMinimum?t.coupon.transactionMinimum-n.coupon.transactionMinimum:n.coupon.endTime!==t.coupon.endTime?n.coupon.transactionMinimum-t.coupon.transactionMinimum:0:n.useCoupon?1:-1})),G=t(B,1),J=G[0],z=s(O),H=J.coupon?z.findIndex((function(n){return n.couponId===J.coupon.couponId})):-1,K=J||{},Q=K.discount,V=K.discountDetail,W=K.coupon,X=h||{},Y=X.checked,Z=void 0!==Y&&Y,$=X.priceInfo,nn=void 0===$?{}:$,tn=nn.discount;return{hasUsableCoupon:N,discountDesc:d(n,Q,W,x),discountDetail:V,maxDiscount:Q,coupon:{selectedIndex:H,selected:J.coupon,list:z},redPacket:P,monthCardAmount:Z?tn:0}},d=function(n,t,u,e){var o=r.default.roundStr(n,2,!0),a=t<=0?"":r.default.roundStr(t/100,2,!1),i="";if(a){var s=u?u.amount:0,c=e?e.amount:0;t-c-s>0?i="加".concat(o,"省").concat(a):c>=s?i="可用满".concat(r.default.roundStr(e.transactionMinimum/100,2,!0),"减").concat(r.default.roundStr(e.amount/100,2,!0),"省钱卡红包"):s>0&&(i="可用满".concat(r.default.roundStr(u.transactionMinimum/100,2,!0),"减").concat(r.default.roundStr(u.amount/100,2,!0),"代金券"))}return i},f=function(t,u,r,e,o,a,i,s,c,l){var d=[],f=[],h=[],b=[],g=[],y=[];return Array.isArray(t)&&t.forEach((function(t){var M=p(t,o,a,i,s,c),U=M.usable,A=void 0!==U&&U,D=M.reason,I=void 0===D?"":D;if(A){var S=v(t,l);if(S.usable){var T=m(u,r,e,t);A=T.usable,I=T.reason;var P=n(n({},t),{},{usable:A,unusableReason:I});A?t.discountSharing?d.push(P):h.push(P):t.discountSharing?f.push(P):b.push(P)}else g.push(n(n({},t),{},{usable:!1,unusableReason:S.reason}))}else y.push(n(n({},t),{},{usable:A,unusableReason:I}))})),{sharingUsable:d,sharingUnusable:f,unsharingUsable:h,unsharingUnusable:b,periodUnusable:g,stationUnusable:y}},v=function(n,t){var u=n.startTime,r=n.endTime,e=Date.now();return t?{usable:!0,reason:""}:u>e?{usable:!1,reason:"该券未到生效期"}:r<e?{usable:!1,reason:"该券已过期"}:{usable:!0,reason:""}},m=function(n,t,u,e){var o=!0,a="",i=e.platformRedPacket,s=e.discountSharing,c=e.amount;return n<e.transactionMinimum?(o=!1,a="满".concat(r.default.roundStr(e.transactionMinimum/100,2,!0),"可用")):u>0&&e.platformRedPacket?(o=!1,a="月卡红包不能叠加使用"):(!i&&s&&n-t-u<=c||(i||!s)&&n-u<=c)&&(o=!1,a="实付金额满".concat(r.default.roundStr((c+1)/100,2,!0),"可用")),{usable:o,reason:a}},p=function(n,t,u,r,e,o){var a,i=h(n,t,r);if(!i.usable)return i;var s=b(n,t,e,o),c=s.usable,l=s.reason;return c?!n.platformRedPacket&&(null==n||null===(a=n.availableItems)||void 0===a?void 0:a.length)>0?A(n.availableItems,t,u):{usable:!0}:{usable:c,reason:l}},h=function(n,t,u){if(!n.platformRedPacket&&n.firstOrder){var r=n.spIds,e=void 0===r?[]:r,o=n.spId,a=void 0===o?"":o;a&&0===e.length&&e.push(a);var i=u||{},s=i.all,c=void 0===s?0:s,l=i[t.sp.id],d=void 0===l?0:l;if(0===e.length&&c>0)return{usable:!1,reason:"仅限首单可用"};var f=g(n,t);if(!f.usable)return f;if(d>0)return{usable:!1,reason:"仅限指定油站首单可用，该油站暂不支持"}}return{usable:!0}},b=function(n,t,u,r){var e=U(n,t);if(!e.usable)return e;var o=g(n,t);return o.usable?!u||t.supportCoupon||r&&y(n)?{usable:!0}:{usable:!1,reason:"仅限指定油站可用"}:{usable:!1,reason:o.reason||"仅限指定合作油站可用"}},g=function(n,t){var u=n||{},r=u.spIds,e=void 0===r?[]:r,o=u.spId,a=void 0===o?"":o;a&&0===e.length&&e.push(a);var i=t.sp.id,s=0===e.length||e.some((function(n){return n===i}));return{usable:s,reason:s?"":"仅限指定油站可用，该油站暂不支持"}},y=function(n){var t=n.goodsTag;if(2===n.couponBussType)return!0;var u=M(n)||{},r=u.isl,e=void 0===r?0:r,o=u.mt,a=void 0===o?0:o;return e>0||!(t||1!==a&&2!==a)},M=function(n){if(!n)return"";var t=n.useRule,u=t;if("string"==typeof t)try{u=JSON.parse(t)}catch(n){u=t}return u},U=function(n,t){var u=(null==t?void 0:t.adInfo)||{},r=u.province,e=u.city,o=n||{},a=o.province,i=void 0===a?"":a,s=o.city,c=void 0===s?"":s,l=function(n,t){return""===n||String(t).includes(n)};return l(c,e)?l(i,r)?{usable:!0}:{usable:!1,reason:"仅限".concat(i,"可用")}:{usable:!1,reason:"仅限".concat(c,"可用")}},A=function(n,t,u){var r,e="",o=-1,a=(null==t||null===(r=t.sp)||void 0===r?void 0:r.id)||"",i=n.some((function(n){var r=String(n).split("_");return[t.id,a,null==u?void 0:u.oilType,null==u?void 0:u.oilNumber].every((function(n,t){var u=r[t]||"",e=""===u||u===n;return!e&&(-1===o||o<t)&&(o=t),e}))}));if(!i){e=["指定油站可用","指定油站可用","指定油品可用","指定油品可用"][o]||"指定油站可用"}return{usable:i,reason:e}},D={formatDiscount:l,getUseRule:M,getUseRuleItem:function(n,t){var u=M(n);return null==u?void 0:u[t]},chooseActivity:function(t,u,e,o,a,i,s){var c;if(null==t||null===(c=t.activities)||void 0===c||!c.length)return null;var d=0,f=2===t.orderAmountType;if(f){var v,m=null===(v=t.fixedAmountGoods)||void 0===v?void 0:v.find((function(n){return Math.round(n.faceAmount/100)===u}));d=m?Math.round(m.saleAmount/100):Math.round(r.default.round(t.userPrice,2)/r.default.round(t.gunPrice,2)*u)}var p,h=0;return t.activities.forEach((function(c){if(!(r.default.round(parseFloat(t.userPrice)-parseFloat(c.price),2)<=0)){var v=l(u,d,f,n(n({},t),{},{activity:c}),e,o,a,i,s,null).discountDetail.discount;v>h&&(h=v,p=c)}})),p},calMaxDiscountPrice:function(n,u,e){var o=((null==n?void 0:n.split("省"))||[]).map((function(n){return String(n).replace(/[^\d.]/g,"")}));if(!((null==o?void 0:o.length)>=2))return{orderAmount:-1,price:r.default.roundStr(e,2,!1)};var a=o.slice(0,2).map((function(n){return parseFloat(n)})).sort((function(n,t){return t-n})),i=t(a,2),s=i[0],c=i[1];return{orderAmount:s,price:r.default.roundStr((s-c)/s*r.default.round(u,2),2,!1)}}};exports.default=D;
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/refuel/logic/discountUtils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/refuel/logic/entity.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../@babel/runtime/helpers/classCallCheck"),r=require("../../../../../../@babel/runtime/helpers/createClass"),t=n(require("./requestUtils")),u=n(require("./numUtils"));function n(e){return e&&e.__esModule?e:{default:e}}var i=function(){function n(r){e(this,n),this.order={id:r,oriFee:0,couponFee:0,discountFee:0,actualFee:0}}return r(n,[{key:"initOrderFee",value:function(e){var r=this;e&&["oriFee","couponFee","discountFee","actualFee"].forEach((function(t){return r.order[t]=e[t]||0}))}},{key:"isFirstLuckyDrawOrder",value:function(){var e=this;return this.getLuckyDrawMinAmount().then((function(r){var t=e.order.oriFee;return!(isNaN(t)||t<r)&&e.queryUserTodayOrder().then((function(e){var r;return null==e||null===(r=e.list)||void 0===r?void 0:r[0]})).catch((function(){return{}})).then((function(r){if(!r)return!0;var t=null==r?void 0:r.orderId;return!t||t===e.order.id}))}))}},{key:"getLuckyDrawMinAmount",value:function(){return t.default.getConfig("/${client}/refuel/feature",{},{}).then((function(e){var r=parseInt(null==e?void 0:e.luckyDrawMinAmount,10);return isNaN(r)?1e4:r})).catch((function(){return 1e4}))}},{key:"queryUserTodayOrder",value:function(){var e=this;return this.queryUserTodayOrderProm||(this.queryUserTodayOrderProm=this.getLuckyDrawMinAmount().then((function(e){return t.default.get("refuel/order/today",{num:1,minAmount:e})})).catch((function(r){return e.queryUserTodayOrderProm=null,Promise.reject(r)}))),this.queryUserTodayOrderProm}},{key:"formatPayResultTip",value:function(){var e=this.order,r=e.discountFee+e.couponFee;return r<=0?"驶离油站时请减速慢行":"本次加油节省".concat(u.default.roundStr(r/100,2),"元，驶离油站时请减速慢行")}}]),n}();module.exports=i;
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/refuel/logic/entity.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/refuel/logic/numUtils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){var n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:2,r=arguments.length>2&&void 0!==arguments[2]&&arguments[2],e=Number(t),o=Math.floor(Number(n));if(isNaN(e)||isNaN(o)||o<0)return"";if(0===o)return String(Math.round(e));var a=e.toString(),c=new RegExp("\\.\\d{".concat(o,"}5"));c.test(a)&&(e+=2*Math.pow(10,-o-1));var i=e.toFixed(o);return r?/^\d+\.0*$/.test(i)?i.replace(/^(\d+)(\.0*)$/,(function(t,n){return n})):i.replace(/^(\d+\.\d*[1-9]{1})(0*)$/,(function(t,n){return n})):i}Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var n={centToYuan:function(n,r,e){return t(parseInt(String(n),10)/100,r,e)},formatDistance:function(t){var n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:2,r=!(arguments.length>2&&void 0!==arguments[2])||arguments[2],e=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"en";return getApp().tms.formatDistance(t,n,!r,e)},formatExpireDate:function(t){if("number"!=typeof t||t<=0)return"";var n=t-Date.now();return n<=0?"已过期":n<864e5?"今日过期":n<1728e5?"明日过期":"".concat(Math.floor(n/24/36e5),"天后过期")},formatPercentage:function(n,r,e){var o=t(n,r,e);return""===o?o:"".concat(o,"%")},formatTimePeriod:function(t){var n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"sec",r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"en",e=parseInt(String(t),10);if(isNaN(e)||e<=0)return"";var o=Math.floor(e/86400),a=Math.floor(e%86400/3600),c=Math.floor(e%3600/60),i=e%60,u={en:{day:"day",hour:"h",min:"min",sec:"s"},zh:{day:"天",hour:"时",min:"分",sec:"秒"},ZH:{day:"天",hour:"小时",min:"分钟",sec:"秒"}},f=u[r]||u.en,d=function(t,n){return t?"".concat(t).concat(n):""};if("sec"===n){var h=d(o,f.day),s=d(a,f.hour),l=d(c,f.min),v=d(i,f.sec);return"".concat(h).concat(s).concat(l).concat(v)}if(i>0&&(c+=1,a+=Math.floor(c/60),c%=60,o+=Math.floor(a/24),a%=24),"min"===n){var m=d(o,f.day),g=d(a,f.hour),p=d(c,f.min);return"".concat(m).concat(g).concat(p)}if(c>0&&(a+=1,o+=Math.floor(a/24),a%=24),"hour"===n){var y=d(o,f.day),M=d(a,f.hour);return"".concat(y).concat(M)}return a>0&&(o+=1),d(o,f.day)},round:function(n){var r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0;return parseFloat(t(n,r,!1))},roundStr:t,isTruthy:function(t){return!!t&&("string"==typeof t?-1===["0","false","null","undefined","NaN"].indexOf(t):!!t)}};exports.default=n;
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/refuel/logic/numUtils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/refuel/logic/platformUtils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0,require("../../../../../../@babel/runtime/helpers/Arrayincludes");var n,e,i=(n=require("../../../../../../dry/navigator/index"))&&n.__esModule?n:{default:n};var r,t,o=getApp({allowDefault:!0}).tms;function a(){var n;return null!==(n=r)&&void 0!==n||(r=wx.getSystemInfoSync()),r}function u(){var n;return null!==(n=t)&&void 0!==n||(t=wx.getAccountInfoSync()),t}var d=null===(e=a())||void 0===e?void 0:e.model,l="string"==typeof d?d.toLocaleLowerCase():String(d).toLocaleLowerCase(),p=-1!==l.search("iphone"),s=/iphone x|1[1-9]/.test(l)||/unknown.*iphone/.test(l);var v=[];p&&v.push("ios"),s&&v.push("ipx");var f,c=v.join(" ");function g(){if(!f){var n=u().miniProgram.appId;f=n}return f}function m(){var n=u(),e=n.miniProgram,i=n.plugin,r=!(null==i||!i.appId);return{isPluginEnv:r,hostAppId:(r?null==e?void 0:e.appId:"")||"",pluginAppId:(null==i?void 0:i.appId)||""}}function I(){return m().isPluginEnv}function w(){var n=a(),e=n.platform,i=void 0===e?"":e,r=n.model,t=void 0===r?"":r,o=n.version,d=void 0===o?"":o,l=n.SDKVersion,p=void 0===l?"":l,s=n.host,v=u();return{platform:i,model:t,wxVersion:d,sdkVersion:p,host:s,miniProgram:v.miniProgram,plugin:v.plugin}}function h(n){var e;return I()?null===(e=wx.tms)||void 0===e?void 0:e[n]:null==o?void 0:o[n]}var x={getAppId:g,getDeviceClass:function(){return c},isIPX:function(){return s},isMycar:function(){var n=g();return"wxbd56b62a13d242d2"===n||"wx735359beafd78b9f"===n},findHistoryPage:function(n){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};return i.default.findHistoryPage(n,e)},isPluginEnv:I,getPluginEnvInfo:m,getRuntimeEnvInfo:w,getRuntimeAppId:function(){var n=w(),e=n.host,i=n.miniProgram,r=n.plugin;return{hostAppId:(null==e?void 0:e.appId)||"",mpId:(null==i?void 0:i.appId)||"",pluginId:(null==r?void 0:r.appId)||""}},getTmsApiByName:h,getTmsfe:function(){return I()?wx.tms:o},callTMSApi:function(n){for(var e=h(n),i=arguments.length,r=new Array(i>1?i-1:0),t=1;t<i;t++)r[t-1]=arguments[t];if(e)return e.apply(void 0,r);throw new Error("app.tms.".concat(n," not defined"))},openEmbeddedSinanMp:function(n){var e=n.split("/")[2];["violation","wash","etc","movecar","refuel","aggredriving","violationticket","refuelcard","limit","certtranslation","inspection","maintain","refuelconsumption"].includes(e)&&wx.openEmbeddedMiniProgram?wx.openEmbeddedMiniProgram({appId:"wx65cc950f42e8fff1",path:n}):wx.navigateTo({url:n})},eventBus:o.getEventDispatcher()};exports.default=x;
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/refuel/logic/platformUtils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/refuel/logic/requestUtils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e,t,r,n,o,a,i,u,c,l,d,s=require("../../../../../../@babel/runtime/helpers/objectSpread2"),f=(e=require("./platformUtils"))&&e.__esModule?e:{default:e};var p,v={},g=null,m=function(e,r){var n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"post";if(!t){var o=f.default.getTmsApiByName("createRequest");t=null==o?void 0:o()}return t?"function"!=typeof t[n]?Promise.reject("app.tms.createRequest().".concat(n,"() not defined")):t[n](e,r||{}).then((function(e){return 0===e.errCode?e.resData:Promise.reject(e)})):Promise.reject("No app.tms.createRequest method or no instance generated by it")},h=function(e,t){var r,o,a,i,u;if(n||(n=null===(r=f.default.getTmsApiByName("getReporter"))||void 0===r?void 0:r()),!n)return Promise.reject("app.tms.getReporter not defined");for(var c=arguments.length,l=new Array(c>2?c-2:0),d=2;d<c;d++)l[d-2]=arguments[d];if(2===e)return t?null===(i=n)||void 0===i?void 0:i.fastReport2.apply(i,l):null===(u=n)||void 0===u?void 0:u.report2.apply(u,l);var p=l[0],v=f.default.getRuntimeEnvInfo();return p[19]=s(s({},v),p[19]||{}),t?null===(o=n)||void 0===o?void 0:o.fastReport(p):null===(a=n)||void 0===a?void 0:a.report(p)},y=function(){if(c)return c;var e=f.default.getTmsApiByName("getMycarPubOpenId");return(c=null==e?void 0:e().catch((function(e){return c=null,Promise.reject(e)})))||Promise.reject("error happended when invoke app.tms.getMycarPubOpenId()")},C=function(){return null!==g?g:g=wx.getStorageSync("StationsCache")||{}},P=function(e){var t=s(s({},C()||{}),e);g=t,wx.setStorage({key:"StationsCache",data:t})},I=function(){if(p||(p=f.default.getTmsApiByName("storage")),!p)throw new Error("app.tms.storage not defined");return p},A={request:m,get:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};return m(e,t,"get")},post:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};return m(e,t,"post")},callCloudFunc:function(e,t,n){return r||(r=f.default.getTmsApiByName("callCloudFunc")),r?r(e,s({$url:t},n||{})).then((function(e){var t;return 0===(null==e||null===(t=e.result)||void 0===t?void 0:t.errCode)?e.result.resData:Promise.reject(e)})):Promise.reject("app.tms.callCloudFunc not defined")},report:function(e,t){return h(1,t,e)},report2:function(){for(var e=arguments.length,t=new Array(e),r=0;r<e;r++)t[r]=arguments[r];return h.apply(void 0,[2,!1].concat(t))},fastReport2:function(){for(var e=arguments.length,t=new Array(e),r=0;r<e;r++)t[r]=arguments[r];return h.apply(void 0,[2,!0].concat(t))},getConfig:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},r=arguments.length>2?arguments[2]:void 0;if(o||(o=f.default.getTmsApiByName("getConfig")),!o)return r?Promise.resolve(r):Promise.reject("app.tms.getConfig is not defined");var n=f.default.getPluginEnvInfo(),a=n.isPluginEnv,i=f.default.getRuntimeAppId(),u=i.hostAppId,c=i.mpId,l=i.pluginId;return o(e,s(s({},t),{},{hostAppId:u,mpId:c,pluginId:l,isPluginEnv:a}),r)},getLoginInfo:function(){if(u)return u;var e=f.default.getTmsApiByName("getLoginInfo");return(u=null==e?void 0:e().catch((function(e){return u=null,Promise.reject(e)})))||Promise.reject("error happended when invoke app.tms.getLoginInfo()")},getMycarPubOpenId:y,getMpOpenId:function(){if(l)return l;var e=f.default.getTmsApiByName("getOpenId");return(l=null==e?void 0:e().catch((function(e){return l=null,Promise.reject(e)})))||Promise.reject("error happended when invoke app.tms.getOpenId()")},getCarList:function(){var e=function(){if(!d){var e=f.default.getTmsApiByName("getCarManager");d=null==e?void 0:e()}return d}();return e?null==e?void 0:e.getCarList():Promise.reject("No car manager found")},getOrderCount:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=e.sort((function(e,t){return t-e})).join("_")||"all";if(v[t])return v[t];var r={types:[{spIds:e,bussClassify:3,status:[3,5,6,7,8,11,31,32,34]}]},n=m("user/order/countv2",r,"post").then((function(e){var t,r=((null===(t=e.count)||void 0===t?void 0:t[0])||{}).count;return r>0&&P({hasOrder:!0}),"number"==typeof r?r:-1})).catch((function(e){return delete v[t],Promise.reject(e)}));return v[t]=n,n},getCacheData:function(e,t){var r,n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:null,o=null===(r=I())||void 0===r?void 0:r.getCacheData;if(!o)throw new Error("app.tms.storage.getCacheData not defined");return o(e,t,n)},setCacheData:function(e,t,r){var n,o=null===(n=I())||void 0===n?void 0:n.setCacheData;if(!o)throw new Error("app.tms.storage.setCacheData not defined");return o(e,t,r)},clearOrderCountCache:function(){return v={}},log:function(){var e,t,r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"info";if(!a){var n=f.default.getTmsApiByName("getLogManager");a=null==n?void 0:n()}for(var o=arguments.length,i=new Array(o>1?o-1:0),u=1;u<o;u++)i[u-1]=arguments[u];null===(e=a)||void 0===e||null===(t=e[r])||void 0===t||t.call.apply(t,[e].concat(i))},rtLog:function(){var e,t,r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"info";if(!i){var n=f.default.getTmsApiByName("getRealtimeLogManager");i=null==n?void 0:n()}for(var o=arguments.length,a=new Array(o>1?o-1:0),u=1;u<o;u++)a[u-1]=arguments[u];null===(e=i)||void 0===e||null===(t=e[r])||void 0===t||t.call.apply(t,[e].concat(a))},receiveCoupon:function(e,t,r,n,o,a){var i=e.reduce((function(e,t){return"".concat(e).concat(e?",":"").concat(t.stockId)}),""),u=e.reduce((function(e,t){return"".concat(e).concat(e?",":"").concat(t.stockClassify)}),"");return y().then((function(e){return m("user/coupon/receive",{openId:e,stockId:i,stockClassify:u,promotionCode:t,appShowScene:n,partner:o,partnerUserId:a,receiveSrc:r},"post")})).then((function(e){return{errCode:0,resData:e||{}}})).catch((function(e){return e}))},setStationsPageCache:P,getStationsPageCache:C};exports.default=A;
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/refuel/logic/requestUtils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/refuel/logic/stationUtils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=require("../../../../../../@babel/runtime/helpers/objectSpread2"),e=r(require("./discountUtils")),n=r(require("./numUtils")),u=r(require("./requestUtils"));function r(t){return t&&t.__esModule?t:{default:t}}var a={max:50,data:{},queue:[]},i=function(t){((Array.isArray(t)?t:[t]).forEach((function(t){if(null!=t&&t.id){var e=a.queue.indexOf(t.id)>-1;e>-1&&a.queue.splice(e,1),a.queue.push(t.id),a.data[t.id]=t}})),a.queue.length>a.max)&&a.queue.splice(0,a.queue.length-a.max).forEach((function(t){return delete a.data[t]}))},o={id:"",data:null},s={queryStations:function(t){return u.default.request("refuel/station/list",Object.assign({pageNum:1,pageSize:10,fuelType:"92#",sortMethod:"distance",brand:"all"},t),"post").then((function(t){var e=t.stations,n=t.nearest,u=t.nearestOfficial,r=t.nearestActivity;return i([].concat(e||[]).concat([n,u,r])),t}))},getStationDetail:function(t){return u.default.post("refuel/station/detail",t).then((function(t){return i(t),t}))},getStationCache:function(t){return a.data[t]},updateStationCache:i,getFavorStation:function(t){return u.default.get("refuel/station/favorite/info",t||{}).then((function(t){return o.id=t.id,o.data=t.station,t.station&&i(t.station),t}))},getFavorStationCache:function(){return o},updateFavorStation:function(t,e){return u.default.post("refuel/station/favorite/set",{stationId:t,prevStationId:e}).then((function(e){return o.id=t,o.data=null,e}))},formatStation:function(u,r,a,i,o,s){var c=(u.product||[]).filter((function(t){return t.oilName===r})),d=n.default.formatDistance(u.drivingDistance||u.distance,1,!1,"ZH"),f="",l=[],p=null==c?void 0:c[0];if(p){var v=(i||[]).filter((function(t){return[0,1].indexOf(t.status)>-1})),h=Math.round(a/100),q=e.default.formatDiscount(h,h,!1,p,u,v.concat(u.coupons||[]),{},o,s).discountDesc;p.userPrice=n.default.roundStr(p.userPrice,2)||"--",p.gunPrice=n.default.roundStr(p.gunPrice,2)||"--",f=q,l=q.split("省")}return t(t({},u),{},{product:c,distance:d,discountDesc:f,discountDescs:l})}};exports.default=s;
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/refuel/logic/stationUtils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/refuelcard/logic/Controller.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e,t=(e=require("../../../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},r=require("../../../../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../../../../@babel/runtime/helpers/classCallCheck"),i=require("../../../../../../@babel/runtime/helpers/createClass");exports.default=function(){function e(t){n(this,e),this.entity=t}var a;return i(e,[{key:"onLoad",value:(a=r(t.default.mark((function e(r,n){return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return this.entity.presenter.resetPageData(),this.report({26:"8",27:"8005",39:r,40:"B"}),e.abrupt("return",this.entity.getOrderDetail(r,n));case 3:case"end":return e.stop()}}),e,this)}))),function(e,t){return a.apply(this,arguments)})},{key:"onUnload",value:function(){this.entity.presenter.resetPageData()}},{key:"callService",value:function(e){var t=this;if(e){var r=this.entity.presenter.viewModel.id;wx.makePhoneCall({phoneNumber:e,success:function(){t.report({26:"8",27:"8006",37:"2",38:e,39:r,40:"B"})}})}else this.entity.presenter.showFail("暂无客服电话")}},{key:"report",value:function(e){this.entity.gw.report(e)}}]),e}();
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/refuelcard/logic/Controller.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/refuelcard/logic/Entity.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e,r=(e=require("../../../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},t=require("../../../../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../../../../@babel/runtime/helpers/classCallCheck"),u=require("../../../../../../@babel/runtime/helpers/createClass");exports.default=function(){function e(r,t){n(this,e),this.gw=r,this.presenter=t}var a;return u(e,[{key:"getOrderDetail",value:(a=t(r.default.mark((function e(t,n){var u=this;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",this.gw.getOrderDetail(t,n).then((function(e){return u.presenter.setOrderDetail(e)})));case 1:case"end":return e.stop()}}),e,this)}))),function(e,r){return a.apply(this,arguments)})}]),e}();
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/refuelcard/logic/Entity.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/refuelcard/logic/Gateway.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e,r=require("../../../../../../@babel/runtime/helpers/classCallCheck"),t=require("../../../../../../@babel/runtime/helpers/createClass"),u=(e=require("./requestUtils"))&&e.__esModule?e:{default:e};var l=function(){function e(){r(this,e)}return t(e,[{key:"report",value:function(e){return u.default.report(e)}},{key:"getOrderDetail",value:function(e,r){return u.default.request("refuel/card/order/detail",{orderId:e,orderSrc:r},"post").then((function(e){return 0===e.errCode?e.resData:Promise.reject(e)}))}}]),e}();exports.default=l;
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/refuelcard/logic/Gateway.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/refuelcard/logic/Presenter.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../../../../@babel/runtime/helpers/classCallCheck"),i=require("../../../../../../@babel/runtime/helpers/createClass"),t=require("./stringUtils"),o=require("./platformUtils");(exports.default=function(){function a(){e(this,a),this.viewModel=this.getDefaultViewModel()}return i(a,[{key:"resetPageData",value:function(){this.viewModel=this.getDefaultViewModel()}},{key:"setOrderDetail",value:function(e){var i=e||{},o=i.id,r=void 0===o?"":o,d=i.status,s=i.cardInfo,n=i.spInfo,l=i.bookTime,u=i.chargeTime,v=i.refundTime,c=i.oriFee,h=i.couponFee,T=void 0===h?0:h,w=i.merchantCouponFee,p=void 0===w?0:w,M=i.payFee,f=i.showGuide;this.viewModel.id=r,this.viewModel.status=d,this.viewModel.statusText=a.orderStatusText[d];var g={7:"请联系供应商客服退款",8:"请从支付方查看退款"}[d]||"";this.viewModel.statusTip=g;var m=s||{},x=m.cardType,k=void 0===x?1:x,y=m.cardName,N=void 0===y?"":y,C=m.cardNo,F=void 0===C?"":C,b=m.ownerName,D=void 0===b?"":b;this.viewModel.cardType=k,this.viewModel.cardName=N,this.viewModel.cardOwnerName=D,this.viewModel.cardNoText=(0,t.formatRefuelCardNo)(F),this.viewModel.oriPriceText=(0,t.centToYuan)(c,2,!1),this.viewModel.priceText=(0,t.centToYuan)(M+p,2,!1),this.viewModel.bookTime=(0,t.dateToString)(l,!0,!1,"."),this.viewModel.chargeTime=u>0?(0,t.dateToString)(u,!0,!1,"."):"",this.viewModel.refundTime=8===d&&v>0?(0,t.dateToString)(v,!0,!1,"."):"",this.viewModel.paiedFeeText=(0,t.centToYuan)(M-T,2,!1);var P=c-M-p;this.viewModel.discountText=(0,t.centToYuan)(this.getConditionalVal(P>0,P,0),2,!1),this.viewModel.couponFeeText=(0,t.centToYuan)(T+p,2,!1);var S=n||{},V=S.spName,Y=void 0===V?"":V,q=S.phone,L=void 0===q?"":q;this.viewModel.serviceProvider=Y,this.viewModel.phone=L,this.viewModel.showGuide=!!f,this.viewModel.chargeDuration=1===k?"48小时":"24小时"}},{key:"showLoading",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",i=arguments.length>1?arguments[1]:void 0;wx.showLoading({title:e,mask:i})}},{key:"hideLoading",value:function(){wx.hideLoading()}},{key:"showFail",value:function(e){wx.showToast({title:e,icon:"none"})}},{key:"getConditionalVal",value:function(e,i,t){return e?i:t}},{key:"getDefaultViewModel",value:function(){return{deviceClass:(0,o.getDeviceClass)(),id:"",status:0,statusText:"",statusTip:"",cardType:0,cardName:"",cardOwnerName:"",cardNoText:"",oriPriceText:"",priceText:"",bookTime:"",chargeTime:"",refundTime:"",paiedFeeText:"",couponFeeText:"",discountText:"",serviceProvider:"",phone:"",showGuide:!1,chargeDuration:""}}}]),a}()).orderStatusText={3:"充值中",5:"已充值",6:"退款中",7:"退款失败",8:"已退款"};
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/refuelcard/logic/Presenter.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/refuelcard/logic/platformUtils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,n,r,t=function(){var e=wx.getSystemInfoSync().model;return"string"==typeof e?e.toLocaleLowerCase():String(e).toLocaleLowerCase()},o=function(){if(void 0!==e)return e;var n=t();return e=-1!==n.search("iphone x")||-1!==n.search("iphone 11")||/unknown.*iphone/.test(n)};function i(){if(!r){var e=wx.getAccountInfoSync().miniProgram.appId;r=e}return r}module.exports={getAppId:i,getDeviceClass:function(){if(n)return n;var e=[];return-1!==t().search("iphone")&&e.push("ios"),o()&&e.push("ipx"),n=e.join(" ")},isIPX:o,isMycar:function(){var e=i();return"wxbd56b62a13d242d2"===e||"wx735359beafd78b9f"===e}};
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/refuelcard/logic/platformUtils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/refuelcard/logic/requestUtils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,n=require("../../../../../../@babel/runtime/helpers/objectSpread2"),r=null,t=null,o=null,i=null,l=null,a=function(e){var n,r=getApp({allowDefault:!0});return null==r||null===(n=r.tms)||void 0===n?void 0:n[e]},u=function(e,n){var t,o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"get";return r||(r=null===(t=a("createRequest"))||void 0===t?void 0:t()),r?r[o]?r[o](e,n||{}):Promise.reject("No ".concat(o," method on instance generated by app.tms.createRequest()")):Promise.reject("app.tms.createRequest is not defined")},d=function(e){var r,o,i;if(t||(t=null===(r=a("getReporter"))||void 0===r?void 0:r()),!t)return Promise.reject("app.tms.getReporter not defined");for(var l=arguments.length,u=new Array(l>1?l-1:0),d=1;d<l;d++)u[d-1]=arguments[d];if(2===e)return null===(o=t)||void 0===o?void 0:o.report2.apply(o,u);var v=n({},u[0]);return!v[26]&&v[27]&&(v[26]=String(v[27])[0]),null===(i=t)||void 0===i?void 0:i.report(v)};module.exports={request:u,report:function(e){return d(1,e)},report2:function(){for(var e=arguments.length,n=new Array(e),r=0;r<e;r++)n[r]=arguments[r];return d.apply(void 0,[2].concat(n))},getConfig:function(e){var n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},r=arguments.length>2?arguments[2]:void 0;return o||(o=a("getConfig")),o?o(e,n,r):r?Promise.resolve(r):Promise.reject("app.tms.getConfig is not defined")},log:function(){var e,n,r,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"info";i||(i=null===(e=a("getLogManager"))||void 0===e?void 0:e());for(var o=arguments.length,l=new Array(o>1?o-1:0),u=1;u<o;u++)l[u-1]=arguments[u];null===(n=i)||void 0===n||null===(r=n[t])||void 0===r||r.call.apply(r,[n].concat(l))},rtLog:function(){var e,n,r,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"info";l||(l=null===(e=a("getRealtimeLogManager"))||void 0===e?void 0:e());for(var o=arguments.length,i=new Array(o>1?o-1:0),u=1;u<o;u++)i[u-1]=arguments[u];null===(n=l)||void 0===n||null===(r=n[t])||void 0===r||r.call.apply(r,[n].concat(i))},saveCard:function(e,n,r,t){var o,i=arguments.length>4&&void 0!==arguments[4]?arguments[4]:"",l=arguments.length>5&&void 0!==arguments[5]?arguments[5]:0,a=arguments.length>6&&void 0!==arguments[6]?arguments[6]:"",d=arguments.length>7&&void 0!==arguments[7]?arguments[7]:"",v=arguments.length>8&&void 0!==arguments[8]?arguments[8]:"",c={cardNo:r.replace(/[^0-9]/g,""),idType:l,idNo:i,ownerName:a,from:d,phone:v},g=parseInt(t,10);return isNaN(g)||(c.cardType=g),e?(o="refuel/card/edit",c.id=n):o="refuel/card/add",u(o,c,"post").then((function(e){return 0===e.errCode?e.resData:Promise.reject(e)}))},getUserPhone:function(){if(e)return e;e=u("user/phone/fetch",{}).then((function(n){return n.phoneno||(e=null),n.phoneno})).catch((function(){return e=null,""}))}};
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/refuelcard/logic/requestUtils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/refuelcard/logic/stringUtils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../@babel/runtime/helpers/slicedToArray");require("../../../../../../@babel/runtime/helpers/Objectentries");module.exports={centToYuan:function(e,t,r){var n=parseInt(t,10);(isNaN(n)||n<0)&&(n=0);var a=e/100,c="number"!=typeof a||isNaN(a)?String(a):a.toFixed(n);return r?/^\d+\.0*$/.test(c)?c.replace(/^(\d+)(\.0*)$/,(function(e,t){return t})):c.replace(/^(\d+\.\d*[1-9]{1})(0*)$/,(function(e,t){return t})):c},dateToString:function(e){var t=arguments.length>1&&void 0!==arguments[1]&&arguments[1],r=arguments.length>2&&void 0!==arguments[2]&&arguments[2],n=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"-",a=e instanceof Date?e:new Date(e);if(isNaN(a.getTime()))return"";var c=a.getFullYear(),i=a.getMonth()+1,o=a.getDate(),g=a.toTimeString().slice(0,8),u="".concat(c).concat(n).concat(i).concat(n).concat(o);return t?(u="".concat(u," ").concat(g).replace(/\b\d\b/g,"0$&"),r||(u=u.slice(0,-3)),u):u.replace(/\b\d\b/g,"0$&")},formatRefuelCardNo:function(e){var t=String(e);if(0===t.length)return"";var r=0,n="";return"*"===t[0]&&(n="*",r=1),n+t.substring(r).replace(/(\d{4})(?=\d)/g,"$1 ")},formatTime:function(t,r){var n={"M+":t.getMonth()+1,"d+":t.getDate(),"h+":t.getHours(),"m+":t.getMinutes(),"s+":t.getSeconds(),S:t.getMilliseconds()},a=r;return/(y+)/.test(a)&&(a=a.replace(RegExp.$1,"".concat(t.getFullYear()).substr(4-RegExp.$1.length))),Object.entries(n).forEach((function(t){var r=e(t,2),n=r[0],c=r[1];new RegExp("(".concat(n,")")).test(a)&&(a=a.replace(RegExp.$1,1===RegExp.$1.length?c:"".concat(c).padStart(2,"0")))})),a}};
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/refuelcard/logic/stringUtils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/violation/logic/Controller.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e,t=(e=require("../../../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},r=require("../../../../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../../../../@babel/runtime/helpers/classCallCheck"),i=require("../../../../../../@babel/runtime/helpers/createClass");exports.default=function(){function e(t){a(this,e),this.entity=t,this.pageSrcForDataReport=""}var n;return i(e,[{key:"onLoad",value:(n=r(t.default.mark((function e(r,a){var i=this;return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return this.entity.presenter.resetPageData(),this.setPageSrcForDataReport(a),this.entity.presenter.setOpenPageSrc(a),e.abrupt("return",this.entity.getOrderDetail(r).then((function(e){var t=i.entity.presenter.viewModel,a=t.status,n=t.violations,s=t.fineFee,o=t.serviceFee,u=parseFloat(o)||0,p=parseFloat(s)||0;return i.report({26:"8",27:"8009",35:u,36:p,37:n.length,38:a,39:r,40:i.pageSrcForDataReport}),e})));case 4:case"end":return e.stop()}}),e,this)}))),function(e,t){return n.apply(this,arguments)})},{key:"onUnload",value:function(){this.entity.presenter.resetPageData()}},{key:"payOrder",value:function(e){return this.report({26:"8",27:"800A",40:this.pageSrcForDataReport}),this.entity.payOrder(this.entity.presenter.viewModel.orderId,e)}},{key:"goToFaq",value:function(){this.report({26:"8",27:"800C",40:this.pageSrcForDataReport}),wx.navigateTo({url:this.entity.presenter.viewModel.faqUrl})}},{key:"copyOrderId",value:function(){var e=this.entity.presenter.viewModel.orderId;wx.setClipboardData({data:e,success:function(){return wx.showToast({title:"订单号已复制"})}})}},{key:"setPageSrcForDataReport",value:function(e){var t="";switch(e){case"serviceNotice":t="1";break;case"orderList":t="2";break;case"createOrder":t="3";break;default:t="0"}this.pageSrcForDataReport=t}},{key:"report",value:function(e){this.entity.gw.report(e)}}]),e}();
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/violation/logic/Controller.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/violation/logic/Entity.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e,r=require("../../../../../../@babel/runtime/helpers/objectSpread2"),t=(e=require("../../../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},n=require("../../../../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../../../../@babel/runtime/helpers/classCallCheck"),s=require("../../../../../../@babel/runtime/helpers/createClass");exports.default=function(){function e(r,t){a(this,e),this.gw=r,this.presenter=t}return s(e,[{key:"getOrderDetail",value:function(e){var r=this;return this.presenter.setOrderId(e),this.gw.getOrderDetail(e).then(function(){var e=n(t.default.mark((function e(n){var a,s,u;return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(1!==n.status){e.next=7;break}return a=n.goodsTag,e.next=4,r.gw.getCouponList();case 4:s=e.sent,(u=s.find((function(e){return e.goodsTag===a})))&&Object.assign(n,{couponFee:u.amount});case 7:r.presenter.setOrderDetail(n);case 8:case"end":return e.stop()}}),e)})));return function(r){return e.apply(this,arguments)}}())}},{key:"payOrder",value:function(e){var t=this,n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"";return this.presenter.showLoading("",!0),this.gw.getPayParam(e,n).catch((function(e){return t.presenter.hideLoading(),Promise.reject(e)})).then((function(n){return t.presenter.hideLoading(),t.presenter.payOrder(n).then((function(){t.gw.setOrderPaid(e);var n=t.presenter.updateStatus(t.presenter.getOrderStatusEnums().PAID),a=t.presenter.updatePaidTime((new Date).getTime());return r(r({},n),a)}))})).catch((function(e){return t.presenter.updatePayErr(e&&e.errCode),Promise.reject(e)}))}}]),e}();
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/violation/logic/Entity.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/violation/logic/Gateway.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e,t=require("../../../../../../@babel/runtime/helpers/objectSpread2"),r=(e=require("../../../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},n=require("../../../../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../../../../@babel/runtime/helpers/classCallCheck"),u=require("../../../../../../@babel/runtime/helpers/createClass");var o=getApp({allowDefault:!0}),i=o.tms.createRequest({withAuth:!0}),s=o.tms.getReporter();exports.default=function(){function e(){a(this,e)}var d;return u(e,[{key:"report",get:function(){return s.report}},{key:"getOrderDetail",value:function(t){return e.doRequest("violation/order/detail",{orderId:t}).then((function(e){return{orderId:e.id,status:e.orderDetailStatus,createTime:e.createTime,payTime:e.payTime,paidTime:e.payedTime,processEndTime:e.finishedTime,refundTime:e.refundTime,violations:Array.isArray(e.productList)?e.productList.map((function(e){return{desc:e.reason,result:e.handledStatus,errCause:e.failReason}})):[],fineFee:e.violateFee,plate:e.plate,refundFee:e.refundFee,settlementRefundFee:e.settlementRefundFee,serviceFee:e.agentFee,totalFee:e.totalFee,couponFee:e.couponFee,goodsTag:e.goodsTag}}))}},{key:"cancelOrder",value:function(t){return e.doRequest("violation/order/cancel",{orderId:t,cancelReason:"用户主动取消"})}},{key:"getPayParam",value:function(t,r){return e.doRequest("violation/order/getpayinfo",{orderId:t,appId:this.getAppid(),goodsTag:r}).then((function(e){return{orderId:t,prePayId:e.prepayId,nonceStr:e.nonceStr,timeStamp:e.timeStamp,signType:e.signType,paySign:e.paySign}}))}},{key:"setOrderPaid",value:function(t){return e.doRequest("order/report",{orderId:t,payStatus:1,updateTime:Date.now()})}},{key:"getAppid",value:function(){return wx.getAccountInfoSync().miniProgram.appId||""}},{key:"getCouponList",value:(d=n(r.default.mark((function t(){return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.abrupt("return",e.doRequest("user/coupon/list",{bussClassify:53,status:1,pageNum:1}).then((function(e){return e.list})));case 4:return t.prev=4,t.t0=t.catch(0),t.abrupt("return",[]);case 7:case 8:case"end":return t.stop()}}),t,null,[[0,4]])}))),function(){return d.apply(this,arguments)})}],[{key:"doRequest",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},n=r||{};return o.tms.getLoginInfo().then((function(r){return i.post(e,t(t({},n),{},{userId:r}))})).then((function(e){return 0===e.errCode?e.resData:Promise.reject(e)}))}}]),e}();
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/violation/logic/Gateway.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/violation/logic/Presenter.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../../../@babel/runtime/helpers/classCallCheck"),a=require("../../../../../../@babel/runtime/helpers/createClass"),o=require("../../../../../../@babel/runtime/helpers/defineProperty"),s=getApp({allowDefault:!0}),r=wx.getSystemInfoSync().model,i="string"==typeof r?r.toLocaleLowerCase():String(r).toLocaleLowerCase(),n="";-1!==i.search("iphone")&&(n+="ios"),(-1!==i.search("iphone x")||-1!==i.search("iphone 11")||/unknown.*iphone/.test(i))&&(n+=" ipx");var u={NOT_PAID:1,PAID:2,IN_PROCESS:3,PROCESS_FINISH:4,CANCELED:5,EXPIRED:6,PROCESS_FAIL:7,PROCESS_FINISH_WITH_FAIL:8,PAID_BUT_NOT_RECIEVED:9},c=o(o(o(o(o(o(o(o(o({},u.NOT_PAID,"待支付"),u.CANCELED,"已取消"),u.EXPIRED,"已取消"),u.PAID_BUT_NOT_RECIEVED,"已支付"),u.PAID,"已支付"),u.IN_PROCESS,"处理中"),u.PROCESS_FINISH,"处理完成"),u.PROCESS_FINISH_WITH_FAIL,"处理完成"),u.PROCESS_FAIL,"代缴失败"),d=exports.default=function(){function o(){t(this,o),this.resetPageData()}return a(o,[{key:"resetPageData",value:function(){this.openPageSrc="",this.viewModel={detail:{},deviceClass:o.deviceClass,orderId:"",status:-1,plate:"",statusText:"",statusTip:"",statusIcon:"",failureCause:"",orderTime:{},showProcessResult:!1,violations:[],fineFee:"",serviceFee:"",couponFee:"",totalFee:"",actualPrice:"",settlementRefundFee:"",faqUrl:"/modules/me/pages/faq/list?cid=c04",showPay:!1,cancelErrMsg:"",payErrMsg:"",couponDiscount:0,goodsTag:"",showFailReason:!1,showPaidFee:!1,showRefundFee:!1,showPaidInfo:!1,showRefundTime:!1}}},{key:"setOpenPageSrc",value:function(e){this.openPageSrc=e||""}},{key:"getOrderStatusEnums",value:function(){return o.orderStatus}},{key:"setOrderId",value:function(e){this.viewModel.orderId=e}},{key:"formatDateTime",value:function(e){if(0===e)return 0;var t=new Date(e),a=t.getFullYear(),o=this.addPreZeroNumber(t.getMonth()+1),s=this.addPreZeroNumber(t.getDate()),r=this.addPreZeroNumber(t.getHours()),i=this.addPreZeroNumber(t.getMinutes()),n=this.addPreZeroNumber(t.getSeconds());return"".concat(a,"-").concat(o,"-").concat(s," ").concat(r,":").concat(i,":").concat(n)}},{key:"addPreZeroNumber",value:function(e){return e>=10?e:"0".concat(e)}},{key:"setOrderInfoShow",value:function(e){var t=7===e||8===e,a=2===e||3===e||4===e||7===e||8===e||9===e;this.viewModel.showPaidFee=a,this.viewModel.showPaidInfo=a,this.viewModel.showRefundFee=t,this.viewModel.showFailReason=t,this.viewModel.showRefundTime=t}},{key:"setOrderDetail",value:function(t){this.viewModel.detail=e({},t);var a=t.status,s=t.createTime,r=t.payTime,i=t.paidTime,n=t.refundTime,u=t.processEndTime,c=t.violations,d=t.plate;this.updateStatus(a,c);var l=o.orderStatus,h=l.PAID_BUT_NOT_RECIEVED,S=l.IN_PROCESS,v=l.PROCESS_FINISH,f=l.PROCESS_FAIL,w=l.PROCESS_FINISH_WITH_FAIL,p=a===h?i||r:i,I=[S,v,f,w].indexOf(a)>-1?p:0,m=a===w||a===f?n:u;this.viewModel.plate=d,this.viewModel.orderTime={createTime:this.formatDateTime(s),payFinishTime:this.formatDateTime(p),processStartTime:this.formatDateTime(I),endTime:this.formatDateTime(m)},this.viewModel.violations=c||[],this.viewModel.fineFee="¥".concat(o.centToYuan(t.fineFee,2)),this.viewModel.serviceFee="¥".concat(o.centToYuan(t.serviceFee,2)),t.couponFee>0?(this.viewModel.couponFee="¥".concat(o.centToYuan(t.couponFee,2)),this.viewModel.actualPrice="¥".concat(o.centToYuan(t.totalFee-t.couponFee,2))):this.viewModel.actualPrice="¥".concat(o.centToYuan(t.totalFee,2)),this.viewModel.settlementRefundFee=0===t.settlementRefundFee?"¥".concat(o.centToYuan(t.refundFee,2)):"¥".concat(o.centToYuan(t.settlementRefundFee,2)),this.setOrderInfoShow(a)}},{key:"updateStatus",value:function(e,t){this.viewModel.status=e;var a=this.formatStatus(e,t);this.viewModel.statusText=a.text,this.viewModel.statusTip=a.tip,this.viewModel.statusIcon=a.icon,this.viewModel.failureCause=a.failureCause,this.viewModel.showProcessResult=e===o.orderStatus.PROCESS_FAIL||e===o.orderStatus.PROCESS_FINISH;var s=e===o.orderStatus.NOT_PAID;return this.viewModel.showPay=s,{status:this.viewModel.status,statusText:this.viewModel.statusText,statusTip:this.viewModel.statusTip,statusIcon:this.viewModel.statusIcon,showProcessResult:this.viewModel.showProcessResult,showPay:this.viewModel.showPay}}},{key:"updatePaidTime",value:function(e){var t=this.viewModel.orderTime,a=e?o.dateToString(e,!1,!1,"."):"";return t[1].desc=a,{orderTime:t}}},{key:"formatStatus",value:function(e,t){var a="",s="",r="",i="";switch(e){case o.orderStatus.NOT_PAID:a="待支付",s="请您在24小时内完成支付，逾期订单将自动取消",r="none";break;case o.orderStatus.CANCELED:a="已取消",s="您的违章代缴订单取消成功",r="none";break;case o.orderStatus.EXPIRED:a="已取消",s="您的订单由于逾时未支付，已取消",r="success";break;case o.orderStatus.PAID_BUT_NOT_RECIEVED:case o.orderStatus.PAID:a="已支付",s="3-5个工作日返回代缴结果",r="success";break;case o.orderStatus.IN_PROCESS:a="代缴中",s="您的违章代缴订单处理中，请耐心等待",r="none";break;case o.orderStatus.PROCESS_FINISH:a="代缴成功",s="违章记录的数据更新可能存在延迟",r="success";break;case o.orderStatus.PROCESS_FINISH_WITH_FAIL:a="部分处理完毕",s="处理失败的违章罚款及服务费将在2-5个工作日原路退回",r="success",i="*部分失败原因： ".concat(this.formatErrCause(t));break;case o.orderStatus.PROCESS_FAIL:a="代缴失败",s="处理失败的违章罚款及服务费将在2-5个工作日原路退回",r="error",i="*失败原因： ".concat(this.formatErrCause(t))}return{text:a,tip:s,icon:r,failureCause:i}}},{key:"formatErrCause",value:function(e){var t=[];Array.isArray(e)&&e.some((function(e){return 1!==e.result&&(e.errCause&&t.push(e.errCause),2===t.length)}));var a="未知原因",o=t[0];return t.length>1?a="".concat(o,"等"):1===t.length&&(a=o),a}},{key:"confirmCancelOrder",value:function(){return new Promise((function(e,t){wx.showModal({title:"提示",content:"您的订单还未支付，确认取消该订单吗？",cancelText:"不取消",cancelColor:"#333",confirmText:"确认",confirmColor:"#4a89ff",success:e,fail:t})}))}},{key:"payOrder",value:function(e){return new Promise((function(t,a){var o=e||{},s=o.timeStamp,r=o.nonceStr,i=o.signType,n=o.paySign,u=o.prePayId;wx.requestPayment({timeStamp:s,nonceStr:r,signType:i,paySign:n,package:"prepay_id=".concat(u),success:function(e){!function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:function(){},a={wx65cc950f42e8fff1:{violationOrder:{tmplIds:["YtvYHZkkuctg0xm1xNyRPI3x2qRIZWnMlO7jUeV6N3U"]}},wxbd56b62a13d242d2:{violationOrder:{tmplIds:["4kA3vnnRsQADfSjwbFkk_9eJ_M7nGYFBpRXnzEpCU_M"]}},wx735359beafd78b9f:{violationOrder:{tmplIds:["PiDaBPMC8K86XaziTwouasrfb5MEn2Ow1TuYNSHujMU"]}}},o=wx.getAccountInfoSync(),s=o.miniProgram.appId,r=a[s];if(!r||!r[e])return!1;var i=r[e].tmplIds;wx.requestSubscribeMessage({tmplIds:i,complete:function(a){t(a,i);var o=a.errCode,s=a.errMsg;reporter.report({26:"8",27:"800I",36:e,37:i.join(","),38:o,39:s,40:JSON.stringify(a)})}})}("violationOrder",(function(){t(e)}))},fail:a})}))}},{key:"updatePayErr",value:function(e){var t="支付失败";1318===e||1321===e?(t="本订单包含正在处理中或处理完毕的违章，请勿重复支付",this.updateStatus(o.orderStatus.CANCELED),this.viewModel.statusTip="包含正在处理中或处理完毕的违章，不可下单"):[1309,1310,1311,1312,1313,1314,1315,1316,1317].indexOf(e)>-1?t="您的订单凭证信息发生变化，请重新提交订单":1322!==e&&1323!==e||(t="交管局维护中，请稍后再试"),this.viewModel.payErrMsg=t}},{key:"showLoading",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]&&arguments[1];wx.showLoading({title:e,mask:t})}},{key:"hideLoading",value:function(){wx.hideLoading()}},{key:"showFail",value:function(e){wx.showToast({title:e,icon:"none"})}}]),o}();d.deviceClass=n,d.centToYuan=function(e,t){return s.tms.roundStr(e/100,t,!1)},d.orderStatus=u,d.orderStatusText=c,d.dateToString=function(e){var t=arguments.length>1&&void 0!==arguments[1]&&arguments[1],a=arguments.length>2&&void 0!==arguments[2]&&arguments[2],o=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"-",s=e?new Date(e):new Date,r=s.getFullYear(),i=s.getMonth()+1,n=s.getDate(),u=s.toTimeString().slice(0,8),c="".concat(r).concat(o).concat(i).concat(o).concat(n);return t?(c="".concat(c," ").concat(u).replace(/\b\d\b/g,"0$&"),a||(c=c.slice(0,-3)),c):c.replace(/\b\d\b/g,"0$&")};
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/violation/logic/Presenter.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/violationticket/logic/controller.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=i(require("../../../../../../@babel/runtime/regenerator")),t=require("../../../../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../../../../@babel/runtime/helpers/classCallCheck"),a=require("../../../../../../@babel/runtime/helpers/createClass"),u=i(require("./gateway")),n=i(require("./presenter"));function i(e){return e&&e.__esModule?e:{default:e}}var c=getApp({allowDefault:!0}).tms.getReporter();exports.default=function(){function i(){r(this,i)}var o;return a(i,null,[{key:"report",value:function(e){c.report(e)}},{key:"querOrderDetail",value:(o=t(e.default.mark((function t(r){var a;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,u.default.getOpenId();case 2:return a=e.sent,e.abrupt("return",u.default.querOrderDetail(r,a).then((function(e){var t=e.resData.order,r=n.default.formatTime(t.createdTime),a=n.default.centToYuan(t.ticket.ticketFee),u=n.default.centToYuan(t.ticket.serviceCharge),i=n.default.centToYuan(t.ticket.overdueFee),c=n.default.centToYuan(t.paidFee),o=n.default.centToYuan(t.payFee),l=n.default.centToYuan(t.refundAmount),s=n.default.centToYuan(t.couponFee),d=t.ticket.datetime.substring(0,t.ticket.datetime.indexOf(" "));return Object.assign(t.ticket,{ticketFee:a,serviceCharge:u,overdueFee:i,datetime:d}),Object.assign(t,{createdTime:r,paidFee:c,payFee:o,refundAmount:l,couponFee:s}),Promise.resolve(t)})).catch((function(e){return Promise.reject(e)})));case 4:case"end":return e.stop()}}),t)}))),function(e){return o.apply(this,arguments)})}]),i}();
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/violationticket/logic/controller.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/violationticket/logic/gateway.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e,r=(e=require("../../../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},t=require("../../../../../../@babel/runtime/helpers/asyncToGenerator"),u=require("../../../../../../@babel/runtime/helpers/classCallCheck"),n=require("../../../../../../@babel/runtime/helpers/createClass");var a=getApp({allowDefault:!0}),s=a.tms.createRequest({withAuth:!0}),o="";exports.default=function(){function e(){u(this,e)}var i;return n(e,null,[{key:"getOpenId",value:function(){return new Promise(function(){var e=t(r.default.mark((function e(t,u){var n,s;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!o){e.next=2;break}return e.abrupt("return",t(o));case 2:return e.next=4,a.tms.callCloudFunc("user",{$url:"user/getOpenId"},!0);case 4:if(n=e.sent,0!==(s=n.result).errCode){e.next=9;break}return o=s.resData.openId,e.abrupt("return",t(o));case 9:return e.abrupt("return",u(s));case 10:case"end":return e.stop()}}),e)})));return function(r,t){return e.apply(this,arguments)}}())}},{key:"querOrderDetail",value:(i=t(r.default.mark((function e(t,u){return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",s.doRequest("ticketpay/order/detail",{orderId:t,openId:u},"post").then((function(e){return 0===e.errCode?Promise.resolve(e):Promise.reject(e)})).catch((function(e){return Promise.reject(e)})));case 1:case"end":return e.stop()}}),e)}))),function(e,r){return i.apply(this,arguments)})}]),e}();
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/violationticket/logic/gateway.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orderdetail/violationticket/logic/presenter.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../../../../@babel/runtime/helpers/classCallCheck"),t=require("../../../../../../@babel/runtime/helpers/createClass");exports.default=function(){function a(){e(this,a)}return t(a,null,[{key:"vaildVaule",value:function(e){var t=e.replace(/\s/g,"");return!!/^[0-9-X]*$/.test(t)}},{key:"vaildName",value:function(e){return!!/^[\u4e00-\u9fa5]{2,5}$/.test(e)}},{key:"formatNumber",value:function(e){return e.replace(/\s/g,"").replace(/([0-9-X]{4})(?=[0-9-X])/g,"$1 ")}},{key:"checkValueLength",value:function(e,t){if(t)return!1;var a=e.replace(/\s/g,"");return!!/^[0-9-]{14,15}(\d|X)$/.test(a)}},{key:"centToYuan",value:function(e){return 0===e||isNaN(e)?0:(e/100).toFixed(2)}},{key:"formatDate",value:function(e){return e?e.replace(/-/g,"."):""}},{key:"formatTime",value:function(e){var t="";if(0!==e){var a=new Date(e);a.setHours(a.getHours()+a.getTimezoneOffset()/-60),t=a.toJSON().substr(0,16).replace(/-/g,".").replace("T"," ")}return t}},{key:"canCreateCar",value:function(e,t){return e.length>=5||e.some((function(e){return e.plate===t}))}},{key:"getCurDate",value:function(){var e=new Date,t=e.getFullYear(),a=e.getMonth()+1>10?e.getMonth()+1:"0".concat(e.getMonth()+1),n=e.getDate()>10?e.getDate():"0".concat(e.getDate());return"".concat(t,"-").concat(a,"-").concat(n)}},{key:"getCouponData",value:function(e,t){var a=this,n={coupons:[],selectedCouponIndex:-1,hasAvailable:!1,couponDiscout:0,goodsTag:""};if(t.length>0){t.map((function(t){var n=t.endTime,u=a.formatTime(n),r=u.substring(0,u.indexOf(" ")),o=a.centToYuan(t.amount),i=o.split(".")[0],l=o.split(".")[1];return Object.assign(t,{available:t.transactionMinimum<=e,integerText:i,decimalText:l,minimumAmountText:a.centToYuan(t.transactionMinimum),endDay:r}),t}));var u=t.sort((function(e,t){return!0===e.available&&!1===t.available?-1:!1===e.available&&!0===t.available?1:e.amount===t.amount?e.endTime-t.endTime:t.amount-e.amount}));n.coupons=u,!0===u[0].available&&(u[0].best=!0,n.selectedCouponIndex=0,n.hasAvailable=!0,n.couponDiscout=u[0].amount,n.goodsTag=u[0].goodsTag)}return n}}]),a}();
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orderdetail/violationticket/logic/presenter.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orders/logic/Controller.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../../../@babel/runtime/helpers/defineProperty"),t=d(require("../../../../../@babel/runtime/regenerator")),r=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../../../@babel/runtime/helpers/classCallCheck"),a=require("../../../../../@babel/runtime/helpers/createClass"),n=require("./Model"),s=d(require("../../../common/PlatformUtils")),o=d(require("./Entity")),u=d(require("./Gateway")),l=d(require("./Presenter"));function d(e){return e&&e.__esModule?e:{default:e}}exports.default=function(){function d(){i(this,d);var e=new u.default,t=new l.default,r=new o.default(e,t,s.default.isMycar(),s.default.getPluginEnvInfo().isPluginEnv);this.presenter=t,this.gw=e,this.entity=r,this.getOrdersConfProm=null,this.loadServiceTabVisibilitiesProm=null,this.isMycar=s.default.isMycar(),this.goToShowOrderDetail=!1,this.orderDetailData=null,this.orderTypeForReport="",this.orderStatusForReport="",this.getOrdersConf()}var c,h,f;return a(d,[{key:"getOrdersConf",value:function(){var e=this;return this.getOrdersConfProm||(this.getOrdersConfProm=this.gw.getConfig().catch((function(){return{}})).then((function(t){return e.entity.updateOrderConf(t)}))),this.getOrdersConfProm}},{key:"resetServiceTabVisibilites",value:function(){this.loadServiceTabVisibilitiesProm=null}},{key:"loadServiceTabVisibilities",value:function(e,t,r){var i=this;return this.loadServiceTabVisibilitiesProm||(this.loadServiceTabVisibilitiesProm=this.getOrdersConf().then((function(){return i.entity.loadServiceTabVisibilities()})).then((function(){return i.presenter.initActiveTab(e,t,r)})).catch((function(){i.resetServiceTabVisibilites()}))),this.loadServiceTabVisibilitiesProm}},{key:"onLoad",value:(f=r(t.default.mark((function e(r,i){var a,n=this;return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return this.entity.gw.report({26:"8",27:"8007"}),this.resetPageLifecycleData(),this.resetServiceTabVisibilites(),this.presenter.resetOrderListData(),this.presenter.setAppShowScene(i),a=!(!r.fixedTab||"0"===r.fixedTab||"false"===r.fixedTab),e.abrupt("return",this.loadServiceTabVisibilities(r.showTab,a,r.showStatus).then((function(){n.refreshOrderTypeForReport(),n.refreshOrderStatusForReport(),n.entity.gw.report({26:"8",27:"8008",38:n.orderStatusForReport,39:"1",40:n.orderTypeForReport})})).then((function(){if(n.presenter.viewModel.activeIndex>=0)return n.entity.loadPageData(1).then((function(){n.presenter.setLoadingOrders(!1)}));n.presenter.setLoadingOrders(!1)})).catch((function(){n.presenter.setLoadingOrders(!1)})));case 7:case"end":return e.stop()}}),e,this)}))),function(e,t){return f.apply(this,arguments)})},{key:"onUnload",value:(h=r(t.default.mark((function e(){return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:this.resetPageLifecycleData(),this.resetServiceTabVisibilites(),this.presenter.resetOrderListData();case 3:case"end":return e.stop()}}),e,this)}))),function(){return h.apply(this,arguments)})},{key:"refreshOrderListForStatusChange",value:(c=r(t.default.mark((function e(){var r;return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=this.orderDetailData.orderId,e.abrupt("return",this.entity.refreshOrderListForStatusChange(r));case 2:case"end":return e.stop()}}),e,this)}))),function(){return c.apply(this,arguments)})},{key:"needRefreshOrderList",value:function(){if(!this.goToShowOrderDetail)return!1;this.goToShowOrderDetail=!1;var e=this.presenter.viewModel,t=e.activeStatusIndex;return"all"!==e.statusTabData[t].key||this.orderDetailData&&!this.orderDetailData.isFinalStatus}},{key:"switchTab",value:function(e,t){var r=this;return this.loadServiceTabVisibilities().then((function(){var i,a=r.presenter.viewModel.activeIndex;e?(i=t,r.presenter.setActiveIndex(t),r.refreshOrderTypeForReport(t)):(i=a,r.presenter.setActiveStatusIndex(t),r.refreshOrderStatusForReport(t)),r.presenter.resetTabData(i),r.presenter.resetPageData();var n=function(){r.entity.gw.report({26:"8",27:"8008",37:e?"1":"2",38:r.orderStatusForReport,39:"2",40:r.orderTypeForReport})};return r.entity.loadPageData(1).then((function(){return n()})).catch((function(e){return n(),Promise.reject(e)}))}))}},{key:"isDeletable",value:function(e,t,r){return this.entity.isDeletable(e,t,r)}},{key:"deleteOrder",value:function(e,t,r){return this.entity.deleteOrder(e,t,r)}},{key:"showOrderDetail",value:function(e,t,r,i,a,n,s){var o,u=this;this.goToShowOrderDetail=!0,this.orderDetailData={orderType:t,orderId:i,isFinalStatus:s};var l=this.presenter.viewModel,d=l.activeIndex,c=l.tabData,h=null==c||null===(o=c[d])||void 0===o?void 0:o.key;this.entity.gw.report({26:"8",27:"8010",36:this.orderStatusForReport,37:h,38:t,39:a,40:i});var f=this.entity.fillDynamicData(e,a),p=f.noDynamicData,v=f.promise;return p?(this.entity.openDetailPage(e,r,n,a),{hasDynamicData:!1}):{hasDynamicData:!0,promise:v.then((function(e){return u.entity.openDetailPage(e,r,n,a)}))}}},{key:"resetPageLifecycleData",value:function(){this.goToShowOrderDetail=!1,this.orderDetailData=null}},{key:"loadMore",value:function(){var e=this;return this.loadServiceTabVisibilities().then((function(){return e.entity.loadPageData(e.presenter.current+1)}))}},{key:"refreshOrderTypeForReport",value:function(t){var r="number"==typeof t?t:this.presenter.viewModel.activeIndex,i=this.presenter.viewModel.tabData[r];this.orderTypeForReport=e(e(e(e(e(e(e(e({},n.ServiceKey.ALL,"all"),n.ServiceKey.WASH,"9"),n.ServiceKey.REFUEL_CARD,"B"),n.ServiceKey.REFUEL,"G"),n.ServiceKey.PARK,"J"),n.ServiceKey.VIOLATION_PAY,"A"),n.ServiceKey.MOVE_CAR,"L"),n.ServiceKey.TRANSLATION,"N")[null==i?void 0:i.key]||(null==i?void 0:i.key)||""}},{key:"refreshOrderStatusForReport",value:function(e){var t="number"==typeof e?e:this.presenter.viewModel.activeStatusIndex,r=this.presenter.viewModel.statusTabData[t];this.orderStatusForReport=null==r?void 0:r.key}},{key:"report",value:function(e){this.entity.gw.report(e)}}]),d}();
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orders/logic/Controller.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orders/logic/Entity.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../../../@babel/runtime/helpers/slicedToArray"),t=require("../../../../../@babel/runtime/helpers/classCallCheck"),r=require("../../../../../@babel/runtime/helpers/createClass"),a=require("./Model"),n=[{type:"park",bussClassify:2,path:""},{type:"refuel",bussClassify:3,path:"/modules/me/pages/orderdetail/refuel/order"},{type:"refuelCard",bussClassify:6,path:"/modules/me/pages/orderdetail/refuelcard/order"},{type:"translation",bussClassify:7,path:"/modules/me/pages/orderdetail/certtranslation/order"},{type:"moveCar",bussClassify:9,path:"/modules/me/pages/orderdetail/movecar/movecardetail"},{type:"drive",bussClassify:12,path:"/modules/me/pages/orderdetail/aggredriving/index"},{type:"violationTicket",bussClassify:35,path:"/modules/me/pages/orderdetail/violationticket/order"},{type:"violationPay",bussClassify:53,path:"/modules/me/pages/orderdetail/violation/order"}];exports.default=function(){function s(e,r,a,n){var i=this;t(this,s),this.isMycar=a,this.isPlugin=n,this.gw=e,this.presenter=r,this.gw.getUserId().then((function(e){return i.presenter.setUserId(e)})),this.ordersConf=null}return r(s,[{key:"updateOrderConf",value:function(e){var t=(e||{}).deleteEnabled;this.ordersConf=e||{};var r=this.ordersConf,a=r.tabs,n=void 0===a?[]:a,s=r.statusTabs,i=void 0===s?[]:s,u=r.statusDesc,o=void 0===u?{}:u,l=r.deletableStatus,d=void 0===l?[2,4,5,8,10]:l,c=r.undeletableTip,p=void 0===c?{default:"该订单进行中不支持删除"}:c,f=r.orderTypes,v=void 0===f?{}:f;this.presenter.setFeature(t),this.presenter.setTypeTabs(n),this.presenter.setStatusTabs(i),this.presenter.setFormatter(o,d,p,v)}},{key:"loadServiceTabVisibilities",value:function(){var e=this;return this.loadTabsOrderCount().then((function(t){return e.presenter.updateTabsOrderCount(t)})).then((function(){return e.presenter.setLoadingTab(!1)}))}},{key:"loadTabsOrderCount",value:function(){var e=this,t=[],r={},a=this.ordersConf.tabs;a.forEach((function(a){var n;null!==(n=a.status)&&void 0!==n&&n.all&&a.status.all.forEach((function(a){if(void 0===r[a]){var n=e.getQueryParamByOrderType(a,"all");r[a]=n,n&&t.push(n)}}))}));var n={};return this.gw.batchQueryOrdersCount(t).catch((function(){return{count:[]}})).then((function(e){Array.isArray(null==e?void 0:e.count)&&e.count.forEach((function(e){void 0===n[e.bussClassify]&&(n[e.bussClassify]=e.count||0)}));var t={};return a.forEach((function(e){var a=e.key,s=e.status;if(a){var i=0;null!=s&&s.all&&s.all.forEach((function(e){var t,a=null===(t=r[e])||void 0===t?void 0:t.bussClassify;i+=n[a]||0})),t[a]=i}})),t}))}},{key:"getQueryParamByOrderType",value:function(e,t){var r,a,n,s=null===(r=this.ordersConf)||void 0===r||null===(a=r.orderTypes)||void 0===a?void 0:a[e];if(null==s||null===(n=s.filter)||void 0===n||!n.bussClassify)return null;var i=s.filter,u=i.bussClassify,o=i.spIds,l=void 0===o?[]:o,d=i.status,c=null==d?void 0:d[t];return c&&0!==c.length?{bussClassify:u,spIds:l,status:c}:null}},{key:"getTabOrders",value:function(e,t,r,a){var n=this,s=t.key,i=e.status[s];if(!Array.isArray(i))return Promise.resolve({list:[]});var u=[];return i.forEach((function(e){var t=n.getQueryParamByOrderType(e,s);t&&u.push(t)})),0===u.length?Promise.resolve({list:[]}):this.gw.batchQueryOrders(u,"toComment"===s?1:0,r,a).then((function(e){return{list:e.list||[]}}))}},{key:"loadPageData",value:function(e){var t=this,r=this.presenter,a=r.viewModel,n=r.pageSize,s=a.activeIndex,i=a.activeStatusIndex,u=a.tabData,o=a.statusTabData,l=u[s],d=o[i];return this.getTabOrders(l,d,e,n).then((function(r){return t.loadedPageData(e,n,r.list)})).catch((function(r){return 1===e&&t.loadedPageData(e,n,[]),Promise.reject(r)}))}},{key:"loadedPageData",value:function(e,t,r){this.presenter.loadedConfVPageData(e,t,r)}},{key:"fillDynamicData",value:function(e,t){for(var r=this,a=e,n=[];;){var s=a.replace(/([\w]+)\(([^()]*)\)/g,(function(e,a,s){var i="__dynamicDataPlaceHolder__".concat(n.length),u=r.getDynamicData(a,t,s).catch((function(t){var r=t.support,a=t.error;return r?Promise.reject(a):e})).then((function(e){return{placeHolder:i,data:e}}));return n.push(u),i}));if(s===a)break;a=s}return 0===n.length?{noDynamicData:!0,promise:Promise.resolve(e)}:{noDynamicData:!1,promise:Promise.all(n).then((function(e){return e.forEach((function(e){var t=e.placeHolder,r=e.data;return a=a.replace(t,r)}))})).then((function(){return a}))}}},{key:"getDynamicData",value:function(e,t,r){var a;switch(e){case"outOpenId":a=this.gw.getOutOpenId(t);break;case"encryptData":a=this.getEncryptData(t,r)}return a?Promise.resolve(a).catch((function(e){return Promise.reject({support:!0,error:e})})):Promise.reject({support:!1})}},{key:"getEncryptData",value:function(t,r){var a=r.split(","),n=e(a,2),s=n[0],i=n[1],u=s.split("|").map((function(e){return e.trim()})),o=i.split("|").map((function(e){return e.trim()})),l={};return u.forEach((function(e,t){return l[e]=o[t]||e})),this.gw.getEncryptUserInfo(t,u.join(","),l)}},{key:"openOrderDetailPage",value:function(e){var t=e.bussClassify,r=e.status,a=e.spId,n=this.presenter.selectFormatterItem(t,r,a),s=this.presenter.formatConfVOrder(n,e).detailUrl;return this.openDetailPage(s,t,r,a,n)}},{key:"openDetailPage",value:function(e,t,r,a,s){var i,u,o,l=this.isPlugin?e.replace("/modules/","plugin-private://wx65cc950f42e8fff1/pages/"):e,d=(s||this.presenter.selectFormatterItem(t,r,a)).link,c=d.appId,p=d.envVersion,f=d.mode,v=d.extraData,h=n.find((function(e){return e.bussClassify===t}));if(h){var y=h.path?h.path:l.split("?")[0];if(!c||c===this.gw.getMpAppId())return wx.navigateTo({url:"".concat(y,"?").concat(l.split("?")[1])})}var g=c||"wx65cc950f42e8fff1",m=this.constructOpenMpOptions(l,v.split(",")),b=m.path,D=m.extraData;1===t||"embed"===f&&"default"===(null===(i=(u=wx).getEnterOptionsSync)||void 0===i||null===(o=i.call(u))||void 0===o?void 0:o.apiCategory)?wx.openEmbeddedMiniProgram({appId:g,envVersion:p,path:b,extraData:D}):wx.navigateToMiniProgram({appId:g,envVersion:p,path:b,extraData:D})}},{key:"constructOpenMpOptions",value:function(t,r){var a=t.indexOf("?"),n=t,s={};if(-1===a)return{path:n,extraData:s};n=t.substring(0,a);var i=t.substring(a+1).split("&").map((function(e){return e.split("=")})),u=[];return i.forEach((function(t){var a=e(t,2),n=a[0],i=a[1];r.indexOf(n)>-1?s[n]=i:u.push("".concat(n,"=").concat(i))})),{path:"".concat(n,"?").concat(u.join("&")),extraData:s}}},{key:"isDeletable",value:function(e,t,r){return this.presenter.isDeletable(e,t,r)}},{key:"deleteOrder",value:function(e,t,r){var a=this;return this.gw.deleteOrder(e,t).then((function(){var e=a.presenter,t=e.current,n=e.pageSize,s=e.viewModel,i=s.activeIndex,u=s.activeStatusIndex,o=s.tabData,l=s.statusTabData,d=s.end,c=o[i],p=l[u];return d.visible?a.presenter.appendOrderAfterDelete(r,[]):a.getTabOrders(c,p,t*n,1).catch((function(){return{list:[]}})).then((function(e){var t=e.list;a.presenter.appendOrderAfterDelete(r,t)}))}))}},{key:"refreshOrderListForStatusChange",value:function(e){var t=this,r=this.presenter,a=r.current,n=r.pageSize,s=r.viewModel,i=s.activeStatusIndex,u=s.statusTabData,o=s.activeIndex,l=s.tabData,d=u[i],c=l[o];return this.getOrderDetail(e).then((function(e){return t.orderStatusChanged(e,d)?a<=5?t.getTabOrders(c,d,1,a*n).then((function(e){return t.presenter.updateConfVOrderListData(e.list,!0)})).then((function(){return{scrollToPageTop:!1}})):t.getTabOrders(c,d,1,n).then((function(e){return t.loadedPageData(1,n,e.list)})).then((function(){return{scrollToPageTop:!0}})):(t.presenter.updateOrder(e),{scrollToPageTop:!1})}))}},{key:"orderStatusChanged",value:function(e,t){if(!e)return!1;var r=!1;switch(t.key){case a.OrderFilterStatus.USABLE:r=3!==e.status;break;case a.OrderFilterStatus.TO_PAY:r=1!==e.status;break;case a.OrderFilterStatus.TO_COMMENT:r=2===e.commentStatus||2===e.reviewsStatus}return r}},{key:"getOrderDetail",value:function(e){return this.gw.getOrderItem(e)}}]),s}();
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orders/logic/Entity.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orders/logic/Gateway.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e,t=require("../../../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../../../@babel/runtime/helpers/classCallCheck"),n=require("../../../../../@babel/runtime/helpers/createClass"),u=s(require("../../../common/PlatformUtils")),o=s(require("./defaultConf")),i=s(require("./defaultConfMycar"));function s(e){return e&&e.__esModule?e:{default:e}}var a=getApp({allowDefault:!0}),l=function(){function e(){r(this,e),this.getOutOpenIdCache={},this.dataCache={}}return n(e,[{key:"report",value:function(r){var n,o,i,s=r,l=s[19]||{},d=u.default.getPluginEnvInfo(),c=d.hostAppId,f=d.isPluginEnv;s[19]=t(t({},l),{},{hostAppId:c,isPluginEnv:f}),e.reportFunc||(e.reportFunc=null===(n=a.tms)||void 0===n||null===(o=n.getReporter())||void 0===o?void 0:o.report),null===(i=e.reportFunc)||void 0===i||i.call(e,s)}},{key:"getUserId",value:function(){var e,t=this;if(this.getUserIdProm)return this.getUserIdProm;var r=null===(e=a.tms)||void 0===e?void 0:e.getLoginInfo();return r?(this.getUserIdProm=r.then((function(e){return e.userId})).catch((function(e){return t.getUserIdProm=null,Promise.reject(e)})),this.getUserIdProm):Promise.reject("No getLoginInfo method found on app.tms")}},{key:"getConfig",value:function(){var t=(null==a?void 0:a.tms)||{},r=t.getConfig,n=t.storage;return(r?r("/${client}/base/orders"):Promise.reject("app.tms.getConfig undefined")).then((function(e){return e||Promise.reject(e)})).catch((function(){var t,r=e.isSinan()?o.default:i.default;return(null==n||null===(t=n.getCacheData)||void 0===t?void 0:t.call(n,"MeOrdersConf",0,r))||r}))}},{key:"batchQueryOrdersCount",value:function(t){return e.doRequest("user/order/countv2",{types:t,excludeDeleted:!0})}},{key:"batchQueryOrders",value:function(t,r,n,u){return e.doRequest("user/order/listv2",{pageSize:u,pageNum:n,types:t,reviewStatus:r})}},{key:"getOrderItem",value:function(t){return e.doRequest("user/order/item",{orderId:t})}},{key:"deleteOrder",value:function(t,r){return e.doRequest("user/order/delete",{orderId:t,bussClassify:r})}},{key:"getOutOpenId",value:function(e){var t,r=this;return(t=this.getOutOpenIdCache)[e]||(t[e]=a.tms.getOuterOpenId(e).catch((function(t){return delete r.getOutOpenIdCache[e],Promise.reject(t)})))}},{key:"getEncryptUserInfo",value:function(e,t,r){return a.tms.getEncryptUserInfo(e,t,r).then((function(e){return e.encrStr}))}},{key:"getMpAppId",value:function(){var e;return(e=this.dataCache).mpAppId||(e.mpAppId=wx.getAccountInfoSync().miniProgram.appId)}}],[{key:"doRequest",value:function(){var t,r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},u=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"post";return e.requester||(e.requester=null===(t=a.tms)||void 0===t?void 0:t.createRequest()),e.requester?e.requester[u](r,n||{}).then((function(e){return 0===e.errCode?e.resData:Promise.reject(e)})):Promise.reject("No createRequest method found on app.tms")}}]),e}();e=l,l.reportFunc=null,l.requester=null,l.isSinanCache=null,l.isSinan=function(){return"boolean"==typeof e.isSinanCache||(e.isSinanCache=!u.default.isMycar()),e.isSinanCache};exports.default=l;
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orders/logic/Gateway.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orders/logic/Model.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.ServiceKey=exports.OrderFilterStatus=void 0;exports.ServiceKey=function(e){return e.ALL="all",e.WASH="wash",e.PARK="park",e.REFUEL="refuel",e.REFUEL_CARD="refuelCard",e.CARLIFE_REFUEL_CARD="carLifeRefuelCard",e.VIOLATION_PAY="violationPay",e.VIOLATION_TICKET="violationTicket",e.MOVE_CAR="moveCar",e.TRANSLATION="translation",e.SCENIC_TICKET="scenicTicket",e.DRIVE="drive",e.TAXI="taxi",e.MAINTAINCE="maintaince",e.ASSISTANCE="assistance",e.ACTIVITY="activity",e.MEMBER="member",e}({}),exports.OrderFilterStatus=function(e){return e.ALL="all",e.USABLE="usable",e.TO_PAY="toPay",e.TO_COMMENT="toComment",e}({});
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orders/logic/Model.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orders/logic/OrderStatus.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var E,D,N=require("../../../../../@babel/runtime/helpers/defineProperty"),I={PARKING:0,LEFT:1,ORDER_HANDLING:2,ABNORMAL:3},R=N(N(N(N({},I.PARKING,"停车中"),I.LEFT,"已离场"),I.ORDER_HANDLING,"已离场"),I.ABNORMAL,"已离场"),A={NOT_PAID:1,PAID:2,IN_PROCESS:3,PROCESS_FINISH:4,CANCELED:5,EXPIRED:6,PROCESS_FAIL:7,PROCESS_FINISH_WITH_FAIL:8,PAID_BUT_NOT_RECIEVED:9},F=N(N(N(N(N(N(N(N(N({},A.NOT_PAID,"待支付"),A.CANCELED,"已取消"),A.EXPIRED,"已取消"),A.PAID_BUT_NOT_RECIEVED,"已支付"),A.PAID,"已支付"),A.IN_PROCESS,"处理中"),A.PROCESS_FINISH,"处理完成"),A.PROCESS_FINISH_WITH_FAIL,"处理完成"),A.PROCESS_FAIL,"代缴失败"),P={PAID:3,FINISHED:5,REFUNDING:6,REFUNDED:8,SP_HANDLING:31},_=N(N(N(N(N({},P.PAID,"已支付"),P.FINISHED,"已完成"),P.REFUNDING,"已退款"),P.REFUNDED,"已退款"),P.SP_HANDLING,"办理中"),U={NOT_PAID:1,CANCELLED:2,PAID:3,EXPIRED:4,USED:5,REFUNDING:6,REFUND_FAILED:7,REFUNDED:8,REFUND_FAILURE_HANDLED:9},S=N(N(N(N(N(N(N(N(N({},U.NOT_PAID,"待支付"),U.CANCELLED,"已取消"),U.PAID,"可使用"),U.EXPIRED,"已退款"),U.USED,"已使用"),U.REFUNDING,"退款中"),U.REFUND_FAILED,"退款失败"),U.REFUNDED,"已退款"),U.REFUND_FAILURE_HANDLED,"已退款"),C={NOT_PAID:1,CANCELED:2,PAID:3,EXPIRED:4,FINISH:5,REFUNDING:6,REFUND_FAILED:7,REFUNDED:8,PAID_BUT_NOT_RECIEVED:11,SP_HANDLING:31,SP_REFUNDING:32,QRCODE_USED:34},L=(N(N(N(N(N(N(N(N(N(N(E={},C.NOT_PAID,"未支付"),C.CANCELED,"已取消"),C.PAID,"已支付"),C.EXPIRED,"已过期"),C.FINISH,"已完成"),C.REFUNDING,"退款中"),C.REFUND_FAILED,"退款失败"),C.REFUNDED,"已退款"),C.PAID_BUT_NOT_RECIEVED,"已支付"),C.SP_HANDLING,"已支付"),N(N(E,C.SP_REFUNDING,"退款中"),C.QRCODE_USED,"已核销")),G={RECHARGING:3,RECHARGED:5,REFUNDING:6,REFUND_FAILED:7,REFUNDED:8},e=N(N(N(N(N({},G.RECHARGING,"充值中"),G.RECHARGED,"已充值"),G.REFUNDING,"退款中"),G.REFUND_FAILED,"退款失败"),G.REFUNDED,"已退款"),O={PAID:3,FINISHED:5,REFUNDING:6,REFUND_FAILED:7,REFUNDED:8,PAID_BUT_NOT_RECIEVED:11},T=N(N(N(N(N(N({},O.PAID,"已支付"),O.FINISHED,"已支付"),O.REFUNDING,"退款中"),O.REFUND_FAILED,"退款失败"),O.REFUNDED,"已退款"),O.PAID_BUT_NOT_RECIEVED,"已支付"),H={CREATED:1,PAID:3,USED:5,REFUNDING:6,REFUNDED:8},i=N(N(N(N(N({},H.CREATED,"待支付"),H.PAID,"已支付"),H.USED,"已使用"),H.REFUNDING,"退款中"),H.REFUNDED,"已退款"),t={NOT_PAID:1,CANCELED:2,PAID:3,FINISH:5,DISPATCHING:21,ONGOING:22},a=N(N(N(N(N(N({},t.NOT_PAID,"待支付"),t.CANCELED,"已取消"),t.PAID,"已完成"),t.FINISH,"已完成"),t.DISPATCHING,"派单中"),t.ONGOING,"进行中"),r={NOT_PAID:1,CANCELED:2,PAID:3,EXPIRED:4,USED:5,REFUNDING:6,REFUND_FAILED:7,REFUNDED:8,REFUND_FAILURE_HANDLED:9,REVIEWED:10,PROGRESSING:22},s={NOT_PAID:1,CANCELED:2,PAID:3,USED:5,REFUNDING:6,REFUND_FAILED:7,REFUNDED:8,DISPATCHING:21,PROGRESSING:22,ASSIST_FAILURE:33},o={NOT_PAYED:1,CANCELED:2,PAYED:3,EXPIRED:4,FINISHED:5},c={NOT_PAYED:1,CANCELED:2,PAYED:3,EXPIRED:4,FINISHED:5,REFUNDING:6,REFUND_FAILED:7,REFUNDED:8},n={park:I,violationPay:A,violationTicket:P,wash:U,refuel:C,refuelCard:G,moveCar:O,scenicTicket:H,drive:t,taxi:t,maintaince:r,assistance:s,member:o,activity:c},l={park:R,violationPay:F,violationTicket:_,wash:S,refuel:L,refuelCard:e,moveCar:T,scenicTicket:i,drive:a,taxi:a,maintaince:(N(N(N(N(N(N(N(N(N(N(D={},r.NOT_PAID,"待支付"),r.CANCELED,"已取消"),r.PAID,"已支付"),r.EXPIRED,"已过期"),r.USED,"已完成"),r.REFUNDING,"退款中"),r.REFUND_FAILED,"退款失败"),r.REFUNDED,"退款成功"),r.REFUND_FAILURE_HANDLED,"退款成功"),r.REVIEWED,"已评价"),N(D,r.PROGRESSING,"进行中")),assistance:N(N(N(N(N(N(N(N(N(N({},s.NOT_PAID,"待支付"),s.CANCELED,"已取消"),s.PAID,"已支付"),s.USED,"已完成"),s.REFUNDING,"退款中"),s.REFUND_FAILED,"退款失败"),s.REFUNDED,"已退款"),s.DISPATCHING,"派单中"),s.PROGRESSING,"进行中"),s.ASSIST_FAILURE,"救援失败"),member:N(N(N(N(N({},o.NOT_PAYED,"待支付"),o.CANCELED,"已过期"),o.PAYED,"已完成"),o.EXPIRED,"已过期"),o.FINISHED,"已完成"),activity:N(N(N(N(N(N(N(N({},c.NOT_PAYED,"待支付"),c.CANCELED,"已取消"),c.PAYED,"已完成"),c.EXPIRED,"已取消"),c.FINISHED,"已完成"),c.REFUNDING,"退款中"),c.REFUND_FAILED,"退款失败"),c.REFUNDED,"已退款")};exports.default={status:n,statusText:l};
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orders/logic/OrderStatus.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orders/logic/Presenter.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../../../@babel/runtime/helpers/classCallCheck"),r=require("../../../../../@babel/runtime/helpers/createClass"),i=o(require("../../../common/NumUtils")),n=o(require("../../../common/StringUtils")),s=o(require("../../../common/TimeUtils")),l=o(require("./OrderStatus")),u=require("./Model");function o(e){return e&&e.__esModule?e:{default:e}}var d=exports.default=function(){function l(){a(this,l),this.current=1,this.pageSize=10,this.appShowScene=0,this.userId="",this.orders=[],this.orderFormatterMap={},this.defaultStatusDesc={},this.defaultDeletableStatus=[],this.defaultUndeletableTip={},this.viewModel={deleteEnabled:!1,activeIndex:-1,loadingTab:!0,fixedTab:!1,loadingOrders:!0,loadingText:"加载中",list:[],emptyTip:"暂时没有订单，快去下单吧",end:{visible:!1,text:"",url:""},top:{visible:!1,text:"",btnText:""},tabData:[{key:u.ServiceKey.ALL,title:"全部",visible:!0,current:1,pageSize:10,orders:[]}],statusTabData:[{key:u.OrderFilterStatus.ALL,title:"全部订单"},{key:u.OrderFilterStatus.USABLE,title:"可使用"},{key:u.OrderFilterStatus.TO_PAY,title:"待支付"},{key:u.OrderFilterStatus.TO_COMMENT,title:"待评价"}],activeStatusIndex:0}}return r(l,[{key:"setFeature",value:function(e){this.viewModel.deleteEnabled=e}},{key:"setUserId",value:function(e){this.userId=e}},{key:"setTypeTabs",value:function(e){Array.isArray(e)&&(this.viewModel.tabData=e.map((function(e){return t(t({current:1,pageSize:10,orders:[]},e),{},{visible:!1})})))}},{key:"setStatusTabs",value:function(e){Array.isArray(e)&&(this.viewModel.statusTabData=e)}},{key:"setFormatter",value:function(e,t,a,r){this.defaultStatusDesc=e||{},this.defaultDeletableStatus=t||[],this.defaultUndeletableTip=a||{};var i={};Object.keys(r).forEach((function(e){var t,a=r[e].formatter;if("drive"===e){a.default.detailPage=a.default.detailPage.replace("/modules/aggredriving/pages/index/index","/modules/aggredriving/pages/journey/index")}a.orderType=e,i[e]=a;var n=null===(t=r[e].filter)||void 0===t?void 0:t.bussClassify;n&&(i[n]=a)})),this.orderFormatterMap=i}},{key:"updateTabsOrderCount",value:function(e){var t=this;this.viewModel.tabData.forEach((function(a,r){(null==e?void 0:e[a.key])>0&&(t.viewModel.tabData[r].visible=!0)}))}},{key:"resetOrderListData",value:function(){this.viewModel.activeIndex=-1,this.viewModel.activeStatusIndex=0,this.viewModel.loadingOrders=!0,this.viewModel.loadingText="加载中",this.viewModel.tabData=this.viewModel.tabData.map((function(e){return t(t({},e),{},{orders:[],current:1})})),this.viewModel.list=[],this.viewModel.end={visible:!1,text:"",url:""}}},{key:"resetTabData",value:function(e){var t=this.viewModel.tabData[e];t&&(t.current=1,t.orders=[])}},{key:"resetPageData",value:function(){this.current=1,this.orders=[]}},{key:"setAppShowScene",value:function(e){this.appShowScene=e}},{key:"initActiveTab",value:function(e,t,a){var r=-1,i=-1,n=this.viewModel.tabData;n.forEach((function(t,a){-1===r&&t.visible&&(r=a),e===t.key&&(i=a,n[a].visible=!0)}));var s=-1;i>-1?s=i:r>-1&&(s=r);var l=this.viewModel.statusTabData.findIndex((function(e){return e.key===a}));-1===l&&(l=0),this.setActiveIndex(s),this.setActiveStatusIndex(l),this.viewModel.fixedTab=t}},{key:"getLoadingOrders",value:function(){return this.viewModel.loadingOrders}},{key:"setLoadingOrders",value:function(e,t){this.viewModel.loadingOrders=e,this.viewModel.loadingText=t||(e?"加载中":"")}},{key:"setLoadingTab",value:function(e){this.viewModel.loadingTab=e}},{key:"setActiveIndex",value:function(e){this.viewModel.activeIndex=e,this.updateEmptyTip()}},{key:"setActiveStatusIndex",value:function(e){this.viewModel.activeStatusIndex=e}},{key:"updateConfVOrderListData",value:function(t,a){var r=t||[],i=a?[]:this.orders,n=[].concat(e(i),e(r));this.orders=n;var s=a?[]:this.viewModel.list;this.viewModel.list=[].concat(e(s),e(this.formatConfVOrders(t)))}},{key:"appendOrderAfterDelete",value:function(t,a){var r,i;this.orders.splice(t,1),(r=this.orders).push.apply(r,e(a)),this.viewModel.list.splice(t,1),(i=this.viewModel.list).push.apply(i,e(this.formatConfVOrders(a))),this.updateBottomTip(this.orders.length,a.length,1)}},{key:"loadedConfVPageData",value:function(e,t,a){this.current=e,this.updateConfVOrderListData(a,1===e),1===e&&this.updateTopTip(),this.updateBottomTip(this.orders.length,(null==a?void 0:a.length)||0,t)}},{key:"updateOrder",value:function(e){var t=this.selectFormatterItem(e.bussClassify,e.status,e.spId),a=this.formatConfVOrder(t,e);a&&(this.viewModel.list||[]).some((function(e){return e.orderId===a.orderId&&(Object.assign(e,a),!0)}))}},{key:"isDeletable",value:function(e,t,a){var r=this.selectFormatterItem(e,t,a),i=r.deletableStatus,n=r.undeletableTip;if((Array.isArray(i)?i:this.defaultDeletableStatus).indexOf(t)>-1)return{deletable:!0,tip:""};var s="";return n&&(s=n[t]||n.default),s||(s=this.defaultUndeletableTip[t]||this.defaultUndeletableTip.default),s||(s="该订单进行中不支持删除"),{deletable:!1,tip:s}}},{key:"updateEmptyTip",value:function(){var e=this.viewModel.tabData[this.viewModel.activeIndex];e&&e.key===u.ServiceKey.VIOLATION_PAY?this.viewModel.emptyTip="暂无违章代缴订单":this.viewModel.emptyTip="暂时没有订单，快去下单吧"}},{key:"formatConfVOrders",value:function(e){var t=this;return e.map((function(e){var a=t.selectFormatterItem(e.bussClassify,e.status,e.spId);return t.formatConfVOrder(a,e)}))}},{key:"formatConfVOrder",value:function(e,t){var a,r=this,i=e||{},n=i.orderType,s=i.name,u=i.contents,o=i.data,d=i.detailPage,c=i.finalStatus,f=i.price,v=i.statusDesc,p=this.getNonEmptyVal({},null==v?void 0:v[t.status],null===(a=this.defaultStatusDesc)||void 0===a?void 0:a[t.status]),h=this.getNonEmptyVal({},p),b=h.text,m=void 0===b?t.status:b,y=h.style,T=void 0===y?"used":y,g={id:this.userId},S=this.renderTmpl(m,t,o,g),k=this.renderTmpl(T,t,o,g),x=u?u.map((function(e){var a,i="";if(a=e.bodies?e.bodies.map((function(e){var a=e.head,i=e.body,n=e.tail;return r.renderContentLine(a,i,n,t,o,g)})).filter((function(e){return e})).join(" "):String(r.renderTmpl(e.body,t,o,g)).trim()){var n=r.getConditionalVal(!e.head,"",r.renderTmpl(e.head,t,o,g)),s=r.getConditionalVal(!e.tail,"",r.renderTmpl(e.tail,t,o,g));i="".concat(n).concat(a).concat(s)}return{text:i,icon:e.icon||"cross"}})):[],M=f||{},w=M.fields,O=void 0===w?["payedFee","payFee","oriFee"]:w,C=M.displayMin,D="";return O.length&&!O.some((function(e){if(t[e]){var a=t.payedFee,r=t.couponFee,i="payedFee"===e?a-r:t[e];return D=l.centToYuan(i,2,!0),!0}return!1}))&&(D=l.centToYuan(t.oriFee,2,!0)),D&&!isNaN(C)&&D<C&&(D=""),{statusText:S,bussClassify:t.bussClassify,orderType:n,orderTypeName:this.renderTmpl(s,t,o,g),orderId:t.id,spId:t.spId,contents:x,status:t.status,statusStyle:"status-".concat(k),isFinalStatus:c&&c.indexOf(t.status)>-1,price:D,detailUrl:this.renderTmpl(d,t,o,g)}}},{key:"renderContentLine",value:function(e,t,a,r,i,n){var s=String(this.renderTmpl(t,r,i,n)).trim();if(!s)return"";var l=e?this.renderTmpl(e,r,i,n):"",u=a?this.renderTmpl(a,r,i,n):"";return"".concat(l).concat(s).concat(u)}},{key:"renderTmpl",value:function(e,t,a,r){for(var i=this,n=e;;){var s=String(n).replace(/\$\{[^}]*}/g,(function(e){var n=e.substring(2,e.length-1),s=i.executeExpression(n,t,a,r);return["undefined","NaN","null","false"].indexOf(s)>-1?"":s}));if(s===n)break;n=s}return n}},{key:"executeExpression",value:function(e,t,a,r){for(var i=this,n=e;;){var s=n.replace(/\[[^[\]]+\]/g,(function(e){var r=e.substring(1,e.length-1);if(!r)return"[]";if(!/[^\d.]/.test(r))return e;var n=i.readObjField({order:t,data:a},r);return n||0===n?"[".concat(n,"]"):void 0===n&&/[.[\]]/.test(r)?"[undefined]":e}));if(s===n)break;n=s}var l=/^order[.\\[]/.test(n);if(n=n.replace(/((?=[a-zA-Z'])[\w.[\]'-]+)(?![\w.[\]']*\()/g,(function(e){return i.readObjField({order:t,data:a,user:r},e)})),l&&(n=n.replace(/\(/,"（").replace(/\)/g,"）")),/[^\w\u4e00-\u9fa5]\([^)]*\)/.test(n)){var u=n.replace(/[^\w\u4e00-\u9fa5](\([^)]+\))/g,(function(e,n){var s=e.substr(0,e.length-n.length),l=i.executeExpression(n,t,a,r);return"".concat(s).concat(l)}));return u===n?n:this.executeExpression(u,t,a,r)}for(;;){var o=n.replace(/([\w]+)\(([^()]*)\)/g,(function(e,t,a){return i.callFmtMethod(t,a,e)}));if(o===n)break;n=o}return n}},{key:"simpleMathCal",value:function(e){var t=String(e);if(0===t.length)return NaN;["+","-"].indexOf(t[0])>-1&&(t="0".concat(t));for(var a=t.split(/([+\-*/])/),r=[],i=[],n=0,s=0,l=a.length;s<l;s+=1){var u=a[s];if(["+","-"].indexOf(u)>-1)i.push(u);else if(["*","/"].indexOf(u)>-1){var o=r.pop(),d=parseFloat(a[s+1]);if(isNaN(d))return n=NaN;s+=1,r.push(this.getConditionalVal("*"===u,o*d,o/d))}else{var c=parseFloat(u);if(isNaN(c))return n=NaN;r.push(c)}}if(r.length-i.length!=1)return NaN;for(n=r.pop();i.length;){var f=i.pop(),v=r.pop();n=this.getConditionalVal("+"===f,v+n,v-n)}return n}},{key:"callFmtMethod",value:function(e,t,a){var r,u=!1;switch(e){case"fmtTime":r=l.formatDateToStr;break;case"fmtTimePeriod":r=s.default.formatTimePeriod;break;case"fmtNum":r=i.default.roundStr;break;case"fmtPlate":r=n.default.formatPlate;break;case"math":r=this.simpleMathCal.bind(this);break;case"replaceStr":r=this.replaceStr.bind(this);break;case"subStr":r=String.prototype.substr,u=!0}if("function"!=typeof r)return a;var o=r,d=t.split(",");return u&&(o=d.shift()),r.apply(o,d)}},{key:"replaceStr",value:function(e,t,a){var r=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"";if(!e)return"";var i=new RegExp(t,r||"");return String(e).replace(i,a)}},{key:"getConditionalVal",value:function(e,t,a){return e?t:a}},{key:"getNonEmptyVal",value:function(e){for(var t,a=arguments.length,r=new Array(a>1?a-1:0),i=1;i<a;i++)r[i-1]=arguments[i];var n=null==r||null===(t=r.find)||void 0===t?void 0:t.call(r,(function(e){return e}));return n||e}},{key:"readObjField",value:function(e,t){if(!e||!t)return"";if(/^'.*'$/.test(t))return t.substr(1,t.length-2);var a=t.split(/[.[\]]/).filter((function(e){return e})),r=e;return a.some((function(e){var t,a=null===(t=r)||void 0===t?void 0:t[e];if(!a){if("string"==typeof r)try{a=(r=JSON.parse(r))[e]}catch(e){}void 0===a&&r.default&&(a=r.default)}return null==(r=a)})),r}},{key:"selectFormatterItem",value:function(e,t,a){var r={orderType:"",name:"",contents:null,price:null,data:null,finalStatus:null,deletableStatus:null,statusDesc:null,undeletableTip:null,detailPage:"",link:{appId:"",envVersion:"",mode:"",extraData:""}},i=this.orderFormatterMap[e]||{},n=i.default,s=i.orderType,l=[this.readObjField(i,"sp[".concat(a,"].status[").concat(t,"]")),this.readObjField(i,"status[".concat(t,"].sp[").concat(a,"]")),this.readObjField(i,"status[".concat(t,"].default")),this.readObjField(i,"sp[".concat(a,"].default")),n].filter((function(e){return e}));return["name","contents","detailPage","link","finalStatus","deletableStatus","undeletableTip","data","price","statusDesc"].forEach((function(e){l.some((function(t){return t[e]&&(r[e]=t[e]),t[e]}))})),r.orderType=s,r}},{key:"updateTopTip",value:function(){this.viewModel.tabData[this.viewModel.activeIndex].key===u.ServiceKey.SCENIC_TICKET&&1168===this.appShowScene?this.viewModel.top={visible:!0,text:"景区门票订单问题请联系95711",tapAction:"call",btnText:"联系",phone:"95711"}:this.viewModel.top={visible:!1,text:"",btnText:""}}},{key:"updateBottomTip",value:function(e,t,a){var r=e>0&&t<a;this.viewModel.end={visible:r,text:"已加载全部订单",url:""}}}]),l}();d.orderStatus=l.default.status,d.orderStatusText=l.default.statusText,d.formatDateToStr=s.default.dateToString,d.formatRefuelCardNo=n.default.formatRefuelCardNo,d.formatTimeStr=s.default.formatTimeStr,d.formatPlate=n.default.formatPlate,d.centToYuan=i.default.centToYuan;
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orders/logic/Presenter.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orders/logic/defaultConf.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports={deleteEnabled:!0,tabs:[{key:"all",title:"全部",status:{all:["wash","refuel","violationPay","violationTicket","refuelCard","carCharge","drive","taxi","etaxi","moveCar","translation","maintaince","assistance","activity","member","booking","rentCar","busCode","hsRailMeal","train","bus","ship","park","parkMgr","inspectionMgr","insurance","tyre","scenicTicket"],toPay:["violationPay","carCharge","drive","taxi","etaxi","maintaince","assistance","activity","member","booking","rentCar","hsRailMeal","train","bus","ship","parkMgr","inspectionMgr","insurance","tyre","scenicTicket"],usable:["wash","maintaince","booking","rentCar","hsRailMeal","tyre","scenicTicket"],toComment:["wash","refuel"]}},{key:"wash",title:"洗车",status:{all:["wash"],usable:["wash"],toComment:["wash"]}},{key:"refuel",title:"加油",status:{all:["refuel"],toComment:["refuel"]}},{key:"violationPay",title:"违章代缴",status:{all:["violationPay","violationTicket"],toPay:["violationPay"]}},{key:"refuelCard",title:"油卡充值",status:{all:["refuelCard"]}},{key:"carCharge",title:"充电桩",status:{all:["carCharge"],toPay:["carCharge"]}},{key:"drive",title:"代驾",status:{all:["drive"],toPay:["drive"]}},{key:"taxi",title:"打车",status:{all:["taxi","etaxi"],toPay:["taxi","etaxi"]}},{key:"moveCar",title:"挪车码",status:{all:["moveCar"]}},{key:"translation",title:"驾照翻译",status:{all:["translation"]}},{key:"maintaince",title:"保养",status:{all:["maintaince"],toPay:["maintaince"],usable:["maintaince"]}},{key:"assistance",title:"救援",status:{all:["assistance"],toPay:["assistance"]}},{key:"activity",title:"活动",status:{all:["activity","member","booking"],toPay:["activity","member","booking"],usable:["booking"]}},{key:"rentCar",title:"租车",status:{all:["rentCar"],toPay:["rentCar"],usable:["rentCar"]}},{key:"busCode",title:"乘车码",status:{all:["busCode"]}},{key:"hsRailMeal",title:"高铁订餐",status:{all:["hsRailMeal"],toPay:["hsRailMeal"],usable:["hsRailMeal"]}},{key:"train",title:"火车票",status:{all:["train"],toPay:["train"]}},{key:"bus",title:"汽车票",status:{all:["bus"],toPay:["bus"]}},{key:"ship",title:"船票",status:{all:["ship"],toPay:["ship"]}},{key:"park",title:"停车",status:{all:["park"]}},{key:"parkMgr",title:"代客泊车",status:{all:["parkMgr"],toPay:["parkMgr"]}},{key:"inspectionMgr",title:"年检代办",status:{all:["inspectionMgr"],toPay:["inspectionMgr"]}},{key:"insurance",title:"车险",status:{all:["insurance"],toPay:["insurance"]}},{key:"tyre",title:"换轮胎",status:{all:["tyre"],toPay:["tyre"],usable:["tyre"]}},{key:"scenicTicket",title:"门票",status:{all:["scenicTicket"],toPay:["scenicTicket"],usable:["scenicTicket"]}}],statusTabs:[{key:"all",title:"全部订单"},{key:"toPay",title:"待支付"},{key:"usable",title:"可使用"},{key:"toComment",title:"待评价"}],statusDesc:{1:{text:"待支付",style:"new"},2:{text:"已取消",style:"used"},3:{text:"已支付",style:"using"},4:{text:"已过期",style:"used"},5:{text:"已完成",style:"used"},6:{text:"退款中",style:"ongoing"},7:{text:"退款失败",style:"ongoing"},8:{text:"已退款",style:"used"},9:{text:"已退款",style:"used"},10:{text:"已评价",style:"used"},11:{text:"已支付",style:"using"},21:{text:"派单中",style:"ongoing"},22:{text:"进行中",style:"ongoing"},31:{text:"处理中",style:"ongoing"},32:{text:"退款中",style:"ongoing"},33:{text:"处理失败",style:"used"},34:{text:"已发货",style:"used"}},orderTypes:{wash:{filter:{bussClassify:1,spIds:[],status:{all:[3,5,6,7,8,9,11,21,22],usable:[3],toComment:[5,6,7,8,9,11]}},formatter:{default:{name:"洗车订单",statusDesc:{3:{text:"可使用",style:"using"},5:{text:"已使用",style:"used"},11:{text:"可使用",style:"using"}},finalStatus:[5,8,9],contents:[{icon:"page",head:"洗车店：",body:"${order.extInfo.shopName}"},{icon:"cross",head:"车辆类型：",body:"${order.vProduct[0].name}"},{icon:"clock",head:"下单时间：",body:"${fmtTime(order.bookTime,1,0,.)}"}],detailPage:"/modules/wash/pages/order/order?orderId=${order.id}&from=orderList",price:{fields:["payedFee","payFee","oriFee"]}},status:{},sp:{60440:{name:"洗车店铺",default:{detailPage:"/modules/wash/storeschema/pages/order/order?orderId=${order.id}&from=orderList"}},1001002:{name:"途虎",default:{name:"${data.name[order.extInfo.source]}",statusDesc:{3:{text:"${data.statusDesc[3][order.extInfo.source]}",style:"using"},5:{text:"${data.statusDesc[5][order.extInfo.source]}",style:"used"},11:{text:"可使用",style:"using"},21:{text:"待处理",style:"using"},22:{text:"进行中",style:"using"}},contents:[{icon:"page",head:"安装门店：",body:"${order.extInfo.shop_name}"},{icon:"cross",head:"订单商品：",body:"${order.vProduct[0].name}"},{icon:"clock",head:"下单时间：",body:"${fmtTime(order.bookTime,1,0,.)}"}],detailPage:"${data.detailPage[order.extInfo.source]}",data:{name:{default:"洗车订单",plugin:"洗美订单",pulgin:"洗美订单"},statusDesc:{3:{default:"可使用",plugin:"待安装",pulgin:"待安装"},5:{default:"已使用",plugin:"已安装",pulgin:"已安装"}},detailPage:{default:"/modules/wash/pages/order/order?orderId=${order.id}&from=orderList",plugin:"/modules/tires/proxy/auth/index?from=orderList&order=${order.spOrderId}&businessType=wash",pulgin:"/modules/tires/proxy/auth/index?from=orderList&order=${order.spOrderId}&businessType=wash"}}}}}}},refuel:{filter:{bussClassify:3,spIds:[],status:{all:[3,5,6,7,8,11,31,32,34],toComment:[3,5,6,7,8,11,31,32,34]}},formatter:{default:{name:"加油订单",statusDesc:{3:{text:"${data.paidStatusText[order.extInfo.ct]}",style:"${data.paidStatusStyle[order.extInfo.ct]}"},11:{text:"已支付",style:"used"},31:{text:"已支付",style:"used"},34:{text:"已核销",style:"used"}},finalStatus:[5,8],contents:[{icon:"page",head:"油站名称：",body:"${order.extInfo.map.petrolStationName }"},{icon:"cross",head:"商品信息：",bodies:[{body:"${order.vProduct[0].name} ${data.fuelType[order.extInfo.map.oilType]}"},{body:"${fmtNum(math(order.vProduct[0].desc.litre/1000),2,0)}",tail:"L"}]},{icon:"clock",head:"下单时间：",body:"${fmtTime(order.bookTime,1,0,.) }"}],data:{fuelType:{1:"汽油",2:"柴油"},paidStatusText:{2:"待核销",default:"已支付"},paidStatusStyle:{2:"ongoing",default:"used"}},detailPage:"/modules/refuel/pages/order/order?orderId=${order.id}&from=orderList",price:{}},status:{},sp:{}}},violationPay:{filter:{bussClassify:53,spIds:[],status:{all:[1,2,3,5,6,7,8,9,11,31],toPay:[1]}},formatter:{default:{name:"违章代缴订单",statusDesc:{3:{text:"已支付",style:"ongoing"},5:{text:"处理完成",style:"used"},6:{text:"处理完成",style:"used"},7:{text:"处理完成",style:"used"},8:{text:"处理完成",style:"used"},9:{text:"处理完成",style:"used"},11:{text:"已支付",style:"ongoing"}},finalStatus:[2,5,6,7,8,9],contents:[{icon:"page",head:"车辆信息：",body:"${fmtPlate(order.extInfo.map.PLATE_NUMBER)}"},{icon:"cross",head:"违章数量：",body:"共${order.vProduct.length}条违章"},{icon:"clock",head:"下单时间：",body:"${fmtTime(order.bookTime,1,0,.) }"}],detailPage:"/modules/violation/pages/order/order?orderId=${order.id}&from=orderList",price:{}},status:{},sp:{}}},violationTicket:{filter:{bussClassify:35,spIds:[],status:{all:[3,5,6,8,31]}},formatter:{default:{name:"罚单代缴订单",statusDesc:{6:{text:"已退款",style:"used"},31:{text:"办理中",style:"ongoing"}},finalStatus:[5,6,8],contents:[{icon:"page",head:"车辆信息：",body:"${fmtPlate(order.extInfo.plateNumber)}"},{icon:"clock",head:"下单时间：",body:"${fmtTime(order.bookTime,1,0,.) }"}],detailPage:"/modules/violationticket/pages/order/order?orderId=${order.id}&from=orderList",price:{}},status:{},sp:{}}},refuelCard:{filter:{bussClassify:6,spIds:[],status:{all:[3,5,6,7,8]}},formatter:{default:{name:"油卡充值订单",statusDesc:{3:{text:"充值中",style:"ongoing"},5:{text:"已充值",style:"used"}},finalStatus:[5,8],contents:[{icon:"page",body:"${order.extInfo.info.cardName} 尾号 ${subStr(order.extInfo.info.cardNo,-4)}"},{icon:"cross",head:"充值金额：",body:"${fmtNum(math(order.oriFee/100),2,1)}元面值"},{icon:"clock",head:"下单时间：",body:"${fmtTime(order.bookTime,1,0,.)}"}],detailPage:"/modules/refuelcard/pages/order/order?orderId=${order.id}&from=orderList",price:{}},status:{},sp:{}}},carCharge:{filter:{bussClassify:33,spIds:[],status:{all:[1,5,22,31]}},formatter:{default:{name:"充电订单",statusDesc:{22:{text:"充电中",style:"ongoing"},31:{text:"待处理",style:"ongoing"}},finalStatus:[2,5],contents:[{icon:"page",head:"订单类型：",body:"${data.orderType[order.extInfo.order_type]}"},{icon:"pos",head:"充电站名称：",body:"${order.extInfo.poi_name}"},{icon:"clock",head:"下单时间：",body:"${fmtTime(order.bookTime,1,0,.)}"}],detailPage:"/modules/charge/pages/order/order?orderId=${order.spOrderId}&spId=${order.spId}&from=orderList",data:{orderType:{default:"充电",1:"充电",2:"充值"}},price:{fields:[]}},status:{1:{default:{price:{fields:["payedFee","payFee","oriFee"]}}},5:{default:{price:{fields:["payedFee","payFee","oriFee"]}}}},sp:{"old-backup":{default:{statusDesc:{3:{text:"待充电",style:"ongoing"},11:{text:"结算中",style:"ongoing"},22:{text:"充电中",style:"ongoing"},31:{text:"待补收",style:"ongoing"}},contents:[{icon:"pos",head:"电站名称：",body:"${order.extInfo.power_station}"},{icon:"clock",head:"充电时长：",body:"${fmtTimePeriod(math(order.extInfo.charging_time*60),'m')}",tail:""},{icon:"clock",head:"下单时间：",body:"${fmtTime(order.bookTime,1,0,.)}"}],detailPage:"/modules/carcharging/pages/index/index?order=${order.spOrderId}&from=orderList",price:{fields:[]}},status:{2:{default:{price:{fields:["payedFee","payFee","oriFee"]}}},5:{default:{price:{fields:["payedFee","payFee","oriFee"]}}}}}}}},drive:{filter:{bussClassify:12,spIds:[],status:{all:[1,2,3,5,21,22],toPay:[1]}},formatter:{default:{name:"代驾订单",statusDesc:{3:{text:"已支付",style:"used"}},finalStatus:[2,5],contents:[{icon:"pos",head:"出发地：",body:"${order.extInfo.departure}"},{icon:"nav",head:"目的地：",body:"${order.extInfo.destination}"},{icon:"clock",head:"下单时间：",body:"${fmtTime(order.bookTime,1,0,.)}"}],detailPage:"/modules/aggredriving/pages/journey/index?orderId=${order.spOrderId}&from=travel_list",price:{fields:[]}},status:{1:{default:{price:{fields:["oriFee"]}}},3:{default:{price:{fields:["payedFee","payFee","oriFee"]}}},5:{default:{price:{fields:["payedFee","payFee","oriFee"]}}}},sp:{}}},taxi:{filter:{bussClassify:11,spIds:["100111001","100111002","60492"],status:{all:[1,2,3,5,21,22],toPay:[1]}},formatter:{default:{name:"打车订单",statusDesc:{3:{text:"已支付",style:"used"}},finalStatus:[2,5],contents:[{icon:"pos",head:"出发地：",body:"${order.extInfo.departure}"},{icon:"nav",head:"目的地：",body:"${order.extInfo.destination}"},{icon:"clock",head:"下单时间：",body:"${fmtTime(order.bookTime,1,0,.)}"}],detailPage:"",price:{fields:[]}},status:{1:{default:{price:{fields:["oriFee"]}}},3:{default:{price:{fields:["payedFee","payFee","oriFee"]}}},5:{default:{price:{fields:["payedFee","payFee","oriFee"]}}}},sp:{100111001:{default:{detailPage:"/modules/ruqimobility/pages/onroad/index?orderId=${order.spOrderId}&orderList=true&from=travel_list"}},100111002:{default:{detailPage:"/modules/didataxi/pages/index/index?order=${order.spOrderId}&from=order"}},60492:{default:{price:{fields:["payedFee","payFee","oriFee"]},detailPage:"/modules/diditaxi/gulfstream/pages/main/main?out_order_id=${order.spOrderId}&ext_a=${order.extInfo.ext_a}&from=orderList"},status:{1:{price:{fields:["payedFee","payFee","oriFee"]}}}}}}},etaxi:{filter:{bussClassify:39,spIds:[],status:{all:[1,2,3,5,6,7,8,21,22,23,24,25],toPay:[1]}},formatter:{default:{name:"打车订单",statusDesc:{1:{text:"订单待支付",style:"new"},21:{text:"正在呼叫车辆",style:"ongoing"},22:{text:"行程中",style:"ongoing"},23:{text:"司机正在赶来",style:"ongoing"},24:{text:"司机已到达",style:"ongoing"},25:{text:"行程账单获取中",style:"ongoing"}},finalStatus:[2,5,8],contents:[{icon:"page",head:"服务商和运力类型：",body:"${order.extInfo.sn}${data.riderType[order.extInfo.rt]}"},{icon:"pos",head:"出发地：",body:"${order.extInfo.dp}"},{icon:"nav",head:"目的地：",body:"${order.extInfo.ds}"},{icon:"clock",head:"下单时间：",body:"${fmtTime(order.bookTime,1,0,.)}"}],detailPage:"/modules/aggretakecar/pages/tripdetail/tripdetail?from=meorders&orderId=${order.id}&from=orderCenter",price:{fields:[]},data:{riderType:{1:"经济型",2:"超惠经济型",3:"优选车型",4:"舒适型",5:"商务车型",6:"豪华车型"}}},status:{1:{default:{price:{fields:["oriFee"]}}},3:{default:{price:{fields:["payedFee","payFee","oriFee"]}}}}}},moveCar:{filter:{bussClassify:9,spIds:[],status:{all:[3,5,6,7,8,11]}},formatter:{default:{name:"挪车码订单",statusDesc:{3:{text:"已支付",style:"ongoing"},5:{text:"已签收",style:"used"},11:{text:"已支付",style:"ongoing"},21:{text:"派件中",style:"ongoing"},22:{text:"寄送中",style:"ongoing"}},finalStatus:[5,7,8],contents:[{icon:"clock",head:"下单时间：",body:"${fmtTime(order.bookTime,1,0,.)}"}],detailPage:"/modules/movecar/pages/movecardetail/movecardetail?orderId=${order.id}&from=orderList",price:{}},status:{},sp:{}}},translation:{filter:{bussClassify:7,spIds:[],status:{all:[3,5]}},formatter:{default:{name:"驾照翻译订单",statusDesc:{3:{text:"备货中",style:"ongoing"},5:{text:"已寄出",style:"used"}},finalStatus:[5],contents:[{icon:"clock",head:"下单时间：",body:"${fmtTime(order.bookTime,1,0,.)}"}],detailPage:"/modules/certtranslation/pages/order/order?orderId=${order.id}&from=orderList",price:{}},status:{},sp:{}}},maintaince:{filter:{bussClassify:13,spIds:[],status:{all:[1,2,3,4,5,6,7,8,9,10,21,22],toPay:[1],usable:[3]}},formatter:{default:{name:"保养订单",statusDesc:{},finalStatus:[2,4,5,8,9,10,11],contents:[{icon:"page",head:"商品名称：",body:"${order.vProduct[0].name}"},{icon:"page",head:"保养类型：",body:"${data.mode[order.extInfo.service_mode]}",tail:" ${order.vProduct[0].desc}"},{icon:"cross",head:"保养项目：",body:"${data.type[order.extInfo.type]}"},{icon:"clock",head:"下单时间：",body:"${fmtTime(order.bookTime,1,0,.)}"}],data:{mode:{1:"到店保养",2:"上门保养"},type:{1:"小保养",2:"大保养",4:"",default:"其他保养"}},detailPage:"/modules/maintain/provider/pages/order/order?from=orders&code=${order.spId}&order=${order.spOrderId}",price:{}},status:{},sp:{1099002:{name:"乐车邦",default:{statusDesc:{3:{text:"未到店",style:"using"},10:{text:"已点评",style:"used"}}}},10013001:{name:"携车网",default:{data:{mode:{1:"到店保养",2:"上门保养"},type:{1:"小保养",2:"大保养",4:"",default:"其他保养"},statusByType:{5:{4:"已支付",default:"已完成"},8:{4:"已退款",default:"退款成功"},22:{4:"待绑券",default:"进行中"}}},statusDesc:{3:{text:"等待确认",style:"using"},5:{text:"${data.statusByType[5][order.extInfo.type]}",style:"used"},8:{text:"${data.statusByType[8][order.extInfo.type]}",style:"used"},22:{text:"${data.statusByType[22][order.extInfo.type]}",style:"using"}}}},10013002:{name:"易车",default:{data:{mode:{1:"到店保养",2:"上门保养"},type:{1:"小保养",2:"大保养",4:"",default:"其他保养"},statusByServiceMode:{3:{1:"待使用",2:"待完成",default:"已支付"},5:{1:"已使用",2:"已完成",default:"已完成"}}},statusDesc:{3:{text:"${data.statusByServiceMode[3][order.extInfo.service_mode]}",style:"used"},5:{text:"${data.statusByServiceMode[5][order.extInfo.service_mode]}",style:"used"},11:{text:"支付中",style:"ongoing"}}}},1001002:{name:"途虎",default:{statusDesc:{3:{text:"待安装",style:"using"},5:{text:"已安装",style:"used"},21:{text:"待处理",style:"using"},22:{text:"进行中",style:"using"}},contents:[{icon:"page",head:"安装门店：",body:"${order.extInfo.shop_name}"},{icon:"cross",head:"订单商品：",body:"${order.vProduct[0].name}"},{icon:"clock",head:"下单时间：",body:"${fmtTime(order.bookTime,1,0,.)}"}],detailPage:"/modules/tires/proxy/auth/index?from=orderList&order=${order.spOrderId}&businessType=maintain"}}}}},assistance:{filter:{bussClassify:15,spIds:[],status:{all:[1,2,3,5,6,7,8,21,22,33],toPay:[1]}},formatter:{default:{name:"救援订单",statusDesc:{3:{text:"派单中",style:"ongoing"},33:{text:"救援失败",style:"used"}},finalStatus:[2,5,7,8,33],contents:[{icon:"page",head:"服务项目：",body:"${fmtPlate(order.spServiceCode)} ${data.serviceName[order.extInfo.item]}"},{icon:"pos",head:"故障地点：",body:"${order.extInfo.address}"},{icon:"clock",head:"下单时间：",body:"${fmtTime(order.bookTime,1,0,.)}"}],data:{serviceName:{1:"搭电",2:"换胎",3:"拖车",4:"紧急脱困"}},detailPage:"/modules/assistance/pages/auth/auth?path=ordercenter&order=${order.spOrderId}&from=orderList",price:{}},status:{},sp:{60467:{default:{detailPage:"/modules/roadrescue/pages/order-detail/order-detail?orderId=${order.spOrderId}&from=orderList"}}}}},activity:{filter:{bussClassify:18,spIds:[],status:{all:[1,2,3,5,6,7,8],toPay:[1]}},formatter:{default:{name:"${data.orderTitle[order.extInfo.actType]}",statusDesc:{3:{text:"${data.statusText[order.extInfo.actType][order.status]}",style:"used"}},finalStatus:[2,3,5,7,8],contents:[{icon:"page",head:"商品名称：",body:"${order.vProduct[0].name}"},{icon:"clock",head:"订单时间：",body:"${fmtTime(order.bookTime,1,0,.)}"}],detailPage:"${data.detailPage[order.extInfo.actType]}",price:{},data:{orderTitle:{default:"活动订单",1:"南平养护套餐"},statusText:{default:{3:"已支付"},1:{3:"已完成"}},detailPage:{default:"/modules/operating/seckill/orderdetail/orderdetail?orderId=${order.id}&from=orderList",1:"/launch/launch?target=opNanPingOrder&orderId=${order.id}&from=orderList"}}},status:{},sp:{}}},member:{filter:{bussClassify:20,spIds:[],status:{all:[1,2,3,5],toPay:[1]}},formatter:{default:{name:"车主省钱卡订单",statusDesc:{2:{text:"已过期",style:"used"},3:{text:"已完成",style:"used"}},finalStatus:[],contents:[{icon:"page",head:"商品名称：",body:"${order.vProduct[0].name}"},{icon:"clock",head:"订单时间：",body:"${fmtTime(order.bookTime,1,0,.)}"}],detailPage:"/modules/operating/monthlycard/pages/order/order?orderId=${order.id}&from=orderList",price:{}},status:{},sp:{}}},rentCar:{filter:{bussClassify:24,spIds:[],status:{all:[1,2,3,5,22],toPay:[1],usable:[3]}},formatter:{default:{name:"租车订单",statusDesc:{3:{text:"待取车",style:"ongoing"},22:{text:"待还车",style:"ongoing"}},finalStatus:[2,5],contents:[{icon:"page",head:"车型信息：",body:"${order.extInfo.models}"},{icon:"cross",head:"取车门店：",body:"${order.extInfo.receive_address}"},{icon:"cross",head:"还车门店：",body:"${order.extInfo.delivery_address}"},{icon:"clock",head:"下单时间：",body:"${fmtTime(order.bookTime,1,0,.)}"}],detailPage:"/modules/aggrerent/pages/order/index?orderId=${order.spOrderId}&spId=${order.spId}&skipInit=true&from=orderList",price:{}},status:{},sp:{60446:{default:{name:"广汽丰田租车订单",statusDesc:{5:{text:"",style:""}},finalStatus:[5],contents:[{icon:"clock",head:"下单时间：",body:"${fmtTime(order.bookTime,1,0,.)}"}],detailPage:"/modules/gactoyota/pages/orderdetail/orderdetail?orderId=${order.id}&spOrderId=${order.spOrderId}&from=orderList",price:{displayMin:.01}}},60499:{default:{detailPage:"/launch/launch?target=rentSpOrderDetail&spId=60499&orderId=${order.spOrderId}&from=orderCenter"}}}}},busCode:{filter:{bussClassify:32,spIds:[],status:{all:[5]}},formatter:{default:{name:"乘车码订单",statusDesc:{5:{text:"支付成功",style:"used"}},finalStatus:[5],contents:[{icon:"nav",head:"乘车线路：",body:"${order.extInfo.route}"},{icon:"clock",head:"乘车时间：",body:"${fmtTime(math(order.extInfo.travel_time*1000),1,0,.)}"}],detailPage:"/modules/index/ccmhome/pages/order/detail?transaction_id=${order.spOrderId}",price:{}},status:{},sp:{}}},hsRailMeal:{filter:{bussClassify:22,spIds:[],status:{all:[1,2,3,5,8,21,22],toPay:[1],usable:[3]}},formatter:{default:{name:"高铁订餐订单",statusDesc:{3:{text:"待取餐",style:"ongoing"},21:{text:"待接单",style:"ongoing"}},finalStatus:[2,5],contents:[{icon:"page",head:"商家名称：",body:"${order.vProduct[0].desc}"},{icon:"cross",head:"商品名称：",body:"${order.vProduct[0].name}"},{icon:"clock",head:"下单时间：",body:"${fmtTime(order.bookTime,1,0,.)}"}],detailPage:"/modules/train/travel/index/index?name=crgtFoodPlugin&orderId=${order.spOrderId}&from=orderList",price:{}},status:{},sp:{}}},train:{filter:{bussClassify:23,spIds:[],status:{all:[1,2,4,5,8,21,22,23,31,33],toPay:[1]}},formatter:{default:{name:"火车票订单",statusDesc:{4:{text:"支付过期",style:"used"},5:{text:"出票成功",style:"used"},8:{text:"退票成功",style:"used"},21:{text:"出票中",style:"ongoing"},22:{text:"改签中",style:"ongoing"},23:{text:"抢票中",style:"ongoing"},31:{text:"已改签",style:"used"},33:{text:"出票失败",style:"used"}},finalStatus:[2,4,8,31,33],contents:[{icon:"pos",head:"出发到达站：",body:"${order.extInfo.departure_arrival_station}"},{icon:"page",head:"车次信息：",body:"${order.extInfo.train_number}"},{icon:"clock",head:"出发时间：",body:"${fmtTime(math(order.extInfo.departure_time*1000),1,0,.)}"},{icon:"clock",head:"达到时间：",body:"${fmtTime(math(order.extInfo.arrival_time*1000),1,0,.)}"}],detailPage:"/modules/train/travel/index/index?name=TCTrain&orderId=${order.spOrderId}&from=orderList",price:{}},status:{},sp:{}}},bus:{filter:{bussClassify:26,spIds:[],status:{all:[1,2,3,4,5,6,7,8,21,22,33],toPay:[1]}},formatter:{default:{name:"${data.orderName[order.extInfo.sp_extra]}",statusDesc:{3:{text:"${data.orderStatus.paid[order.extInfo.sp_extra]}",style:"${data.orderStatusStyle.paid[order.extInfo.sp_extra]}"},4:{text:"超时取消",style:"used"},5:{text:"${data.orderStatus.done[order.extInfo.sp_extra]}",style:"used"},21:{text:"${data.orderStatus.dispatching[order.extInfo.sp_extra]}",style:"${data.orderStatusStyle.dispatching[order.extInfo.sp_extra]}"},22:{text:"服务中",style:"ongoing"},33:{text:"出票失败",style:"ongoing"}},finalStatus:[2,4,5,8],contents:[{icon:"pos",head:"出发站：",body:"${order.extInfo.departure_address}"},{icon:"nav",head:"到达站：",body:"${order.extInfo.arrive_address}"},{icon:"clock",head:"发车班次/时间：",bodies:[{body:"${order.extInfo.shift}"},{body:"${fmtTime(math(order.extInfo.departure_time*1000),1,0,.)}",tail:"出发"}]}],detailPage:"${data.detailPage[order.extInfo.sp_extra]}",price:{},data:{orderName:{default:"汽车票订单",rv:"跨城出行订单",hh:"跨城出行订单"},orderStatus:{paid:{default:"已支付",rv:"出票成功",hh:"接单成功"},done:{default:"出票成功",hh:"已完成"},dispatching:{default:"出票中",rv:"已支付",hh:"派单中"}},orderStatusStyle:{paid:{default:"using",rv:"done",hh:"ongoing"},dispatching:{default:"ongoing",rv:"used"}},detailPage:{default:"/modules/busticket/pages/index/index?order=${order.spOrderId}&from=orderList",rv:"/modules/busline/pages/index/index?order=${order.spOrderId}&from=orderList&sp_extra=rv",hh:"/modules/busline/pages/index/index?order=${order.spOrderId}&from=orderList&sp_extra=hh"}}},status:{},sp:{}}},ship:{filter:{bussClassify:27,spIds:[],status:{all:[1,2,3,5,6,7,8],toPay:[1]}},formatter:{default:{name:"船票订单",statusDesc:{3:{text:"出票中",style:"ongoing"},5:{text:"出票成功",style:"used"}},finalStatus:[2,8],contents:[{icon:"clock",head:"出发时间：",body:"${fmtTime(math(order.extInfo.departure_time*1000),1,0,.)}"},{icon:"nav",head:"航线信息：",body:"${order.extInfo.route}"},{icon:"page",head:"舱位名称：",body:"${order.extInfo.seat}"}],detailPage:"/modules/ship/proxy/auth/index?order=${order.spOrderId}&from=orderList",price:{}},status:{},sp:{}}},park:{filter:{bussClassify:2,spIds:["60450"],status:{all:[3]}},formatter:{default:{name:"停车订单",statusDesc:{3:{text:"支付成功",style:"used"}},finalStatus:[3],contents:[{icon:"page",head:"${data.position[order.extInfo.parking_type]}：",body:"${order.extInfo.parking_lot}"},{icon:"clock",head:"停车时长：",body:"${fmtTimePeriod(math(order.extInfo.parking_time))}"},{icon:"clock",head:"支付时间：",body:"${fmtTime(order.bookTime,1,0,.)}"}],detailPage:"/modules/shparking/proxy/auth/index?order=${order.spOrderId}&orderName=${order.vProduct[0].name}&from=orderList",price:{},data:{position:{1:"停车场",2:"道路名称"}}},status:{},sp:{}}},parkMgr:{filter:{bussClassify:28,spIds:[],status:{all:[1,2,5,21,22,31],toPay:[1]}},formatter:{default:{name:"代客泊车订单",statusDesc:{21:{text:"预约成功",style:"ongoing"},22:{text:"服务中",style:"ongoing"},31:{text:"车已停妥",style:"ongoing"}},finalStatus:[2,5],contents:[{icon:"page",head:"场站信息：",body:"${order.extInfo.address}"},{icon:"clock",head:"接车时间：",body:"${fmtTime(math(order.extInfo.receive_time*1000),1,0,.)}"},{icon:"clock",head:"送车时间：",body:"${fmtTime(math(order.extInfo.delivery_time*1000),1,0,.)}"}],detailPage:"/modules/valetparking/pages/index/index?order=${order.spOrderId}&from=orderList",price:{fields:[]}},status:{1:{default:{price:{fields:["payedFee","payFee","oriFee"]}}},5:{default:{price:{fields:["payedFee","payFee","oriFee"]}}}},sp:{}}},inspectionMgr:{filter:{bussClassify:25,spIds:[],status:{all:[1,2,5,6,8,21,22],toPay:[1]}},formatter:{default:{name:"年检代办订单",statusDesc:{22:{text:"服务中",style:"ongoing"}},finalStatus:[2,5,8],contents:[{icon:"page",head:"代审类型：",body:"${data.inspectionType[order.extInfo.service_mode]}"},{icon:"clock",head:"检测场：",body:"${order.extInfo.vehicle_testing_address}"},{icon:"clock",head:"下单时间：",body:"${fmtTime(order.bookTime,1,0,.)}"}],data:{inspectionType:{0:"六年免检",1:"上线验车"}},detailPage:"/modules/inspection/proxy/proxy/index?order=${order.spOrderId}&mode=${order.extInfo.service_mode}&from=orderList&sp=edaijia"},status:{},sp:{60346:{default:{detailPage:"/modules/inspection/proxy/proxy/index?order=${order.spOrderId}&from=orderList&sp=kaiqiao"}},60486:{default:{detailPage:"/modules/chequaninspection/pages/orderdetail/orderdetail?order_no=${order.spOrderId}&from=orderList"}}}}},insurance:{filter:{bussClassify:29,spIds:[],status:{all:[1,2,3,5],toPay:[1]}},formatter:{default:{name:"车险订单",statusDesc:{3:{text:"支付成功",style:"used"},5:{text:"出单成功",style:"used"}},finalStatus:[2,5],contents:[{icon:"page",head:"投保类型：",body:"${data.insuranceType[order.extInfo.insurance_type]}"},{icon:"clock",head:"下单时间：",body:"${order.extInfo.order_date}"}],data:{insuranceType:{1:"单交强险",2:"单商业险",3:"交商混保"},orderPageType:{1:"quoteAndOrder",2:"quoteAndOrder",3:"proposalDetail",5:"proposalDetail"}},price:{fields:[]},detailPage:"/modules/insurance/proxy/auth/index?order=${order.spOrderId}&type=${data.orderPageType[order.status]}&from=orderList"},status:{},sp:{}}},tyre:{filter:{bussClassify:30,spIds:[],status:{all:[1,2,3,5,8,21,22],toPay:[1]}},formatter:{default:{name:"换轮胎订单",statusDesc:{3:{text:"待安装",style:"ongoing"},5:{text:"已安装",style:"used"},21:{text:"等待确认",style:"ongoing"}},finalStatus:[2,5,8],contents:[{icon:"page",head:"安装门店：",body:"${order.extInfo.shop_name}"},{icon:"cross",head:"订单商品：",body:"${order.extInfo.product_specifications}"},{icon:"clock",head:"下单时间：",body:"${fmtTime(order.bookTime,1,0,.)}"}],detailPage:"/modules/tires/proxy/auth/index?from=orderList&order=${order.spOrderId}&businessType=tire",price:{}},status:{},sp:{}}},scenicTicket:{filter:{bussClassify:10,spIds:[],status:{all:[1,2,3,4,5,6,7,8,9],toPay:[1],usable:[3]}},formatter:{default:{name:"门票订单",statusDesc:{5:{text:"已使用",style:"used"}},finalStatus:[2,4,5,8,9],contents:[{icon:"page",head:"门票名称：",body:"${order.vProduct[0].name}"},{icon:"cross",head:"门票信息：",bodies:[{body:"${replaceStr(order.extInfo.travelTimeBegin,-,.,'g')}${data.joiner[order.extInfo.travelTimeEnd]}${replaceStr(order.extInfo.travelTimeEnd,-,.,'g')}",tail:"有效"},{body:"${order.vProduct[0].number}",tail:"张"}]},{icon:"clock",head:"下单时间：",body:"${fmtTime(order.bookTime,1,0,.)}"}],detailPage:"/modules/scenic/pages/transfer/index?serialId=${order.spOrderId}&userId=${user.id}&from=orderList",price:{},data:{joiner:{"":"",default:"至"}}},status:{},sp:{}}},booking:{filter:{bussClassify:36,spIds:[],status:{all:[1,2,3,5,6,7,8,22,32],toPay:[1],usable:[3]}},formatter:{default:{name:"提前购订单",statusDesc:{3:{text:"${data.payedStatusTextTmplByGoodType[order.extInfo.productType]}",style:"${data.payedStatusStyleTmplByGoodType[order.extInfo.productType]}"}},finalStatus:[2,5,8],contents:[{icon:"page",head:"商品名称：",body:"${order.vProduct[0].name}"},{icon:"clock",head:"下单时间：",body:"${fmtTime(order.bookTime,1,0,.)}"}],detailPage:"/launch/launch?target=bookingOrder&orderId=${order.id}&from=orderList",price:{},data:{payedStatusTextTmplByGoodType:{default:"可使用",1:"${data.logisticsStatusText[order.extInfo.logistics.traceStage]}"},payedStatusStyleTmplByGoodType:{default:"used",1:"${data.logisticsStatusStyle[order.extInfo.logistics.traceStage]}"},logisticsStatusText:{default:"已支付",1001:"已寄出",1003:"已寄出",2001:"已寄出",3002:"已寄出",3003:"已签收",3004:"已寄出"},logisticsStatusStyle:{default:"using",1001:"ongoing",1003:"ongoing",2001:"ongoing",3002:"ongoing",3003:"used",3004:"ongoing"}}},status:{},sp:{}}}}};
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orders/logic/defaultConf.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orders/logic/defaultConfMycar.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,r=(e=require("./defaultConfV2"))&&e.__esModule?e:{default:e};var t=JSON.parse(JSON.stringify(r.default)),a=["all","park","wash","refuel","refuelCard","drive","violationTicket","moveCar","translation","carCharge","maintaince","inspectionMgr"];t.tabs=r.default.tabs.filter((function(e){return a.indexOf(e.key)>-1})),t.orderTypes.park.filter.spIds=["200201"],t.orderTypes.park.filter.status={all:[1,2,3,5]},t.orderTypes.park.formatter.sp={200201:{default:{statusDesc:{1:{text:"停车中",style:"ongoing"},2:{text:"已离场",style:"used"},3:{text:"已离场",style:"used"},5:{text:"已离场",style:"used"}},finalStatus:[2,3,5],contents:[{icon:"page",head:"停车场：",body:"${order.extInfo.parking_lot}"},{icon:"clock",head:"停车时长：",body:"${fmtTimePeriod(math(order.extInfo.parking_time))}"},{icon:"clock",head:"入场时间：",body:"${fmtTime(order.extInfo.entrance_time,1,0,.)}"}],detailPage:"/modules/park/pages/order/order?orderId=${order.spOrderId}&from=orderList"}}},module.exports=t;
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orders/logic/defaultConfMycar.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orders/logic/defaultConfV2.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports={deleteEnabled:!0,tabs:[{key:"all",title:"全部",status:{all:["wash","refuel","violationTicket","refuelCard","drive","moveCar","translation","maintaince","park","inspectionMgr","maintaince","carCharge"],toPay:["drive","inspectionMgr","maintaince","carCharge"],usable:["wash","maintaince"],toComment:["wash","refuel"]}},{key:"park",title:"停车",status:{all:["park"]}},{key:"wash",title:"洗车",status:{all:["wash"],usable:["wash"],toComment:["wash"]}},{key:"refuel",title:"加油",status:{all:["refuel"],toComment:["refuel"]}},{key:"refuelCard",title:"油卡充值",status:{all:["refuelCard"]}},{key:"drive",title:"代驾",status:{all:["drive"],toPay:["drive"]}},{key:"moveCar",title:"挪车码",status:{all:["moveCar"]}},{key:"translation",title:"驾照翻译",status:{all:["translation"]}},{key:"inspectionMgr",title:"年检代办",status:{all:["inspectionMgr"],toPay:["inspectionMgr"]}},{key:"maintaince",title:"保养",status:{all:["maintaince"],toPay:["maintaince"],usable:["maintaince"]}},{key:"carCharge",title:"充电桩",status:{all:["carCharge"],toPay:["carCharge"]}}],statusTabs:[{key:"all",title:"全部订单"},{key:"toPay",title:"待支付"},{key:"usable",title:"可使用"},{key:"toComment",title:"待评价"}],statusDesc:{1:{text:"待支付",style:"new"},2:{text:"已取消",style:"used"},3:{text:"已支付",style:"using"},4:{text:"已过期",style:"used"},5:{text:"已完成",style:"used"},6:{text:"退款中",style:"ongoing"},7:{text:"退款失败",style:"ongoing"},8:{text:"已退款",style:"used"},9:{text:"已退款",style:"used"},10:{text:"已评价",style:"used"},11:{text:"已支付",style:"using"},21:{text:"派单中",style:"ongoing"},22:{text:"进行中",style:"ongoing"},31:{text:"处理中",style:"ongoing"},32:{text:"退款中",style:"ongoing"},33:{text:"处理失败",style:"used"},34:{text:"已发货",style:"used"}},orderTypes:{wash:{filter:{bussClassify:1,spIds:[],status:{all:[3,5,6,7,8,9,11,21,22],usable:[3],toComment:[5,6,7,8,9,11]}},formatter:{default:{name:"洗车订单",statusDesc:{3:{text:"可使用",style:"using"},5:{text:"已使用",style:"used"},11:{text:"可使用",style:"using"}},finalStatus:[5,8,9],contents:[{icon:"page",head:"洗车店：",body:"${order.extInfo.shopName}"},{icon:"cross",head:"车辆类型：",body:"${order.vProduct[0].name}"},{icon:"clock",head:"下单时间：",body:"${fmtTime(order.bookTime,1,0,.)}"}],detailPage:"/modules/wash/pages/order/order?orderId=${order.id}&from=orderList",price:{fields:["payedFee","payFee","oriFee"]}},status:{},sp:{60440:{name:"洗车店铺",default:{detailPage:"/modules/wash/storeschema/pages/order/order?orderId=${order.id}&from=orderList"}},1001002:{name:"途虎",default:{name:"${data.name[order.extInfo.source]}",statusDesc:{3:{text:"${data.statusDesc[3][order.extInfo.source]}",style:"using"},5:{text:"${data.statusDesc[5][order.extInfo.source]}",style:"used"},11:{text:"可使用",style:"using"},21:{text:"待处理",style:"using"},22:{text:"进行中",style:"using"}},contents:[{icon:"page",head:"安装门店：",body:"${order.extInfo.shop_name}"},{icon:"cross",head:"订单商品：",body:"${order.vProduct[0].name}"},{icon:"clock",head:"下单时间：",body:"${fmtTime(order.bookTime,1,0,.)}"}],detailPage:"${data.detailPage[order.extInfo.source]}",data:{name:{default:"洗车订单",plugin:"洗美订单",pulgin:"洗美订单"},statusDesc:{3:{default:"可使用",plugin:"待安装",pulgin:"待安装"},5:{default:"已使用",plugin:"已安装",pulgin:"已安装"}},detailPage:{default:"/modules/wash/pages/order/order?orderId=${order.id}&from=orderList",plugin:"/modules/tires/proxy/auth/index?from=orderList&order=${order.spOrderId}&businessType=wash",pulgin:"/modules/tires/proxy/auth/index?from=orderList&order=${order.spOrderId}&businessType=wash"}}}}}}},refuel:{filter:{bussClassify:3,spIds:[],status:{all:[3,5,6,7,8,11,31,32,34],toComment:[3,5,6,7,8,11,31,32,34]}},formatter:{default:{name:"加油订单",statusDesc:{3:{text:"${data.paidStatusText[order.extInfo.ct]}",style:"${data.paidStatusStyle[order.extInfo.ct]}"},11:{text:"已支付",style:"used"},31:{text:"已支付",style:"used"},34:{text:"已核销",style:"used"}},finalStatus:[5,8],contents:[{icon:"page",head:"油站名称：",body:"${order.extInfo.map.petrolStationName }"},{icon:"cross",head:"商品信息：",bodies:[{body:"${order.vProduct[0].name} ${data.fuelType[order.extInfo.map.oilType]}"},{body:"${fmtNum(math(order.vProduct[0].desc.litre/1000),2,0)}",tail:"L"}]},{icon:"clock",head:"下单时间：",body:"${fmtTime(order.bookTime,1,0,.) }"}],data:{fuelType:{1:"汽油",2:"柴油"},paidStatusText:{2:"待核销",default:"已支付"},paidStatusStyle:{2:"ongoing",default:"used"}},detailPage:"/modules/refuel/pages/order/order?orderId=${order.id}&from=orderList",price:{}},status:{},sp:{}}},violationTicket:{filter:{bussClassify:35,spIds:[],status:{all:[3,5,6,8,31]}},formatter:{default:{name:"罚单代缴订单",statusDesc:{6:{text:"已退款",style:"used"},31:{text:"办理中",style:"ongoing"}},finalStatus:[5,6,8],contents:[{icon:"page",head:"车辆信息：",body:"${fmtPlate(order.extInfo.plateNumber)}"},{icon:"clock",head:"下单时间：",body:"${fmtTime(order.bookTime,1,0,.) }"}],detailPage:"/modules/violationticket/pages/order/order?orderId=${order.id}&from=orderList",price:{}},status:{},sp:{}}},refuelCard:{filter:{bussClassify:6,spIds:[],status:{all:[3,5,6,7,8]}},formatter:{default:{name:"油卡充值订单",statusDesc:{3:{text:"充值中",style:"ongoing"},5:{text:"已充值",style:"used"}},finalStatus:[5,8],contents:[{icon:"page",body:"${order.extInfo.info.cardName} 尾号 ${subStr(order.extInfo.info.cardNo,-4)}"},{icon:"cross",head:"充值金额：",body:"${fmtNum(math(order.oriFee/100),2,1)}元面值"},{icon:"clock",head:"下单时间：",body:"${fmtTime(order.bookTime,1,0,.)}"}],detailPage:"/modules/refuelcard/pages/order/order?orderId=${order.id}&from=orderList",price:{}},status:{},sp:{}}},carCharge:{filter:{bussClassify:33,spIds:[],status:{all:[1,5,22,31]}},formatter:{default:{name:"充电订单",statusDesc:{22:{text:"充电中",style:"ongoing"},31:{text:"待处理",style:"ongoing"}},finalStatus:[2,5],contents:[{icon:"page",head:"订单类型：",body:"${data.orderType[order.extInfo.order_type]}"},{icon:"pos",head:"充电站名称：",body:"${order.extInfo.poi_name}"},{icon:"clock",head:"下单时间：",body:"${fmtTime(order.bookTime,1,0,.)}"}],detailPage:"/modules/charge/pages/order/order?orderId=${order.spOrderId}&spId=${order.spId}&from=orderList",data:{orderType:{default:"充电",1:"充电",2:"充值"}},price:{fields:[]}},status:{1:{default:{price:{fields:["payedFee","payFee","oriFee"]}}},5:{default:{price:{fields:["payedFee","payFee","oriFee"]}}}},sp:{"old-backup":{default:{statusDesc:{3:{text:"待充电",style:"ongoing"},11:{text:"结算中",style:"ongoing"},22:{text:"充电中",style:"ongoing"},31:{text:"待补收",style:"ongoing"}},contents:[{icon:"pos",head:"电站名称：",body:"${order.extInfo.power_station}"},{icon:"clock",head:"充电时长：",body:"${fmtTimePeriod(math(order.extInfo.charging_time*60),'m')}",tail:""},{icon:"clock",head:"下单时间：",body:"${fmtTime(order.bookTime,1,0,.)}"}],detailPage:"/modules/carcharging/pages/index/index?order=${order.spOrderId}&from=orderList",price:{fields:[]}},status:{2:{default:{price:{fields:["payedFee","payFee","oriFee"]}}},5:{default:{price:{fields:["payedFee","payFee","oriFee"]}}}}}}}},drive:{filter:{bussClassify:12,spIds:[],status:{all:[1,2,3,5,21,22],toPay:[1]}},formatter:{default:{name:"代驾订单",statusDesc:{3:{text:"已支付",style:"used"}},finalStatus:[2,5],contents:[{icon:"pos",head:"出发地：",body:"${order.extInfo.departure}"},{icon:"nav",head:"目的地：",body:"${order.extInfo.destination}"},{icon:"clock",head:"下单时间：",body:"${fmtTime(order.bookTime,1,0,.)}"}],detailPage:"/modules/aggredriving/pages/journey/index?orderId=${order.spOrderId}&from=travel_list",price:{fields:[]}},status:{1:{default:{price:{fields:["oriFee"]}}},3:{default:{price:{fields:["payedFee","payFee","oriFee"]}}},5:{default:{price:{fields:["payedFee","payFee","oriFee"]}}}},sp:{}}},moveCar:{filter:{bussClassify:9,spIds:[],status:{all:[3,5,6,7,8,11]}},formatter:{default:{name:"挪车码订单",statusDesc:{3:{text:"已支付",style:"ongoing"},5:{text:"已签收",style:"used"},11:{text:"已支付",style:"ongoing"},21:{text:"派件中",style:"ongoing"},22:{text:"寄送中",style:"ongoing"}},finalStatus:[5,7,8],contents:[{icon:"clock",head:"下单时间：",body:"${fmtTime(order.bookTime,1,0,.)}"}],detailPage:"/modules/movecar/pages/movecardetail/movecardetail?orderId=${order.id}&from=orderList",price:{}},status:{},sp:{}}},translation:{filter:{bussClassify:7,spIds:[],status:{all:[3,5]}},formatter:{default:{name:"驾照翻译订单",statusDesc:{3:{text:"备货中",style:"ongoing"},5:{text:"已寄出",style:"used"}},finalStatus:[5],contents:[{icon:"clock",head:"下单时间：",body:"${fmtTime(order.bookTime,1,0,.)}"}],detailPage:"/modules/certtranslation/pages/order/order?orderId=${order.id}&from=orderList",price:{}},status:{},sp:{}}},maintaince:{filter:{bussClassify:13,spIds:[],status:{all:[1,2,3,4,5,6,7,8,9,10,21,22],toPay:[1],usable:[3]}},formatter:{default:{name:"保养订单",statusDesc:{},finalStatus:[2,4,5,8,9,10,11],contents:[{icon:"page",head:"商品名称：",body:"${order.vProduct[0].name}"},{icon:"page",head:"保养类型：",body:"${data.mode[order.extInfo.service_mode]}",tail:" ${order.vProduct[0].desc}"},{icon:"cross",head:"保养项目：",body:"${data.type[order.extInfo.type]}"},{icon:"clock",head:"下单时间：",body:"${fmtTime(order.bookTime,1,0,.)}"}],data:{mode:{1:"到店保养",2:"上门保养"},type:{1:"小保养",2:"大保养",4:"",default:"其他保养"}},detailPage:"/modules/maintain/provider/pages/order/order?from=orders&code=${order.spId}&order=${order.spOrderId}",price:{}},status:{},sp:{1099002:{name:"乐车邦",default:{statusDesc:{3:{text:"未到店",style:"using"},10:{text:"已点评",style:"used"}}}},10013001:{name:"携车网",default:{data:{mode:{1:"到店保养",2:"上门保养"},type:{1:"小保养",2:"大保养",4:"",default:"其他保养"},statusByType:{5:{4:"已支付",default:"已完成"},8:{4:"已退款",default:"退款成功"},22:{4:"待绑券",default:"进行中"}}},statusDesc:{3:{text:"等待确认",style:"using"},5:{text:"${data.statusByType[5][order.extInfo.type]}",style:"used"},8:{text:"${data.statusByType[8][order.extInfo.type]}",style:"used"},22:{text:"${data.statusByType[22][order.extInfo.type]}",style:"using"}}}},10013002:{name:"易车",default:{data:{mode:{1:"到店保养",2:"上门保养"},type:{1:"小保养",2:"大保养",4:"",default:"其他保养"},statusByServiceMode:{3:{1:"待使用",2:"待完成",default:"已支付"},5:{1:"已使用",2:"已完成",default:"已完成"}}},statusDesc:{3:{text:"${data.statusByServiceMode[3][order.extInfo.service_mode]}",style:"used"},5:{text:"${data.statusByServiceMode[5][order.extInfo.service_mode]}",style:"used"},11:{text:"支付中",style:"ongoing"}}}},1001002:{name:"途虎",default:{statusDesc:{3:{text:"待安装",style:"using"},5:{text:"已安装",style:"used"},21:{text:"待处理",style:"using"},22:{text:"进行中",style:"using"}},contents:[{icon:"page",head:"安装门店：",body:"${order.extInfo.shop_name}"},{icon:"cross",head:"订单商品：",body:"${order.vProduct[0].name}"},{icon:"clock",head:"下单时间：",body:"${fmtTime(order.bookTime,1,0,.)}"}],detailPage:"/modules/tires/proxy/auth/index?from=orderList&order=${order.spOrderId}&businessType=maintain"}}}}},park:{filter:{bussClassify:2,spIds:["60450"],status:{all:[3]}},formatter:{default:{name:"停车订单",statusDesc:{3:{text:"支付成功",style:"used"}},finalStatus:[3],contents:[{icon:"page",head:"${data.position[order.extInfo.parking_type]}：",body:"${order.extInfo.parking_lot}"},{icon:"clock",head:"停车时长：",body:"${fmtTimePeriod(math(order.extInfo.parking_time))}"},{icon:"clock",head:"支付时间：",body:"${fmtTime(order.bookTime,1,0,.)}"}],detailPage:"/modules/shparking/proxy/auth/index?order=${order.spOrderId}&orderName=${order.vProduct[0].name}&from=orderList",price:{},data:{position:{1:"停车场",2:"道路名称"}}},status:{},sp:{}}},inspectionMgr:{filter:{bussClassify:25,spIds:[],status:{all:[1,2,5,6,8,21,22],toPay:[1]}},formatter:{default:{name:"年检代办订单",statusDesc:{22:{text:"服务中",style:"ongoing"}},finalStatus:[2,5,8],contents:[{icon:"page",head:"代审类型：",body:"${data.inspectionType[order.extInfo.service_mode]}"},{icon:"clock",head:"检测场：",body:"${order.extInfo.vehicle_testing_address}"},{icon:"clock",head:"下单时间：",body:"${fmtTime(order.bookTime,1,0,.)}"}],data:{inspectionType:{0:"六年免检",1:"上线验车"}},detailPage:"/modules/inspection/proxy/proxy/index?order=${order.spOrderId}&mode=${order.extInfo.service_mode}&from=orderList&sp=edaijia"},status:{},sp:{60346:{default:{detailPage:"/modules/inspection/proxy/proxy/index?order=${order.spOrderId}&from=orderList&sp=kaiqiao"}},60486:{default:{detailPage:"/modules/chequaninspection/pages/orderdetail/orderdetail?order_no=${order.spOrderId}&from=orderList"}}}}}}};
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orders/logic/defaultConfV2.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/me/pages/orders/logic/nav.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.navigate=void 0;var e=n(require("../../../../../@babel/runtime/regenerator")),r=require("../../../../../@babel/runtime/helpers/slicedToArray"),t=require("../../../../../@babel/runtime/helpers/asyncToGenerator");function n(e){return e&&e.__esModule?e:{default:e}}var a=new(n(require("./Controller")).default);exports.navigate=function(){var n=t(e.default.mark((function t(n,u){var o,i,s,l;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return o=u?Promise.resolve(u):a.gw.getOrderItem(n),e.next=3,Promise.all([o,a.getOrdersConf()]);case 3:return i=e.sent,s=r(i,1),l=s[0],e.next=8,a.entity.openOrderDetailPage(l);case 8:case"end":return e.stop()}}),t)})));return function(e,r){return n.apply(this,arguments)}}();
},{isPage:false,isComponent:false,currentFile:'modules/me/pages/orders/logic/nav.js'});$gwx8_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
Z([3,'onTouchStart'])
Z([3,'onTouchEnd'])
Z([3,'onScroll'])
Z([3,'horizontal'])
Z([[7],[3,'disabled']])
Z([a,[3,'width: '],[[2,'+'],[[7],[3,'visibleWidth']],[[7],[3,'hiddenWidth']]],[3,'rpx; height: '],[[7],[3,'height']],[3,'rpx']])
Z([[7],[3,'xOffset']])
Z([a,[3,'content-wrapper '],[[2,'&&'],[[7],[3,'open']],[1,'open']]])
Z([3,'visible-content-wrapper'])
Z([[7],[3,'open']])
Z([3,'visible-content'])
Z([3,'hidden-content'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_0=true;
var x=['./modules/me/components/side-slip/side-slip.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_0_1()
var o6=_mz(z,'movable-view',['animation',-1,'inertia',-1,'outOfBounds',-1,'bind:htouchmove',0,'bind:touchend',1,'bindchange',1,'direction',2,'disabled',3,'style',4,'x',5],[],e,s,gg)
var f7=_n('view')
_rz(z,f7,'class',7,e,s,gg)
var c8=_n('view')
_rz(z,c8,'class',8,e,s,gg)
var h9=_v()
_(c8,h9)
if(_oz(z,9,e,s,gg)){h9.wxVkey=1
}
var o0=_n('slot')
_rz(z,o0,'name',10,e,s,gg)
_(c8,o0)
h9.wxXCkey=1
_(f7,c8)
var cAB=_n('slot')
_rz(z,cAB,'name',11,e,s,gg)
_(f7,cAB)
_(o6,f7)
_(r,o6)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/components/side-slip/side-slip.wxml'] = [$gwx8_XC_0, './modules/me/components/side-slip/side-slip.wxml'];else __wxAppCode__['modules/me/components/side-slip/side-slip.wxml'] = $gwx8_XC_0( './modules/me/components/side-slip/side-slip.wxml' );
	;__wxRoute = "modules/me/components/side-slip/side-slip";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/components/side-slip/side-slip.js";define("modules/me/components/side-slip/side-slip.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=(t=require("../../../../@babel/runtime/regenerator"))&&t.__esModule?t:{default:t},n=require("../../../../@babel/runtime/helpers/asyncToGenerator");var i=0;Component({options:{multipleSlots:!0},properties:{visibleWidth:Number,hiddenWidth:Number,height:Number,disabled:Boolean},data:{xOffset:0},attached:function(){this.reset()},methods:{onScroll:function(t){"touch"===t.detail.source&&(this.scrollEvt=t)},onTouchStart:function(){var t=this;return n(e.default.mark((function n(){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,new Promise((function(e){return t.setData({open:!0},e)}));case 2:t.triggerEvent("slipstart",{});case 3:case"end":return e.stop()}}),n)})))()},onTouchEnd:function(){var t=this.scrollEvt,e=this.data.hiddenWidth;if(t){var n=t.detail,i=(void 0===n?{}:n).x*this.getRatio()<3*e/5,r=i?0:e;this.updateXOffeset("".concat(r,"rpx")),i&&this.triggerEvent("slipopen",{}),this.scrollEvt=null}},updateXOffeset:function(t){var e=this;this.setData({xOffset:t},(function(){var n=parseFloat(t);/rpx$/.test(t)||(n*=2);var i=e.data.hiddenWidth,r=n*e.getRatio()<3*i/5;setTimeout((function(){return e.setData({open:r})}),500)}))},reset:function(){this.updateXOffeset("".concat(this.data.hiddenWidth,"rpx"))},getRatio:function(){return i>0||(i=750/wx.getSystemInfoSync().windowWidth)>0?i:2}},tmsAutoReport:!0,tmsReportEvents:[{name:"onScroll",type:"bind:change"},{name:"onTouchStart",type:"bind:htouchmove"},{name:"onTouchEnd",type:"bind:touchend"},{name:"reset",type:"catch:tap"}],tmsComponentName:"side-slip"});
},{isPage:false,isComponent:true,currentFile:'modules/me/components/side-slip/side-slip.js'});require("modules/me/components/side-slip/side-slip.js");$gwx8_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_1 || [];
function gz$gwx8_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([3,'follow'])
Z([[7],[3,'visible']])
Z([[7],[3,'showGuid']])
Z([3,'onSubscribeResult'])
Z([3,'tmsgo-subscribe'])
Z([[7],[3,'sceneId']])
Z([3,'position: absolute;'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_1=true;
var x=['./modules/me/components/subscribe/subscribe.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_1_1()
var lCB=_n('view')
_rz(z,lCB,'class',0,e,s,gg)
var eFB=_mz(z,'tms-follow',['customUI',-1,'id',1],[],e,s,gg)
_(lCB,eFB)
var aDB=_v()
_(lCB,aDB)
if(_oz(z,2,e,s,gg)){aDB.wxVkey=1
}
var tEB=_v()
_(lCB,tEB)
if(_oz(z,3,e,s,gg)){tEB.wxVkey=1
}
var bGB=_mz(z,'tms-subscribe',['bind:onSubscribeResult',4,'id',1,'sceneId',2,'style',3],[],e,s,gg)
_(lCB,bGB)
aDB.wxXCkey=1
tEB.wxXCkey=1
_(r,lCB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/components/subscribe/subscribe.wxml'] = [$gwx8_XC_1, './modules/me/components/subscribe/subscribe.wxml'];else __wxAppCode__['modules/me/components/subscribe/subscribe.wxml'] = $gwx8_XC_1( './modules/me/components/subscribe/subscribe.wxml' );
	;__wxRoute = "modules/me/components/subscribe/subscribe";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/components/subscribe/subscribe.js";define("modules/me/components/subscribe/subscribe.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Objectvalues");var e=i(require("../../../../@babel/runtime/regenerator")),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../../@babel/runtime/helpers/slicedToArray"),r=i(require("../../common/PlatformUtils"));function i(e){return e&&e.__esModule?e:{default:e}}var o=getApp({allowDefault:!0}).tms;Component({properties:{category:{type:String,value:""},followTip:{type:String,value:"关注公众号订阅提醒"},subscribeTip:{type:String,value:"订阅提醒"}},data:{tip:"",btnText:"",btnAction:"",visible:!1,followed:!1,subscribed:!1,sceneId:"",showGuid:!1},doing:!1,tappedBtnAction:"",refreshProm:null,lifetimes:{attached:function(){this.refresh(),this.fetchSceneId()}},pageLifetimes:{show:function(){if("follow"===this.tappedBtnAction)return this.tappedBtnAction="";this.refresh()}},methods:{request:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"post";return o.createRequest()[n](e,t).then((function(e){var t=e.errCode,n=e.resData;return 0===t?n:Promise.reject(e)}))},report2:function(e){for(var t,n=arguments.length,r=new Array(n>1?n-1:0),i=1;i<n;i++)r[i-1]=arguments[i];return(t=o.getReporter()).report2.apply(t,[e].concat(r))},meetGuideCondition:function(){if("boolean"==typeof this.meetGuideConditionCache)return this.meetGuideConditionCache;var e=wx.getStorageSync("ModuleMeSubscribeUIClosedTime");if(!e)return this.meetGuideConditionCache=!0;var t=o.formatDateTime(e,"yyyyMMdd"),n=o.formatDateTime(new Date,"yyyyMMdd");return this.meetGuideConditionCache=t!==n},getFollowComp:function(){return this.followComp||(this.followComp=this.selectComponent("#follow")),this.followComp},fetchSubscribeStatus:function(){var e=this,t=this.data.category;if("couponExpire"===t)return this.request("user/coupon/remind/info",{},"get").then((function(t){var n=t||{},r=n.reminderStatus,i=n.remindSubStatus;return 1===(e.data.sceneId?i:r)}));var n=this.getNoticeSceneId(t);return n?this.request("user/notice/status",{sceneList:[n]},"post").then((function(e){var t=e.subscribeStatus;return 1===(null==t?void 0:t[n])})):Promise.reject("Unsupported category ".concat(this.data.category))},getNoticeSceneId:function(e){return{orderReport:1}[e]},refresh:function(){var e=this;if(this.meetGuideCondition()){var t=this.getFollowComp();if(t){if(this.refreshProm)return this.refreshProm;var r=t.fetchFollowStatus().catch((function(){return{}})).then((function(e){return e.followStatus})),i=this.fetchSubscribeStatus().catch((function(){return!1}));return this.refreshProm=Promise.all([r,i]).then((function(t){var r=n(t,2),i=r[0],o=r[1];e.update(!!i,!!o),e.refreshProm=null}))}}},update:function(e,t){var n,r,i,o=this.data,s=o.followTip,u=o.subscribeTip,a=!0;if(e)if(t)a=!1;else{var c={tip:u,btnText:"订阅",btnAction:"subscribe"};n=c.tip,r=c.btnText,i=c.btnAction}else{var l={tip:s,btnText:"去关注",btnAction:"follow"};n=l.tip,r=l.btnText,i=l.btnAction}a&&this.report2("show_subscribe_guide",r,i),this.setData({followed:e,subscribed:t,visible:a,tip:n,btnText:r,btnAction:i})},onTapBtn:function(e){var t=this;if(!this.doing){this.doing=!0;var n,r=e.currentTarget.dataset.action;this.tappedBtnAction=r,"follow"===r?n=this.follow():"subscribe"===r&&(n=this.subscribe()),Promise.resolve(n).catch((function(){return null})).then((function(){return t.doing=!1}))}},follow:function(){var e=this;return this.getFollowComp().followOA().then((function(t){if(t.followStatus)return e.fetchSubscribeStatus().catch((function(){return!1})).then((function(t){wx.showToast({title:t?"已订阅":"已关注"}),e.update(!0,t||e.data.subscribed)}))})).catch((function(){return wx.showToast({title:"关注失败",icon:"none"})}))},subscribe:function(){var e,t=this,n=this.data.category;if("couponExpire"===n)e=this.subscribeByTMSGO();else{var i=this.getNoticeSceneId(n);if(i)e=(r.default.isMycar()?o.getMycarPubOpenId():o.getSinanPubOpenId()).then((function(e){return t.request("user/notice/open",{sceneId:i,oaOpenId:e},"post")}));else e=Promise.reject("Unsupported category ".concat(this.data.category))}return e.then((function(){wx.showToast({title:"已订阅"}),t.update(t.data.followed,!0)})).catch((function(){return wx.showToast({title:"订阅失败",icon:"none"})}))},fetchSceneId:function(){var n=this;return t(e.default.mark((function t(){var r,i;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,o.getConfig("/sinan/subscribe/sceneIdMap");case 2:r=e.sent,i=null==r?void 0:r.couponExpire,n.setData({sceneId:i});case 5:case"end":return e.stop()}}),t)})))()},subscribeByTMSGO:function(){var e=this;if(!this.data.sceneId)return this.request("user/coupon/remind/open",{},"get");this.setData({showGuid:!0});var t=this.selectComponent("#tmsgo-subscribe");return new Promise((function(n,r){e.subscribeCallback={resolve:n,reject:r},t.handleSubscribe().catch(r)}))},onSubscribeResult:function(e){this.setData({showGuid:!1});var t=this.subscribeCallback||{},n=t.resolve,r=t.reject,i=e.detail;Object.values(i).includes("accept")?n():r()},onTapClose:function(){this.setData({visible:!1}),wx.setStorage({key:"ModuleMeSubscribeUIClosedTime",data:Date.now()})}},tmsAutoReport:!0,tmsReportEvents:[{name:"onTapBtn",type:"bind:tap"},{name:"onTapClose",type:"bind:tap"},{name:"onSubscribeResult",type:"bind:onSubscribeResult"}],tmsComponentName:"subscribe"});
},{isPage:false,isComponent:true,currentFile:'modules/me/components/subscribe/subscribe.js'});require("modules/me/components/subscribe/subscribe.js");$gwx8_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_2 || [];
function gz$gwx8_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'customUI']]])
Z([[7],[3,'showUserInfoModal']])
Z([3,'getUserInfo'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_2=true;
var x=['./modules/me/copy-tms-ui/auth-userinfo/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_2_1()
var xIB=_v()
_(r,xIB)
if(_oz(z,0,e,s,gg)){xIB.wxVkey=1
var oJB=_v()
_(xIB,oJB)
if(_oz(z,1,e,s,gg)){oJB.wxVkey=1
}
oJB.wxXCkey=1
}
else{xIB.wxVkey=2
var fKB=_n('slot')
_rz(z,fKB,'bindtap',2,e,s,gg)
_(xIB,fKB)
}
xIB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/copy-tms-ui/auth-userinfo/index.wxml'] = [$gwx8_XC_2, './modules/me/copy-tms-ui/auth-userinfo/index.wxml'];else __wxAppCode__['modules/me/copy-tms-ui/auth-userinfo/index.wxml'] = $gwx8_XC_2( './modules/me/copy-tms-ui/auth-userinfo/index.wxml' );
	;__wxRoute = "modules/me/copy-tms-ui/auth-userinfo/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/copy-tms-ui/auth-userinfo/index.js";define("modules/me/copy-tms-ui/auth-userinfo/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e={nickName:"微信用户",avatarUrl:"https://thirdwx.qlogo.cn/mmopen/vi_32/POgEwh4mIHO4nibH0KlMECNjjGxQUq24ZEaGT4poC6icRiccVGKSyXwibcPq4BWmiaIGuG1icwxaQX6grC9VemZoJ8rg/132",gender:0,country:"",province:"",city:"",language:""};Component({properties:{showUserInfoModal:{type:Boolean,value:!1},customUI:{type:Boolean,value:!1},useDesc:{type:String,value:""}},data:{authIntroImg:"https://static.img.tai.qq.com/mp/components/auth-userinfo/auth-intro.png",hasGetUserProfile:!!wx.getUserProfile},lifetimes:{attached:function(){var e,t;"wx65cc950f42e8fff1"!==(null===(e=wx.getAccountInfoSync())||void 0===e||null===(t=e.miniProgram)||void 0===t?void 0:t.appId)&&this.setData({authIntroImg:"https://static.img.tai.qq.com/mp/components/auth-userinfo/auth-intro-mycar.png"})}},methods:{getUserInfo:function(){var t=this;if(!this.gettingUserInfo){this.gettingUserInfo=!0;var n=function(n){t.triggerEvent("auth-changed",{cancel:!1,userInfo:n.userInfo||e}),t.triggerEvent("getUserInfo",{success:!0,userInfo:n.userInfo||e,error:null})},r=function(n){t.triggerEvent("auth-changed",{cancel:!0,userInfo:e,error:n}),t.triggerEvent("getUserInfo",{success:!1,userInfo:e,error:n})},o=function(){return t.gettingUserInfo=!1};wx.getUserProfile?wx.getUserProfile({success:n,fail:r,complete:o,desc:this.data.useDesc||"提供更好的出行服务"}):wx.getUserInfo({success:n,fail:r,complete:o})}}}});
},{isPage:false,isComponent:true,currentFile:'modules/me/copy-tms-ui/auth-userinfo/index.js'});require("modules/me/copy-tms-ui/auth-userinfo/index.js");$gwx8_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_3 || [];
function gz$gwx8_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wrap'])
Z([[6],[[7],[3,'style']],[3,'wrap']])
Z([[7],[3,'tipShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_3=true;
var x=['./modules/me/copy-tms-ui/choose-address/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_3_1()
var hMB=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oNB=_v()
_(hMB,oNB)
if(_oz(z,2,e,s,gg)){oNB.wxVkey=1
}
var cOB=_n('slot')
_(hMB,cOB)
oNB.wxXCkey=1
_(r,hMB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/copy-tms-ui/choose-address/index.wxml'] = [$gwx8_XC_3, './modules/me/copy-tms-ui/choose-address/index.wxml'];else __wxAppCode__['modules/me/copy-tms-ui/choose-address/index.wxml'] = $gwx8_XC_3( './modules/me/copy-tms-ui/choose-address/index.wxml' );
	;__wxRoute = "modules/me/copy-tms-ui/choose-address/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/copy-tms-ui/choose-address/index.js";define("modules/me/copy-tms-ui/choose-address/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes");var e,t=require("../../../../@babel/runtime/helpers/objectSpread2"),a=(e=require("../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},n=require("../../../../@babel/runtime/helpers/slicedToArray"),i=require("../../../../@babel/runtime/helpers/asyncToGenerator");var o=getApp({allowDefault:!0}).tms,r=o.createRequest,s=o.getLogManager,d=r(),c={getLogManager:s};Component({properties:{spId:{type:String,value:""},businessId:{type:String,value:""},customStyle:{type:Object,observer:function(){this.updateCustomStyle()}},buttonText:{type:String,value:"保存"}},data:{name:"",phone:"",address:"",region:[],adCode:"",nation:"",ifCanSave:!1,tipShow:!1,style:{wrap:"",btnWechat:"",tipWechat:"",infoWrap:"",btnSave:""}},logger:null,attached:function(){var e=this;return i(a.default.mark((function t(){var i,o,r,s,c,u,h,l,p;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.updateCustomStyle(),t.next=3,d.get("user/delivery/get",{});case 3:if(0===(i=t.sent).errCode&&i.resData.info&&0!==i.resData.info.length){t.next=6;break}return t.abrupt("return");case 6:o=n(i.resData.info,1),r=o[0],s=r.name,c=r.deliveryAddress,u=r.mobilePhone,h=[r.province,r.city,r.district],e.data.adCode=r.adcode,e.setData({name:s,phone:u,region:h,address:c}),e.setData({ifCanSave:e.validate()}),l=wx.getSystemInfoSync(),p=-1!==l.model.search("iPhone"),e.setData({iPhoneStyle:p?"iPhoneStyle":""});case 17:case"end":return t.stop()}}),t)})))()},ready:function(){},methods:{updateCustomStyle:function(){var e=this.data.customStyle||{},a=e.wrap,n=void 0===a?"":a,i=e.btnWechat,o=void 0===i?"":i,r=e.tipWechat,s=void 0===r?"":r,d=e.infoWrap,c=void 0===d?"":d,u=e.btnSave,h=void 0===u?"":u;this.setData({style:t(t({},this.data.style),{},{wrap:n,btnWechat:o,tipWechat:s,infoWrap:c,btnSave:h})})},wechatAddressTap:function(){var e=this;this.getUserAuth("scope.address").then((function(){return e.chooseWXAddr()})).catch((function(e){e.isFirstAuth||e.cancel||wx.showToast({title:"未授权获取微信地址薄",icon:"none"})}))},chooseWXAddr:function(){var e=this;wx.chooseAddress({success:function(t){var a=[];a[0]=t.provinceName,a[1]=t.cityName,a[2]=t.countyName,e.setData({name:t.userName,phone:t.telNumber}),e.regionValidate(a)?(e.data.region=a,e.data.address=t.detailInfo,e.setData({ifCanSave:e.validate()}),e.getAdCodeByRegion()):wx.showToast({title:"地区暂不支持",icon:"none"})}})},locationTap:function(){var e=this;this.getUserAuth("scope.userLocation").then((function(){return e.chooseWXLocation()})).catch((function(e){e.isFirstAuth||e.cancel||wx.showToast({title:"未授权获取地理位置",icon:"none"})}))},chooseWXLocation:function(){var e=this;wx.chooseLocation({success:function(t){var a=t.latitude,n=t.longitude;d.post("basic/lbs/decode",{lat:a,lng:n}).then((function(t){if(0!==t.errCode||"156"!==t.resData.result.ad_info.nation_code)return wx.showToast({title:"地区暂不支持",icon:"none"}),void e.log("逆地址解析失败 ".concat(t.errCode," ").concat(t.errMsg));var a=t.resData.result.ad_info,n=t.resData.result.formatted_addresses.recommend,i=t.resData.result.address;e.data.adCode=a.adcode,e.data.nation=a.nation;var o=[];o[0]=a.province,o[1]=a.city,o[2]=a.district,e.regionValidate(o)?(e.data.region=o,e.data.address="".concat(i).concat(n),e.setData({ifCanSave:e.validate()}),e.getAdCodeByRegion()):wx.showToast({title:"地区暂不支持",icon:"none"})}))}})},getUserAuth:function(e){var t=this;return this.everDidAuth(e).catch((function(){return t.auth(e).then((function(){return{allow:!0}})).catch((function(e){var t=Object.assign({},e);return t.isFirstAuth=!0,Promise.reject(t)}))})).then((function(a){if(!a.allow)return t.attempToAuthInSetting(e)}))},everDidAuth:function(e){return new Promise((function(t,a){wx.getSetting({success:function(n){void 0===n.authSetting[e]?a(new Error("never call wx.auth({ scope: ".concat(e," })"))):t({allow:n.authSetting[e]})},fail:a})}))},auth:function(e){return new Promise((function(t,a){wx.authorize({scope:e,success:t,fail:a})}))},attempToAuthInSetting:function(e){var t=this;return new Promise((function(a,n){var i="scope.address"===e?"微信地址薄":"地理位置";wx.showModal({title:"",content:"您未授权获取".concat(i,"，请完成授权，谢谢！"),cancelText:"不了",confirmText:"去授权",confirmColor:"#4875fd",success:function(i){var o=new Error;if(!i.confirm)return o.cancel=!0,void n(o);t.goAuthInSetting(e).then(a).catch((function(){return n(o)}))}})}))},goAuthInSetting:function(e){return new Promise((function(t,a){wx.openSetting({success:function(n){var i=n.authSetting;(i?i[e]:null)?t():a(new Error(n))}})}))},bindRegionChange:function(e){var t=e.detail.value;this.regionValidate(t)?(this.data.region=t,this.setData({ifCanSave:this.validate()}),this.getAdCodeByRegion()):wx.showToast({title:"地区暂不支持",icon:"none"})},nameKeyInput:function(e){this.data.name=e.detail.value,this.setData({ifCanSave:this.validate()})},phoneKeyInput:function(e){this.data.phone=e.detail.value,this.setData({ifCanSave:this.validate()})},addressKeyInput:function(e){this.data.address=e.detail.value,this.setData({ifCanSave:this.validate()})},validate:function(){return""!==this.data.name&&""!==this.data.phone&&""!==this.data.address&&""!==this.data.adCode&&!!this.regionValidate(this.data.region)},regionValidate:function(e){if(0===e.length)return!0;var t=n(e,1)[0];return!["台湾省","香港特别行政区","澳门特别行政区"].includes(t)},getAdCodeByRegion:function(){var e=this;this.setData({ifCanSave:!1}),this.setData({tipShow:!1}),d.post("basic/lbs/encode",{address:this.data.region.join("")}).then((function(t){if(0===t.errCode){var a=t.resData.adInfo;e.data.adCode=a.adcode,e.setData({region:e.data.region,address:e.data.address}),e.setData({ifCanSave:e.validate()})}else e.setData({tipShow:!0})})).catch((function(t){e.log("解析AdCode失败 ".concat(t)),e.setData({tipShow:!0}),e.setData({ifCanSave:e.validate()})}))},log:function(){var e;if(!this.logger){var t=null==c?void 0:c.getLogManager;t&&(this.logger=t())}for(var a=arguments.length,n=new Array(a),i=0;i<a;i++)n[i]=arguments[i];null===(e=this.logger)||void 0===e||e.info.apply(e,n)},saveTap:function(){var e=this;return i(a.default.mark((function t(){return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(/^1\d{10}$/.test(e.data.phone)){t.next=3;break}return wx.showToast({title:"请输入正确号码",icon:"none"}),t.abrupt("return");case 3:d.post("user/delivery/set",{businessId:e.data.businessId,spId:e.data.spId,mobilePhone:e.data.phone,name:encodeURIComponent(e.data.name),country:e.data.nation,province:e.data.region[0],city:e.data.region[1],district:e.data.region[2],deliveryAddress:encodeURIComponent(e.data.address),adcode:e.data.adCode}).then((function(){e.triggerEvent("addrchange",{adCode:e.data.adCode,name:e.data.name,phone:e.data.phone,region:e.data.region,address:e.data.address})}));case 4:case"end":return t.stop()}}),t)})))()},tipTap:function(){this.setData({tipShow:!1})}},tmsAutoReport:!0,tmsReportEvents:[{name:"tipTap",type:"bind:tap"},{name:"wechatAddressTap",type:"bind:tap"},{name:"nameKeyInput",type:"bind:input"},{name:"phoneKeyInput",type:"bind:input"},{name:"bindRegionChange",type:"bind:change"},{name:"locationTap",type:"bind:tap"},{name:"addressKeyInput",type:"bind:input"}],tmsComponentName:"choose-address"});
},{isPage:false,isComponent:true,currentFile:'modules/me/copy-tms-ui/choose-address/index.js'});require("modules/me/copy-tms-ui/choose-address/index.js");$gwx8_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_4 || [];
function gz$gwx8_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([3,'poi'])
Z([[7],[3,'historyQueries']])
Z([3,'index'])
Z([3,'onClickHistoryQuery'])
Z(z[1])
Z([[6],[[7],[3,'poi']],[3,'addr']])
Z([[6],[[7],[3,'poi']],[3,'id']])
Z([[6],[[7],[3,'poi']],[3,'latitude']])
Z([[6],[[7],[3,'poi']],[3,'longitude']])
Z([[6],[[7],[3,'poi']],[3,'name']])
Z([[6],[[7],[3,'poi']],[3,'poiType']])
Z(z[11])
Z(z[1])
Z([[7],[3,'candidates']])
Z(z[3])
Z([3,'onClickPoi'])
Z(z[1])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[11])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_4=true;
var x=['./modules/me/copy-tms-ui/choose-poi/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_4_1()
var lQB=_n('view')
_rz(z,lQB,'class',0,e,s,gg)
var aRB=_v()
_(lQB,aRB)
var tSB=function(bUB,eTB,oVB,gg){
var oXB=_mz(z,'view',['bindtap',4,'class',1,'data-addr',2,'data-id',3,'data-latitude',4,'data-longitude',5,'data-name',6,'data-poi-type',7],[],bUB,eTB,gg)
var fYB=_v()
_(oXB,fYB)
if(_oz(z,12,bUB,eTB,gg)){fYB.wxVkey=1
}
fYB.wxXCkey=1
_(oVB,oXB)
return oVB
}
aRB.wxXCkey=2
_2z(z,2,tSB,e,s,gg,aRB,'poi','index','index')
var cZB=_v()
_(lQB,cZB)
var h1B=function(c3B,o2B,o4B,gg){
var a6B=_mz(z,'view',['bindtap',16,'class',1,'data-addr',2,'data-id',3,'data-latitude',4,'data-longitude',5,'data-name',6,'data-poi-type',7],[],c3B,o2B,gg)
var t7B=_v()
_(a6B,t7B)
if(_oz(z,24,c3B,o2B,gg)){t7B.wxVkey=1
}
t7B.wxXCkey=1
_(o4B,a6B)
return o4B
}
cZB.wxXCkey=2
_2z(z,14,h1B,e,s,gg,cZB,'poi','index','index')
_(r,lQB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/copy-tms-ui/choose-poi/index.wxml'] = [$gwx8_XC_4, './modules/me/copy-tms-ui/choose-poi/index.wxml'];else __wxAppCode__['modules/me/copy-tms-ui/choose-poi/index.wxml'] = $gwx8_XC_4( './modules/me/copy-tms-ui/choose-poi/index.wxml' );
	;__wxRoute = "modules/me/copy-tms-ui/choose-poi/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/copy-tms-ui/choose-poi/index.js";define("modules/me/copy-tms-ui/choose-poi/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/typeof"),e=getApp().tms,i=null,r=e.createRequest;Component({properties:{city:{type:String,value:"深圳市",observer:function(t,e){t!==e&&this.updateCity(t)}}},data:{uiCity:"",inputing:!1,queryKey:"",candidates:[],historyQueries:[],autoFocus:!0},lastQueryKey:"",lastQueryProm:null,requester:null,attached:function(){this.requester=r(),this.updateCity(this.data.city);var t=this.getHistoryQueries();this.setData({historyQueries:t})},methods:{selectCity:function(){var t=this;wx.navigateTo({url:"/modules/me/pages/citylist/citylist?from=queryPoi",events:{onCitySelected:function(e){e.cityName&&e.cityName!==t.data.city&&t.setData({city:e.cityName})}}})},updateCity:function(t){var e=String(t).replace(/市|地区|特别行政区/g,"");e.length>3&&(e="".concat(e.substring(0,3),"..."));this.lastQueryKey="",this.lastQueryProm=null,this.setData({uiCity:e,queryKey:"",candidates:[]})},getHistoryQueries:function(){return i||(i=(wx.getStorageSync("StorageKeyHistoryPoiQueries")||[]).filter((function(e){return"object"===t(e)}))),i},updateQueryHistory:function(t){var e=t||{},r=e.id,a=e.name,n=e.addr,s=e.poiType,u=e.longitude,o=e.latitude;if(r){var y=this.getHistoryQueries().filter((function(t){return t.id!==r}));y.unshift({id:r,name:a,addr:n,poiType:s,longitude:u,latitude:o}),y.splice(10),i=y,this.setData({historyQueries:i}),wx.setStorage({key:"StorageKeyHistoryPoiQueries",data:i})}},onClearQueryHistory:function(){i=[],this.setData({historyQueries:i}),wx.setStorage({key:"StorageKeyHistoryPoiQueries",data:i})},onFocus:function(){this.setData({inputing:!0})},onBlur:function(t){if(this.setData({inputing:!1}),!this.clickedHistoryQuery){var e=(t.detail.value||"").trim();e?this.queryPoi(e):this.onClearInput()}},onClickHistoryQuery:function(t){var e=t.currentTarget.dataset,i=e.id,r=e.name,a=e.addr,n=e.longitude,s=e.latitude,u=e.poiType;this.triggerSelectPoiEvt(r,a,n,s),this.updateQueryHistory({id:i,name:r,addr:a,longitude:n,latitude:s,poiType:u}),this.clickedHistoryQuery=!1},onInput:function(t){var e=this;this.setData({queryKey:t.detail.value||""}),this.queryTimeout&&clearTimeout(this.queryTimeout),wx.showNavigationBarLoading();var i=t.detail.value.replace(/\s/g,"");this.setData({queryKey:i,refreshing:!0}),this.queryTimeout=setTimeout((function(){return e.queryPoi(i)}),100)},onClearInput:function(){this.setData({queryKey:"",candidates:[],autoFocus:!0})},onCancel:function(){this.triggerEvent("cancel",{},{})},onClickPoi:function(t){var e=t.currentTarget.dataset,i=e.latitude,r=e.longitude,a=e.id,n=e.name,s=e.addr,u=e.poiType;this.updateQueryHistory({latitude:i,longitude:r,id:a,name:n,addr:s,poiType:u}),this.triggerSelectPoiEvt(n,s,r,i)},triggerSelectPoiEvt:function(t,e,i,r){this.triggerEvent("choosepoi",{poi:{name:t,address:e,latitude:r,longitude:i}},{})},queryPoi:function(t){var e=this;if(t&&t===this.lastQueryKey)return this.lastQueryProm;this.lastQueryKey=t;var i=t?this.requester.get("basic/lbs/sug",{keyword:t,city:this.data.city}).then((function(t){var e;return(null==t||null===(e=t.resData)||void 0===e?void 0:e.list)||[]})).catch((function(){return[]})):Promise.resolve([]);return this.lastQueryProm=i.then((function(i){t===e.lastQueryKey&&(e.updatePoiCandidates(i),wx.hideNavigationBarLoading())})),this.lastQueryProm},updatePoiCandidates:function(t){var e=this.lastQueryKey,i=Array.isArray(t)?t.map((function(t){var i,r=t||{},a=r.strUid,n=void 0===a?"":a,s=r.strName,u=void 0===s?"":s,o=r.strClass,y=void 0===o?"":o,d=r.strAddr,l=void 0===d?"":d,h=r.latitude,c=void 0===h?0:h,g=r.longitude,p=void 0===g?0:g,m=u.indexOf(e);return-1!==m?0===m?i=[{str:e,highlight:!0},{str:u.substr(e.length),highlight:!1}]:(i=[{str:u.substring(0,m),highlight:!1},{str:e,highlight:!0}],m+e.length<u.length&&i.push({str:u.substring(m+e.length),highlight:!1})):i=[{str:u,highlight:!1}],{names:i,id:n,name:u,poiType:y,addr:l,latitude:c,longitude:p}})):[];this.setData({candidates:i})}},tmsAutoReport:!0,tmsReportEvents:[{name:"selectCity",type:"bind:tap"},{name:"onFocus",type:"bind:focus"},{name:"onBlur",type:"bind:blur"},{name:"onInput",type:"bind:input"},{name:"onClearInput",type:"bind:tap"},{name:"onCancel",type:"bind:tap"},{name:"onClickHistoryQuery",type:"bind:tap"},{name:"onClearQueryHistory",type:"bind:tap"},{name:"onClickPoi",type:"bind:tap"}],tmsComponentName:"choose-poi"});
},{isPage:false,isComponent:true,currentFile:'modules/me/copy-tms-ui/choose-poi/index.js'});require("modules/me/copy-tms-ui/choose-poi/index.js");$gwx8_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_5 || [];
function gz$gwx8_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([[2,'!'],[[7],[3,'customUI']]])
Z([1,false])
Z([1,true])
Z([3,'onTapFollow'])
Z([3,'follow'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_5=true;
var x=['./modules/me/copy-tms-ui/follow/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_5_1()
var b9B=_v()
_(r,b9B)
if(_oz(z,0,e,s,gg)){b9B.wxVkey=1
var o0B=_v()
_(b9B,o0B)
if(_oz(z,1,e,s,gg)){o0B.wxVkey=1
var xAC=_mz(z,'tms-overlay',['hideOnTap',2,'show',1],[],e,s,gg)
_(o0B,xAC)
}
else{o0B.wxVkey=2
var oBC=_mz(z,'slot',['bindtap',4,'name',1],[],e,s,gg)
_(o0B,oBC)
}
o0B.wxXCkey=1
o0B.wxXCkey=3
}
b9B.wxXCkey=1
b9B.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/copy-tms-ui/follow/index.wxml'] = [$gwx8_XC_5, './modules/me/copy-tms-ui/follow/index.wxml'];else __wxAppCode__['modules/me/copy-tms-ui/follow/index.wxml'] = $gwx8_XC_5( './modules/me/copy-tms-ui/follow/index.wxml' );
	;__wxRoute = "modules/me/copy-tms-ui/follow/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/copy-tms-ui/follow/index.js";define("modules/me/copy-tms-ui/follow/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,o,e=getApp().tms,l=e.createRequest();Component({options:{multipleSlots:!0},properties:{show:Boolean,customUI:Boolean,publicSrc:String,useScene:String,logo:{type:String,value:"https://static.img.tai.qq.com/mp/components/follow/logo-default.png"},title:{type:String,value:"关注微信公众号"},desc:{type:String,value:"公众号搜索\n“腾讯出行服务”\n关注后就可以随时接收限行消息"},btnText:{type:String,value:"去关注公众号"}},followOAProm:null,followOAResolve:null,followOAReject:null,methods:{fetchFollowStatus:function(){var e,n=!(arguments.length>0&&void 0!==arguments[0])||arguments[0];null!==(e=t)&&void 0!==e||(t=Date.now());var r=Date.now();return n&&o&&r-t<=1e3?o:(t=r,o=l.get("user/official/followstatus",{oaName:"sinan"}).then((function(t){var o;return{followStatus:!(null===(o=t.resData)||void 0===o||!o.followStatus)}})))},followOA:function(t){var o=this;if(this.followOAProm)return this.followOAProm;var e=new Promise((function(t,e){o.followOAResolve=t,o.followOAReject=e}));return this.followOAProm=e,e.catch((function(){return null})).then((function(){return o.followOAProm=null})),t?this.openPuclicPage(t):this.data.publicSrc?this.openPuclicPage(this.data.publicSrc):this.fetchConfPublicPage().then((function(t){return t?(o.setData({publicSrc:t}),o.openPuclicPage(t)):Promise.reject("No public article link")})).catch((function(t){if("function"!=typeof o.followOAReject)return Promise.reject(t);o.followOAReject(t)})),e},openPuclicPage:function(t){var o=t||"https://mp.weixin.qq.com/s/1IMIXrZPzBbJgIqH15Fr-w",e="".concat("/launch/launch?target=webShare","&url=").concat(encodeURIComponent(o));wx.navigateTo({url:e})},fetchConfPublicPage:function(){var t=getCurrentPages();if(!t.length)return Promise.reject("No page found");var o=t[t.length-1];return e.getConfig("/${client}/components/follow",{page:o.route,useScene:this.data.useScene}).then((function(t){return t.publicSrc}))},close:function(){this.setData({show:!1}),this.triggerEvent("close",{})},onTapFollow:function(){var t=this;this.followOA().then((function(o){var e=o.followStatus;return t.triggerEvent("follow",{followStatus:e})})).catch((function(o){return t.triggerEvent("error",{error:o})}))}},lifetimes:{detached:function(){this.followOAResolve=null,this.followOAReject=null}},pageLifetimes:{show:function(){var t=this;"function"==typeof this.followOAResolve&&this.fetchFollowStatus(!1).then((function(o){var e=o.followStatus;t.followOAResolve({followStatus:e}),t.followOAResolve=null,t.followOAReject=null})).catch((function(o){var e=t.followOAReject||Promise.reject;return t.followOAResolve=null,t.followOAReject=null,e(o)}))}},tmsAutoReport:!0,tmsReportEvents:[{name:"onTapFollow",type:"bind:tap"},{name:"close",type:"bind:tap"}],tmsComponentName:"follow"});
},{isPage:false,isComponent:true,currentFile:'modules/me/copy-tms-ui/follow/index.js'});require("modules/me/copy-tms-ui/follow/index.js");$gwx8_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_6 || [];
function gz$gwx8_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'eventWxs']],[3,'onTouchMove']])
Z([3,'onClickOverlay'])
Z([[6],[[7],[3,'eventWxs']],[3,'onLockScrollChange']])
Z([a,[3,'ui-mask container-class '],[[12],[[6],[[7],[3,'wxs']],[3,'buildContainerClass']],[[5],[[5],[[5],[[5],[[5],[[7],[3,'show']]],[[7],[3,'effect']]],[[7],[3,'horizontalCenter']]],[[7],[3,'center']]],[[7],[3,'blur']]]]])
Z([[7],[3,'lockScroll']])
Z([a,[[12],[[6],[[7],[3,'wxs']],[3,'buildContainerStyle']],[[5],[[5],[[7],[3,'zIndex']]],[[7],[3,'duration']]]],[3,';']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_6=true;
var x=['./modules/me/copy-tms-ui/overlay/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_6_1()
var cDC=_mz(z,'view',['bind:touchmove',0,'bindtap',1,'change:lockScroll',1,'class',2,'lockScroll',3,'style',4],[],e,s,gg)
var hEC=_n('slot')
_(cDC,hEC)
_(r,cDC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/copy-tms-ui/overlay/index.wxml'] = [$gwx8_XC_6, './modules/me/copy-tms-ui/overlay/index.wxml'];else __wxAppCode__['modules/me/copy-tms-ui/overlay/index.wxml'] = $gwx8_XC_6( './modules/me/copy-tms-ui/overlay/index.wxml' );
	;__wxRoute = "modules/me/copy-tms-ui/overlay/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/copy-tms-ui/overlay/index.js";define("modules/me/copy-tms-ui/overlay/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({externalClasses:["container-class"],properties:{show:{type:Boolean,value:!1},duration:{type:Number,value:0},zIndex:{type:Number,value:0},lockScroll:{type:Boolean,value:!0},effect:{type:String,value:""},hideOnTap:{type:Boolean,value:!0},blur:Boolean,center:{type:Boolean,value:!0},horizontalCenter:{type:Boolean,value:!1}},data:{},methods:{catchMove:function(){},onClickOverlay:function(){this.data.hideOnTap&&this.hideWindow(),this.triggerEvent("on-click")},hideWindow:function(){var e=this;this.setData({show:!1}),this.timer=setTimeout((function(){e.triggerEvent("hide")}),this.data.duration)}},observers:{},tmsAutoReport:!0,tmsReportEvents:[{name:"onClickOverlay",type:"bind:tap"}],tmsComponentName:"overlay"});
},{isPage:false,isComponent:true,currentFile:'modules/me/copy-tms-ui/overlay/index.js'});require("modules/me/copy-tms-ui/overlay/index.js");$gwx8_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_7 || [];
function gz$gwx8_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'disableScroll'])
Z([3,'wrap'])
Z([a,[3,'padding-top: '],[[2,'?:'],[[7],[3,'isCustomNavBar']],[[7],[3,'navbarHeight']],[1,0]],[3,'rpx']])
Z([3,'content'])
Z([1,true])
Z([3,'slotBeforeBasic'])
Z([3,'static'])
Z([[2,'!'],[[7],[3,'useViceStaticData']]])
Z([[6],[[7],[3,'bussinessInfo']],[3,'subTitle']])
Z([3,'slotAfterTip'])
Z([[6],[[6],[[7],[3,'static']],[3,'bussActions']],[3,'length']])
Z([[6],[[7],[3,'static']],[3,'bussActions']])
Z([3,'bussActions'])
Z([[6],[[7],[3,'item']],[3,'type']])
Z([3,'act'])
Z([3,'hover'])
Z([[6],[[7],[3,'item']],[3,'icon']])
Z([[2,'&&'],[[2,'>'],[[6],[[6],[[7],[3,'static']],[3,'bussActions']],[3,'length']],[1,1]],[[2,'==='],[[7],[3,'index']],[1,0]]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'useViceStaticData']]],[[6],[[6],[[7],[3,'static']],[3,'payActions']],[3,'length']]])
Z([[6],[[7],[3,'static']],[3,'payActions']])
Z([3,'payAction'])
Z([[2,'||'],[[7],[3,'showCommentEntry']],[[2,'!'],[[12],[[6],[[7],[3,'helper']],[3,'isCommentBtn']],[[5],[[6],[[7],[3,'item']],[3,'title']]]]]])
Z([3,'slotAfterBasic'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_7=true;
var x=['./modules/me/copy-tms-ui/pay-result/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_7_1()
var cGC=_mz(z,'view',['catchtouchmove',0,'class',1,'style',1],[],e,s,gg)
var oHC=_mz(z,'scroll-view',['class',3,'scrollY',1],[],e,s,gg)
var lIC=_n('slot')
_rz(z,lIC,'name',5,e,s,gg)
_(oHC,lIC)
var aJC=_n('view')
_rz(z,aJC,'class',6,e,s,gg)
var tKC=_v()
_(aJC,tKC)
if(_oz(z,7,e,s,gg)){tKC.wxVkey=1
var oNC=_v()
_(tKC,oNC)
if(_oz(z,8,e,s,gg)){oNC.wxVkey=1
}
oNC.wxXCkey=1
}
else{tKC.wxVkey=2
}
var xOC=_n('slot')
_rz(z,xOC,'name',9,e,s,gg)
_(aJC,xOC)
var eLC=_v()
_(aJC,eLC)
if(_oz(z,10,e,s,gg)){eLC.wxVkey=1
var oPC=_v()
_(eLC,oPC)
var fQC=function(hSC,cRC,oTC,gg){
var lWC=_mz(z,'view',['bindtap',13,'class',1,'hoverClass',2],[],hSC,cRC,gg)
var aXC=_v()
_(lWC,aXC)
if(_oz(z,16,hSC,cRC,gg)){aXC.wxVkey=1
}
aXC.wxXCkey=1
_(oTC,lWC)
var oVC=_v()
_(oTC,oVC)
if(_oz(z,17,hSC,cRC,gg)){oVC.wxVkey=1
}
oVC.wxXCkey=1
return oTC
}
oPC.wxXCkey=2
_2z(z,11,fQC,e,s,gg,oPC,'item','index','bussActions')
}
var bMC=_v()
_(aJC,bMC)
if(_oz(z,18,e,s,gg)){bMC.wxVkey=1
var tYC=_v()
_(bMC,tYC)
var eZC=function(o2C,b1C,x3C,gg){
var f5C=_v()
_(x3C,f5C)
if(_oz(z,21,o2C,b1C,gg)){f5C.wxVkey=1
}
f5C.wxXCkey=1
return x3C
}
tYC.wxXCkey=2
_2z(z,19,eZC,e,s,gg,tYC,'item','index','payAction')
}
else{bMC.wxVkey=2
}
tKC.wxXCkey=1
eLC.wxXCkey=1
bMC.wxXCkey=1
_(oHC,aJC)
var c6C=_n('slot')
_rz(z,c6C,'name',22,e,s,gg)
_(oHC,c6C)
_(cGC,oHC)
_(r,cGC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/copy-tms-ui/pay-result/index.wxml'] = [$gwx8_XC_7, './modules/me/copy-tms-ui/pay-result/index.wxml'];else __wxAppCode__['modules/me/copy-tms-ui/pay-result/index.wxml'] = $gwx8_XC_7( './modules/me/copy-tms-ui/pay-result/index.wxml' );
	;__wxRoute = "modules/me/copy-tms-ui/pay-result/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/copy-tms-ui/pay-result/index.js";define("modules/me/copy-tms-ui/pay-result/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=require("../../../../@babel/runtime/helpers/objectSpread2"),a=(t=require("./entity"))&&t.__esModule?t:{default:t};Component({options:{multipleSlots:!0},data:a.default.data,properties:a.default.properties,createdTime:0,onShowTime:0,stayTimeRecordTimes:0,created:function(){this.createdTime=Date.now(),this.onShowTime=0,this.stayTimeRecordTimes=0},attached:function(){var t,i=this,n=this.data,o=n.bussinessType,s=n.orderId;a.default.reportAttached(o,s),this.setData({static:a.default.getStaticData(o),bussinessInfo:this.data.bussinessInfo});var d=wx.getStorageSync("appShowScene"),r=(null===(t=wx.getSystemInfoSync())||void 0===t?void 0:t.host)||{},u=r.appId,h=r.env,c=u||h||"unknown";a.default.getDynamicData(o,e({appShowScene:d,hostAppId:c},this.data.extraConfAttr||{})).then((function(t){return i.setData(t)}))},detached:function(){this.recordStayTime("detach")},pageLifetimes:{show:function(){this.onShowTime=Date.now()},hide:function(){this.recordStayTime("hide")}},methods:{disableScroll:function(){return!1},onBannerUpdate:function(t){this.setData({hasBanner:!!t.detail.state})},nav:function(){a.default.nav(this.data.destination)},tel:function(){a.default.makePhoneCall(this.data.phone)},toDetail:function(){a.default.toDetail(this.data.bussinessType,this.data.orderId)},toRecharge:function(){a.default.toRecharge(this.data.bussinessType,this.data.orderId)},toTarget:function(){a.default.toTarget(this.data)},toFuelConsumption:function(){a.default.toFuelConsumption(this.data.orderId)},toCommentPage:function(){var t=this;a.default.toCommentPage(this.data,(function(e){var i=!e;t.setData({showCommentEntry:i}),i&&a.default.reportAction(1,t.data)}))},recordStayTime:function(t){var e=this.stayTimeRecordTimes,i=this.createdTime,n=this.onShowTime,o=this.data,s=o.bussinessType,d=o.orderId,r=Date.now(),u=-1;n>0?(u=r-n,this.onShowTime=0):0===e&&i>0&&(u=r-i),u>-1&&(this.stayTimeRecordTimes+=1,a.default.reportStayTime(t,s,d,i,e+1,u,r-i))}},tmsAutoReport:!0,tmsReportEvents:[{name:"toTarget",type:"bind:tap"},{name:"onBannerUpdate",type:"bind:updated"}],tmsComponentName:"pay-result"});
},{isPage:false,isComponent:true,currentFile:'modules/me/copy-tms-ui/pay-result/index.js'});require("modules/me/copy-tms-ui/pay-result/index.js");$gwx8_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_8 || [];
function gz$gwx8_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleSubscribe'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_8=true;
var x=['./modules/me/copy-tms-ui/subscribe/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_8_1()
var o8C=_n('slot')
_rz(z,o8C,'bindtap',0,e,s,gg)
_(r,o8C)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/copy-tms-ui/subscribe/index.wxml'] = [$gwx8_XC_8, './modules/me/copy-tms-ui/subscribe/index.wxml'];else __wxAppCode__['modules/me/copy-tms-ui/subscribe/index.wxml'] = $gwx8_XC_8( './modules/me/copy-tms-ui/subscribe/index.wxml' );
	;__wxRoute = "modules/me/copy-tms-ui/subscribe/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/copy-tms-ui/subscribe/index.js";define("modules/me/copy-tms-ui/subscribe/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/slicedToArray");require("../../../../@babel/runtime/helpers/Arrayincludes");var t,r=require("../../../../@babel/runtime/helpers/objectSpread2"),s=(t=require("../../../../@babel/runtime/regenerator"))&&t.__esModule?t:{default:t},n=require("../../../../@babel/runtime/helpers/asyncToGenerator");var a=getApp({allowDefault:!0}).tms,i=a.getReporter().report,u=a.createRequest(),o={READY:"onDataReady",TAP:"onSubscribeTap",RESULT:"onSubscribeResult",SAVE:"onSubscribeSave"},c={TGO1001:{31:"订阅组件初始化"},TGO1002:{31:"获取模板状态"},TGO1003:{31:"触发订阅"},TGO1004:{31:"保存用户订阅操作数据"}};Component({properties:{sceneId:{type:String,value:""},filterList:{type:Array,value:[]},pushList:{type:Array,value:[]},extraSign:{type:String,value:""}},observers:{sceneId:function(e){e&&this.fetchTemplateId()}},data:{templateIds:[],tmplIdsPending:!1,templateType:{}},methods:{fetchTemplateId:function(){var e=this;return n(s.default.mark((function t(){var r,n,a,i,o,c,p,l,d,m;return s.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.report("TGO1001"),e.data.tmplIdsPending=!0,"subscriptioncenter/user/miniprogram/template/list",t.next=5,u.post("subscriptioncenter/user/miniprogram/template/list",{sceneId:e.data.sceneId});case 5:r=t.sent,a=(n=r||{}).resCode,i=n.resData,c=(o=i||{}).code,p=o.data,0===(l={status:a||c}).status&&(d=p.templateIds,m=p.templateType,l.templateIds=d,e.setData({templateIds:d,templateType:m,tmplIdsPending:!1})),e.onEvent("READY",l),e.report("TGO1002",{37:a,36:c});case 12:case"end":return t.stop()}}),t)})))()},handleSubscribe:function(){var e=this;return this.data.tmplIdsPending?(this.onEvent("TAP",{status:2}),this.report("TGO1003",{37:2}),Promise.reject({status:2})):(this.onEvent("TAP",{status:0}),new Promise((function(t,s){var n=e.data.templateIds;wx.requestSubscribeMessage({tmplIds:n,success:function(s){e.onEvent("RESULT",r({status:0},s));var n=Object.keys(s).filter((function(e){return"accept"===s[e]}));e.report("TGO1003",{37:0,36:n.join(",")}),t(r({status:0},s)),e.saveSubscribe(s)},fail:function(t){e.onEvent("RESULT",r({status:3,templateIds:n},t)),e.report("TGO1003",{37:3,35:null==t?void 0:t.message}),s(r({status:3,templateIds:n},t))}})})))},filtSubscribe:function(e){var t=this.data.filterList;return t.length>0?e.filter((function(e){return!t.includes(e)})):e},platformSubscribe:function(e,t,s){var n=this.data.templateType;if(e.filter((function(e){return!n||1===n[e]})).length){var a=r(r({},t),{},{rejectTemplateIds:s,subscribeTemplateIds:e});return u.post("subscriptioncenter/user/miniprogram/template/subscribe",a)}return Promise.resolve(!0)},businessSubscribe:function(t,s){var n=this.data,a=n.templateType,i=n.pushList,o=n.extraSign,c=t.filter((function(e){return a&&2===a[e]}));if(c.length){var p=c.map((function(t){var r=i.filter((function(e){return e.templateId===t})),s=e(r,1)[0]||{templateId:t};return o&&(s.extraSign=o),s})),l=r(r({},s),{},{subscribeTemplates:p});return u.post("subscriptioncenter/bizPush/api/subscribeWxTemplate",l)}return Promise.resolve(!0)},saveSubscribe:function(e){var t=this;return n(s.default.mark((function n(){var i,u,o,c,p,l,d,m,b,f,v;return s.default.wrap((function(s){for(;;)switch(s.prev=s.next){case 0:return i=t.data,u=i.sceneId,o=i.templateIds,c=i.templateType,p=[],l=[],o.forEach((function(t){"accept"===e[t]?p.push(t):"reject"===e[t]&&l.push(t)})),s.next=6,a.getLoginInfo();case 6:d=s.sent,m=d.openId,b={sceneId:u,openId:m},f=t.filtSubscribe(p),v=[t.platformSubscribe(f,b,l),t.businessSubscribe(f,b)],Promise.all(v).then((function(e){var r=e.filter((function(e){return!0!==e&&(e.errCode||e.resData.code)}));r.lenghth?(t.onEvent("SAVE",{status:4,errList:r}),t.report("TGO1004",{37:4,36:f.join(","),35:l.join(","),34:JSON.stringify(c)})):(t.onEvent("SAVE",{status:0,resList:e}),t.report("TGO1004",{37:0,36:f.join(","),35:l.join(","),34:JSON.stringify(c)}))})).catch((function(e){t.onEvent("SAVE",r({status:4},e)),t.report("TGO1004",{37:4,36:f.join(","),35:l.join(","),34:JSON.stringify(c)})}));case 12:case"end":return s.stop()}}),n)})))()},onEvent:function(e,t){var r=o[e];r&&this.triggerEvent(r,t)},report:function(e,t){var s;if(!c[e])throw Error("未定义的埋点信息".concat(e));i(r({26:"TGO",27:e,40:this.data.sceneId,39:this.data.filterList,38:null===(s=this.data.templateIds)||void 0===s?void 0:s.join(",")},t))}},tmsAutoReport:!0,tmsReportEvents:[{name:"handleSubscribe",type:"bind:tap"}],tmsComponentName:"subscribe"});
},{isPage:false,isComponent:true,currentFile:'modules/me/copy-tms-ui/subscribe/index.js'});require("modules/me/copy-tms-ui/subscribe/index.js");$gwx8_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_9 || [];
function gz$gwx8_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReportPageTouch'])
Z([a,[3,'container '],[[7],[3,'deviceClass']]])
Z([3,'onAddrChange'])
Z([3,'addr'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_9=true;
var x=['./modules/me/pages/chooseaddress/chooseaddress.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_9_1()
var o0C=_mz(z,'view',['bind:touchstart',0,'class',1],[],e,s,gg)
var lAD=_mz(z,'tms-choose-address',['bind:addrchange',2,'class',1],[],e,s,gg)
_(o0C,lAD)
_(r,o0C)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/chooseaddress/chooseaddress.wxml'] = [$gwx8_XC_9, './modules/me/pages/chooseaddress/chooseaddress.wxml'];else __wxAppCode__['modules/me/pages/chooseaddress/chooseaddress.wxml'] = $gwx8_XC_9( './modules/me/pages/chooseaddress/chooseaddress.wxml' );
	;__wxRoute = "modules/me/pages/chooseaddress/chooseaddress";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/chooseaddress/chooseaddress.js";define("modules/me/pages/chooseaddress/chooseaddress.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/defineProperty"),t=require("../../../../@babel/runtime/helpers/objectSpread2");Page({data:{deviceClass:""},reporter:null,onLoad:function(e){var t=e.from;this.eventChannel=this.getOpenerEventChannel&&this.getOpenerEventChannel(),this.from=t,this.report({26:"T",27:"T380",39:t})},onAddrChange:function(r){var n=t({errMsg:""},r.detail);this.eventChannel&&"function"==typeof this.eventChannel.emit?(this.eventChannel.emit("onAddressSelected",n),getCurrentPages().length>1&&wx.navigateBack()):wx.showModal({title:"升级提醒",content:"微信版本过低，请升级后再试",showCancel:!1}),this.report(e({26:"T",27:"T381",39:n},"39",this.from))},report:function(e){if(!this.reporter){var t,r,n=null===(t=getApp({allowDefault:!0}).tms)||void 0===t?void 0:t.getReporter;this.reporter=n&&(null===(r=n())||void 0===r?void 0:r.report)}this.reporter&&this.reporter(e)},tmsAutoReport:!0,tmsReportEvents:[{name:"onAddrChange",type:"bind:addrchange"}]});
},{isPage:true,isComponent:true,currentFile:'modules/me/pages/chooseaddress/chooseaddress.js'});require("modules/me/pages/chooseaddress/chooseaddress.js");$gwx8_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_10 || [];
function gz$gwx8_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onCancel'])
Z([3,'onChoosePoi'])
Z([[7],[3,'city']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_10=true;
var x=['./modules/me/pages/choosepoi/choosepoi.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_10_1()
var tCD=_mz(z,'tms-choose-poi',['bind:cancel',0,'bind:choosepoi',1,'city',1],[],e,s,gg)
_(r,tCD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/choosepoi/choosepoi.wxml'] = [$gwx8_XC_10, './modules/me/pages/choosepoi/choosepoi.wxml'];else __wxAppCode__['modules/me/pages/choosepoi/choosepoi.wxml'] = $gwx8_XC_10( './modules/me/pages/choosepoi/choosepoi.wxml' );
	;__wxRoute = "modules/me/pages/choosepoi/choosepoi";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/choosepoi/choosepoi.js";define("modules/me/pages/choosepoi/choosepoi.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Page({data:{city:""},eventChannel:null,onChoosePoiFunc:"",onCancelChoosePoiFunc:"",onLoad:function(n){var o=n.city,e=void 0===o?"":o;this.setData({city:e||"深圳市"}),this.eventChannel="function"==typeof this.getOpenerEventChannel?this.getOpenerEventChannel():null,this.onChoosePoiFunc=n.onChoosePoiFunc||"onChoosePoi",this.onCancelChoosePoiFunc=n.onCancelChoosePoiFunc||"onCancelChoosePoi"},onChoosePoi:function(n){this.emit("onChoosePoi",n.detail.poi,this.onChoosePoiFunc),wx.navigateBack({})},onCancel:function(){this.emit("onCancel",{},this.onCancelChoosePoiFunc),wx.navigateBack({})},emit:function(n,o,e){var t;if("function"==typeof(null==this||null===(t=this.eventChannel)||void 0===t?void 0:t.emit))this.eventChannel.emit(n,o||{});else if("string"==typeof e&&e){var i=getCurrentPages(),s=i.length>1?i[i.length-2]:null;s&&"function"==typeof s[e]&&s[e](o)}},tmsAutoReport:!0,tmsReportEvents:[{name:"onChoosePoi",type:"bind:choosepoi"},{name:"onCancel",type:"bind:cancel"}]});
},{isPage:true,isComponent:true,currentFile:'modules/me/pages/choosepoi/choosepoi.js'});require("modules/me/pages/choosepoi/choosepoi.js");$gwx8_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_11 || [];
function gz$gwx8_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'#f9f9fa'])
Z(z[0])
Z([[7],[3,'title']])
Z([[7],[3,'display']])
Z([3,'wrap'])
Z([3,'df stars'])
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,1]],[1,2]],[1,3]],[1,4]],[1,5]]])
Z([3,'index'])
Z([[2,'==='],[[7],[3,'mode']],[1,'add']])
Z(z[7])
Z(z[8])
Z([[2,'&&'],[[2,'==='],[[7],[3,'mode']],[1,'show']],[[2,'<='],[[7],[3,'item']],[[7],[3,'starsCount']]]])
Z([[2,'!=='],[[7],[3,'starsCount']],[1,0]])
Z([[7],[3,'subStars']])
Z(z[8])
Z([3,'sub-stars-item'])
Z([3,'sub-stars'])
Z([3,'starIndex'])
Z([3,'starItem'])
Z(z[7])
Z(z[18])
Z(z[9])
Z(z[18])
Z(z[19])
Z(z[7])
Z(z[18])
Z([[2,'&&'],[[2,'==='],[[7],[3,'mode']],[1,'show']],[[2,'<='],[[7],[3,'starItem']],[[6],[[7],[3,'item']],[3,'count']]]])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'count']],[1,0]])
Z([3,'df fdr tags'])
Z([3,'tagIndex'])
Z([3,'tagItem'])
Z([[6],[[7],[3,'item']],[3,'tags']])
Z(z[30])
Z(z[9])
Z(z[30])
Z(z[31])
Z([[6],[[7],[3,'item']],[3,'labels']])
Z(z[30])
Z([[2,'==='],[[7],[3,'mode']],[1,'show']])
Z(z[9])
Z([a,[3,'footer'],[[2,'?:'],[[2,'!=='],[[7],[3,'starsCount']],[1,0]],[1,' nearby'],[1,'']]])
Z([[7],[3,'submitDisabled']])
Z([[7],[3,'isPluginEnv']])
Z([[7],[3,'enableGetUserprofile']])
Z([3,'onGetUserInfo'])
Z(z[0])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isPluginEnv']]],[[7],[3,'feedbackShow']]])
Z([3,'onFeedbackClose'])
Z([3,'df feedback-base'])
Z([3,'stopBubble'])
Z([3,'feedback'])
Z([[2,'==='],[[7],[3,'feedbackStyle']],[1,1]])
Z(z[9])
Z([3,'handleConfirmtap'])
Z([3,'userMask'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_11=true;
var x=['./modules/me/pages/comment/comment.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_11_1()
var xGD=_mz(z,'tms-navbar',['backBtnVisible',0,'backgroundColor',1,'customBackBtn',1,'title',2],[],e,s,gg)
_(r,xGD)
var bED=_v()
_(r,bED)
if(_oz(z,4,e,s,gg)){bED.wxVkey=1
var oHD=_n('view')
_rz(z,oHD,'class',5,e,s,gg)
var oLD=_n('view')
_rz(z,oLD,'class',6,e,s,gg)
var cMD=_v()
_(oLD,cMD)
var oND=function(aPD,lOD,tQD,gg){
var bSD=_v()
_(tQD,bSD)
if(_oz(z,9,aPD,lOD,gg)){bSD.wxVkey=1
}
bSD.wxXCkey=1
return tQD
}
cMD.wxXCkey=2
_2z(z,7,oND,e,s,gg,cMD,'item','index','index')
var oTD=_v()
_(oLD,oTD)
var xUD=function(fWD,oVD,cXD,gg){
var oZD=_v()
_(cXD,oZD)
if(_oz(z,12,fWD,oVD,gg)){oZD.wxVkey=1
}
oZD.wxXCkey=1
return cXD
}
oTD.wxXCkey=2
_2z(z,10,xUD,e,s,gg,oTD,'item','index','index')
_(oHD,oLD)
var fID=_v()
_(oHD,fID)
if(_oz(z,13,e,s,gg)){fID.wxVkey=1
var c1D=_v()
_(fID,c1D)
var o2D=function(a4D,l3D,t5D,gg){
var b7D=_n('view')
_rz(z,b7D,'class',16,a4D,l3D,gg)
var x9D=_n('view')
_rz(z,x9D,'class',17,a4D,l3D,gg)
var o0D=_v()
_(x9D,o0D)
var fAE=function(hCE,cBE,oDE,gg){
var oFE=_v()
_(oDE,oFE)
if(_oz(z,22,hCE,cBE,gg)){oFE.wxVkey=1
}
oFE.wxXCkey=1
return oDE
}
o0D.wxXCkey=2
_2z(z,20,fAE,a4D,l3D,gg,o0D,'starItem','starIndex','starIndex')
var lGE=_v()
_(x9D,lGE)
var aHE=function(eJE,tIE,bKE,gg){
var xME=_v()
_(bKE,xME)
if(_oz(z,27,eJE,tIE,gg)){xME.wxVkey=1
}
xME.wxXCkey=1
return bKE
}
lGE.wxXCkey=2
_2z(z,25,aHE,a4D,l3D,gg,lGE,'starItem','starIndex','starIndex')
_(b7D,x9D)
var o8D=_v()
_(b7D,o8D)
if(_oz(z,28,a4D,l3D,gg)){o8D.wxVkey=1
var oNE=_n('view')
_rz(z,oNE,'class',29,a4D,l3D,gg)
var fOE=_v()
_(oNE,fOE)
var cPE=function(oRE,hQE,cSE,gg){
var lUE=_v()
_(cSE,lUE)
if(_oz(z,34,oRE,hQE,gg)){lUE.wxVkey=1
}
lUE.wxXCkey=1
return cSE
}
fOE.wxXCkey=2
_2z(z,32,cPE,a4D,l3D,gg,fOE,'tagItem','tagIndex','tagIndex')
var aVE=_v()
_(oNE,aVE)
var tWE=function(bYE,eXE,oZE,gg){
var o2E=_v()
_(oZE,o2E)
if(_oz(z,39,bYE,eXE,gg)){o2E.wxVkey=1
}
o2E.wxXCkey=1
return oZE
}
aVE.wxXCkey=2
_2z(z,37,tWE,a4D,l3D,gg,aVE,'tagItem','tagIndex','tagIndex')
_(o8D,oNE)
}
o8D.wxXCkey=1
_(t5D,b7D)
return t5D
}
c1D.wxXCkey=2
_2z(z,14,o2D,e,s,gg,c1D,'item','index','index')
}
var cJD=_v()
_(oHD,cJD)
if(_oz(z,40,e,s,gg)){cJD.wxVkey=1
var f3E=_n('view')
_rz(z,f3E,'class',41,e,s,gg)
var c4E=_v()
_(f3E,c4E)
if(_oz(z,42,e,s,gg)){c4E.wxVkey=1
}
else{c4E.wxVkey=2
var h5E=_v()
_(c4E,h5E)
if(_oz(z,43,e,s,gg)){h5E.wxVkey=1
}
else if(_oz(z,44,e,s,gg)){h5E.wxVkey=2
var o6E=_mz(z,'tms-auth-userinfo',['bind:getUserInfo',45,'customUI',1],[],e,s,gg)
_(h5E,o6E)
}
else{h5E.wxVkey=3
}
h5E.wxXCkey=1
h5E.wxXCkey=3
}
c4E.wxXCkey=1
c4E.wxXCkey=3
_(cJD,f3E)
}
var hKD=_v()
_(oHD,hKD)
if(_oz(z,47,e,s,gg)){hKD.wxVkey=1
var c7E=_mz(z,'view',['catch:tap',48,'class',1],[],e,s,gg)
var o8E=_mz(z,'view',['catch:tap',50,'class',1],[],e,s,gg)
var l9E=_v()
_(o8E,l9E)
if(_oz(z,52,e,s,gg)){l9E.wxVkey=1
}
l9E.wxXCkey=1
_(c7E,o8E)
_(hKD,c7E)
}
fID.wxXCkey=1
cJD.wxXCkey=1
cJD.wxXCkey=3
hKD.wxXCkey=1
_(bED,oHD)
}
var oFD=_v()
_(r,oFD)
if(_oz(z,53,e,s,gg)){oFD.wxVkey=1
}
var a0E=_mz(z,'userinfo-mask',['bind:confirmTap',54,'id',1],[],e,s,gg)
_(r,a0E)
bED.wxXCkey=1
bED.wxXCkey=3
oFD.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/comment/comment.wxml'] = [$gwx8_XC_11, './modules/me/pages/comment/comment.wxml'];else __wxAppCode__['modules/me/pages/comment/comment.wxml'] = $gwx8_XC_11( './modules/me/pages/comment/comment.wxml' );
	;__wxRoute = "modules/me/pages/comment/comment";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/comment/comment.js";define("modules/me/pages/comment/comment.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=o(require("../../../../@babel/runtime/regenerator")),e=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=o(require("./logic/Comment")),n=o(require("../../common/PlatformUtils"));function o(t){return t&&t.__esModule?t:{default:t}}var i=getApp();Page({data:{enableGetUserprofile:i.globalData.enableGetUserprofile,title:"发表评价",starsCount:0,starsText:"",subStars:[],submitDisabled:!0,feedbackShow:!1},onLoad:function(t){var e=this;this.options=t,this.eventChannel=this.getOpenerEventChannel(),a.default.renderDetail(t).then((function(t){e.setData(t)})).catch((function(){e.setData({display:!1});wx.showToast({title:"网络错误，请稍后再试",icon:"none",duration:3e3,complete:function(){setTimeout((function(){wx.navigateBack()}),3e3)}})}));var o=n.default.getPluginEnvInfo().isPluginEnv;this.setData({isPluginEnv:o})},submitting:!1,onGetUserInfoSuccess:function(t){var e=t.detail.userInfo;this.submit(e)},showUserinfoMask:function(){this.selectComponent("#userMask").setData({isShow:!0})},handleConfirmtap:function(a){var n=this;return e(t.default.mark((function e(){var o;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:o={nickName:a.detail.userNickName,avatarUrl:a.detail.userAvatarUrl},n.submit(o);case 2:case"end":return t.stop()}}),e)})))()},onGetUserInfo:function(t){var e=t.detail.userInfo;this.submit(e)},submit:function(t){var e=this;!this.submitting&&t&&(this.submitting=!0,a.default.submit(t).then((function(t){e.submitting=!1,e.setData(t),e.options.mode="show",e.data.isPluginEnv&&wx.showToast({title:"提交成功",icon:"none"}),a.default.renderDetail(e.options).then((function(t){return e.setData(t)})),e.eventChannel.emit("commentComplete",{status:Boolean(t.feedbackShow)})})).catch((function(){e.submitting=!1;wx.showToast({title:"网络错误，请稍后再试",icon:"none",duration:3e3})})))},navBack:function(){a.default.checkBackNavStatus()?wx.showModal({content:"发表评价可以帮助更多车友，确定放弃编辑？放弃后草稿不会保存",cancelColor:"#576B95",confirmColor:"#000000",success:function(t){t.confirm&&wx.navigateBack()}}):wx.navigateBack()},onTapStar:function(t){var e=t.mark,n=e.index,o=e.num;this.setData(a.default.changeStar(n,o))},onTapTag:function(t){var e=t.mark,n=e.index,o=e.tagIndex;this.setData(a.default.changeTagStatus(n,o))},onFeedback:function(t){var e=this,o=t.mark.feedbackStyle;if(n.default.isMycar()){var i=1===o?"pages/survey/index?sid=7297765&hash=8cb6":"pages/survey/index?sid=7298029&hash=70b6";wx.navigateToMiniProgram({appId:"wxebadf544ddae62cb",path:i,complete:function(){e.setData({feedbackShow:!1})}})}else{var s=encodeURIComponent(1===o?"https://wj.qq.com/s2/7297765/8cb6/":"https://wj.qq.com/s2/7298029/70b6");wx.navigateTo({url:"".concat("/modules/x/webcontainer/webcontainer","?url=").concat(s),complete:function(){e.setData({feedbackShow:!1})}})}a.default.report("AB005",{39:o})},onFeedbackClose:function(){this.setData({feedbackShow:!1,submitDisabled:!0})},stopBubble:function(){return!1},tmsAutoReport:!0,tmsReportEvents:[{name:"navBack",type:"catch:tap"},{name:"onTapStar",type:"catch:tap"},{name:"onTapTag",type:"catch:tap"},{name:"onGetUserInfoSuccess",type:"bind:success"},{name:"onGetUserInfo",type:"bind:getUserInfo"},{name:"showUserinfoMask",type:"bind:tap"},{name:"onFeedbackClose",type:"catch:tap"},{name:"stopBubble",type:"catch:tap"},{name:"onFeedback",type:"catch:tap"},{name:"handleConfirmtap",type:"bind:confirmTap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/me/pages/comment/comment.js'});require("modules/me/pages/comment/comment.js");$gwx8_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_12 || [];
function gz$gwx8_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showLoading']])
Z([3,'18'])
Z([[7],[3,'loadingText']])
Z([[2,'!'],[[7],[3,'isMycar']]])
Z([3,'couponExpire'])
Z([3,'关注公众号\x26订阅提醒，券过期前提醒您！'])
Z([3,'优惠券忘了用？一键订阅，优惠不错过！'])
Z([[7],[3,'readyRender']])
Z([[2,'==='],[[6],[[7],[3,'coupons']],[3,'length']],[1,0]])
Z([3,'list-wrap'])
Z([[7],[3,'coupons']])
Z([3,'coupons'])
Z([3,'coupon_content'])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'couponType']],[1,5]])
Z([a,[3,'coupon_price '],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'item']],[3,'status']],[1,1]],[1,'coupon_price_can_use'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'symbol']])
Z([[6],[[7],[3,'item']],[3,'unit']])
Z([3,'showInstructions'])
Z([3,'coupon_info_desc'])
Z([[6],[[7],[3,'item']],[3,'couponId']])
Z([[6],[[7],[3,'item']],[3,'desc']])
Z([[6],[[7],[3,'item']],[3,'stockId']])
Z([3,'#7c808b'])
Z([3,'right'])
Z([3,'16rpx'])
Z([3,'2rpx'])
Z([[2,'!'],[[7],[3,'hasNextPage']]])
Z(z[11])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_12=true;
var x=['./modules/me/pages/coupons/coupons.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_12_1()
var eBF=_v()
_(r,eBF)
if(_oz(z,0,e,s,gg)){eBF.wxVkey=1
var xEF=_mz(z,'tms-loading',['global',-1,'horizon',-1,'iconSize',1,'text',1],[],e,s,gg)
_(eBF,xEF)
}
var bCF=_v()
_(r,bCF)
if(_oz(z,3,e,s,gg)){bCF.wxVkey=1
var oFF=_mz(z,'subscribe',['category',4,'followTip',1,'subscribeTip',2],[],e,s,gg)
_(bCF,oFF)
}
var oDF=_v()
_(r,oDF)
if(_oz(z,7,e,s,gg)){oDF.wxVkey=1
var fGF=_v()
_(oDF,fGF)
if(_oz(z,8,e,s,gg)){fGF.wxVkey=1
}
else{fGF.wxVkey=2
var cHF=_n('view')
_rz(z,cHF,'class',9,e,s,gg)
var oJF=_v()
_(cHF,oJF)
var cKF=function(lMF,oLF,aNF,gg){
var ePF=_n('view')
_rz(z,ePF,'class',12,lMF,oLF,gg)
var bQF=_v()
_(ePF,bQF)
if(_oz(z,13,lMF,oLF,gg)){bQF.wxVkey=1
var oRF=_n('view')
_rz(z,oRF,'class',14,lMF,oLF,gg)
var xSF=_v()
_(oRF,xSF)
if(_oz(z,15,lMF,oLF,gg)){xSF.wxVkey=1
}
var oTF=_v()
_(oRF,oTF)
if(_oz(z,16,lMF,oLF,gg)){oTF.wxVkey=1
}
xSF.wxXCkey=1
oTF.wxXCkey=1
_(bQF,oRF)
}
else{bQF.wxVkey=2
}
var fUF=_mz(z,'view',['bindtap',17,'class',1,'data-coupon-id',2,'data-desc',3,'data-stock-id',4],[],lMF,oLF,gg)
var cVF=_mz(z,'tms-arrow',['color',22,'direction',1,'size',2,'width',3],[],lMF,oLF,gg)
_(fUF,cVF)
_(ePF,fUF)
bQF.wxXCkey=1
_(aNF,ePF)
return aNF
}
oJF.wxXCkey=4
_2z(z,10,cKF,e,s,gg,oJF,'item','index','coupons')
var hIF=_v()
_(cHF,hIF)
if(_oz(z,26,e,s,gg)){hIF.wxVkey=1
}
hIF.wxXCkey=1
_(fGF,cHF)
}
fGF.wxXCkey=1
fGF.wxXCkey=3
}
var hWF=_n('tms-service-pop')
_rz(z,hWF,'page',27,e,s,gg)
_(r,hWF)
eBF.wxXCkey=1
eBF.wxXCkey=3
bCF.wxXCkey=1
bCF.wxXCkey=3
oDF.wxXCkey=1
oDF.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/coupons/coupons.wxml'] = [$gwx8_XC_12, './modules/me/pages/coupons/coupons.wxml'];else __wxAppCode__['modules/me/pages/coupons/coupons.wxml'] = $gwx8_XC_12( './modules/me/pages/coupons/coupons.wxml' );
	;__wxRoute = "modules/me/pages/coupons/coupons";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/coupons/coupons.js";define("modules/me/pages/coupons/coupons.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=r(require("../../../../@babel/runtime/regenerator")),e=require("../../../../@babel/runtime/helpers/objectWithoutProperties"),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=r(require("./entity")),o=["exHanppend"],s=["exHanppend"];function r(t){return t&&t.__esModule?t:{default:t}}Page({data:a.default.initData,couponCache:a.default.couponCache,couponType:"",loaded:!1,showingInstructions:!1,onLoad:function(s){var r=this;return n(t.default.mark((function n(){var u,i,c;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r.couponType=s.type||"",r.creatorSpCodes=s.creatorSpCodes||"",r.renderPageTitle(),t.next=5,a.default.getCoupons(r.couponType,r.creatorSpCodes);case 5:u=t.sent,i=u.exHanppend,c=e(u,o),r.setData(c),r.showToast(i),r.loaded=!0;case 11:case"end":return t.stop()}}),n)})))()},onShow:function(){this.loaded&&this.fetch(this.data.tabIndex)},renderPageTitle:function(){var t=a.default.formatPageTitle(this.couponType);wx.setNavigationBarTitle({title:t})},onTabClick:function(e){var o=this;return n(t.default.mark((function n(){var s;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(s=e.currentTarget.dataset.index,o.data.tabIndex!==s){t.next=3;break}return t.abrupt("return");case 3:if(o.setData({tabIndex:s,hasNextPage:!0}),!a.default.hasCache(s)){t.next=7;break}return o.setData(a.default.getCache(s)),t.abrupt("return");case 7:o.fetch(s);case 8:case"end":return t.stop()}}),n)})))()},onReachBottom:function(){var e=this;return n(t.default.mark((function n(){return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(a.default.hasNextPage(e.data.tabIndex)){t.next=2;break}return t.abrupt("return");case 2:e.fetch(e.data.tabIndex);case 3:case"end":return t.stop()}}),n)})))()},fetch:function(o){var r=this;return n(t.default.mark((function n(){var u,i,c;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r.showLoading("加载中"),t.next=3,a.default.getCoupons(r.couponType,r.creatorSpCodes,o);case 3:u=t.sent,i=u.exHanppend,c=e(u,s),r.setData(c),r.showToast(i);case 8:case"end":return t.stop()}}),n)})))()},showInstructions:function(t){var e=this;if(!this.showingInstructions){this.showingInstructions=!0,this.showLoading("");var n=t.currentTarget.dataset,o=n.stockId,s=n.couponId,r=n.desc;a.default.fetchCouponInstruction(o,s).catch((function(){return""})).then((function(t){e.hideLoading();var n=a.default.formatInstructions(t||r);null!=n&&n.length&&e.setData({instructions:{visible:!0,list:n}}),e.showingInstructions=!1}))}},hideInstructions:function(){this.setData({"instructions.visible":!1})},toUse:function(t){var e=t.currentTarget.dataset.index,n=this.data.coupons[e],o=n.couponId,s=n.stockId,r=n.bussClassify,u=n.spId,i=n.spIds,c=n.spInfo,d=n.useRule,p=n.availableShops,h=["couponId=".concat(o),"stockId=".concat(s)];u&&h.push("spId=".concat(u)),Array.isArray(p)&&p.length&&h.push("shopId=".concat(p[0])),Array.isArray(i)&&i.length>0&&h.push("spIds=".concat(i.join(","))),d&&h.push("useRule=".concat(encodeURIComponent(d))),a.default.toUse(o,s,r,c,d,h.join("&"),p)},onUnload:function(){a.default.reset()},showLoading:function(t){this.setData({loadingText:t,showLoading:!0})},hideLoading:function(){this.setData({showLoading:!1})},showToast:function(t){t&&a.default.showToast()},stopPropagation:function(){},tmsAutoReport:!0,tmsReportEvents:[{name:"onTabClick",type:"bind:tap"},{name:"showInstructions",type:"bind:tap"},{name:"toUse",type:"bind:tap"},{name:"hideInstructions",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/me/pages/coupons/coupons.js'});require("modules/me/pages/coupons/coupons.js");$gwx8_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_13 || [];
function gz$gwx8_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_13=true;
var x=['./modules/me/pages/coupons/receive.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_13_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/coupons/receive.wxml'] = [$gwx8_XC_13, './modules/me/pages/coupons/receive.wxml'];else __wxAppCode__['modules/me/pages/coupons/receive.wxml'] = $gwx8_XC_13( './modules/me/pages/coupons/receive.wxml' );
	;__wxRoute = "modules/me/pages/coupons/receive";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/coupons/receive.js";define("modules/me/pages/coupons/receive.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Page({onLoad:function(e){var o=getApp().tms.serialize(e),t="/modules/coupon/me/pages/coupons/receive?".concat(o);wx.redirectTo({url:t})},tmsAutoReport:!0,tmsReportEvents:[]});
},{isPage:true,isComponent:true,currentFile:'modules/me/pages/coupons/receive.js'});require("modules/me/pages/coupons/receive.js");$gwx8_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_14 || [];
function gz$gwx8_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReportPageTouch'])
Z([3,'faq-cont'])
Z([[2,'==='],[[6],[[7],[3,'detail']],[3,'id']],[1,'wecar0911']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_14=true;
var x=['./modules/me/pages/faq/detail.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_14_1()
var oZF=_mz(z,'view',['bind:touchstart',0,'class',1],[],e,s,gg)
var l1F=_v()
_(oZF,l1F)
if(_oz(z,2,e,s,gg)){l1F.wxVkey=1
}
l1F.wxXCkey=1
_(r,oZF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/faq/detail.wxml'] = [$gwx8_XC_14, './modules/me/pages/faq/detail.wxml'];else __wxAppCode__['modules/me/pages/faq/detail.wxml'] = $gwx8_XC_14( './modules/me/pages/faq/detail.wxml' );
	;__wxRoute = "modules/me/pages/faq/detail";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/faq/detail.js";define("modules/me/pages/faq/detail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=n(require("../../../../@babel/runtime/regenerator")),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=n(require("./logic/main"));function n(e){return e&&e.__esModule?e:{default:e}}var i=getApp({allowDefault:!0}).tms.getLogManager();Page({data:{detail:null},onLoad:function(n){var i=this;return t(e.default.mark((function t(){var o,l;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:o=n.id,l=a.default.fetchDetail(o),i.setData({detail:l});case 3:case"end":return e.stop()}}),t)})))()},goFeedback:function(){a.default.report({27:"I011"})},loadfile:function(){wx.showLoading({title:"下载中..."});var e=wx.env.USER_DATA_PATH;wx.downloadFile({url:"https://moss.tai.qq.com/src/mycar/aiquting/file/BillingStatementSample.pdf",filePath:e+"/爱趣听-开票声明样本.pdf",success:function(e){wx.hideLoading();var t=e.filePath||e.tempFilePath;wx.openDocument({filePath:t,fileType:"pdf",showMenu:!0,success:function(e){i.log("打开文档成功",e)},fail:function(e){i.log("打开文件失败",e),wx.showToast({icon:"none",title:"打开文件失败"})}})},fail:function(e){wx.hideLoading(),i.log("fail",e),wx.showToast({icon:"none",title:"下载文件失败"})}})},tmsAutoReport:!0,tmsReportEvents:[{name:"loadfile",type:"catch:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/me/pages/faq/detail.js'});require("modules/me/pages/faq/detail.js");$gwx8_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_15 || [];
function gz$gwx8_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'hotList']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_15=true;
var x=['./modules/me/pages/faq/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_15_1()
var t3F=_v()
_(r,t3F)
if(_oz(z,0,e,s,gg)){t3F.wxVkey=1
}
var e4F=_n('protocol-modal')
_(r,e4F)
t3F.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/faq/index.wxml'] = [$gwx8_XC_15, './modules/me/pages/faq/index.wxml'];else __wxAppCode__['modules/me/pages/faq/index.wxml'] = $gwx8_XC_15( './modules/me/pages/faq/index.wxml' );
	;__wxRoute = "modules/me/pages/faq/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/faq/index.js";define("modules/me/pages/faq/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=n(require("../../../../@babel/runtime/regenerator")),e=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=n(require("./logic/main"));function n(t){return t&&t.__esModule?t:{default:t}}Page({data:{hotList:[],catList:[]},onLoad:function(){var n=this;return e(t.default.mark((function e(){var r,o,i;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a.default.showLoading(),a.default.initDat(),t.next=4,a.default.fetchConfig();case 4:null!==(r=t.sent)&&a.default.mergeConfig(r),o=a.default.fetchHotList(),i=a.default.fetchCategory(),n.setData({hotList:o,catList:i}),a.default.hideLoading(),a.default.report({27:"I009"});case 11:case"end":return t.stop()}}),e)})))()},goList:function(t){var e=t.currentTarget.dataset.cid;a.default.report({27:"I013",39:e}),wx.navigateTo({url:"list?cid=".concat(e)})},goDetail:function(t){var e=t.currentTarget.dataset.id;a.default.goDetail(e)},goCooperation:function(){a.default.goCooperation()},goFeedback:function(){a.default.report({27:"I011"})},tmsAutoReport:!0,tmsReportEvents:[{name:"goList",type:"bind:tap"},{name:"goDetail",type:"bind:tap"},{name:"goCooperation",type:"bind:tap"},{name:"goFeedback",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/me/pages/faq/index.js'});require("modules/me/pages/faq/index.js");$gwx8_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_16 || [];
function gz$gwx8_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReportPageTouch'])
Z([3,'faq-cont'])
Z([[2,'&&'],[[7],[3,'catInfo']],[[6],[[7],[3,'catInfo']],[3,'name']]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_16=true;
var x=['./modules/me/pages/faq/list.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_16_1()
var o6F=_mz(z,'view',['bind:touchstart',0,'class',1],[],e,s,gg)
var x7F=_v()
_(o6F,x7F)
if(_oz(z,2,e,s,gg)){x7F.wxVkey=1
}
x7F.wxXCkey=1
_(r,o6F)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/faq/list.wxml'] = [$gwx8_XC_16, './modules/me/pages/faq/list.wxml'];else __wxAppCode__['modules/me/pages/faq/list.wxml'] = $gwx8_XC_16( './modules/me/pages/faq/list.wxml' );
	;__wxRoute = "modules/me/pages/faq/list";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/faq/list.js";define("modules/me/pages/faq/list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=n(require("../../../../@babel/runtime/regenerator")),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=n(require("./logic/main"));function n(e){return e&&e.__esModule?e:{default:e}}Page({data:{catInfo:null,faqList:[]},onLoad:function(n){var r=this;return t(e.default.mark((function t(){var o,u,i,f;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(u=n.cid,void 0!==(i=a.default.fetchCatInfo(u))){e.next=6;break}return e.next=5,r.reloadData(u);case 5:i=e.sent;case 6:f=a.default.fetchFaqList(u),r.setData({catInfo:i,faqList:f}),a.default.report({27:"I010",39:u,40:(null===(o=i)||void 0===o?void 0:o.name)||""});case 9:case"end":return e.stop()}}),t)})))()},reloadData:function(n){return t(e.default.mark((function t(){var r;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a.default.showLoading(),a.default.initDat(),e.next=4,a.default.fetchConfig();case 4:return null!==(r=e.sent)&&a.default.mergeConfig(r),a.default.hideLoading(),e.abrupt("return",a.default.fetchCatInfo(n));case 8:case"end":return e.stop()}}),t)})))()},goDetail:function(e){var t=e.currentTarget.dataset,n=t.id,r=t.q;a.default.report({27:"I014",38:r,39:this.data.catInfo.category,40:n}),a.default.goDetail(n)},goCooperation:function(){a.default.goCooperation()},goFeedback:function(){a.default.report({27:"I011"})},tmsAutoReport:!0,tmsReportEvents:[{name:"goDetail",type:"bind:tap"},{name:"goCooperation",type:"bind:tap"},{name:"goFeedback",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/me/pages/faq/list.js'});require("modules/me/pages/faq/list.js");$gwx8_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_17 || [];
function gz$gwx8_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_17=true;
var x=['./modules/me/pages/orderdetail/aggredriving/components/address-bar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_17_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/address-bar/index.wxml'] = [$gwx8_XC_17, './modules/me/pages/orderdetail/aggredriving/components/address-bar/index.wxml'];else __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/address-bar/index.wxml'] = $gwx8_XC_17( './modules/me/pages/orderdetail/aggredriving/components/address-bar/index.wxml' );
	;__wxRoute = "modules/me/pages/orderdetail/aggredriving/components/address-bar/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/orderdetail/aggredriving/components/address-bar/index.js";define("modules/me/pages/orderdetail/aggredriving/components/address-bar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{startAddress:Object,endAddress:Object},tmsAutoReport:!0,tmsReportEvents:[],tmsComponentName:"address-bar"});
},{isPage:false,isComponent:true,currentFile:'modules/me/pages/orderdetail/aggredriving/components/address-bar/index.js'});require("modules/me/pages/orderdetail/aggredriving/components/address-bar/index.js");$gwx8_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_18 || [];
function gz$gwx8_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_18=true;
var x=['./modules/me/pages/orderdetail/aggredriving/components/agreement/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_18_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/agreement/index.wxml'] = [$gwx8_XC_18, './modules/me/pages/orderdetail/aggredriving/components/agreement/index.wxml'];else __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/agreement/index.wxml'] = $gwx8_XC_18( './modules/me/pages/orderdetail/aggredriving/components/agreement/index.wxml' );
	;__wxRoute = "modules/me/pages/orderdetail/aggredriving/components/agreement/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/orderdetail/aggredriving/components/agreement/index.js";define("modules/me/pages/orderdetail/aggredriving/components/agreement/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../common/config/api"),t=require("../../common/config/const"),a=require("../../common/route/api");Component({properties:{isModal:{type:Boolean,value:!1}},data:{providers:t.DefaultProviders},lifetimes:{attached:function(){var t=this;(0,e.getDriveSetting)().then((function(e){var a=e.providers;return t.setData({providers:a})}))}},methods:{onAgreementTap:function(){(0,a.openH5Page)("https://static.img.tai.qq.com/mp/agreement/userservice.html")},onPrivacyTap:function(){(0,a.openH5Page)("https://static.img.tai.qq.com/mp/agreement/userprivacy_20210809.html")},onProviderTap:function(e){var t=e.currentTarget.dataset.index,n=this.data.providers[t].agreement;(0,a.openH5Page)(n)}},tmsAutoReport:!0,tmsReportEvents:[{name:"onAgreementTap",type:"bind:tap"},{name:"onPrivacyTap",type:"bind:tap"},{name:"onProviderTap",type:"bind:tap"}],tmsComponentName:"agreement"});
},{isPage:false,isComponent:true,currentFile:'modules/me/pages/orderdetail/aggredriving/components/agreement/index.js'});require("modules/me/pages/orderdetail/aggredriving/components/agreement/index.js");$gwx8_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_19 || [];
function gz$gwx8_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'card-container'])
Z([3,'toolbar'])
Z([[12],[[6],[[7],[3,'util']],[3,'isShowSafe']],[[5],[[7],[3,'orderState']]]])
Z([[12],[[6],[[7],[3,'util']],[3,'isShowCurrLoc']],[[5],[[7],[3,'orderState']]]])
Z([3,'onTouchEnd'])
Z([3,'onTouchStart'])
Z([3,'card-wrap'])
Z([[12],[[6],[[7],[3,'util']],[3,'isShowLoading']],[[5],[[7],[3,'orderState']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_19=true;
var x=['./modules/me/pages/orderdetail/aggredriving/components/card-container/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_19_1()
var hAG=_n('view')
_rz(z,hAG,'class',0,e,s,gg)
var oBG=_n('view')
_rz(z,oBG,'class',1,e,s,gg)
var cCG=_v()
_(oBG,cCG)
if(_oz(z,2,e,s,gg)){cCG.wxVkey=1
}
var oDG=_v()
_(oBG,oDG)
if(_oz(z,3,e,s,gg)){oDG.wxVkey=1
}
cCG.wxXCkey=1
oDG.wxXCkey=1
_(hAG,oBG)
var lEG=_mz(z,'view',['bind:touchend',4,'bind:touchstart',1,'class',2],[],e,s,gg)
var aFG=_v()
_(lEG,aFG)
if(_oz(z,7,e,s,gg)){aFG.wxVkey=1
}
else{aFG.wxVkey=2
var tGG=_n('slot')
_(aFG,tGG)
}
aFG.wxXCkey=1
_(hAG,lEG)
_(r,hAG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/card-container/index.wxml'] = [$gwx8_XC_19, './modules/me/pages/orderdetail/aggredriving/components/card-container/index.wxml'];else __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/card-container/index.wxml'] = $gwx8_XC_19( './modules/me/pages/orderdetail/aggredriving/components/card-container/index.wxml' );
	;__wxRoute = "modules/me/pages/orderdetail/aggredriving/components/card-container/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/orderdetail/aggredriving/components/card-container/index.js";define("modules/me/pages/orderdetail/aggredriving/components/card-container/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=(t=require("../../../../../common/PlatformUtils"))&&t.__esModule?t:{default:t},o=require("../../common/route/api");var r=function(t){return t.currLocTap="currLocTap",t.cardTouch="cardTouch",t}(r||{});Component({properties:{orderState:Number},methods:{onSafeTap:function(){e.default.openEmbeddedSinanMp(o.PageUrl.safe)},onCurrLocTap:function(){this.triggerEvent(r.currLocTap)},onTouchStart:function(){clearTimeout(this.touchEndTimer),this.triggerEvent(r.cardTouch,{isStart:!0})},onTouchEnd:function(){var t=this;this.touchEndTimer=setTimeout((function(){t.triggerEvent(r.cardTouch,{isStart:!1})}),500)}},tmsAutoReport:!0,tmsReportEvents:[{name:"onSafeTap",type:"bind:tap"},{name:"onTouchStart",type:"bind:touchstart"},{name:"onTouchEnd",type:"bind:touchend"},{name:"onCurrLocTap",type:"bind:tap"}],tmsComponentName:"card-container"});
},{isPage:false,isComponent:true,currentFile:'modules/me/pages/orderdetail/aggredriving/components/card-container/index.js'});require("modules/me/pages/orderdetail/aggredriving/components/card-container/index.js");$gwx8_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_20 || [];
function gz$gwx8_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_20=true;
var x=['./modules/me/pages/orderdetail/aggredriving/components/driver-info/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_20_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/driver-info/index.wxml'] = [$gwx8_XC_20, './modules/me/pages/orderdetail/aggredriving/components/driver-info/index.wxml'];else __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/driver-info/index.wxml'] = $gwx8_XC_20( './modules/me/pages/orderdetail/aggredriving/components/driver-info/index.wxml' );
	;__wxRoute = "modules/me/pages/orderdetail/aggredriving/components/driver-info/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/orderdetail/aggredriving/components/driver-info/index.js";define("modules/me/pages/orderdetail/aggredriving/components/driver-info/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{spName:String,spLogo:String,driverInfo:Object},tmsAutoReport:!0,tmsReportEvents:[],tmsComponentName:"driver-info"});
},{isPage:false,isComponent:true,currentFile:'modules/me/pages/orderdetail/aggredriving/components/driver-info/index.js'});require("modules/me/pages/orderdetail/aggredriving/components/driver-info/index.js");$gwx8_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_21 || [];
function gz$gwx8_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'startAddress']])
Z([3,'callout'])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'fastOrderId']]],[[7],[3,'idleDriverTime']]],[[2,'==='],[[7],[3,'orderState']],[[6],[[6],[[7],[3,'util']],[3,'OrderState']],[3,'estimating_1']]]])
Z([[2,'==='],[[7],[3,'orderState']],[[6],[[6],[[7],[3,'util']],[3,'OrderState']],[3,'pending_201']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'fastOrderId']]],[[2,'==='],[[7],[3,'orderState']],[[6],[[6],[[7],[3,'util']],[3,'OrderState']],[3,'estimating_1']]]])
Z([[2,'!=='],[[7],[3,'orderState']],[[6],[[6],[[7],[3,'util']],[3,'OrderStaet']],[3,'pending_201']]])
Z(z[1])
Z([[2,'&&'],[[7],[3,'distanceInfo']],[[2,'==='],[[7],[3,'orderState']],[[6],[[6],[[7],[3,'util']],[3,'OrderState']],[3,'estimating_1']]]])
Z(z[4])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_21=true;
var x=['./modules/me/pages/orderdetail/aggredriving/components/driving-map/callout/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_21_1()
var oJG=_v()
_(r,oJG)
if(_oz(z,0,e,s,gg)){oJG.wxVkey=1
var oLG=_n('cover-view')
_rz(z,oLG,'class',1,e,s,gg)
var fMG=_v()
_(oLG,fMG)
if(_oz(z,2,e,s,gg)){fMG.wxVkey=1
}
var cNG=_v()
_(oLG,cNG)
if(_oz(z,3,e,s,gg)){cNG.wxVkey=1
}
var hOG=_v()
_(oLG,hOG)
if(_oz(z,4,e,s,gg)){hOG.wxVkey=1
}
fMG.wxXCkey=1
cNG.wxXCkey=1
hOG.wxXCkey=1
_(oJG,oLG)
var xKG=_v()
_(oJG,xKG)
if(_oz(z,5,e,s,gg)){xKG.wxVkey=1
var oPG=_n('cover-view')
_rz(z,oPG,'class',6,e,s,gg)
var cQG=_v()
_(oPG,cQG)
if(_oz(z,7,e,s,gg)){cQG.wxVkey=1
}
var oRG=_v()
_(oPG,oRG)
if(_oz(z,8,e,s,gg)){oRG.wxVkey=1
}
cQG.wxXCkey=1
oRG.wxXCkey=1
_(xKG,oPG)
}
xKG.wxXCkey=1
}
oJG.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/driving-map/callout/index.wxml'] = [$gwx8_XC_21, './modules/me/pages/orderdetail/aggredriving/components/driving-map/callout/index.wxml'];else __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/driving-map/callout/index.wxml'] = $gwx8_XC_21( './modules/me/pages/orderdetail/aggredriving/components/driving-map/callout/index.wxml' );
	;__wxRoute = "modules/me/pages/orderdetail/aggredriving/components/driving-map/callout/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/orderdetail/aggredriving/components/driving-map/callout/index.js";define("modules/me/pages/orderdetail/aggredriving/components/driving-map/callout/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=a(require("../../../../../../../../@babel/runtime/regenerator")),t=require("../../../../../../../../@babel/runtime/helpers/createForOfIteratorHelper"),r=require("../../../../../../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../common/order/const"),i=a(require("../logic/util"));function a(e){return e&&e.__esModule?e:{default:e}}Component({properties:{fastOrderId:String,orderState:{type:Number,observer:function(e){e===n.OrderState.pending_201?this.startPendingTimer():this.stopPendingTimer()}},orderCreateTime:Number,startAddress:Object,endAddress:Object,idleDriverTime:Number,distanceInfo:Object},data:{pendingWaitTime:"00:00"},lifetimes:{detached:function(){this.stopPendingTimer()}},pageLifetimes:{show:function(){this.startPendingTimer()},hide:function(){this.stopPendingTimer()}},methods:{publicMaxSize:function(){var n=this;return r(e.default.mark((function r(){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",new Promise((function(e){var r=n.createSelectorQuery();r.selectAll(".callout-wrap").boundingClientRect(),r.exec((function(r){var n,a=0,o=0,s=t(r);try{for(s.s();!(n=s.n()).done;){var u,d=n.value,c=t(d);try{for(c.s();!(u=c.n()).done;){var m=u.value,l=m.height+i.default.MarkerSize.height;a=Math.max(a,l),o=Math.max(o,m.width)}}catch(e){c.e(e)}finally{c.f()}}}catch(e){s.e(e)}finally{s.f()}e({width:o,height:a})}))})));case 1:case"end":return e.stop()}}),r)})))()},startPendingTimer:function(){var e=this;if(!this.pendingTimer){var t=function(){if(e.data.orderState!==n.OrderState.pending_201)e.stopPendingTimer();else{var t=e.getPendingWaitTime();e.setData({pendingWaitTime:t})}};t(),this.pendingTimer=setInterval((function(){return t()}),1e3)}},stopPendingTimer:function(){this.pendingTimer&&(clearInterval(this.pendingTimer),this.pendingTimer=null)},getPendingWaitTime:function(){var e=this.data.orderCreateTime,t=Math.round(Date.now()/1e3)-e,r=Math.floor(t/60),n=t%60;return"".concat(this.num2Str(r),":").concat(this.num2Str(n))},num2Str:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:2;return e.toString().padStart(t,"0")}},tmsAutoReport:!0,tmsReportEvents:[],tmsComponentName:"callout"});
},{isPage:false,isComponent:true,currentFile:'modules/me/pages/orderdetail/aggredriving/components/driving-map/callout/index.js'});require("modules/me/pages/orderdetail/aggredriving/components/driving-map/callout/index.js");$gwx8_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_22 || [];
function gz$gwx8_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onCalloutTap'])
Z([3,'map'])
Z([[12],[[6],[[7],[3,'util']],[3,'isEnable']],[[5],[[5],[[7],[3,'cardTouching']]],[[7],[3,'orderState']]]])
Z(z[2])
Z(z[1])
Z([[7],[3,'markers']])
Z([[7],[3,'maxScale']])
Z([[12],[[6],[[7],[3,'util']],[3,'showPolylines']],[[5],[[7],[3,'polylines']]]])
Z([[7],[3,'scale']])
Z([1,true])
Z([3,'callout'])
Z([[7],[3,'distanceInfo']])
Z([[7],[3,'endAddress']])
Z([[7],[3,'fastOrderId']])
Z(z[10])
Z([[7],[3,'idleDriverTime']])
Z([[7],[3,'orderCreateTime']])
Z([[7],[3,'orderState']])
Z([[7],[3,'startAddress']])
Z([[2,'==='],[[7],[3,'orderState']],[[6],[[6],[[7],[3,'util']],[3,'OrderState']],[3,'pending_201']]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_22=true;
var x=['./modules/me/pages/orderdetail/aggredriving/components/driving-map/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_22_1()
var aTG=_mz(z,'map',['bind:callouttap',0,'class',1,'enableScroll',1,'enableZoom',2,'id',3,'markers',4,'maxScale',5,'polyline',6,'scale',7,'showLocation',8],[],e,s,gg)
var eVG=_n('cover-view')
_rz(z,eVG,'slot',10,e,s,gg)
var bWG=_mz(z,'cmp-callout',['distanceInfo',11,'endAddress',1,'fastOrderId',2,'id',3,'idleDriverTime',4,'orderCreateTime',5,'orderState',6,'startAddress',7],[],e,s,gg)
_(eVG,bWG)
_(aTG,eVG)
var tUG=_v()
_(aTG,tUG)
if(_oz(z,19,e,s,gg)){tUG.wxVkey=1
}
tUG.wxXCkey=1
_(r,aTG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/driving-map/index.wxml'] = [$gwx8_XC_22, './modules/me/pages/orderdetail/aggredriving/components/driving-map/index.wxml'];else __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/driving-map/index.wxml'] = $gwx8_XC_22( './modules/me/pages/orderdetail/aggredriving/components/driving-map/index.wxml' );
	;__wxRoute = "modules/me/pages/orderdetail/aggredriving/components/driving-map/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/orderdetail/aggredriving/components/driving-map/index.js";define("modules/me/pages/orderdetail/aggredriving/components/driving-map/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../@babel/runtime/helpers/slicedToArray"),t=u(require("../../../../../../../@babel/runtime/regenerator")),r=require("../../../../../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../common/order/const"),i=require("../../common/driver/api"),a=require("./logic/direction"),s=require("./logic/controller"),d=require("../../logic/const"),o=u(require("./logic/util"));function u(e){return e&&e.__esModule?e:{default:e}}var c=function(e){return e.addressChange="addressChange",e.distanceInfoChange="distanceInfoChange",e}(c||{});Component({properties:{orderId:String,fastOrderId:String,cardTouching:Boolean,orderState:Number,orderCreateTime:Number,headerHeight:Number,startAddress:Object,endAddress:Object,idleDriverTime:Number,distanceInfo:Object},data:{markers:[],idleDriverTime:0,scale:17,maxScale:17,polylines:[]},lifetimes:{attached:function(){this.mapCtx=wx.createMapContext("map",this)},detached:function(){this.abortDriving()}},pageLifetimes:{show:function(){this.resumeDriving()},hide:function(){this.pauseDriving()}},methods:{publicCurrLoc:function(){var e=this;return r(t.default.mark((function r(){return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:e.includePoints(!0);case 1:case"end":return t.stop()}}),r)})))()},publicUpdate:function(e){switch(e){case d.MapUpdateType.init:case d.MapUpdateType.address:case d.MapUpdateType.orderState:this.pathPlan();break;case d.MapUpdateType.size:this.includePoints(!0)}},pathPlan:function(){var e=this.data,t=e.startAddress,r=e.endAddress,i=e.orderState;if(t&&r&&i!==n.OrderState.unknown_0)return i===n.OrderState.estimating_1?(this.abortDriving(),void this.updateEstimating()):i===n.OrderState.pending_201?(this.abortDriving(),this.setData({polylines:[]}),this.moveToLocation(t),void this.updateMarker()):o.default.isRunning(i)?void this.startDriving():(this.abortDriving(),void this.drivingFinished());this.abortDriving()},updateEstimating:function(){var n=this;return r(t.default.mark((function r(){var s,d,o,u,l,p,h,f,v,g;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n.updateMarker(),s=n.data,d=s.startAddress,o=s.endAddress,t.next=4,Promise.all([(0,a.getDrivingRoute)(d,o,[],!0),(0,i.getIdleDrivers)(d)]);case 4:u=t.sent,l=e(u,2),p=l[0],h=l[1],f=p.distanceInfo,v=p.polylines,n.triggerEvent(c.distanceInfoChange,{distanceInfo:f}),g=(null==h?void 0:h.driverNumbers)||10,n.setData({polylines:v,idleDriverTime:g},(function(){n.includePoints()}));case 12:case"end":return t.stop()}}),r)})))()},drivingFinished:function(){var e=this;return r(t.default.mark((function r(){var n,i,s,d,o;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.updateMarker(),n=e.data,i=n.startAddress,s=n.endAddress,t.next=4,(0,a.getDrivingRoute)(i,s,[],!1);case 4:d=t.sent,o=d.polylines,e.setData({polylines:o});case 7:case"end":return t.stop()}}),r)})))()},abortDriving:function(){this.controller&&(this.controller.pauseDriving(),this.controller=null)},startDriving:function(){var e,t=this,r=this.data,n=r.orderState,i=r.orderId,a=r.startAddress,d=r.endAddress;(null===(e=this.controller)||void 0===e?void 0:e.orderState)!==n&&this.abortDriving(),this.controller||(this.controller=new s.Controller({orderId:i,orderState:n,startAddress:a,endAddress:d,mapCtx:this.mapCtx,includePoints:function(){return t.includePoints()},updatePolylines:function(e){return t.setData({polylines:e})},updateMarkers:function(e){return t.setData({markers:e})}})),this.controller.resumeDriving()},resumeDriving:function(){this.controller&&this.controller.resumeDriving()},pauseDriving:function(){this.controller&&this.controller.pauseDriving()},moveToLocation:function(e){var t=this,r=e.longitude,i=e.latitude;this.mapCtx.moveToLocation({longitude:r,latitude:i}),this.setData({scale:17}),setTimeout((function(){t.data.orderState===n.OrderState.pending_201&&t.mapCtx.moveToLocation({longitude:r,latitude:i})}),1e3)},onCalloutTap:function(e){var t=this,r=e.markerId,i=this.data,a=i.fastOrderId,s=i.cardTouching,d=i.orderState;if(!a&&!s&&d===n.OrderState.estimating_1){var u=this.data,l=u.startAddress,p=u.endAddress,h=r===o.default.MarkerId.start,f=h?l:p;o.default.reselectAddress(h,f).then((function(e){t.triggerEvent(c.addressChange,{startAddress:h?e:l,endAddress:h?p:e})}))}},updateMarker:function(){var e=this.data,t=e.startAddress,r=e.endAddress,i=e.orderState;if(i!==n.OrderState.unknown_0){var a=[o.default.getMarker(o.default.MarkerId.start,t)];i!==n.OrderState.pending_201&&a.push(o.default.getMarker(o.default.MarkerId.end,r)),this.setData({markers:a}),this.includePoints()}},includePoints:function(){var e=arguments,n=this;return r(t.default.mark((function r(){var i,a,s,d,u;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if((i=e.length>0&&void 0!==e[0]&&e[0])||!(n.data.markers.length<2)){t.next=3;break}return t.abrupt("return");case 3:return n.includeCount=n.includeCount||0,n.includeCount+=1,a=n.includeCount,t.next=8,n.selectComponent("#callout").publicMaxSize();case 8:if(s=t.sent,a!==n.includeCount){t.next=14;break}return d=n.data.headerHeight,u=o.default.getIncludePadding(d,s),t.next=14,n.invokeIncludePoints(u,i);case 14:case"end":return t.stop()}}),r)})))()},invokeIncludePoints:function(e,n){var i=this;return r(t.default.mark((function r(){var a,s;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,i.prevIncludePromise;case 2:if(!((a=i.data.markers).length<=1)){t.next=5;break}return t.abrupt("return");case 5:if(s=JSON.stringify({points:a,padding:e}),n||i.prevInclude!==s){t.next=8;break}return t.abrupt("return");case 8:i.prevInclude=s,i.prevIncludePromise=new Promise((function(t){var r={padding:e,points:a,success:t,fail:t};i.mapCtx.includePoints(r)}));case 10:case"end":return t.stop()}}),r)})))()}},tmsAutoReport:!0,tmsReportEvents:[{name:"onCalloutTap",type:"bind:callouttap"}],tmsComponentName:"driving-map"});
},{isPage:false,isComponent:true,currentFile:'modules/me/pages/orderdetail/aggredriving/components/driving-map/index.js'});require("modules/me/pages/orderdetail/aggredriving/components/driving-map/index.js");$gwx8_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_23 || [];
function gz$gwx8_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[7],[3,'isUpdate']],[1,'bottom'],[1,'center']])
Z([[2,'!'],[[7],[3,'loading']]])
Z([1,false])
Z(z[2])
Z([a,[3,'agreement-modal '],[[2,'?:'],[[7],[3,'isUpdate']],[1,'update-modal'],[1,'']]])
Z([[7],[3,'isUpdate']])
Z([1,true])
Z([[2,'!'],[[7],[3,'isUpdate']]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_23=true;
var x=['./modules/me/pages/orderdetail/aggredriving/components/estimate-card/agreement/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_23_1()
var xYG=_mz(z,'tms-popup',['position',0,'show',1,'showCloseIcon',1,'tapMaskClose',2],[],e,s,gg)
var oZG=_n('view')
_rz(z,oZG,'class',4,e,s,gg)
var f1G=_v()
_(oZG,f1G)
if(_oz(z,5,e,s,gg)){f1G.wxVkey=1
}
else{f1G.wxVkey=2
var h3G=_n('cmp-agreement')
_rz(z,h3G,'isModal',6,e,s,gg)
_(f1G,h3G)
}
var c2G=_v()
_(oZG,c2G)
if(_oz(z,7,e,s,gg)){c2G.wxVkey=1
}
f1G.wxXCkey=1
f1G.wxXCkey=3
c2G.wxXCkey=1
_(xYG,oZG)
_(r,xYG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/estimate-card/agreement/index.wxml'] = [$gwx8_XC_23, './modules/me/pages/orderdetail/aggredriving/components/estimate-card/agreement/index.wxml'];else __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/estimate-card/agreement/index.wxml'] = $gwx8_XC_23( './modules/me/pages/orderdetail/aggredriving/components/estimate-card/agreement/index.wxml' );
	;__wxRoute = "modules/me/pages/orderdetail/aggredriving/components/estimate-card/agreement/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/orderdetail/aggredriving/components/estimate-card/agreement/index.js";define("modules/me/pages/orderdetail/aggredriving/components/estimate-card/agreement/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=o(require("../../../../../../../../@babel/runtime/regenerator")),t=require("../../../../../../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../common/user"),r=require("../../../common/route/const"),a=o(require("../../../../../../common/PlatformUtils"));function o(e){return e&&e.__esModule?e:{default:e}}var i=function(e){return e.agree="agree",e.reject="reject",e}(i||{});Component({data:{loading:!0,isUpdate:!1},lifetimes:{attached:function(){var r=this;return t(e.default.mark((function t(){var a;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,n.getAgreementVersion)();case 2:a=e.sent,r.setData({loading:!1,isUpdate:a>0});case 4:case"end":return e.stop()}}),t)})))()}},methods:{onAgreeTap:function(){var r=this;return t(e.default.mark((function t(){var a;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r.requesting){e.next=7;break}return r.requesting=!0,e.next=4,(0,n.signAgreement)();case 4:a=e.sent,r.requesting=!1,a&&r.triggerEvent(i.agree);case 7:case"end":return e.stop()}}),t)})))()},onRejectTap:function(){this.triggerEvent(i.reject)},onLinkTap:function(){a.default.openEmbeddedSinanMp(r.PageUrl.agreement)}},tmsAutoReport:!0,tmsReportEvents:[{name:"onLinkTap",type:"bind:tap"},{name:"onRejectTap",type:"bind:tap"},{name:"onAgreeTap",type:"bind:tap"}],tmsComponentName:"agreement"});
},{isPage:false,isComponent:true,currentFile:'modules/me/pages/orderdetail/aggredriving/components/estimate-card/agreement/index.js'});require("modules/me/pages/orderdetail/aggredriving/components/estimate-card/agreement/index.js");$gwx8_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_24 || [];
function gz$gwx8_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'estimate-card'])
Z([[2,'||'],[[7],[3,'notOpenCity']],[[7],[3,'serviceError']]])
Z([[2,'||'],[[7],[3,'loading']],[[7],[3,'autoCreateOrder']]])
Z([[6],[[7],[3,'items']],[3,'length']])
Z([3,'onSubmitTap'])
Z([3,'onUpdateItems'])
Z([[7],[3,'estimateParams']])
Z([[7],[3,'items']])
Z([[7],[3,'agreementNotSigned']])
Z([3,'onAgreementAgree'])
Z([3,'onAgreementReject'])
Z([3,'phonePopup'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_24=true;
var x=['./modules/me/pages/orderdetail/aggredriving/components/estimate-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_24_1()
var o6G=_n('view')
_rz(z,o6G,'class',0,e,s,gg)
var l7G=_v()
_(o6G,l7G)
if(_oz(z,1,e,s,gg)){l7G.wxVkey=1
}
else if(_oz(z,2,e,s,gg)){l7G.wxVkey=2
}
else if(_oz(z,3,e,s,gg)){l7G.wxVkey=3
var a8G=_mz(z,'cmp-provider-selector',['bind:submitTap',4,'bind:updateItems',1,'estimateParams',2,'items',3],[],e,s,gg)
_(l7G,a8G)
}
l7G.wxXCkey=1
l7G.wxXCkey=3
_(r,o6G)
var c5G=_v()
_(r,c5G)
if(_oz(z,8,e,s,gg)){c5G.wxVkey=1
var t9G=_mz(z,'cmp-agreement',['bind:agree',9,'bind:reject',1],[],e,s,gg)
_(c5G,t9G)
}
var e0G=_n('cmp-phone-popup')
_rz(z,e0G,'id',11,e,s,gg)
_(r,e0G)
c5G.wxXCkey=1
c5G.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/estimate-card/index.wxml'] = [$gwx8_XC_24, './modules/me/pages/orderdetail/aggredriving/components/estimate-card/index.wxml'];else __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/estimate-card/index.wxml'] = $gwx8_XC_24( './modules/me/pages/orderdetail/aggredriving/components/estimate-card/index.wxml' );
	;__wxRoute = "modules/me/pages/orderdetail/aggredriving/components/estimate-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/orderdetail/aggredriving/components/estimate-card/index.js";define("modules/me/pages/orderdetail/aggredriving/components/estimate-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../@babel/runtime/helpers/createForOfIteratorHelper"),t=o(require("../../../../../../../@babel/runtime/regenerator")),r=require("../../../../../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../common/order/estimate"),n=require("../../common/order/api"),s=require("../../common/location/api"),i=o(require("./util"));function o(e){return e&&e.__esModule?e:{default:e}}var d=getApp().tms,u=function(e){return e.createdOrder="createdOrder",e.heightChange="heightChange",e.autoCreateOrderFail="autoCreateOrderFail",e}(u||{});Component({properties:{autoCreateOrder:Boolean,spId:Number,orderSourceType:Number,saasCode:String,startAddress:Object,endAddress:Object,distanceInfo:Object,qqMapUserId:String,autoSelectSpIds:Array},observers:{"startAddress,endAddress,distanceInfo":function(){this.getEstimateInfo()},autoCreateOrder:function(e){e&&this.checkUserPhone()}},lifetimes:{attached:function(){this.getEstimateInfo()}},data:{loading:!0,estimateParams:null,items:[],notOpenCity:!1,serviceError:!1,agreementNotSigned:!1},methods:{getEstimateInfo:function(){var e=this;return r(t.default.mark((function r(){var n,i,o,d,c;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!(e.requesting||e.data.autoCreateOrder&&!e.isBindPhone)){t.next=2;break}return t.abrupt("return");case 2:if(e.requesting=!0,e.setData({loading:!0,notOpenCity:!1,serviceError:!1,items:[]},(function(){e.triggerEvent(u.heightChange)})),e.data.distanceInfo){t.next=7;break}return e.requesting=!1,t.abrupt("return");case 7:return(0,s.cachedHistory)(e.data.endAddress),n=e.getEstimateParams(),t.next=11,(0,a.getEstimate)(n);case 11:i=t.sent,o=i.notOpenCity,d=i.serviceError,c=i.items,e.requesting=!1,e.initItemsSelect(c),e.setData({loading:!1,notOpenCity:o,serviceError:d,estimateParams:n,items:c},(function(){e.triggerEvent(u.heightChange),e.autoCreateOrder()}));case 18:case"end":return t.stop()}}),r)})))()},initItemsSelect:function(t){var r,a=this.data.autoSelectSpIds,n=e(t);try{for(n.s();!(r=n.n()).done;){var s=r.value,i=0===a.length,o=-1!==a.indexOf(s.spId);s.select=i||o}}catch(e){n.e(e)}finally{n.f()}t.some((function(e){return e.select}))||(t[0].select=!0)},checkUserPhone:function(){var e=this;return r(t.default.mark((function r(){var a;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.selectComponent("#phonePopup"),t.next=3,a.publicCheckPhone();case 3:if(!t.sent){t.next=8;break}return e.isBindPhone=!0,e.getEstimateInfo(),t.abrupt("return");case 8:return t.next=10,a.publicShowPhonePopup();case 10:if(!t.sent){t.next=15;break}return e.isBindPhone=!0,e.getEstimateInfo(),t.abrupt("return");case 15:wx.navigateBack();case 16:case"end":return t.stop()}}),r)})))()},autoCreateOrder:function(){this.data.autoCreateOrder&&(this.data.items.length?this.onSubmitTap():this.triggerEvent(u.autoCreateOrderFail))},getEstimateParams:function(){return{startAddress:this.data.startAddress,endAddress:this.data.endAddress,distance:this.data.distanceInfo.distance,duration:this.data.distanceInfo.duration,spId:this.data.spId,saasCode:this.data.saasCode,orderSourceType:this.data.orderSourceType,checkOpenCity:!this.data.qqMapUserId}},onMoreTap:function(){wx.redirectTo({url:d.getHomePage().path})},onRetryTap:function(){this.getEstimateInfo()},onUpdateItems:function(e){var t=e.detail.items;this.setData({items:t})},onSubmitTap:function(){var e=this;return r(t.default.mark((function r(){var s,o,d,c,m,p,g,h;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return s=e.data,o=s.items,d=s.estimateParams,c=s.qqMapUserId,m=s.autoCreateOrder,t.next=3,i.default.createNewOrder(d,o,c,!m);case 3:if(!(p=t.sent).agreementNotSigned){t.next=7;break}return e.setData({agreementNotSigned:!0}),t.abrupt("return");case 7:if(!p.success){t.next=11;break}return(0,a.cacheEstimateInfo)(p.orderId,d,o),e.triggerEvent(u.createdOrder,{orderId:p.orderId}),t.abrupt("return");case 11:if(!p.isUndone&&!p.isUnpaid){t.next=18;break}return t.next=14,(0,n.getUndoneOrder)();case 14:return g=t.sent,h=g.orderId,e.triggerEvent(u.createdOrder,{orderId:h}),t.abrupt("return");case 18:m&&e.triggerEvent(u.autoCreateOrderFail);case 19:case"end":return t.stop()}}),r)})))()},onAgreementAgree:function(){this.setData({agreementNotSigned:!1}),this.onSubmitTap()},onAgreementReject:function(){this.setData({agreementNotSigned:!1}),this.data.autoCreateOrder&&this.triggerEvent(u.autoCreateOrderFail)}},tmsAutoReport:!0,tmsReportEvents:[{name:"onMoreTap",type:"bind:tap"},{name:"onRetryTap",type:"bind:tap"},{name:"onUpdateItems",type:"bind:updateItems"},{name:"onSubmitTap",type:"bind:submitTap"},{name:"onAgreementAgree",type:"bind:agree"},{name:"onAgreementReject",type:"bind:reject"}],tmsComponentName:"estimate-card"});
},{isPage:false,isComponent:true,currentFile:'modules/me/pages/orderdetail/aggredriving/components/estimate-card/index.js'});require("modules/me/pages/orderdetail/aggredriving/components/estimate-card/index.js");$gwx8_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_25 || [];
function gz$gwx8_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'estimateInfo']])
Z([1,false])
Z([[6],[[6],[[7],[3,'estimateInfo']],[3,'rawData']],[3,'origin']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_25=true;
var x=['./modules/me/pages/orderdetail/aggredriving/components/fastorder-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_25_1()
var oBH=_mz(z,'cmp-provider',['item',0,'showCheckbox',1,'startAddress',1],[],e,s,gg)
_(r,oBH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/fastorder-card/index.wxml'] = [$gwx8_XC_25, './modules/me/pages/orderdetail/aggredriving/components/fastorder-card/index.wxml'];else __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/fastorder-card/index.wxml'] = $gwx8_XC_25( './modules/me/pages/orderdetail/aggredriving/components/fastorder-card/index.wxml' );
	;__wxRoute = "modules/me/pages/orderdetail/aggredriving/components/fastorder-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/orderdetail/aggredriving/components/fastorder-card/index.js";define("modules/me/pages/orderdetail/aggredriving/components/fastorder-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,r=(e=require("../../../../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},t=require("../../../../../../../@babel/runtime/helpers/slicedToArray"),n=require("../../../../../../../@babel/runtime/helpers/asyncToGenerator"),a=function(e){if(e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=u();if(r&&r.has(e))return r.get(e);var t={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var a in e)if(Object.prototype.hasOwnProperty.call(e,a)){var o=n?Object.getOwnPropertyDescriptor(e,a):null;o&&(o.get||o.set)?Object.defineProperty(t,a,o):t[a]=e[a]}t.default=e,r&&r.set(e,t);return t}(require("../../common/order/fast")),o=require("../../common/driver/api"),i=require("../../common/config/const"),s=require("../../common/order/const");function u(){if("function"!=typeof WeakMap)return null;var e=new WeakMap;return u=function(){return e},e}var d=function(e){return e.createdOrder="createdOrder",e.heightChange="heightChange",e}(d||{});Component({properties:{fastOrderId:String},data:{spId:i.ProviderId.unknown_0,saasCode:"",orderSourceType:s.OrderSourceType.unknown_0,driverInfo:null,estimateInfo:null},lifetimes:{attached:function(){this.init()}},methods:{init:function(){var e=this;return n(r.default.mark((function n(){var i,s,u,c,f,p,l,m,g;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return i=e.data.fastOrderId,r.next=3,a.getUndoneFastOrder();case 3:return s=r.sent,u=s.spId,c=s.saasCode,f=s.orderSourceType,r.next=9,Promise.all([(0,o.getDriverInfo)(u,c,f),a.getFastEstimate(i)]);case 9:p=r.sent,l=t(p,2),m=l[0],g=l[1],e.setData({spId:u,saasCode:c,orderSourceType:f,driverInfo:m,estimateInfo:g},(function(){e.triggerEvent(d.heightChange)}));case 14:case"end":return r.stop()}}),n)})))()},onCancelTap:function(){var e=this;return n(r.default.mark((function t(){return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(e.requesting){r.next=6;break}return e.requesting=!0,r.next=4,a.cancelFastOrder(e.data.fastOrderId);case 4:e.requesting=!1,wx.navigateBack();case 6:case"end":return r.stop()}}),t)})))()},onModifyTap:function(){var e=this;return n(r.default.mark((function t(){return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(e.requesting){r.next=6;break}return e.requesting=!0,r.next=4,a.modifyFastOrder(e.data.fastOrderId);case 4:e.requesting=!1,wx.navigateBack();case 6:case"end":return r.stop()}}),t)})))()},onConfirmTap:function(){var e=this;return n(r.default.mark((function t(){var n;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(e.requesting){r.next=7;break}return e.requesting=!0,r.next=4,a.confirmFastCreate({fastOrderId:e.data.fastOrderId,orderSourceType:e.data.orderSourceType,spId:e.data.spId,saasCode:e.data.saasCode,estimateInfo:e.data.estimateInfo});case 4:n=r.sent,e.requesting=!1,n?e.triggerEvent(d.createdOrder,{orderId:n}):wx.navigateBack();case 7:case"end":return r.stop()}}),t)})))()}},tmsAutoReport:!0,tmsReportEvents:[{name:"onCancelTap",type:"bind:tap"},{name:"onModifyTap",type:"bind:tap"},{name:"onConfirmTap",type:"bind:tap"}],tmsComponentName:"fastorder-card"});
},{isPage:false,isComponent:true,currentFile:'modules/me/pages/orderdetail/aggredriving/components/fastorder-card/index.js'});require("modules/me/pages/orderdetail/aggredriving/components/fastorder-card/index.js");$gwx8_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_26 || [];
function gz$gwx8_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'followInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_26=true;
var x=['./modules/me/pages/orderdetail/aggredriving/components/follow-notice/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_26_1()
var oDH=_v()
_(r,oDH)
if(_oz(z,0,e,s,gg)){oDH.wxVkey=1
}
oDH.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/follow-notice/index.wxml'] = [$gwx8_XC_26, './modules/me/pages/orderdetail/aggredriving/components/follow-notice/index.wxml'];else __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/follow-notice/index.wxml'] = $gwx8_XC_26( './modules/me/pages/orderdetail/aggredriving/components/follow-notice/index.wxml' );
	;__wxRoute = "modules/me/pages/orderdetail/aggredriving/components/follow-notice/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/orderdetail/aggredriving/components/follow-notice/index.js";define("modules/me/pages/orderdetail/aggredriving/components/follow-notice/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=(t=require("../../../../../../../@babel/runtime/regenerator"))&&t.__esModule?t:{default:t},n=require("../../../../../../../@babel/runtime/helpers/asyncToGenerator"),o=require("../../common/navbar"),r=require("../../common/follow"),a=require("../../common/route/api");var i=getApp().tms,u=function(t){return t.cardTouch="cardTouch",t.heightChange="heightChange",t}(u||{}),h=i.rpxToPx(10),c=!1;Component({data:{top:(0,o.getNavbarOffsetHeight)()+h,followInfo:null},pageLifetimes:{show:function(){var t=this;return n(e.default.mark((function n(){var o,a;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(c){e.next=5;break}return e.next=3,(0,r.getFollowStatus)();case 3:null!==(o=e.sent)&&(a=o?null:(0,r.getFollowInfo)(),t.setData({followInfo:a},(function(){return t.reportHeight()})));case 5:case"end":return e.stop()}}),n)})))()}},methods:{onBarTap:function(){(0,a.openH5Page)(this.data.followInfo.h5Url)},onCloseTap:function(){var t=this;c=!0,this.setData({followInfo:null},(function(){return t.reportHeight()}))},onTouchStart:function(){clearTimeout(this.touchEndTimer),this.triggerEvent(u.cardTouch,{isStart:!0})},onTouchEnd:function(){var t=this;this.touchEndTimer=setTimeout((function(){t.triggerEvent(u.cardTouch,{isStart:!1})}),500)},reportHeight:function(){var t=this;if(this.data.followInfo){var e=this.createSelectorQuery();e.select(".follow-bar").boundingClientRect(),e.exec((function(e){var n=e[0].height+h;t.triggerEvent(u.heightChange,{height:n})}))}else this.triggerEvent(u.heightChange,{height:0})}},tmsAutoReport:!0,tmsReportEvents:[{name:"onBarTap",type:"bind:tap"},{name:"onTouchStart",type:"bind:touchstart"},{name:"onTouchEnd",type:"bind:touchend"},{name:"onCloseTap",type:"catch:tap"}],tmsComponentName:"follow-notice"});
},{isPage:false,isComponent:true,currentFile:'modules/me/pages/orderdetail/aggredriving/components/follow-notice/index.js'});require("modules/me/pages/orderdetail/aggredriving/components/follow-notice/index.js");$gwx8_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_27 || [];
function gz$gwx8_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'orderInfo']])
Z([3,'just-cancel-card'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_27=true;
var x=['./modules/me/pages/orderdetail/aggredriving/components/just-cancel-card/index.wxml','./dispatch-failed.wxml','./driver-cancel.wxml','./user-cancel.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_27_1()
var cFH=_v()
_(r,cFH)
if(_oz(z,0,e,s,gg)){cFH.wxVkey=1
var hGH=_n('view')
_rz(z,hGH,'class',1,e,s,gg)
var oHH=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,hGH,gg);
_ic(x[2],e_,x[0],e,s,hGH,gg);
_ic(x[3],e_,x[0],e,s,hGH,gg);
oHH.pop()
oHH.pop()
oHH.pop()
_(cFH,hGH)
}
cFH.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/just-cancel-card/index.wxml'] = [$gwx8_XC_27, './modules/me/pages/orderdetail/aggredriving/components/just-cancel-card/index.wxml'];else __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/just-cancel-card/index.wxml'] = $gwx8_XC_27( './modules/me/pages/orderdetail/aggredriving/components/just-cancel-card/index.wxml' );
	;__wxRoute = "modules/me/pages/orderdetail/aggredriving/components/just-cancel-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/orderdetail/aggredriving/components/just-cancel-card/index.js";define("modules/me/pages/orderdetail/aggredriving/components/just-cancel-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../common/order/const"),r=require("../../common/route/const"),o=require("../../common/route/api"),n=require("../../logic/util"),i=(e=require("../../../../../common/PlatformUtils"))&&e.__esModule?e:{default:e};var a=function(e){return e.reorder="reorder",e}(a||{});Component({properties:{orderInfo:Object,startAddress:Object,endAddress:Object},data:{countDown:10},lifetimes:{attached:function(){this.startTimer()},detached:function(){this.stopTimer()}},methods:{startTimer:function(){var e=this;-1!==[t.OrderState.driverCancelled_920,t.OrderState.serviceCancelled_930].indexOf(this.data.orderInfo.orderState)&&(this.timer=setInterval((function(){var t=e.data.countDown-1;t>0?e.setData({countDown:t}):(e.stopTimer(),e.triggerEvent(a.reorder))}),1e3))},stopTimer:function(){this.timer&&(clearInterval(this.timer),this.timer=null)},onBackTap:function(){this.stopTimer(),(0,o.gotoDrivingHome)()},onReorderTap:function(){this.stopTimer(),this.triggerEvent(a.reorder)},onServiceTap:function(){(0,n.callSpServicePhone)(this.data.orderInfo.spPhone)},onPoliceTap:function(){i.default.openEmbeddedSinanMp(r.PageUrl.callpolice)}},tmsAutoReport:!0,tmsReportEvents:[{name:"onBackTap",type:"bind:tap"},{name:"onReorderTap",type:"bind:tap"}],tmsComponentName:"just-cancel-card"});
},{isPage:false,isComponent:true,currentFile:'modules/me/pages/orderdetail/aggredriving/components/just-cancel-card/index.js'});require("modules/me/pages/orderdetail/aggredriving/components/just-cancel-card/index.js");$gwx8_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_28 || [];
function gz$gwx8_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'navbar-content'])
Z([[7],[3,'showHomeBtn']])
Z([[2,'!'],[[2,'!'],[[7],[3,'title']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_28=true;
var x=['./modules/me/pages/orderdetail/aggredriving/components/navbar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_28_1()
var oJH=_n('view')
_rz(z,oJH,'class',0,e,s,gg)
var lKH=_v()
_(oJH,lKH)
if(_oz(z,1,e,s,gg)){lKH.wxVkey=1
}
var aLH=_v()
_(oJH,aLH)
if(_oz(z,2,e,s,gg)){aLH.wxVkey=1
}
lKH.wxXCkey=1
aLH.wxXCkey=1
_(r,oJH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/navbar/index.wxml'] = [$gwx8_XC_28, './modules/me/pages/orderdetail/aggredriving/components/navbar/index.wxml'];else __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/navbar/index.wxml'] = $gwx8_XC_28( './modules/me/pages/orderdetail/aggredriving/components/navbar/index.wxml' );
	;__wxRoute = "modules/me/pages/orderdetail/aggredriving/components/navbar/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/orderdetail/aggredriving/components/navbar/index.js";define("modules/me/pages/orderdetail/aggredriving/components/navbar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../common/route/api"),e=require("../../common/navbar"),a=function(t){return t.backTap="backTap",t}(a||{});Component({properties:{float:{type:Boolean,value:!1},showHomeBtn:{type:Boolean,value:!1},title:{type:String,value:""},fontColor:{type:String,value:"#000"},background:{type:String,value:"transparent"}},data:{navbarStyle:(0,e.getNavbarStyle)()},methods:{onBackTap:function(){var t=!1,e={preventDefault:function(){t=!0},back:function(){wx.navigateBack()}};this.triggerEvent(a.backTap,{event:e}),t||e.back()},onHomeTap:function(){(0,t.gotoMiniprogramHome)()}},tmsAutoReport:!0,tmsReportEvents:[{name:"onBackTap",type:"bind:tap"},{name:"onHomeTap",type:"bind:tap"}],tmsComponentName:"navbar"});
},{isPage:false,isComponent:true,currentFile:'modules/me/pages/orderdetail/aggredriving/components/navbar/index.js'});require("modules/me/pages/orderdetail/aggredriving/components/navbar/index.js");$gwx8_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_29 || [];
function gz$gwx8_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([[7],[3,'appendItems']])
Z([3,'onSubmitTap'])
Z([3,'onUpdateItems'])
Z([[7],[3,'estimateParams']])
Z([1,true])
Z([[7],[3,'items']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_29=true;
var x=['./modules/me/pages/orderdetail/aggredriving/components/pending-card/append/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_29_1()
var eNH=_v()
_(r,eNH)
if(_oz(z,0,e,s,gg)){eNH.wxVkey=1
var bOH=_mz(z,'cmp-provider-selector',['appendItems',1,'bind:submitTap',1,'bind:updateItems',2,'estimateParams',3,'isAppend',4,'items',5],[],e,s,gg)
_(eNH,bOH)
}
eNH.wxXCkey=1
eNH.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/pending-card/append/index.wxml'] = [$gwx8_XC_29, './modules/me/pages/orderdetail/aggredriving/components/pending-card/append/index.wxml'];else __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/pending-card/append/index.wxml'] = $gwx8_XC_29( './modules/me/pages/orderdetail/aggredriving/components/pending-card/append/index.wxml' );
	;__wxRoute = "modules/me/pages/orderdetail/aggredriving/components/pending-card/append/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/orderdetail/aggredriving/components/pending-card/append/index.js";define("modules/me/pages/orderdetail/aggredriving/components/pending-card/append/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../../../../../@babel/runtime/helpers/createForOfIteratorHelper"),n=(e=require("../../../../../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},i=require("../../../../../../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../../../../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../common/config/api"),s=require("../../../common/order/create"),o=require("../../../common/order/estimate");var d=function(e){return e.visibleChange="visibleChange",e.appendSp="appendSp",e}(d||{});Component({properties:{visible:Boolean,orderInfo:Object},data:{estimateParams:null,items:[],appendItems:[],distanceInfo:null,createTime:null},lifetimes:{attached:function(){this.init()},detached:function(){this.stopPendingTimer()}},pageLifetimes:{show:function(){this.init()},hide:function(){this.stopPendingTimer()}},methods:{init:function(){var e,t=(0,o.getEstimateInfoCache)(this.data.orderInfo.orderId),n=t.items.filter((function(e){return!e.select})).map((function(e){return r(r({},e),{},{select:!0})}));(null===(e=this.data.appendItems)||void 0===e?void 0:e.length)!==n.length&&this.setData({estimateParams:t.params,distanceInfo:t.distanceInfo,items:t.items,appendItems:n,createTime:t.createTime}),this.data.visible&&0===n.length&&this.triggerEvent(d.visibleChange,{visible:!1}),this.startPendingTimer()},startPendingTimer:function(){var e=this,t=this.data,n=t.appendItems,i=t.visible;!this.pendingTimer&&!i&&n.length>0&&(this.checkPendingTime(),this.pendingTimer=setInterval((function(){return e.checkPendingTime()}),1e3))},stopPendingTimer:function(){this.pendingTimer&&(clearInterval(this.pendingTimer),this.pendingTimer=null)},checkPendingTime:function(){var e=this;return i(n.default.mark((function t(){var i,r,s,o,c;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=e.data,r=i.createTime,s=i.orderInfo,t.next=3,(0,a.getDriveSetting)(s.origin);case 3:o=t.sent,c=o.addSpWaitTime,Date.now()/1e3-r>c&&(e.stopPendingTimer(),e.triggerEvent(d.visibleChange,{visible:!0}));case 7:case"end":return t.stop()}}),t)})))()},onUpdateItems:function(e){var t=e.detail.appendItems;this.setData({appendItems:t})},onSubmitTap:function(){var e=this;return i(n.default.mark((function i(){var r,a,c,m,p,u,l,f,h,g;return n.default.wrap((function(i){for(;;)switch(i.prev=i.next){case 0:return r=e.data,a=r.orderInfo,c=r.items,m=r.appendItems,p=r.estimateParams,u=m.filter((function(e){return e.select})),wx.showLoading({title:"追加司机中...",mask:!0}),i.next=5,(0,s.supplyOrderSpRecord)(a.orderId,u);case 5:if(l=i.sent,wx.hideLoading(),!l){i.next=27;break}f=t(c),i.prev=9,g=n.default.mark((function e(){var t;return n.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:t=h.value,u.some((function(e){return e.index===t.index}))&&(t.select=!0);case 2:case"end":return e.stop()}}),e)})),f.s();case 12:if((h=f.n()).done){i.next=16;break}return i.delegateYield(g(),"t0",14);case 14:i.next=12;break;case 16:i.next=21;break;case 18:i.prev=18,i.t1=i.catch(9),f.e(i.t1);case 21:return i.prev=21,f.f(),i.finish(21);case 24:(0,o.cacheEstimateInfo)(a.orderId,p,c),e.triggerEvent(d.appendSp),e.init();case 27:case"end":return i.stop()}}),i,null,[[9,18,21,24]])})))()}},tmsAutoReport:!0,tmsReportEvents:[{name:"onUpdateItems",type:"bind:updateItems"},{name:"onSubmitTap",type:"bind:submitTap"}],tmsComponentName:"append"});
},{isPage:false,isComponent:true,currentFile:'modules/me/pages/orderdetail/aggredriving/components/pending-card/append/index.js'});require("modules/me/pages/orderdetail/aggredriving/components/pending-card/append/index.js");$gwx8_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_30 || [];
function gz$gwx8_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'pending-card '],[[2,'?:'],[[7],[3,'showAppendSp']],[1,'show-append-sp'],[1,'']]])
Z([[7],[3,'endAddress']])
Z([[7],[3,'startAddress']])
Z([[6],[[7],[3,'selectSpList']],[3,'length']])
Z([3,'onUnfoldTap'])
Z([3,'select-providers'])
Z([3,'hover'])
Z(z[3])
Z([3,'onAppendSp'])
Z([3,'onAppendSpVisible'])
Z([[7],[3,'distanceInfo']])
Z(z[1])
Z([[7],[3,'orderInfo']])
Z(z[2])
Z([[7],[3,'showAppendSp']])
Z([[7],[3,'selectSpList']])
Z([[7],[3,'showSpModal']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_30=true;
var x=['./modules/me/pages/orderdetail/aggredriving/components/pending-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_30_1()
var xQH=_n('view')
_rz(z,xQH,'class',0,e,s,gg)
var fSH=_mz(z,'cmp-address-bar',['endAddress',1,'startAddress',1],[],e,s,gg)
_(xQH,fSH)
var oRH=_v()
_(xQH,oRH)
if(_oz(z,3,e,s,gg)){oRH.wxVkey=1
var cTH=_mz(z,'view',['bind:tap',4,'class',1,'hoverClass',2],[],e,s,gg)
var hUH=_v()
_(cTH,hUH)
if(_oz(z,7,e,s,gg)){hUH.wxVkey=1
}
hUH.wxXCkey=1
_(oRH,cTH)
}
var oVH=_mz(z,'cmp-append',['bind:appendSp',8,'bind:visibleChange',1,'distanceInfo',2,'endAddress',3,'orderInfo',4,'startAddress',5,'visible',6],[],e,s,gg)
_(xQH,oVH)
oRH.wxXCkey=1
_(r,xQH)
var cWH=_mz(z,'cmp-modal',['selectSpList',15,'show',1],[],e,s,gg)
_(r,cWH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/pending-card/index.wxml'] = [$gwx8_XC_30, './modules/me/pages/orderdetail/aggredriving/components/pending-card/index.wxml'];else __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/pending-card/index.wxml'] = $gwx8_XC_30( './modules/me/pages/orderdetail/aggredriving/components/pending-card/index.wxml' );
	;__wxRoute = "modules/me/pages/orderdetail/aggredriving/components/pending-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/orderdetail/aggredriving/components/pending-card/index.js";define("modules/me/pages/orderdetail/aggredriving/components/pending-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../common/route/const"),n=require("../../common/order/estimate"),i=(e=require("../../../../../common/PlatformUtils"))&&e.__esModule?e:{default:e};var o=function(e){return e.heightChange="heightChange",e}(o||{});Component({properties:{orderInfo:Object,startAddress:Object,endAddress:Object},data:{selectSpList:[],showAppendSp:!1,showSpModal:!1},lifetimes:{attached:function(){this.init()}},pageLifetimes:{show:function(){this.init()}},methods:{init:function(){var e=this,t=(0,n.getEstimateInfoCache)(this.data.orderInfo.orderId).items.filter((function(e){return e.select}));this.setData({selectSpList:t},(function(){e.triggerEvent(o.heightChange)}))},onCancelTap:function(){var e=this.data.orderInfo,n=e.orderId,o=e.orderState,a="".concat(t.PageUrl.cancelconfirm,"?orderId=").concat(n,"&orderState=").concat(o);i.default.openEmbeddedSinanMp(a)},onUnfoldTap:function(){this.setData({showSpModal:!0})},onAppendSpVisible:function(e){var t=this,n=e.detail.visible;this.setData({showAppendSp:n},(function(){t.triggerEvent(o.heightChange)}))},onAppendSp:function(){this.setData({showAppendSp:!1}),this.init()}},tmsAutoReport:!0,tmsReportEvents:[{name:"onCancelTap",type:"bind:tap"},{name:"onUnfoldTap",type:"bind:tap"},{name:"onAppendSpVisible",type:"bind:visibleChange"},{name:"onAppendSp",type:"bind:appendSp"}],tmsComponentName:"pending-card"});
},{isPage:false,isComponent:true,currentFile:'modules/me/pages/orderdetail/aggredriving/components/pending-card/index.js'});require("modules/me/pages/orderdetail/aggredriving/components/pending-card/index.js");$gwx8_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_31 || [];
function gz$gwx8_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([1,false])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_31=true;
var x=['./modules/me/pages/orderdetail/aggredriving/components/pending-card/modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_31_1()
var lYH=_mz(z,'tms-popup',['show',0,'showCloseIcon',1],[],e,s,gg)
_(r,lYH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/pending-card/modal/index.wxml'] = [$gwx8_XC_31, './modules/me/pages/orderdetail/aggredriving/components/pending-card/modal/index.wxml'];else __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/pending-card/modal/index.wxml'] = $gwx8_XC_31( './modules/me/pages/orderdetail/aggredriving/components/pending-card/modal/index.wxml' );
	;__wxRoute = "modules/me/pages/orderdetail/aggredriving/components/pending-card/modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/orderdetail/aggredriving/components/pending-card/modal/index.js";define("modules/me/pages/orderdetail/aggredriving/components/pending-card/modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{show:Boolean,selectSpList:Array},tmsAutoReport:!0,tmsReportEvents:[],tmsComponentName:"modal"});
},{isPage:false,isComponent:true,currentFile:'modules/me/pages/orderdetail/aggredriving/components/pending-card/modal/index.js'});require("modules/me/pages/orderdetail/aggredriving/components/pending-card/modal/index.js");$gwx8_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_32 || [];
function gz$gwx8_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onPopupClose'])
Z([[7],[3,'show']])
Z([1,false])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_32=true;
var x=['./modules/me/pages/orderdetail/aggredriving/components/phone-popup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_32_1()
var t1H=_mz(z,'tms-popup',['bind:on-click-overlay',0,'show',1,'showCloseIcon',1],[],e,s,gg)
_(r,t1H)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/phone-popup/index.wxml'] = [$gwx8_XC_32, './modules/me/pages/orderdetail/aggredriving/components/phone-popup/index.wxml'];else __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/phone-popup/index.wxml'] = $gwx8_XC_32( './modules/me/pages/orderdetail/aggredriving/components/phone-popup/index.wxml' );
	;__wxRoute = "modules/me/pages/orderdetail/aggredriving/components/phone-popup/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/orderdetail/aggredriving/components/phone-popup/index.js";define("modules/me/pages/orderdetail/aggredriving/components/phone-popup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../../../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},n=require("../../../../../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../common/user");Component({data:{show:!1},methods:{publicCheckPhone:function(){return n(t.default.mark((function e(){var n;return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,r.getPhone)();case 2:return n=e.sent,e.abrupt("return",!!n);case 4:case"end":return e.stop()}}),e)})))()},publicShowPhonePopup:function(){var e=this;return n(t.default.mark((function n(){return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.setData({show:!0}),t.abrupt("return",new Promise((function(t){return e.popupResolve=t})));case 2:case"end":return t.stop()}}),n)})))()},onPopupClose:function(){this.setData({show:!1}),this.popupResolve(!1)},gotWechatPhone:function(e){var o=this;return n(t.default.mark((function n(){var u,a,s,p;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(u=e.detail,a=u.encryptedData,s=u.iv,a){t.next=4;break}return o.popupResolve(!1),t.abrupt("return");case 4:return o.setData({show:!1}),t.next=7,(0,r.registPhone)(a,s);case 7:p=t.sent,o.popupResolve(p);case 9:case"end":return t.stop()}}),n)})))()}},tmsAutoReport:!0,tmsReportEvents:[{name:"onPopupClose",type:"bind:on-click-overlay"},{name:"gotWechatPhone",type:"bind:getphonenumber"}],tmsComponentName:"phone-popup"});
},{isPage:false,isComponent:true,currentFile:'modules/me/pages/orderdetail/aggredriving/components/phone-popup/index.js'});require("modules/me/pages/orderdetail/aggredriving/components/phone-popup/index.js");$gwx8_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_33 || [];
function gz$gwx8_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'items']],[3,'length']],[1,0]])
Z([1,false])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_33=true;
var x=['./modules/me/pages/orderdetail/aggredriving/components/provider-selector/dynamic/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_33_1()
var b3H=_mz(z,'tms-popup',['show',0,'showCloseIcon',1,'tapMaskClose',1],[],e,s,gg)
_(r,b3H)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/provider-selector/dynamic/index.wxml'] = [$gwx8_XC_33, './modules/me/pages/orderdetail/aggredriving/components/provider-selector/dynamic/index.wxml'];else __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/provider-selector/dynamic/index.wxml'] = $gwx8_XC_33( './modules/me/pages/orderdetail/aggredriving/components/provider-selector/dynamic/index.wxml' );
	;__wxRoute = "modules/me/pages/orderdetail/aggredriving/components/provider-selector/dynamic/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/orderdetail/aggredriving/components/provider-selector/dynamic/index.js";define("modules/me/pages/orderdetail/aggredriving/components/provider-selector/dynamic/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=function(e){return e.agree="agree",e.reject="reject",e}(e||{});Component({properties:{items:Array},methods:{onAgreeTap:function(){this.triggerEvent(e.agree)},onRejectTap:function(){this.triggerEvent(e.reject)}},tmsAutoReport:!0,tmsReportEvents:[{name:"onRejectTap",type:"bind:tap"},{name:"onAgreeTap",type:"bind:tap"}],tmsComponentName:"dynamic"});
},{isPage:false,isComponent:true,currentFile:'modules/me/pages/orderdetail/aggredriving/components/provider-selector/dynamic/index.js'});require("modules/me/pages/orderdetail/aggredriving/components/provider-selector/dynamic/index.js");$gwx8_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_34 || [];
function gz$gwx8_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'items']],[3,'length']],[1,0]])
Z([[2,'?:'],[[7],[3,'isAppend']],[[7],[3,'appendItems']],[[7],[3,'items']]])
Z([3,'index'])
Z([3,'onItemSelectChange'])
Z([[7],[3,'item']])
Z([[2,'!'],[[7],[3,'isCancelConfirm']]])
Z([[6],[[7],[3,'estimateParams']],[3,'startAddress']])
Z(z[5])
Z([3,'onDynamicAgree'])
Z([3,'onDynamicReject'])
Z([[7],[3,'dynamicItems']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_34=true;
var x=['./modules/me/pages/orderdetail/aggredriving/components/provider-selector/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_34_1()
var x5H=_v()
_(r,x5H)
if(_oz(z,0,e,s,gg)){x5H.wxVkey=1
var f7H=_v()
_(x5H,f7H)
var c8H=function(o0H,h9H,cAI,gg){
var lCI=_mz(z,'cmp-item',['bind:change',3,'item',1,'showCheckbox',2,'startAddress',3],[],o0H,h9H,gg)
_(cAI,lCI)
return cAI
}
f7H.wxXCkey=4
_2z(z,1,c8H,e,s,gg,f7H,'item','index','index')
}
var o6H=_v()
_(r,o6H)
if(_oz(z,7,e,s,gg)){o6H.wxVkey=1
}
var aDI=_mz(z,'cmp-dynamic',['bind:agree',8,'bind:reject',1,'items',2],[],e,s,gg)
_(r,aDI)
x5H.wxXCkey=1
x5H.wxXCkey=3
o6H.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/provider-selector/index.wxml'] = [$gwx8_XC_34, './modules/me/pages/orderdetail/aggredriving/components/provider-selector/index.wxml'];else __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/provider-selector/index.wxml'] = $gwx8_XC_34( './modules/me/pages/orderdetail/aggredriving/components/provider-selector/index.wxml' );
	;__wxRoute = "modules/me/pages/orderdetail/aggredriving/components/provider-selector/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/orderdetail/aggredriving/components/provider-selector/index.js";define("modules/me/pages/orderdetail/aggredriving/components/provider-selector/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../@babel/runtime/helpers/objectWithoutProperties"),t=m(require("../../../../../../../@babel/runtime/regenerator")),n=require("../../../../../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../../../../../@babel/runtime/helpers/createForOfIteratorHelper"),a=require("../../common/user"),s=m(require("./util")),i=["rawData","logo","slogan"];function m(e){return e&&e.__esModule?e:{default:e}}var p=getApp().tms.getReporter(),u=function(e){return e.updateItems="updateItems",e.submitTap="submitTap",e}(u||{}),o=function(e){return e.show="show",e.submitTap="submitTap",e.dynamic="dynamic",e}(o||{});Component({properties:{estimateParams:Object,isAppend:Boolean,isCancelConfirm:Boolean,items:Array,appendItems:Array},lifetimes:{ready:function(){this.reportSpInfos(o.show)}},data:{dynamicItems:[]},methods:{onAllSelectTap:function(){var e,t=this.data,n=t.isAppend,a=t.items,s=t.appendItems,i=n?s:a,m=i.some((function(e){return!e.select})),p=r(i);try{for(p.s();!(e=p.n()).done;){e.value.select=m}}catch(e){p.e(e)}finally{p.f()}this.triggerEvent(u.updateItems,{items:a,appendItems:s})},onItemSelectChange:function(e){var t=e.detail.index,n=this.data,r=n.isAppend,a=n.items,s=n.appendItems,i=(r?s:a).find((function(e){return e.index===t}));i.select=!i.select,this.triggerEvent(u.updateItems,{items:a,appendItems:s})},onSubmitTap:function(){var e=this;return n(t.default.mark((function n(){var r;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.requesting){t.next=2;break}return t.abrupt("return");case 2:if(e.requesting=!0,e.data.isAppend){t.next=6;break}return t.next=6,(0,a.subscribeMessage)();case 6:return t.next=8,s.default.checkTodayCancelCount();case 8:if(t.sent){t.next=12;break}return e.requesting=!1,t.abrupt("return");case 12:return t.next=14,e.checkDynamicPrice();case 14:r=t.sent,e.requesting=!1,r||(e.triggerEvent(u.submitTap),e.reportSpInfos(o.submitTap));case 17:case"end":return t.stop()}}),n)})))()},checkDynamicPrice:function(){var e=this;return n(t.default.mark((function n(){var r,a,i,m,p,c,d;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.data,a=r.isAppend,i=r.items,m=r.appendItems,p=r.estimateParams,c=a?m:i,t.next=4,s.default.checkDynamicPrice(p,c);case 4:if(!((d=t.sent).dynamicItems.length>0)){t.next=10;break}return e.triggerEvent(u.updateItems,{items:i,appendItems:m}),e.setData({dynamicItems:d.dynamicItems}),e.reportSpInfos(o.dynamic),t.abrupt("return",!0);case 10:return t.abrupt("return",!1);case 11:case"end":return t.stop()}}),n)})))()},onDynamicAgree:function(){this.setData({dynamicItems:[]}),this.triggerEvent(u.submitTap)},onDynamicReject:function(){this.setData({dynamicItems:[]})},reportSpInfos:function(e){var t=this.data,n=t.items,r=t.appendItems,a=t.isAppend,s=t.isCancelConfirm,i=r.length?r:n;if(e!==o.show)if(e!==o.submitTap){i=this.data.dynamicItems;var m=this.getSimpleEstimateInfos(i);p.report2("estimate-splist-dynamic",a,s,m)}else{i=i.filter((function(e){return e.select}));var u=this.getSimpleEstimateInfos(i);p.report2("estimate-splist-submit",a,s,u)}else{var c=this.getSimpleEstimateInfos(i);p.report2("estimate-splist-show",a,s,c)}},getSimpleEstimateInfos:function(t){return t.map((function(t){t.rawData,t.logo,t.slogan;return e(t,i)}))}},tmsAutoReport:!0,tmsReportEvents:[{name:"onAllSelectTap",type:"bind:tap"},{name:"onSubmitTap",type:"bind:tap"},{name:"onItemSelectChange",type:"bind:change"},{name:"onDynamicAgree",type:"bind:agree"},{name:"onDynamicReject",type:"bind:reject"}],tmsComponentName:"provider-selector"});
},{isPage:false,isComponent:true,currentFile:'modules/me/pages/orderdetail/aggredriving/components/provider-selector/index.js'});require("modules/me/pages/orderdetail/aggredriving/components/provider-selector/index.js");$gwx8_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_35 || [];
function gz$gwx8_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onTap'])
Z([3,'estimate-item'])
Z([3,'coupon-wrap'])
Z([[6],[[7],[3,'item']],[3,'isDynamicPrice']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'isDynamicPrice']],[[6],[[7],[3,'item']],[3,'discount']]])
Z([[6],[[7],[3,'item']],[3,'discount']])
Z([[7],[3,'showCheckbox']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_35=true;
var x=['./modules/me/pages/orderdetail/aggredriving/components/provider-selector/item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_35_1()
var eFI=_mz(z,'view',['bind:tap',0,'class',1],[],e,s,gg)
var oHI=_n('view')
_rz(z,oHI,'class',2,e,s,gg)
var xII=_v()
_(oHI,xII)
if(_oz(z,3,e,s,gg)){xII.wxVkey=1
}
var oJI=_v()
_(oHI,oJI)
if(_oz(z,4,e,s,gg)){oJI.wxVkey=1
}
var fKI=_v()
_(oHI,fKI)
if(_oz(z,5,e,s,gg)){fKI.wxVkey=1
}
xII.wxXCkey=1
oJI.wxXCkey=1
fKI.wxXCkey=1
_(eFI,oHI)
var bGI=_v()
_(eFI,bGI)
if(_oz(z,6,e,s,gg)){bGI.wxVkey=1
}
bGI.wxXCkey=1
_(r,eFI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/provider-selector/item/index.wxml'] = [$gwx8_XC_35, './modules/me/pages/orderdetail/aggredriving/components/provider-selector/item/index.wxml'];else __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/provider-selector/item/index.wxml'] = $gwx8_XC_35( './modules/me/pages/orderdetail/aggredriving/components/provider-selector/item/index.wxml' );
	;__wxRoute = "modules/me/pages/orderdetail/aggredriving/components/provider-selector/item/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/orderdetail/aggredriving/components/provider-selector/item/index.js";define("modules/me/pages/orderdetail/aggredriving/components/provider-selector/item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=(t=require("../../../../../../common/PlatformUtils"))&&t.__esModule?t:{default:t},a=require("../../../common/route/const");var n=function(t){return t.change="change",t}(n||{});Component({properties:{startAddress:Object,item:Object,showCheckbox:{type:Boolean,value:!0}},methods:{onTap:function(){var t=this.data.item.index;this.triggerEvent(n.change,{index:t})},onDetailTap:function(){var t=this.data,n=t.startAddress,o=t.item,r="aggredriving_costdetail";wx.setStorageSync(r,{startAddress:n,info:o});var i="".concat(a.PageUrl.costdetail,"?estimatekey=").concat(r);e.default.openEmbeddedSinanMp(i)}},tmsAutoReport:!0,tmsReportEvents:[{name:"onTap",type:"bind:tap"},{name:"onDetailTap",type:"catch:tap"}],tmsComponentName:"item"});
},{isPage:false,isComponent:true,currentFile:'modules/me/pages/orderdetail/aggredriving/components/provider-selector/item/index.js'});require("modules/me/pages/orderdetail/aggredriving/components/provider-selector/item/index.js");$gwx8_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_36 || [];
function gz$gwx8_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'orderInfo']])
Z([3,'trip-card'])
Z([[12],[[6],[[7],[3,'util']],[3,'getTitleText']],[[5],[[7],[3,'orderInfo']]]])
Z([3,'card-body'])
Z([[12],[[6],[[7],[3,'util']],[3,'isShowDriver']],[[5],[[7],[3,'orderInfo']]]])
Z([[6],[[7],[3,'orderInfo']],[3,'driverInfo']])
Z([[6],[[7],[3,'orderInfo']],[3,'spLogo']])
Z([[6],[[7],[3,'orderInfo']],[3,'spName']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_36=true;
var x=['./modules/me/pages/orderdetail/aggredriving/components/trip-card/index.wxml','./address.wxml','./cancel.wxml','./menus.wxml','./payment.wxml','./score.wxml','./footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_36_1()
var hMI=_v()
_(r,hMI)
if(_oz(z,0,e,s,gg)){hMI.wxVkey=1
var oNI=_n('view')
_rz(z,oNI,'class',1,e,s,gg)
var cOI=e_[x[0]].j
var oPI=_v()
_(oNI,oPI)
if(_oz(z,2,e,s,gg)){oPI.wxVkey=1
}
_ic(x[1],e_,x[0],e,s,oNI,gg);
var lQI=_n('view')
_rz(z,lQI,'class',3,e,s,gg)
var aRI=e_[x[0]].j
var tSI=_v()
_(lQI,tSI)
if(_oz(z,4,e,s,gg)){tSI.wxVkey=1
var eTI=_mz(z,'cmp-driver-info',['driverInfo',5,'spLogo',1,'spName',2],[],e,s,gg)
_(tSI,eTI)
}
_ic(x[2],e_,x[0],e,s,lQI,gg);
_ic(x[3],e_,x[0],e,s,lQI,gg);
_ic(x[4],e_,x[0],e,s,lQI,gg);
_ic(x[5],e_,x[0],e,s,lQI,gg);
tSI.wxXCkey=1
tSI.wxXCkey=3
aRI.pop()
aRI.pop()
aRI.pop()
aRI.pop()
_(oNI,lQI)
_ic(x[6],e_,x[0],e,s,oNI,gg);
oPI.wxXCkey=1
cOI.pop()
cOI.pop()
_(hMI,oNI)
}
hMI.wxXCkey=1
hMI.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/trip-card/index.wxml'] = [$gwx8_XC_36, './modules/me/pages/orderdetail/aggredriving/components/trip-card/index.wxml'];else __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/trip-card/index.wxml'] = $gwx8_XC_36( './modules/me/pages/orderdetail/aggredriving/components/trip-card/index.wxml' );
	;__wxRoute = "modules/me/pages/orderdetail/aggredriving/components/trip-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/orderdetail/aggredriving/components/trip-card/index.js";define("modules/me/pages/orderdetail/aggredriving/components/trip-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=c(require("../../../../../../../@babel/runtime/regenerator")),r=require("../../../../../../../@babel/runtime/helpers/asyncToGenerator"),o=require("../../common/order/const"),t=require("../../common/route/const"),n=require("../../common/route/api"),a=require("../../common/driver/api"),i=require("../../logic/util"),d=c(require("../../../../../common/PlatformUtils"));function c(e){return e&&e.__esModule?e:{default:e}}var u=function(e){return e.pay="pay",e.reorder="reorder",e.heightChange="heightChange",e.driverScoreDone="driverScoreDone",e}(u||{});Component({properties:{orderInfo:{type:Object,value:null,observer:function(e){if((null==e?void 0:e.orderState)===o.OrderState.finished_999){var r=e.orderDriverScore||5;this.setData({orderDriverScore:r})}}}},data:{orderDriverScore:5},methods:{onCancelTap:function(){var e=this.data.orderInfo,r=e.orderId,o=e.orderState,n=t.PageUrl.cancelconfirm;n+="?orderId=".concat(r,"&orderState=").concat(o),d.default.openEmbeddedSinanMp(n)},onServiceTap:function(){(0,i.callSpServicePhone)(this.data.orderInfo.spPhone)},onCallTap:function(){(0,i.callDriverPhone)(this.data.orderInfo.driverInfo.driverPhone)},onPoliceTap:function(){d.default.openEmbeddedSinanMp(t.PageUrl.callpolice)},onAmountTap:function(){var e=this.data.orderInfo.orderId,r="".concat(t.PageUrl.costdetail,"?orderId=").concat(e);d.default.openEmbeddedSinanMp(r)},onScoreStarTap:function(e){var r=e.currentTarget.dataset.index;this.data.orderInfo.orderDriverScore||this.setData({orderDriverScore:r+1})},onScoreSubmit:function(){var o=this;return r(e.default.mark((function r(){var t,n,i,d;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.showLoading({mask:!0}),t=o.data,n=t.orderDriverScore,i=t.orderInfo,e.next=4,(0,a.submitDriverScore)(i.orderId,n);case 4:d=e.sent,wx.hideLoading(),d&&(wx.showToast({title:"提交成功"}),o.triggerEvent(u.driverScoreDone,{orderDriverScore:n}));case 7:case"end":return e.stop()}}),r)})))()},onFeedbackTap:function(){(0,n.openH5Page)("https://wj.qq.com/s2/8250103/1692")},onPayTap:function(){this.triggerEvent(u.pay)},onReorderTap:function(){this.triggerEvent(u.reorder)}},tmsAutoReport:!0,tmsReportEvents:[],tmsComponentName:"trip-card"});
},{isPage:false,isComponent:true,currentFile:'modules/me/pages/orderdetail/aggredriving/components/trip-card/index.js'});require("modules/me/pages/orderdetail/aggredriving/components/trip-card/index.js");$gwx8_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_37 || [];
function gz$gwx8_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onBack'])
Z([1,true])
Z([3,'onCardTouch'])
Z([3,'onNoticeHeightChange'])
Z([3,'onReportPageTouch'])
Z([3,'page-body'])
Z([3,'onAddressChange'])
Z([3,'onDistanceInfoChange'])
Z([[7],[3,'cardTouching']])
Z([3,'map'])
Z([[7],[3,'distanceInfo']])
Z([[7],[3,'endAddress']])
Z([[7],[3,'fastOrderId']])
Z([[7],[3,'headerHeight']])
Z(z[9])
Z([[7],[3,'idleDriverTime']])
Z([[2,'?:'],[[7],[3,'orderInfo']],[[6],[[7],[3,'orderInfo']],[3,'createTime']],[1,0]])
Z([[7],[3,'orderId']])
Z([[7],[3,'orderState']])
Z([[7],[3,'polyline']])
Z([[7],[3,'startAddress']])
Z(z[2])
Z([3,'onCurrLocTap'])
Z([3,'card-container'])
Z(z[18])
Z(z[12])
Z([3,'onCreatedOrder'])
Z([3,'onCardHeightChange'])
Z(z[12])
Z([[2,'==='],[[7],[3,'orderState']],[[6],[[6],[[7],[3,'util']],[3,'OrderState']],[3,'estimating_1']]])
Z([[2,'>'],[[6],[[7],[3,'qqMapSpIds']],[3,'length']],[1,0]])
Z([[7],[3,'qqMapSpIds']])
Z([3,'onAutoOrderFail'])
Z(z[26])
Z(z[27])
Z(z[10])
Z(z[11])
Z([[7],[3,'orderSourceType']])
Z([[7],[3,'qqMapUserId']])
Z([[7],[3,'saasCode']])
Z([[7],[3,'spId']])
Z(z[20])
Z([[2,'==='],[[7],[3,'orderState']],[[6],[[6],[[7],[3,'util']],[3,'OrderState']],[3,'pending_201']]])
Z(z[27])
Z(z[11])
Z([[7],[3,'orderInfo']])
Z(z[20])
Z([[12],[[6],[[7],[3,'util']],[3,'showJustCancelCard']],[[5],[[5],[[7],[3,'prevState']]],[[7],[3,'orderState']]]])
Z([3,'onReorder'])
Z(z[11])
Z(z[45])
Z(z[20])
Z([3,'onDriverScoreDone'])
Z(z[27])
Z([3,'onPay'])
Z(z[48])
Z(z[45])
Z([3,'aggredrivingIndex'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_37=true;
var x=['./modules/me/pages/orderdetail/aggredriving/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_37_1()
var oVI=_mz(z,'cmp-navbar',['bind:backTap',0,'float',1],[],e,s,gg)
_(r,oVI)
var xWI=_mz(z,'cmp-follow-notice',['bind:cardTouch',2,'bind:heightChange',1],[],e,s,gg)
_(r,xWI)
var oXI=_mz(z,'view',['bind:touchstart',4,'class',1],[],e,s,gg)
var fYI=_mz(z,'cmp-driving-map',['bind:addressChange',6,'bind:distanceInfoChange',1,'cardTouching',2,'class',3,'distanceInfo',4,'endAddress',5,'fastOrderId',6,'headerHeight',7,'id',8,'idleDriverTime',9,'orderCreateTime',10,'orderId',11,'orderState',12,'polyline',13,'startAddress',14],[],e,s,gg)
_(oXI,fYI)
var cZI=_mz(z,'cmp-card-container',['bind:cardTouch',21,'bind:currLocTap',1,'class',2,'orderState',3],[],e,s,gg)
var h1I=_v()
_(cZI,h1I)
if(_oz(z,25,e,s,gg)){h1I.wxVkey=1
var o2I=_mz(z,'cmp-fastorder-card',['bind:createdOrder',26,'bind:heightChange',1,'fastOrderId',2],[],e,s,gg)
_(h1I,o2I)
}
else if(_oz(z,29,e,s,gg)){h1I.wxVkey=2
var c3I=_mz(z,'cmp-estimate-card',['autoCreateOrder',30,'autoSelectSpIds',1,'bind:autoCreateOrderFail',2,'bind:createdOrder',3,'bind:heightChange',4,'distanceInfo',5,'endAddress',6,'orderSourceType',7,'qqMapUserId',8,'saasCode',9,'spId',10,'startAddress',11],[],e,s,gg)
_(h1I,c3I)
}
else if(_oz(z,42,e,s,gg)){h1I.wxVkey=3
var o4I=_mz(z,'cmp-pending-card',['bind:heightChange',43,'endAddress',1,'orderInfo',2,'startAddress',3],[],e,s,gg)
_(h1I,o4I)
}
else if(_oz(z,47,e,s,gg)){h1I.wxVkey=4
var l5I=_mz(z,'cmp-just-cancel-card',['bind:reorder',48,'endAddress',1,'orderInfo',2,'startAddress',3],[],e,s,gg)
_(h1I,l5I)
}
else{h1I.wxVkey=5
var a6I=_mz(z,'cmp-trip-card',['bind:driverScoreDone',52,'bind:heightChange',1,'bind:pay',2,'bind:reorder',3,'orderInfo',4],[],e,s,gg)
_(h1I,a6I)
}
h1I.wxXCkey=1
h1I.wxXCkey=3
h1I.wxXCkey=3
h1I.wxXCkey=3
h1I.wxXCkey=3
h1I.wxXCkey=3
_(oXI,cZI)
_(r,oXI)
var t7I=_n('tms-service-pop')
_rz(z,t7I,'page',57,e,s,gg)
_(r,t7I)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orderdetail/aggredriving/index.wxml'] = [$gwx8_XC_37, './modules/me/pages/orderdetail/aggredriving/index.wxml'];else __wxAppCode__['modules/me/pages/orderdetail/aggredriving/index.wxml'] = $gwx8_XC_37( './modules/me/pages/orderdetail/aggredriving/index.wxml' );
	;__wxRoute = "modules/me/pages/orderdetail/aggredriving/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/orderdetail/aggredriving/index.js";define("modules/me/pages/orderdetail/aggredriving/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../../@babel/runtime/helpers/slicedToArray"),r=(e=require("../../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},a=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),n=require("./common/config/const"),d=require("./common/order/const"),o=require("./common/order/api"),s=require("./common/order/fast"),i=require("./common/navbar"),u=require("./common/location/api"),c=require("./logic/const"),p=function(e){if(e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var t=f();if(t&&t.has(e))return t.get(e);var r={},a=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var n in e)if(Object.prototype.hasOwnProperty.call(e,n)){var d=a?Object.getOwnPropertyDescriptor(e,n):null;d&&(d.get||d.set)?Object.defineProperty(r,n,d):r[n]=e[n]}r.default=e,t&&t.set(e,r);return r}(require("./logic/util"));function f(){if("function"!=typeof WeakMap)return null;var e=new WeakMap;return f=function(){return e},e}Page({data:{orderId:"",fastOrderId:"",spId:n.ProviderId.unknown_0,saasCode:"",orderSourceType:d.OrderSourceType.unknown_0,orderState:d.OrderState.unknown_0,prevState:d.OrderState.unknown_0,startAddress:null,endAddress:null,distanceInfo:null,qqMapUserId:"",qqMapSpIds:[],orderInfo:null,cardTouching:!1,headerHeight:(0,i.getNavbarOffsetHeight)()},onLoad:function(e){var t=this;return a(r.default.mark((function a(){var n;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:n=p.getPageInitData(e),t.setData({orderId:n.orderId,fastOrderId:n.fastOrderId,orderState:n.orderState,startAddress:n.startAddress,endAddress:n.endAddress,spId:n.spId,saasCode:n.saasCode,orderSourceType:n.orderSourceType,qqMapUserId:n.qqMapUserId,qqMapSpIds:n.qqMapSpIds,distanceInfo:n.distanceInfo},(function(){n.startAddress&&t.updateMap(c.MapUpdateType.init)})),n.orderId?t.startOrderTimer():n.fastOrderId&&t.fetchFastEstimate();case 3:case"end":return r.stop()}}),a)})))()},onShow:function(){this.startOrderTimer()},onHide:function(){this.stopOrderTimer()},onUnload:function(){this.stopOrderTimer()},fetchFastEstimate:function(){var e=this;return a(r.default.mark((function a(){var n,o,i,p,f;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.next=2,(0,s.getFastEstimate)(e.data.fastOrderId);case 2:return n=r.sent,r.next=5,Promise.all([(0,u.completePoi)(n.rawData.origin),(0,u.completePoi)(n.rawData.destination)]);case 5:o=r.sent,i=t(o,2),p=i[0],f=i[1],e.setData({startAddress:p,endAddress:f,orderState:d.OrderState.estimating_1},(function(){e.updateMap(c.MapUpdateType.init)}));case 10:case"end":return r.stop()}}),a)})))()},startOrderTimer:function(){var e=this;!this.orderTimer&&this.data.orderId&&(this.getOrderDetail(),this.orderTimer=setInterval((function(){e.getOrderDetail()}),5e3))},stopOrderTimer:function(){clearInterval(this.orderTimer),this.orderTimer=null},getOrderDetail:function(){var e=this;return a(r.default.mark((function t(){return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(e.orderRequesting){t.next=5;break}return e.orderRequesting=!0,t.next=4,e.fetchOrderDetail();case 4:e.orderRequesting=!1;case 5:case"end":return t.stop()}}),t)})))()},fetchOrderDetail:function(){var e=this;return a(r.default.mark((function t(){var a,n,d,s;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.data.orderId,t.next=3,(0,o.getOrderState)(a);case 3:if(null!==(n=t.sent)){t.next=6;break}return t.abrupt("return");case 6:if(d=e.data.orderState,n===d&&e.data.orderInfo){t.next=12;break}return t.next=10,(0,o.getOrderDetail)(a);case 10:(s=t.sent)&&(e.setData({orderState:n,prevState:d,orderInfo:s,startAddress:s.origin,endAddress:s.destination},(function(){e.updateMap(c.MapUpdateType.orderState)})),p.isReorder(d,n)&&e.onReorder());case 12:p.isOnTrip(n)||e.stopOrderTimer();case 13:case"end":return t.stop()}}),t)})))()},onDistanceInfoChange:function(e){var t=e.detail.distanceInfo;this.data.distanceInfo||this.setData({distanceInfo:t})},onNoticeHeightChange:function(e){var t=this,r=e.detail.height,a=(0,i.getNavbarOffsetHeight)();this.setData({headerHeight:a+r},(function(){t.updateMap(c.MapUpdateType.size)}))},onCardTouch:function(e){var t=e.detail.isStart;this.setData({cardTouching:t})},onCurrLocTap:function(){this.selectComponent("#map").publicCurrLoc()},onAddressChange:function(e){var t=this,r=e.detail,a=r.startAddress,n=r.endAddress;this.setData({startAddress:a,endAddress:n,orderId:"",orderInfo:null,orderState:d.OrderState.estimating_1,prevState:d.OrderState.unknown_0,distanceInfo:null,qqMapSpIds:[]},(function(){t.updateMap(c.MapUpdateType.init)}))},onAutoOrderFail:function(){this.setData({qqMapSpIds:[]})},onReorder:function(){var e=this.data,t=e.startAddress,r=e.endAddress;this.onAddressChange({detail:{startAddress:t,endAddress:r}})},onCreatedOrder:function(e){var t=e.detail.orderId;this.data.fastOrderId&&this.setData({orderState:d.OrderState.unknown_0}),this.setData({orderId:t,fastOrderId:""}),this.startOrderTimer()},onCardHeightChange:function(){this.updateMap(c.MapUpdateType.size)},updateMap:function(e){this.selectComponent("#map").publicUpdate(e)},onBack:function(e){var t=this;return a(r.default.mark((function a(){var n;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(n=e.detail.event,!p.checkPayState(t.data.orderState)){r.next=5;break}return n.preventDefault(),p.showPayModal(t.data.orderInfo),r.abrupt("return");case 5:if(!t.data.fastOrderId){r.next=10;break}return n.preventDefault(),r.next=9,(0,s.cancelFastOrder)(t.data.fastOrderId);case 9:n.back();case 10:case"end":return r.stop()}}),a)})))()},onPay:function(){p.wxPayment(this.data.orderId)},onDriverScoreDone:function(e){var t=this,r=e.detail.orderDriverScore,a=this.data.orderInfo;a.orderDriverScore=r,this.setData({orderInfo:a},(function(){return t.updateMap(c.MapUpdateType.size)}))},tmsAutoReport:!0,tmsReportEvents:[{name:"onBack",type:"bind:backTap"},{name:"onNoticeHeightChange",type:"bind:heightChange"},{name:"onAddressChange",type:"bind:addressChange"},{name:"onDistanceInfoChange",type:"bind:distanceInfoChange"},{name:"onCurrLocTap",type:"bind:currLocTap"},{name:"onCreatedOrder",type:"bind:createdOrder"},{name:"onCardHeightChange",type:"bind:heightChange"},{name:"onAutoOrderFail",type:"bind:autoCreateOrderFail"},{name:"onReorder",type:"bind:reorder"},{name:"onPay",type:"bind:pay"},{name:"onDriverScoreDone",type:"bind:driverScoreDone"}]});
},{isPage:true,isComponent:true,currentFile:'modules/me/pages/orderdetail/aggredriving/index.js'});require("modules/me/pages/orderdetail/aggredriving/index.js");$gwx8_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_38 || [];
function gz$gwx8_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReportPageTouch'])
Z([3,'normal-content'])
Z([[6],[[6],[[7],[3,'order']],[3,'orderLogisticsInfo']],[3,'logisticsNumber']])
Z([3,'translationOrder'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_38=true;
var x=['./modules/me/pages/orderdetail/certtranslation/order.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_38_1()
var b9I=_mz(z,'view',['bind:touchstart',0,'class',1],[],e,s,gg)
var o0I=_v()
_(b9I,o0I)
if(_oz(z,2,e,s,gg)){o0I.wxVkey=1
}
o0I.wxXCkey=1
_(r,b9I)
var xAJ=_n('tms-service-pop')
_rz(z,xAJ,'page',3,e,s,gg)
_(r,xAJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orderdetail/certtranslation/order.wxml'] = [$gwx8_XC_38, './modules/me/pages/orderdetail/certtranslation/order.wxml'];else __wxAppCode__['modules/me/pages/orderdetail/certtranslation/order.wxml'] = $gwx8_XC_38( './modules/me/pages/orderdetail/certtranslation/order.wxml' );
	;__wxRoute = "modules/me/pages/orderdetail/certtranslation/order";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/orderdetail/certtranslation/order.js";define("modules/me/pages/orderdetail/certtranslation/order.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=n(require("../../../../../@babel/runtime/regenerator")),r=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),t=n(require("./logic/Controller")),a=n(require("../../../common/PlatformUtils"));function n(e){return e&&e.__esModule?e:{default:e}}var o=t.default.platform,u="wx65cc950f42e8fff1"===o.getAccountInfoSync().miniProgram.appId?"sinan":"mycar";Page({data:{order:{},oriPrice:59900,discountPrice:59900},onLoad:function(a){var n=this;return r(e.default.mark((function r(){var u,i;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(u=a.orderId){e.next=5;break}return o.showToast({title:"缺少必传参数orderId",mask:!0}),o.navigateBack(),e.abrupt("return");case 5:return t.default.report({26:"8",27:"8005",39:u,40:"N"}),e.next=8,t.default.getOrderDetail(u);case 8:return i=e.sent,e.next=11,n.asyncSetData({order:i});case 11:case"end":return e.stop()}}),r)})))()},asyncSetData:function(t){var a=this;return r(e.default.mark((function r(){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",new Promise((function(e){return a.setData(t,e)})));case 1:case"end":return e.stop()}}),r)})))()},copy:function(e){var r=e.currentTarget.dataset.data;o.setClipboardData({data:String(r)})},goViewQuestion:function(){var e="mycar"===u?"/modules/me/pages/faq/list?cid=wecar07&form=certtranslationOrder":"/modules/me/pages/faq/list?cid=c99";a.default.openEmbeddedSinanMp(e)},tmsAutoReport:!0,tmsReportEvents:[{name:"copy",type:"bind:tap"},{name:"goViewQuestion",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/me/pages/orderdetail/certtranslation/order.js'});require("modules/me/pages/orderdetail/certtranslation/order.js");$gwx8_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_39 || [];
function gz$gwx8_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'shouldExecAni']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_39=true;
var x=['./modules/me/pages/orderdetail/movecar/components/delay-tip/delay-tip.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_39_1()
var fCJ=_v()
_(r,fCJ)
if(_oz(z,0,e,s,gg)){fCJ.wxVkey=1
}
fCJ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orderdetail/movecar/components/delay-tip/delay-tip.wxml'] = [$gwx8_XC_39, './modules/me/pages/orderdetail/movecar/components/delay-tip/delay-tip.wxml'];else __wxAppCode__['modules/me/pages/orderdetail/movecar/components/delay-tip/delay-tip.wxml'] = $gwx8_XC_39( './modules/me/pages/orderdetail/movecar/components/delay-tip/delay-tip.wxml' );
	;__wxRoute = "modules/me/pages/orderdetail/movecar/components/delay-tip/delay-tip";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/orderdetail/movecar/components/delay-tip/delay-tip.js";define("modules/me/pages/orderdetail/movecar/components/delay-tip/delay-tip.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../../../../@babel/runtime/helpers/slicedToArray"),n=(e=require("../../../../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},a=require("../../../../../../../@babel/runtime/helpers/asyncToGenerator");var r=getApp(),o=r.tms.storage;Component({properties:{id:{type:Number,value:0},name:{type:String,value:""},bookTime:{type:Number,value:0},from:{type:String,value:""}},attached:function(){this.renderDelayTip()},data:{delayTip:"",showDelayTip:!1},methods:{renderDelayTip:function(){var e=this;return a(n.default.mark((function t(){var a,r,o,i,s,u;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.data,r=a.id,o=a.name,i=a.bookTime,s=a.from,t.next=3,e.getDelayConfig({id:r,name:o,bookTime:i,from:s});case 3:u=t.sent,e.setData(u);case 5:case"end":return t.stop()}}),t)})))()},getDelayConfig:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return r.tms.getConfig("/movecar/order/apply/delay",t,{}).then((function(n){return e.cfg=n,e.formatCfg(n,t)})).catch((function(){return{}}))},formatCfg:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(null==e||!e.content)return{};var a=e.content,r=t(e.bookTime,2),o=r[0],i=r[1],s=n.bookTime||Date.now(),u=this.checkTipHasShown(e.id),c=a&&s>=o&&s<i&&!u,l=e.marginLeft,p=a.length>22;return{delayTip:a,showDelayTip:c,marginLeft:l,shouldExecAni:p}},checkTipHasShown:function(e){return!!o.getItem("movecar.delaytip.".concat(e))},setTipShownStatus:function(e){o.setItem("movecar.delaytip.".concat(e),!0)},onCloseIconTap:function(){this.setData({showDelayTip:!1}),this.setTipShownStatus(this.cfg.id)}},tmsAutoReport:!0,tmsReportEvents:[{name:"onCloseIconTap",type:"bind:tap"}],tmsComponentName:"delay-tip"});
},{isPage:false,isComponent:true,currentFile:'modules/me/pages/orderdetail/movecar/components/delay-tip/delay-tip.js'});require("modules/me/pages/orderdetail/movecar/components/delay-tip/delay-tip.js");$gwx8_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_40 || [];
function gz$gwx8_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'followStatus']]])
Z([[2,'!'],[[7],[3,'customUi']]])
Z([3,'showModal'])
Z([[7],[3,'isShowModal']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_40=true;
var x=['./modules/me/pages/orderdetail/movecar/components/official-account/official-account.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_40_1()
var hEJ=_v()
_(r,hEJ)
if(_oz(z,0,e,s,gg)){hEJ.wxVkey=1
var oFJ=_v()
_(hEJ,oFJ)
if(_oz(z,1,e,s,gg)){oFJ.wxVkey=1
}
else{oFJ.wxVkey=2
var oHJ=_n('slot')
_rz(z,oHJ,'bindtap',2,e,s,gg)
_(oFJ,oHJ)
}
var cGJ=_v()
_(hEJ,cGJ)
if(_oz(z,3,e,s,gg)){cGJ.wxVkey=1
}
oFJ.wxXCkey=1
cGJ.wxXCkey=1
}
hEJ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orderdetail/movecar/components/official-account/official-account.wxml'] = [$gwx8_XC_40, './modules/me/pages/orderdetail/movecar/components/official-account/official-account.wxml'];else __wxAppCode__['modules/me/pages/orderdetail/movecar/components/official-account/official-account.wxml'] = $gwx8_XC_40( './modules/me/pages/orderdetail/movecar/components/official-account/official-account.wxml' );
	;__wxRoute = "modules/me/pages/orderdetail/movecar/components/official-account/official-account";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/orderdetail/movecar/components/official-account/official-account.js";define("modules/me/pages/orderdetail/movecar/components/official-account/official-account.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=(t=require("../../../../../../../@babel/runtime/regenerator"))&&t.__esModule?t:{default:t},a=require("../../../../../../../@babel/runtime/helpers/asyncToGenerator"),o=require("../../../../../../../@babel/runtime/helpers/objectSpread2");var n=getApp({allowDefault:!0}),r=n.tms.createRequest({withAuth:!0}),i=n.tms.getReporter(),s=n.tms.getLogManager(),c=n.tms.getEnvInfo().client;Component({properties:{page:{type:String,value:""},sendNum:{type:Number,value:6},customUi:{type:Boolean,value:!1}},data:{isIPX:n.tms.isIPX(),isShowModal:!1,followStatus:!0,init:!0,appName:"mycar"===c?"我的车":"出行服务",logoUrl:"https://static.img.tai.qq.com/mp/movecar/".concat("mycar"===c?"mycar":"sinan","-logo.png"),officalImg:"https://static.img.tai.qq.com/mp/marketing/images/".concat("mycar"===c?"official_content_without_num.png":"official_content_without_sinan.png")},pageLifetimes:{show:function(){!0!==this.data.init&&this.checkFollowStatus()}},created:function(){this.checkFollowStatus()},methods:{showModal:function(){this.setData({isShowModal:!0}),i.report({14:"5",26:"K",27:"K017",39:this.data.page,40:"official-account"})},hideModal:function(){this.setData({isShowModal:!1})},openContact:function(){this.hideModal(),i.report({14:"5",26:"K",27:"K017",38:this.data.page,39:"official-account",40:"open-contact"})},commonRequest:function(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};return r.post(t,o({},e)).then((function(t){var e=t.errCode,a=t.errMsg,o=t.resData;return 0!==e?Promise.reject(new Error("服务返回错误：".concat(a))):Promise.resolve(o.followStatus)})).catch((function(t){return Promise.reject(new Error("请求出错，".concat(t.message)))}))},checkFollowStatus:function(){var t=this;return a(e.default.mark((function a(){var o,n,r,u;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,o="mycar"===c,e.next=4,t.commonRequest("user/official/followstatus");case 4:if(n=e.sent,!o){e.next=10;break}t.setData({followStatus:n,init:!1}),!1===n&&i.report({14:"5",26:"K",27:"K016",39:t.data.page,40:"official-account"}),e.next=16;break;case 10:return e.next=12,t.commonRequest("user/official/followstatus",{oaName:"sinan"});case 12:r=e.sent,u=!1===n&&!1===r,t.setData({followStatus:!u,init:!1}),u&&i.report({14:"5",26:"K",27:"K016",39:t.data.page,40:"official-account"});case 16:e.next=21;break;case 18:e.prev=18,e.t0=e.catch(0),s.error({errMsg:e.t0.message,logName:"关注公众号-获取关注状态数据出错"});case 21:case"end":return e.stop()}}),a,null,[[0,18]])})))()}},tmsAutoReport:!0,tmsReportEvents:[{name:"showModal",type:"bind:tap"},{name:"openContact",type:"bind:tap"},{name:"hideModal",type:"bind:tap"}],tmsComponentName:"official-account"});
},{isPage:false,isComponent:true,currentFile:'modules/me/pages/orderdetail/movecar/components/official-account/official-account.js'});require("modules/me/pages/orderdetail/movecar/components/official-account/official-account.js");$gwx8_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_41 || [];
function gz$gwx8_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReportPageTouch'])
Z([a,[3,'normal-content '],[[7],[3,'deviceClass']]])
Z([[7],[3,'showDelayTip']])
Z([[7],[3,'bookTime']])
Z([3,'orderDetail'])
Z([[6],[[7],[3,'goodChoose']],[3,'id']])
Z([[6],[[7],[3,'goodChoose']],[3,'name']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'loading']]],[[2,'!'],[[7],[3,'isRefundOrder']]]],[[2,'==='],[[6],[[7],[3,'delivery']],[3,'key']],[1,'JD']]],[[7],[3,'isMycar']]])
Z([1,true])
Z([3,'movecar-order'])
Z([3,'21'])
Z([3,'arrow'])
Z([3,'#84b0ff'])
Z([3,'right'])
Z([3,'20rpx'])
Z([3,'2rpx'])
Z([[6],[[7],[3,'status']],[3,'reason']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'loading']]],[[2,'!'],[[6],[[7],[3,'delivery']],[3,'hidden']]]])
Z([[6],[[7],[3,'delivery']],[3,'orderId']])
Z([3,'detail'])
Z([[2,'!'],[[7],[3,'showMore']]])
Z([[2,'!=='],[[6],[[7],[3,'fee']],[3,'couponFee']],[1,'0.00']])
Z([3,'movecarOrder'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_41=true;
var x=['./modules/me/pages/orderdetail/movecar/movecardetail.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_41_1()
var aJJ=_mz(z,'view',['bind:touchstart',0,'class',1],[],e,s,gg)
var tKJ=_v()
_(aJJ,tKJ)
if(_oz(z,2,e,s,gg)){tKJ.wxVkey=1
var oNJ=_mz(z,'comp-delay-tip',['bookTime',3,'from',1,'id',2,'name',3],[],e,s,gg)
_(tKJ,oNJ)
}
else if(_oz(z,7,e,s,gg)){tKJ.wxVkey=2
var xOJ=_mz(z,'custom-official-account',['customUi',8,'page',1,'sendNum',2],[],e,s,gg)
var oPJ=_mz(z,'tms-arrow',['class',11,'color',1,'direction',2,'size',3,'width',4],[],e,s,gg)
_(xOJ,oPJ)
_(tKJ,xOJ)
}
var eLJ=_v()
_(aJJ,eLJ)
if(_oz(z,16,e,s,gg)){eLJ.wxVkey=1
}
var bMJ=_v()
_(aJJ,bMJ)
if(_oz(z,17,e,s,gg)){bMJ.wxVkey=1
var fQJ=_v()
_(bMJ,fQJ)
if(_oz(z,18,e,s,gg)){fQJ.wxVkey=1
}
fQJ.wxXCkey=1
}
var cRJ=_n('view')
_rz(z,cRJ,'class',19,e,s,gg)
var hSJ=_v()
_(cRJ,hSJ)
if(_oz(z,20,e,s,gg)){hSJ.wxVkey=1
}
else{hSJ.wxVkey=2
var oTJ=_v()
_(hSJ,oTJ)
if(_oz(z,21,e,s,gg)){oTJ.wxVkey=1
}
oTJ.wxXCkey=1
}
hSJ.wxXCkey=1
_(aJJ,cRJ)
tKJ.wxXCkey=1
tKJ.wxXCkey=3
tKJ.wxXCkey=3
eLJ.wxXCkey=1
bMJ.wxXCkey=1
_(r,aJJ)
var cUJ=_n('tms-service-pop')
_rz(z,cUJ,'page',22,e,s,gg)
_(r,cUJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orderdetail/movecar/movecardetail.wxml'] = [$gwx8_XC_41, './modules/me/pages/orderdetail/movecar/movecardetail.wxml'];else __wxAppCode__['modules/me/pages/orderdetail/movecar/movecardetail.wxml'] = $gwx8_XC_41( './modules/me/pages/orderdetail/movecar/movecardetail.wxml' );
	;__wxRoute = "modules/me/pages/orderdetail/movecar/movecardetail";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/orderdetail/movecar/movecardetail.js";define("modules/me/pages/orderdetail/movecar/movecardetail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,o=require("../../../../../@babel/runtime/helpers/objectSpread2"),t=(e=require("./entity"))&&e.__esModule?e:{default:e};Page({data:{loading:!0,showDelayTip:!1,showFollowEntry:!0,status:{icon:"",statusText:"",desc:"",reason:""},delivery:{hidden:!0,status:0,company:"",orderId:""},receiver:{name:"",phone:"",addr:""},product:{id:0,oriPrice:"19.90",number:1,name:""},fee:{goodsTotal:"19.90",discount:"19.90",postage:"9.90",total:"9.90",couponFee:"0.00"},goodChoose:{},goodId:-1,payedTime:"",faqUrl:"/modules/me/pages/faq/list?cid=c18",deviceClass:t.default.isIPX()?"ipx":"",orderId:"",isMycar:t.default.isMycar(),showMore:!1},onLoad:function(e){var a=this;wx.showLoading({title:""});var r=new t.default;this.setData({orderId:e.orderId}),r.loadData(e.orderId).then((function(e){a.setData(o(o({},e),{},{loading:!1})),r.getMovecarGoods().then((function(o){var t=o.goods.find((function(o){return o.productId===e.product.id}));a.setData({goodChoose:t,showDelayTip:!0})})),wx.hideLoading()})).catch((function(){wx.showToast({title:"加载失败",icon:"none"})})),r.report({26:"8",27:"8005",38:e.from||"",39:e.orderId,40:"L"})},closeFollowEntry:function(){this.setData({showFollowEntry:!1})},copyDeliveryOrderId:function(){wx.setClipboardData({data:this.data.delivery.orderId})},showMore:function(){this.setData({showMore:!0})},tmsAutoReport:!0,tmsReportEvents:[{name:"closeFollowEntry",type:"catch:tap"},{name:"copyDeliveryOrderId",type:"bind:tap"},{name:"showMore",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/me/pages/orderdetail/movecar/movecardetail.js'});require("modules/me/pages/orderdetail/movecar/movecardetail.js");$gwx8_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_42 || [];
function gz$gwx8_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_42=true;
var x=['./modules/me/pages/orderdetail/refuel/components/checkbox/checkbox.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_42_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orderdetail/refuel/components/checkbox/checkbox.wxml'] = [$gwx8_XC_42, './modules/me/pages/orderdetail/refuel/components/checkbox/checkbox.wxml'];else __wxAppCode__['modules/me/pages/orderdetail/refuel/components/checkbox/checkbox.wxml'] = $gwx8_XC_42( './modules/me/pages/orderdetail/refuel/components/checkbox/checkbox.wxml' );
	;__wxRoute = "modules/me/pages/orderdetail/refuel/components/checkbox/checkbox";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/orderdetail/refuel/components/checkbox/checkbox.js";define("modules/me/pages/orderdetail/refuel/components/checkbox/checkbox.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{checked:{type:Boolean,value:!1}},tmsAutoReport:!0,tmsReportEvents:[],tmsComponentName:"checkbox"});
},{isPage:false,isComponent:true,currentFile:'modules/me/pages/orderdetail/refuel/components/checkbox/checkbox.js'});require("modules/me/pages/orderdetail/refuel/components/checkbox/checkbox.js");$gwx8_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_43 || [];
function gz$gwx8_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([[2,'>'],[[7],[3,'navbarHeight']],[1,0]])
Z([3,'inner-container'])
Z([[12],[[6],[[7],[3,'helper']],[3,'fmtStatusImg']],[[5],[[5],[[7],[3,'status']]],[[6],[[7],[3,'consumption']],[3,'type']]]])
Z([[12],[[6],[[7],[3,'helper']],[3,'showQrcode']],[[5],[[5],[[6],[[7],[3,'consumption']],[3,'type']]],[[7],[3,'status']]]])
Z([3,'qrcode-block'])
Z([[6],[[7],[3,'consumption']],[3,'code']])
Z([[6],[[7],[3,'consumption']],[3,'instruction']])
Z([3,'body'])
Z([[7],[3,'showMore']])
Z([[7],[3,'refundTime']])
Z([[7],[3,'fuelGun']])
Z([[7],[3,'price']])
Z([[7],[3,'realPrice']])
Z([[7],[3,'invoiceStatusText']])
Z([[2,'>'],[[12],[[6],[[7],[3,'helper']],[3,'strToFloat']],[[5],[[7],[3,'serviceFee']]]],[1,0]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isPluginEnv']]],[[7],[3,'spDetailOK']]])
Z([[10],[[12],[[6],[[7],[3,'helper']],[3,'getFuncAreaData']],[[5],[[5],[[5],[[5],[[7],[3,'fuelConsumptionEntryVisible']]],[[7],[3,'promotionInfo']]],[[7],[3,'status']]],[[6],[[7],[3,'consumption']],[3,'type']]]]])
Z([3,'func-area'])
Z(z[18])
Z([[6],[[7],[3,'data']],[3,'length']])
Z([[7],[3,'spName']])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'=='],[[7],[3,'commentStatus']],[1,2]],[[7],[3,'spDetailOK']]],[[7],[3,'invoiceEnabled']]],[[7],[3,'refundEnabled']]])
Z([a,[3,'fixed-foot '],[[7],[3,'deviceClass']]])
Z([[7],[3,'invoiceEnabled']])
Z([[7],[3,'refundEnabled']])
Z([3,'refund'])
Z([[7],[3,'reasons']])
Z([3,'index'])
Z([3,'chooseReason'])
Z([3,'btn reason'])
Z([[7],[3,'index']])
Z([3,'hover'])
Z([[2,'==='],[[7],[3,'index']],[[7],[3,'chosenReasonIndex']]])
Z([3,'check-icon'])
Z([3,'refuelOrder'])
Z([[7],[3,'deleted']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_43=true;
var x=['./modules/me/pages/orderdetail/refuel/components/order/order.wxml'];d_[x[0]]={}
d_[x[0]]["func-area"]=function(e,s,r,gg){
var z=gz$gwx8_XC_43_1()
var b=x[0]+':func-area'
r.wxVkey=b
gg.f=$gdc(f_["./modules/me/pages/orderdetail/refuel/components/order/order.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,20,e,s,gg)){oB.wxVkey=1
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
var z=gz$gwx8_XC_43_1()
var aXJ=_n('view')
_rz(z,aXJ,'class',0,e,s,gg)
var tYJ=_v()
_(aXJ,tYJ)
if(_oz(z,1,e,s,gg)){tYJ.wxVkey=1
var o2J=_n('view')
_rz(z,o2J,'class',2,e,s,gg)
var x3J=_v()
_(o2J,x3J)
if(_oz(z,3,e,s,gg)){x3J.wxVkey=1
}
var o4J=_v()
_(o2J,o4J)
if(_oz(z,4,e,s,gg)){o4J.wxVkey=1
var h7J=_n('view')
_rz(z,h7J,'class',5,e,s,gg)
var o8J=_v()
_(h7J,o8J)
if(_oz(z,6,e,s,gg)){o8J.wxVkey=1
}
var c9J=_v()
_(h7J,c9J)
if(_oz(z,7,e,s,gg)){c9J.wxVkey=1
}
o8J.wxXCkey=1
c9J.wxXCkey=1
_(o4J,h7J)
}
var o0J=_n('view')
_rz(z,o0J,'class',8,e,s,gg)
var lAK=_v()
_(o0J,lAK)
if(_oz(z,9,e,s,gg)){lAK.wxVkey=1
var aBK=_v()
_(lAK,aBK)
if(_oz(z,10,e,s,gg)){aBK.wxVkey=1
}
var tCK=_v()
_(lAK,tCK)
if(_oz(z,11,e,s,gg)){tCK.wxVkey=1
}
var eDK=_v()
_(lAK,eDK)
if(_oz(z,12,e,s,gg)){eDK.wxVkey=1
}
var bEK=_v()
_(lAK,bEK)
if(_oz(z,13,e,s,gg)){bEK.wxVkey=1
}
var oFK=_v()
_(lAK,oFK)
if(_oz(z,14,e,s,gg)){oFK.wxVkey=1
}
var xGK=_v()
_(lAK,xGK)
if(_oz(z,15,e,s,gg)){xGK.wxVkey=1
}
aBK.wxXCkey=1
tCK.wxXCkey=1
eDK.wxXCkey=1
bEK.wxXCkey=1
oFK.wxXCkey=1
xGK.wxXCkey=1
}
else{lAK.wxVkey=2
}
lAK.wxXCkey=1
_(o2J,o0J)
var f5J=_v()
_(o2J,f5J)
if(_oz(z,16,e,s,gg)){f5J.wxVkey=1
var oHK=_v()
_(f5J,oHK)
var fIK=_oz(z,18,e,s,gg)
var cJK=_gd(x[0],fIK,e_,d_)
if(cJK){
var hKK=_1z(z,17,e,s,gg) || {}
var cur_globalf=gg.f
oHK.wxXCkey=3
cJK(hKK,hKK,oHK,gg)
gg.f=cur_globalf
}
else _w(fIK,x[0],1,3742)
}
var c6J=_v()
_(o2J,c6J)
if(_oz(z,21,e,s,gg)){c6J.wxVkey=1
}
x3J.wxXCkey=1
o4J.wxXCkey=1
f5J.wxXCkey=1
c6J.wxXCkey=1
_(tYJ,o2J)
}
var eZJ=_v()
_(aXJ,eZJ)
if(_oz(z,22,e,s,gg)){eZJ.wxVkey=1
var oLK=_n('view')
_rz(z,oLK,'class',23,e,s,gg)
var cMK=_v()
_(oLK,cMK)
if(_oz(z,24,e,s,gg)){cMK.wxVkey=1
}
var oNK=_v()
_(oLK,oNK)
if(_oz(z,25,e,s,gg)){oNK.wxVkey=1
}
cMK.wxXCkey=1
oNK.wxXCkey=1
_(eZJ,oLK)
}
var lOK=_n('tms-popup')
_rz(z,lOK,'id',26,e,s,gg)
var aPK=_v()
_(lOK,aPK)
var tQK=function(bSK,eRK,oTK,gg){
var oVK=_mz(z,'button',['bindtap',29,'class',1,'data-index',2,'hoverClass',3],[],bSK,eRK,gg)
var fWK=_mz(z,'icheckbox',['checked',33,'class',1],[],bSK,eRK,gg)
_(oVK,fWK)
_(oTK,oVK)
return oTK
}
aPK.wxXCkey=4
_2z(z,27,tQK,e,s,gg,aPK,'item','index','index')
_(aXJ,lOK)
var cXK=_n('tms-service-pop')
_rz(z,cXK,'page',35,e,s,gg)
_(aXJ,cXK)
var b1J=_v()
_(aXJ,b1J)
if(_oz(z,36,e,s,gg)){b1J.wxVkey=1
}
tYJ.wxXCkey=1
eZJ.wxXCkey=1
b1J.wxXCkey=1
_(r,aXJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orderdetail/refuel/components/order/order.wxml'] = [$gwx8_XC_43, './modules/me/pages/orderdetail/refuel/components/order/order.wxml'];else __wxAppCode__['modules/me/pages/orderdetail/refuel/components/order/order.wxml'] = $gwx8_XC_43( './modules/me/pages/orderdetail/refuel/components/order/order.wxml' );
	;__wxRoute = "modules/me/pages/orderdetail/refuel/components/order/order";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/orderdetail/refuel/components/order/order.js";define("modules/me/pages/orderdetail/refuel/components/order/order.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../@babel/runtime/helpers/objectSpread2"),t=r(require("./logic/gateway")),n=r(require("./logic/presenter")),o=r(require("./logic/entity")),a=r(require("./logic/controller")),i=r(require("../../logic/platformUtils"));function r(e){return e&&e.__esModule?e:{default:e}}var d=new t.default,s=new n.default,c=new o.default(d,s),u=new a.default(c);Component({properties:{orderId:{type:String},consumptionType:{type:Number},bgColorTop:{type:String,value:"transparent"},navbarHeight:{type:Number,value:176},useScene:{type:String}},data:e(e({},s.viewModel),{},{reasons:["加错站","不想加了","加油站拒绝加油","其他"],chosenReasonIndex:-1,showMore:!1,isPluginEnv:!1}),needRefreshInvoiceData:!1,needRefreshFuelConsumptionStatus:!1,lifetimes:{attached:function(){var e=this,t=this.data.consumptionType||1;return s.viewModel.consumption.type=t,this.setData({"consumption.type":t,isPluginEnv:i.default.isPluginEnv()}),s.showLoading("",!0),u.onLoad(this.data.orderId,this.data.useScene).then((function(){s.hideLoading();var t=s.orderData,n=t.amount,o=t.actualAmount,a=t.discountedPrices,i=t.couponFee;if(e.triggerEvent("data-inited",{order:{couponFee:i,oriFee:n,discountFee:a,actualFee:o}}),s.viewModel.deleted)return e.setData({deleted:!0});e.setData(s.viewModel),e.showRefundTip(),u.needLoadQrcode()?e.loadQrcode().then((function(){return e.monitorOrderStatus()})):u.needRefreshStatus()&&e.monitorOrderStatus(),u.needRefreshQrcode()&&e.refreshQrcode()})).catch((function(){s.showFail("获取详情失败")}))},detached:function(){u.clearTimer(),u.onUnload(),clearInterval(this.refreshQrcodeInterval)}},pageLifetimes:{show:function(){var t=this,n=[];this.needRefreshInvoiceData&&(this.needRefreshInvoiceData=!1,n.push(u.refreshInvoiceData(this.data.orderId))),this.needRefreshFuelConsumptionStatus&&(this.needRefreshFuelConsumptionStatus=!1,n.push(u.refreshFuelConsumptionStatus(this.data.orderId))),n.length>0&&Promise.all(n).then((function(n){var o={};n.forEach((function(t){o=e(e({},o),t)})),t.setData(o)}))}},methods:{loadQrcode:function(){var e=this;return u.loadQrcode(this.data.orderId).then((function(){var t=s.viewModel.consumption,n=t.qrcode,o=t.code,a=t.instruction;e.setData({"consumption.qrcode":n||"","consumption.code":o||"","consumption.instruction":a||""})}))},monitorOrderStatus:function(){var e=this;return u.monitorOrderStatus(this.data.orderId).then((function(){var t=s.viewModel,n=t.status,o=t.invoiceEnabled,a=t.refundEnabled;e.setData({status:n,invoiceEnabled:o,refundEnabled:a}),[5,34].indexOf(n)>-1&&e.triggerEvent("qrcode-consumed",{})}))},refreshQrcode:function(){var e=this,t=this.data.consumption.qrcode,n=t.indexOf("?")>-1?"&":"?";this.refreshQrcodeInterval=setInterval((function(){var o="".concat(t).concat(n,"curTimeStamp=").concat(Date.now());e.setData({"consumption.qrcode":o})}),12e4),u.monitorOrderStatus(this.data.orderId).then((function(){return clearInterval(e.refreshQrcodeInterval)}))},clickMore:function(){this.setData({showMore:!0})},clickMarketing:function(){i.default.openEmbeddedSinanMp(this.data.promotionInfo.link)},onNavbarAttached:function(e){var t=e.detail,n=t.statusBarHeight,o=void 0===n?88:n,a=t.navBarHeight,i=o+(void 0===a?88:a);this.setData({statusHeight:i>0?i:128})},applyInvoice:function(){var e,t={27:"G045",39:this.data.orderId};if(2===this.data.invoiceStatus||3===this.data.invoiceStatus)return i.default.openEmbeddedSinanMp("/modules/refuel/pages/invoiceview/invoiceview?orderId=".concat(this.data.orderId)),t[38]="read",void u.report(t);if(1===this.data.invoiceStatus?(e="不支持查看纸质发票",t[37]=e,t[38]="tip",u.report(t)):e=s.getInvoiceLimitMsg(),e)return wx.showModal({content:e,showCancel:!1}),t[37]=e,t[38]="tip",void u.report(t);t[38]="apply",u.report(t),this.needRefreshInvoiceData=!0;var n=this.data,o=n.paidFee,a=n.serviceFee,r="orderId=".concat(this.data.orderId,"&spId=").concat(this.data.spId,"&amount=").concat(o,"&serviceFee=").concat(a);i.default.openEmbeddedSinanMp("/modules/refuel/pages/invoiceapply/invoiceapply?".concat(r))},callSpSubPhone:function(){var e=this,t=this.data.spPhone;if(/[\u4e00-\u9fa5]/.test(t)){var n=t.replace(/[\u4e00-\u9fa5]/,"$").indexOf("$");t=t.substring(0,n)}wx.makePhoneCall({phoneNumber:t,success:function(){return u.report({27:"8006",37:2,38:t,39:e.data.orderId,40:"G"})}})},contactServiceProvider:function(){var e=this,t=this.data.spPhone;wx.showActionSheet({itemList:[t,"呼叫"],success:function(){return e.callSpSubPhone()}})},viewAddress:function(){var e=this.data,t=e.stationLng,n=e.stationLat,o=e.stationName,a=e.stationAddr,i=parseFloat(t),r=parseFloat(n);wx.openLocation({longitude:i,latitude:r,name:o,address:a})},goComment:function(e){var t=this,n=e.currentTarget.dataset.mode,o="/modules/me/pages/comment/comment?mode=".concat(n,"&type=refuel&from=order&orderId=").concat(this.data.orderId),a="show"===n?{}:{commentComplete:function(e){e.status&&(s.setCommentDone(),t.setData({commentStatus:s.viewModel.commentStatus}))}};wx.navigateTo({url:o,events:a})},showRefundTip:function(){return!this.data.spDetailOK&&(wx.showModal({content:"订单状态同步失败，请重新支付\n本单可联系客服处理退款",showCancel:!1,confirmText:"我知道了",confirmColor:"#4875fd"}),!0)},showRefundView:function(){var e,t=this;this.data.refundEnabled&&!this.showRefundTip()&&(["100304","100305","100306","100315"].indexOf(this.data.spId)>-1?wx.showModal({content:"请联系".concat(this.data.spName,"客服申请退款\n客服电话").concat(this.data.spPhone),showCancel:!0,confirmText:"呼叫",success:function(e){e.confirm&&t.callSpSubPhone()}}):null===(e=i.default.getTmsApiByName("showDrawer"))||void 0===e||e({selector:"#refund"},(function(e){return t.selectComponent(e)})))},chooseReason:function(e){var t=e.currentTarget.dataset.index;this.setData({chosenReasonIndex:t})},refund:function(){var e=this;this.selectComponent("#refund").hide(),s.showLoading("退款中...",!0),this.getUserLoc().then((function(t){return u.refund(e.data.orderId,e.data.reasons[e.data.chosenReasonIndex]||"未知原因",t)})).then((function(){s.hideLoading();var t=s.viewModel,n=t.status,o=t.refundEnabled,a=t.invoiceEnabled;e.setData({status:n,refundEnabled:o,invoiceEnabled:a})})).catch((function(e){4026===e.errCode?s.showFail("已开票的订单不支持退款"):s.showFail("退款失败")}))},getUserLoc:function(){return new Promise((function(e){setTimeout((function(){return e({longitude:"",latitude:""})}),2e3),wx.getLocation({success:function(t){return e({longitude:t.longitude.toFixed(6),latitude:t.latitude.toFixed(6)})},fail:function(){return e({longitude:"",latitude:""})}})}))},goToConsumption:function(){var e="/modules/refuelconsumption/pages/index/index?orderId=".concat(this.data.orderId,"&toedit=true&from=refuelOrder");i.default.openEmbeddedSinanMp(e),this.needRefreshFuelConsumptionStatus=!0},copyOrderId:function(){var e="腾讯：".concat(this.data.orderId,"\n服务商：").concat(this.data.displayOrderId);wx.setClipboardData({data:e,success:function(){return wx.showToast({title:"已复制订单号"})}})}},tmsAutoReport:!0,tmsReportEvents:[{name:"viewAddress",type:"bind:tap"},{name:"copyOrderId",type:"bind:tap"},{name:"clickMore",type:"bind:tap"},{name:"contactServiceProvider",type:"bind:tap"},{name:"goComment",type:"bind:tap"},{name:"applyInvoice",type:"bind:tap"},{name:"showRefundView",type:"bind:tap"},{name:"chooseReason",type:"bind:tap"},{name:"refund",type:"bind:tap"}],tmsComponentName:"order"});
},{isPage:false,isComponent:true,currentFile:'modules/me/pages/orderdetail/refuel/components/order/order.js'});require("modules/me/pages/orderdetail/refuel/components/order/order.js");$gwx8_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_44 || [];
function gz$gwx8_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'transparent'])
Z([3,'onNavbarAttached'])
Z([[2,'!'],[[7],[3,'isPluginEnv']]])
Z([1,true])
Z([3,'#333'])
Z([3,'light'])
Z([[7],[3,'pageTitle']])
Z([[6],[[7],[3,'order']],[3,'id']])
Z([3,'#3d84ff'])
Z([3,'initData'])
Z([3,'showPaymentResultView'])
Z([3,'order-container'])
Z([[7],[3,'statusHeight']])
Z(z[7])
Z([[7],[3,'pageFrom']])
Z([[7],[3,'payResultVisible']])
Z([3,'R002'])
Z([3,'refuel'])
Z([3,'pay-result'])
Z([[12],[[6],[[7],[3,'helper']],[3,'genPayCallBackExtraConfAttr']],[[5],[[5],[[7],[3,'order']]],[[7],[3,'isFirstLuckyDrawOrder']]]])
Z(z[12])
Z(z[7])
Z(z[3])
Z([[7],[3,'payResultSubTitle']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_44=true;
var x=['./modules/me/pages/orderdetail/refuel/order.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_44_1()
var o2K=_mz(z,'tms-navbar',['backgroundColor',0,'bind:navBarAttached',1,'enableHomeNav',1,'float',2,'frontColor',3,'styleName',4,'title',5],[],e,s,gg)
_(r,o2K)
var oZK=_v()
_(r,oZK)
if(_oz(z,7,e,s,gg)){oZK.wxVkey=1
var l3K=_mz(z,'order',['bgColorTop',8,'bind:data-inited',1,'bind:qrcode-consumed',2,'class',3,'navbarHeight',4,'orderId',5,'useScene',6],[],e,s,gg)
_(oZK,l3K)
}
var c1K=_v()
_(r,c1K)
if(_oz(z,15,e,s,gg)){c1K.wxVkey=1
var a4K=_mz(z,'tms-pay-result',['bannerId',16,'bussinessType',1,'class',2,'extraConfAttr',3,'navbarHeight',4,'orderId',5,'showCommentEntry',6,'subTitle',7],[],e,s,gg)
_(c1K,a4K)
}
oZK.wxXCkey=1
oZK.wxXCkey=3
c1K.wxXCkey=1
c1K.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orderdetail/refuel/order.wxml'] = [$gwx8_XC_44, './modules/me/pages/orderdetail/refuel/order.wxml'];else __wxAppCode__['modules/me/pages/orderdetail/refuel/order.wxml'] = $gwx8_XC_44( './modules/me/pages/orderdetail/refuel/order.wxml' );
	;__wxRoute = "modules/me/pages/orderdetail/refuel/order";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/orderdetail/refuel/order.js";define("modules/me/pages/orderdetail/refuel/order.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=i(require("./logic/entity")),e=i(require("./logic/platformUtils"));function i(t){return t&&t.__esModule?t:{default:t}}Page({data:{statusHeight:0,pageTitle:"",pageFrom:"",order:{id:"",oriFee:0,couponFee:0,discountFee:0,actualFee:0},payResultVisible:!1,payResultSubTitle:"",isPluginEnv:!1},onLoad:function(i){var a=i.orderId,n=i.from;this.entity=new t.default(a),this.setData({"order.id":a,pageFrom:n,isPluginEnv:e.default.isPluginEnv()})},onNavbarAttached:function(t){var e=getApp().tms,i=t.detail,a=i.statusBarHeight,n=i.navBarHeight,s=e.pxToRpx(a+n);this.setData({statusHeight:s>0?s:128})},initData:function(t){var e;this.entity.initOrderFee(null===(e=t.detail)||void 0===e?void 0:e.order),this.setData({order:this.entity.order})},showPaymentResultView:function(){var t=this;wx.showLoading({title:"",mask:!0}),this.entity.isFirstLuckyDrawOrder().catch((function(){return!1})).then((function(e){wx.showToast({title:"核销成功",mask:!0}),t.setData({pageTitle:"服务已完成",payResultSubTitle:t.entity.formatPayResultTip(),payResultVisible:!0,isFirstLuckyDrawOrder:!!e})}))},tmsAutoReport:!0,tmsReportEvents:[{name:"onNavbarAttached",type:"bind:navBarAttached"},{name:"initData",type:"bind:data-inited"},{name:"showPaymentResultView",type:"bind:qrcode-consumed"}]});
},{isPage:true,isComponent:true,currentFile:'modules/me/pages/orderdetail/refuel/order.js'});require("modules/me/pages/orderdetail/refuel/order.js");$gwx8_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_45 || [];
function gz$gwx8_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'normal-detail'])
Z([1,true])
Z(z[1])
Z([3,'油卡订单'])
Z([3,'onReportPageTouch'])
Z([3,'status'])
Z([[7],[3,'statusTip']])
Z([[7],[3,'cardOwnerName']])
Z([[2,'||'],[[2,'==='],[[7],[3,'status']],[1,3]],[[2,'==='],[[7],[3,'status']],[1,5]]])
Z([3,'body'])
Z([[7],[3,'chargeTime']])
Z([[7],[3,'refundTime']])
Z([3,'refuelcardOrder'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_45=true;
var x=['./modules/me/pages/orderdetail/refuelcard/order.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_45_1()
var e6K=_mz(z,'scroll-view',['class',0,'scrollY',1],[],e,s,gg)
var x9K=_mz(z,'tms-navbar',['enableHomeNav',2,'title',1],[],e,s,gg)
_(e6K,x9K)
var o0K=_mz(z,'view',['bind:touchstart',4,'class',1],[],e,s,gg)
var fAL=_v()
_(o0K,fAL)
if(_oz(z,6,e,s,gg)){fAL.wxVkey=1
}
fAL.wxXCkey=1
_(e6K,o0K)
var b7K=_v()
_(e6K,b7K)
if(_oz(z,7,e,s,gg)){b7K.wxVkey=1
}
var o8K=_v()
_(e6K,o8K)
if(_oz(z,8,e,s,gg)){o8K.wxVkey=1
}
var cBL=_n('view')
_rz(z,cBL,'class',9,e,s,gg)
var hCL=_v()
_(cBL,hCL)
if(_oz(z,10,e,s,gg)){hCL.wxVkey=1
}
var oDL=_v()
_(cBL,oDL)
if(_oz(z,11,e,s,gg)){oDL.wxVkey=1
}
hCL.wxXCkey=1
oDL.wxXCkey=1
_(e6K,cBL)
b7K.wxXCkey=1
o8K.wxXCkey=1
_(r,e6K)
var cEL=_n('tms-service-pop')
_rz(z,cEL,'page',12,e,s,gg)
_(r,cEL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orderdetail/refuelcard/order.wxml'] = [$gwx8_XC_45, './modules/me/pages/orderdetail/refuelcard/order.wxml'];else __wxAppCode__['modules/me/pages/orderdetail/refuelcard/order.wxml'] = $gwx8_XC_45( './modules/me/pages/orderdetail/refuelcard/order.wxml' );
	;__wxRoute = "modules/me/pages/orderdetail/refuelcard/order";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/orderdetail/refuelcard/order.js";define("modules/me/pages/orderdetail/refuelcard/order.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=o(require("./logic/Entity")),t=o(require("./logic/Controller")),n=o(require("./logic/Presenter"));function o(e){return e&&e.__esModule?e:{default:e}}var a=new(o(require("./logic/Gateway")).default),r=new n.default,i=new e.default(a,r),l=new t.default(i);Page({data:r.viewModel,onLoad:function(e){var t=this;return r.showLoading(),l.onLoad(e.orderId,e.orderSrc||"").then((function(){setTimeout(r.hideLoading,500),t.setData(r.viewModel)})).catch((function(){r.showFail("获取详情失败")}))},callService:function(){l.callService(this.data.phone)},onUnload:function(){l.onUnload()},tmsAutoReport:!0,tmsReportEvents:[{name:"callService",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/me/pages/orderdetail/refuelcard/order.js'});require("modules/me/pages/orderdetail/refuelcard/order.js");$gwx8_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_46 || [];
function gz$gwx8_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'normal-detail'])
Z([1,true])
Z([3,'onReportPageTouch'])
Z([3,'page-header'])
Z([[7],[3,'statusTip']])
Z([3,'page-list'])
Z([[2,'>'],[[6],[[7],[3,'violations']],[3,'length']],[1,0]])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'violations']])
Z(z[7])
Z([[2,'||'],[[2,'<'],[[7],[3,'index']],[1,3]],[[7],[3,'isFold']]])
Z([3,'list-item'])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'item']],[3,'result']],[1,1]],[[2,'==='],[[6],[[7],[3,'item']],[3,'result']],[1,2]]])
Z([[2,'&&'],[[7],[3,'showFailReason']],[[2,'!=='],[[6],[[7],[3,'item']],[3,'result']],[1,1]]])
Z([[2,'>'],[[6],[[7],[3,'violations']],[3,'length']],[1,3]])
Z([3,'page-orderfee'])
Z([[2,'!=='],[[7],[3,'couponFee']],[1,'']])
Z([[7],[3,'showPaidFee']])
Z([[7],[3,'showRefundFee']])
Z(z[6])
Z([[7],[3,'showPaidInfo']])
Z([3,'page-orderinfo'])
Z([[7],[3,'orderId']])
Z([[2,'!=='],[[6],[[7],[3,'orderTime']],[3,'payFinishTime']],[1,0]])
Z([[2,'!=='],[[6],[[7],[3,'orderTime']],[3,'processStartTime']],[1,0]])
Z([[2,'&&'],[[7],[3,'showRefundTime']],[[2,'!=='],[[6],[[7],[3,'orderTime']],[3,'endTime']],[1,0]]])
Z([[2,'!'],[[7],[3,'showPay']]])
Z([[7],[3,'showPay']])
Z([3,'closeModal'])
Z([3,'我知道了'])
Z([[7],[3,'modalContent']])
Z([3,'0'])
Z([[7],[3,'modalShow']])
Z([3,'violationOrder'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_46=true;
var x=['./modules/me/pages/orderdetail/violation/order.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_46_1()
var aHL=_mz(z,'scroll-view',['class',0,'scrollY',1],[],e,s,gg)
var bKL=_mz(z,'view',['bind:touchstart',2,'class',1],[],e,s,gg)
var oLL=_v()
_(bKL,oLL)
if(_oz(z,4,e,s,gg)){oLL.wxVkey=1
}
oLL.wxXCkey=1
_(aHL,bKL)
var xML=_n('view')
_rz(z,xML,'class',5,e,s,gg)
var oNL=_v()
_(xML,oNL)
if(_oz(z,6,e,s,gg)){oNL.wxVkey=1
}
var cPL=_v()
_(xML,cPL)
var hQL=function(cSL,oRL,oTL,gg){
var aVL=_v()
_(oTL,aVL)
if(_oz(z,11,cSL,oRL,gg)){aVL.wxVkey=1
var tWL=_n('view')
_rz(z,tWL,'class',12,cSL,oRL,gg)
var eXL=_v()
_(tWL,eXL)
if(_oz(z,13,cSL,oRL,gg)){eXL.wxVkey=1
}
var bYL=_v()
_(tWL,bYL)
if(_oz(z,14,cSL,oRL,gg)){bYL.wxVkey=1
}
eXL.wxXCkey=1
bYL.wxXCkey=1
_(aVL,tWL)
}
aVL.wxXCkey=1
return oTL
}
cPL.wxXCkey=2
_2z(z,9,hQL,e,s,gg,cPL,'item','index','index')
var fOL=_v()
_(xML,fOL)
if(_oz(z,15,e,s,gg)){fOL.wxVkey=1
}
oNL.wxXCkey=1
fOL.wxXCkey=1
_(aHL,xML)
var oZL=_n('view')
_rz(z,oZL,'class',16,e,s,gg)
var x1L=_v()
_(oZL,x1L)
if(_oz(z,17,e,s,gg)){x1L.wxVkey=1
}
var o2L=_v()
_(oZL,o2L)
if(_oz(z,18,e,s,gg)){o2L.wxVkey=1
var f3L=_v()
_(o2L,f3L)
if(_oz(z,19,e,s,gg)){f3L.wxVkey=1
}
f3L.wxXCkey=1
}
else{o2L.wxVkey=2
var c4L=_v()
_(o2L,c4L)
if(_oz(z,20,e,s,gg)){c4L.wxVkey=1
}
c4L.wxXCkey=1
}
x1L.wxXCkey=1
o2L.wxXCkey=1
_(aHL,oZL)
var tIL=_v()
_(aHL,tIL)
if(_oz(z,21,e,s,gg)){tIL.wxVkey=1
var h5L=_n('view')
_rz(z,h5L,'class',22,e,s,gg)
var o6L=_v()
_(h5L,o6L)
if(_oz(z,23,e,s,gg)){o6L.wxVkey=1
}
var c7L=_v()
_(h5L,c7L)
if(_oz(z,24,e,s,gg)){c7L.wxVkey=1
}
var o8L=_v()
_(h5L,o8L)
if(_oz(z,25,e,s,gg)){o8L.wxVkey=1
}
var l9L=_v()
_(h5L,l9L)
if(_oz(z,26,e,s,gg)){l9L.wxVkey=1
}
o6L.wxXCkey=1
c7L.wxXCkey=1
o8L.wxXCkey=1
l9L.wxXCkey=1
_(tIL,h5L)
}
var eJL=_v()
_(aHL,eJL)
if(_oz(z,27,e,s,gg)){eJL.wxVkey=1
}
tIL.wxXCkey=1
eJL.wxXCkey=1
_(r,aHL)
var lGL=_v()
_(r,lGL)
if(_oz(z,28,e,s,gg)){lGL.wxVkey=1
}
var a0L=_mz(z,'tms-dialog',['bind:on-confirm',29,'confirmText',1,'content',2,'duration',3,'show',4],[],e,s,gg)
_(r,a0L)
var tAM=_n('tms-service-pop')
_rz(z,tAM,'page',34,e,s,gg)
_(r,tAM)
lGL.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_46";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orderdetail/violation/order.wxml'] = [$gwx8_XC_46, './modules/me/pages/orderdetail/violation/order.wxml'];else __wxAppCode__['modules/me/pages/orderdetail/violation/order.wxml'] = $gwx8_XC_46( './modules/me/pages/orderdetail/violation/order.wxml' );
	;__wxRoute = "modules/me/pages/orderdetail/violation/order";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/orderdetail/violation/order.js";define("modules/me/pages/orderdetail/violation/order.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=r(require("./logic/Gateway")),t=r(require("./logic/Presenter")),o=r(require("./logic/Entity")),n=r(require("./logic/Controller"));function r(e){return e&&e.__esModule?e:{default:e}}Page({data:{detail:{},goodsTag:"",isFold:!1,modalShow:!1,modalContent:""},controller:null,presenter:null,onLoad:function(r){var a=this,i=new e.default,l=new t.default,d=new o.default(i,l),s=new n.default(d);this.controller=s,this.presenter=l,l.showLoading(),s.onLoad(r.orderId,r.from).then((function(){setTimeout(l.hideLoading,500),a.setData(l.viewModel)})).catch((function(){l.showFail("获取详情失败")})),l.setOpenPageSrc(r.from)},onUnload:function(){this.controller.onUnload(),this.controller=null,this.presenter=null},payOrder:function(){var e=this,t=this.data.goodsTag,o=void 0===t?"":t;this.controller.payOrder(o).catch((function(){return new Promise((function(t){e.modalResolve=t,e.setData({modalShow:!0,modalContent:e.presenter.viewModel.payErrMsg})}))})).then(this.setData.bind(this))},closeModal:function(){this.setData({modalShow:!1}),this.modalResolve(this.presenter.viewModel)},goToFaq:function(){this.controller.goToFaq()},copyOrderId:function(){this.controller.copyOrderId()},switchFold:function(){this.setData({isFold:!this.data.isFold})},tmsAutoReport:!0,tmsReportEvents:[{name:"copyOrderId",type:"bind:longpress"},{name:"switchFold",type:"bind:tap"},{name:"goToFaq",type:"bind:tap"},{name:"payOrder",type:"bind:tap"},{name:"closeModal",type:"bind:on-confirm"}]});
},{isPage:true,isComponent:true,currentFile:'modules/me/pages/orderdetail/violation/order.js'});require("modules/me/pages/orderdetail/violation/order.js");$gwx8_XC_47=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_47 || [];
function gz$gwx8_XC_47_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_47_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_47_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_47_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'detail']])
Z([3,'onReportPageTouch'])
Z([3,'order-detail'])
Z([3,'list'])
Z([[6],[[6],[[7],[3,'detail']],[3,'ticket']],[3,'overdueFee']])
Z([[6],[[6],[[7],[3,'detail']],[3,'ticket']],[3,'serviceCharge']])
Z([[6],[[7],[3,'detail']],[3,'couponFee']])
Z([[2,'==='],[[6],[[7],[3,'detail']],[3,'status']],[1,'DONE_WITH_REFUND']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_47_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_47_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_47=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_47=true;
var x=['./modules/me/pages/orderdetail/violationticket/order.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_47_1()
var bCM=_v()
_(r,bCM)
if(_oz(z,0,e,s,gg)){bCM.wxVkey=1
var oDM=_mz(z,'view',['bind:touchstart',1,'class',1],[],e,s,gg)
var xEM=_n('view')
_rz(z,xEM,'class',3,e,s,gg)
var oFM=_v()
_(xEM,oFM)
if(_oz(z,4,e,s,gg)){oFM.wxVkey=1
}
var fGM=_v()
_(xEM,fGM)
if(_oz(z,5,e,s,gg)){fGM.wxVkey=1
}
var cHM=_v()
_(xEM,cHM)
if(_oz(z,6,e,s,gg)){cHM.wxVkey=1
}
var hIM=_v()
_(xEM,hIM)
if(_oz(z,7,e,s,gg)){hIM.wxVkey=1
}
oFM.wxXCkey=1
fGM.wxXCkey=1
cHM.wxXCkey=1
hIM.wxXCkey=1
_(oDM,xEM)
_(bCM,oDM)
}
bCM.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_47";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_47();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orderdetail/violationticket/order.wxml'] = [$gwx8_XC_47, './modules/me/pages/orderdetail/violationticket/order.wxml'];else __wxAppCode__['modules/me/pages/orderdetail/violationticket/order.wxml'] = $gwx8_XC_47( './modules/me/pages/orderdetail/violationticket/order.wxml' );
	;__wxRoute = "modules/me/pages/orderdetail/violationticket/order";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/orderdetail/violationticket/order.js";define("modules/me/pages/orderdetail/violationticket/order.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=a(require("../../../../../@babel/runtime/regenerator")),r=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),t=a(require("./logic/controller"));function a(e){return e&&e.__esModule?e:{default:e}}Page({data:{orderId:"824994274578878464",detail:null,from:""},onLoad:function(a){var n=this;return r(e.default.mark((function r(){var o,i;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:wx.showLoading({mask:!0}),o=a.from,i=a.orderId,n.setData({orderId:i,from:o}),n.queryOrderDetail(),t.default.report({26:"TP",27:"TP008",30:o});case 5:case"end":return e.stop()}}),r)})))()},queryOrderDetail:function(){var e=this;t.default.querOrderDetail(this.data.orderId).then((function(r){e.setData({detail:r}),wx.hideLoading(),t.default.report({26:"TP",27:"TP004",30:r.status})})).catch((function(){wx.hideLoading(),wx.showToast({title:"加载失败",icon:"none"})}))},makePhoneCall:function(){wx.makePhoneCall({phoneNumber:"4006789792"})},tmsAutoReport:!0,tmsReportEvents:[{name:"makePhoneCall",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/me/pages/orderdetail/violationticket/order.js'});require("modules/me/pages/orderdetail/violationticket/order.js");$gwx8_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_48 || [];
function gz$gwx8_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[7],[3,'loadingTab']],[[7],[3,'loadingOrders']]])
Z([3,'18'])
Z([[7],[3,'loadingText']])
Z([3,'onReportPageTouch'])
Z([a,[3,'order-container '],[[7],[3,'deviceClass']],[3,' sinan '],[[2,'?:'],[[7],[3,'fixedTab']],[1,'no-tab'],[1,'']],[3,' '],[[2,'?:'],[[2,'&&'],[[2,'!'],[[7],[3,'loadingOrder']]],[[6],[[7],[3,'end']],[3,'visible']]],[1,'loaded-all'],[1,'']]])
Z([3,'updateNavBarHeight'])
Z([3,'navbar-outer'])
Z([1,true])
Z([[7],[3,'enableHomeNav']])
Z([3,'toggleNav'])
Z([3,'stopPropagation'])
Z([a,[3,'navbar-container '],[[2,'?:'],[[7],[3,'expandingFilter']],[1,'expanding'],[1,'']]])
Z([[2,'<'],[[7],[3,'activeIndex']],[1,0]])
Z([3,'title'])
Z([a,[3,'top: '],[[7],[3,'statusBarHeight']],[3,';height: '],[[2,'?:'],[[7],[3,'expandingFilter']],[1,'auto'],[[7],[3,'navBarHeadHeight']]]])
Z([[2,'!'],[[7],[3,'fixedTab']]])
Z([[7],[3,'tabData']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'visible']])
Z([[2,'>='],[[7],[3,'activeIndex']],[1,0]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'loadingTab']]],[[2,'!=='],[[7],[3,'activeIndex']],[[2,'-'],[1,1]]]])
Z([[7],[3,'isSinan']])
Z([3,'orderReport'])
Z([3,'sub-top'])
Z([3,'关注公众号订阅消息，接收您的消费提醒'])
Z([3,'一键订阅您的出行消费月报'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'loadingOrder']]],[[6],[[7],[3,'top']],[3,'visible']]])
Z([[2,'&&'],[[7],[3,'list']],[[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,0]]])
Z([[7],[3,'list']])
Z(z[17])
Z([3,'showDetail'])
Z([3,'order-wrapper'])
Z([[6],[[7],[3,'item']],[3,'bussClassify']])
Z([[6],[[7],[3,'item']],[3,'isFinalStatus']])
Z([[6],[[7],[3,'item']],[3,'orderId']])
Z([[6],[[7],[3,'item']],[3,'orderType']])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'spId']],[1,'']])
Z([[6],[[7],[3,'item']],[3,'status']])
Z([[6],[[7],[3,'item']],[3,'detailUrl']])
Z([3,'onSlipOpen'])
Z([3,'onSlipStart'])
Z([[7],[3,'index']])
Z([[2,'!'],[[7],[3,'deleteEnabled']]])
Z([[12],[[6],[[7],[3,'helper']],[3,'calOrderHeight']],[[5],[[5],[[6],[[7],[3,'item']],[3,'contents']]],[[6],[[7],[3,'item']],[3,'price']]]])
Z([3,'120'])
Z([a,[3,'side-slip-'],z[41]])
Z([3,'750'])
Z([3,'visible-content'])
Z([3,'content'])
Z([[6],[[7],[3,'item']],[3,'contents']])
Z(z[17])
Z([[6],[[7],[3,'content']],[3,'text']])
Z([[2,'!'],[[7],[3,'loadingOrders']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'loadingOrder']]],[[6],[[7],[3,'end']],[3,'visible']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'loadingTab']]],[[2,'==='],[[7],[3,'activeIndex']],[[2,'-'],[1,1]]]])
Z(z[21])
Z([1,false])
Z([[6],[[7],[3,'modal']],[3,'visible']])
Z([3,'orders'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_48=true;
var x=['./modules/me/pages/orders/orders.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_48_1()
var cKM=_v()
_(r,cKM)
if(_oz(z,0,e,s,gg)){cKM.wxVkey=1
var lMM=_mz(z,'tms-loading',['global',-1,'horizon',-1,'iconSize',1,'text',1],[],e,s,gg)
_(cKM,lMM)
}
var aNM=_mz(z,'view',['bind:touchstart',3,'class',1],[],e,s,gg)
var bQM=_mz(z,'tms-navbar',['bind:navBarAttached',5,'class',1,'customTitle',2,'enableHomeNav',3],[],e,s,gg)
var oRM=_mz(z,'view',['catchtap',9,'catchtouchmove',1,'class',2,'hidden',3,'slot',4,'style',5],[],e,s,gg)
var xSM=_v()
_(oRM,xSM)
if(_oz(z,15,e,s,gg)){xSM.wxVkey=1
}
var oTM=_v()
_(oRM,oTM)
var fUM=function(hWM,cVM,oXM,gg){
var oZM=_v()
_(oXM,oZM)
if(_oz(z,18,hWM,cVM,gg)){oZM.wxVkey=1
}
oZM.wxXCkey=1
return oXM
}
oTM.wxXCkey=2
_2z(z,16,fUM,e,s,gg,oTM,'item','index','index')
xSM.wxXCkey=1
_(bQM,oRM)
_(aNM,bQM)
var tOM=_v()
_(aNM,tOM)
if(_oz(z,19,e,s,gg)){tOM.wxVkey=1
}
var ePM=_v()
_(aNM,ePM)
if(_oz(z,20,e,s,gg)){ePM.wxVkey=1
var l1M=_v()
_(ePM,l1M)
if(_oz(z,21,e,s,gg)){l1M.wxVkey=1
var b5M=_mz(z,'subscribe',['category',22,'class',1,'followTip',2,'subscribeTip',3],[],e,s,gg)
_(l1M,b5M)
}
var a2M=_v()
_(ePM,a2M)
if(_oz(z,26,e,s,gg)){a2M.wxVkey=1
}
var t3M=_v()
_(ePM,t3M)
if(_oz(z,27,e,s,gg)){t3M.wxVkey=1
var o6M=_v()
_(t3M,o6M)
var x7M=function(f9M,o8M,c0M,gg){
var oBN=_mz(z,'view',['bindtap',30,'class',1,'data-buss-classify',2,'data-order-finished',3,'data-order-id',4,'data-order-type',5,'data-sp-id',6,'data-status',7,'data-url',8],[],f9M,o8M,gg)
var cCN=_mz(z,'side-slip',['bind:slipopen',39,'bind:slipstart',1,'data-index',2,'disabled',3,'height',4,'hiddenWidth',5,'id',6,'visibleWidth',7],[],f9M,o8M,gg)
var oDN=_n('view')
_rz(z,oDN,'slot',47,f9M,o8M,gg)
var lEN=_v()
_(oDN,lEN)
var aFN=function(eHN,tGN,bIN,gg){
var xKN=_v()
_(bIN,xKN)
if(_oz(z,51,eHN,tGN,gg)){xKN.wxVkey=1
}
xKN.wxXCkey=1
return bIN
}
lEN.wxXCkey=2
_2z(z,49,aFN,f9M,o8M,gg,lEN,'content','index','index')
_(cCN,oDN)
_(oBN,cCN)
_(c0M,oBN)
return c0M
}
o6M.wxXCkey=4
_2z(z,28,x7M,e,s,gg,o6M,'item','index','index')
}
else if(_oz(z,52,e,s,gg)){t3M.wxVkey=2
}
var e4M=_v()
_(ePM,e4M)
if(_oz(z,53,e,s,gg)){e4M.wxVkey=1
}
l1M.wxXCkey=1
l1M.wxXCkey=3
a2M.wxXCkey=1
t3M.wxXCkey=1
t3M.wxXCkey=3
e4M.wxXCkey=1
}
else if(_oz(z,54,e,s,gg)){ePM.wxVkey=2
}
tOM.wxXCkey=1
ePM.wxXCkey=1
ePM.wxXCkey=3
_(r,aNM)
var oLM=_v()
_(r,oLM)
if(_oz(z,55,e,s,gg)){oLM.wxVkey=1
}
var oLN=_mz(z,'tms-overlay',['hideOnTap',56,'show',1],[],e,s,gg)
_(r,oLN)
var fMN=_n('tms-service-pop')
_rz(z,fMN,'page',58,e,s,gg)
_(r,fMN)
cKM.wxXCkey=1
cKM.wxXCkey=3
oLM.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orders/orders.wxml'] = [$gwx8_XC_48, './modules/me/pages/orders/orders.wxml'];else __wxAppCode__['modules/me/pages/orders/orders.wxml'] = $gwx8_XC_48( './modules/me/pages/orders/orders.wxml' );
	;__wxRoute = "modules/me/pages/orders/orders";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/orders/orders.js";define("modules/me/pages/orders/orders.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=n(require("./logic/Controller")),a=n(require("../../common/PlatformUtils"));function n(e){return e&&e.__esModule?e:{default:e}}var i=new t.default,r=i.presenter,o=getApp({allowDefault:!0}).tms.getEnvInfo().client;Page({data:e(e({},r.viewModel),{},{enableHomeNav:!1,expandingFilter:!1,navBarHeight:"120rpx",navBarHeadHeight:"80rpx",statusBarHeight:"40rpx",isSinan:!0}),refreshData:function(){var e=this;return new Promise((function(t){var a=r.viewModel;e.setData(a,t)}))},onLoad:function(e){var t,n,r=this;i.onLoad(e,this.getAppShowScene()).then(this.refreshData);var s=a.default.getPluginEnvInfo().isPluginEnv;this.setData({enableHomeNav:"cityService"!==e.from&&!s}),null===(t=(n=wx).onAppShow)||void 0===t||t.call(n,(function(e){var t=null==e?void 0:e.scene;[1001,1019,1089,1090].indexOf(t)>-1&&r.setData({enableHomeNav:!0})})),this.setData({isSinan:"sinan"===o})},onShow:function(){var e=this;i.needRefreshOrderList()&&(this.updateLoading(!0,"刷新中"),i.refreshOrderListForStatusChange().catch((function(){return null})).then((function(t){r.setLoadingOrders(!1),null!=t&&t.scrollToPageTop&&wx.pageScrollTo({scrollTop:0,duration:300}),e.refreshData()})))},getAppShowScene:function(){var e,t,a=null===(e=(t=wx).getEnterOptionsSync)||void 0===e?void 0:e.call(t);return(null==a?void 0:a.scene)||wx.getStorageSync("appShowScene")||-1},updateNavBarHeight:function(e){var t=e.detail,a=t.navBarHeight,n=t.statusBarHeight,i=a+n;isNaN(i)||this.setData({navBarHeight:"".concat(i,"px"),statusBarHeight:"".concat(n,"px"),navBarHeadHeight:"".concat(a,"px")})},onTabClick:function(e){var t=this;this.resetSideSlip();var a=e.currentTarget.dataset,n=a.index,o="status"!==a.type,s=this.data,l=s.activeIndex,d=s.activeStatusIndex;if(!(o&&n===l||!o&&n===d)){this.updateLoading(!0,"加载中");var u=o?{activeIndex:n}:{activeStatusIndex:n};this.setData(u,(function(){t.data.expandingFilter&&setTimeout((function(){return t.setData({expandingFilter:!1})}),100)})),i.switchTab(o,n).then((function(){return r.setLoadingOrders(!1),wx.pageScrollTo({scrollTop:0,duration:300}),t.refreshData()})).catch((function(e){20!==(null==e?void 0:e.errCode)&&(t.log("error","切换tab失败",e),t.showFailToast("加载失败")),r.setLoadingOrders(!1),t.refreshData()}))}},toggleNav:function(){this.resetSideSlip(),this.data.fixedTab||this.setData({expandingFilter:!this.data.expandingFilter})},onTopTipTap:function(){this.resetSideSlip();var e=this.data.top,t=e.tapAction,a=e.phone;"call"===t&&wx.makePhoneCall({phoneNumber:a})},showDetail:function(e){var t=this;this.resetSideSlip();var a=e.currentTarget.dataset,n=a.orderType,r=a.bussClassify,o=a.orderId,s=a.spId,l=a.status,d=a.orderFinished,u=a.url,c=i.showOrderDetail(u,n,r,o,s,l,d),h=c.hasDynamicData,p=c.promise;h&&(this.updateLoading(!0,"跳转中"),p.then((function(){return t.updateLoading(!1)})).catch((function(e){t.updateLoading(!1),t.showFailToast("跳转失败"),t.log("error","打开订单详情失败",e)})))},onSlipStart:function(e){var t=e.currentTarget.dataset.index;this.sliping>-1&&t!==this.sliping&&this.resetSideSlip(this.sliping),this.sliping=t},onSlipOpen:function(){i.report({26:"8",27:"8014"})},resetSideSlip:function(){var e,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:-1,a=t>=0?t:this.sliping;a>-1&&(null===(e=this.selectComponent("#side-slip-".concat(a)))||void 0===e||e.reset())},deleteOrder:function(e){var t=this,a=e.currentTarget.dataset,n=a.index,o=a.orderId,s=a.bussClassify,l=a.status,d=a.spId;i.report({26:"8",27:"8015",37:s,38:l,39:o});var u=i.isDeletable(s,l,d),c=u.deletable,h=u.tip;if(!c)return this.resetSideSlip(n),i.report({26:"8",27:"8016",36:"canNotDelete"}),this.showFailToast(h);this.showDeleteConfirmModal().promise.then((function(e){return t.resetSideSlip(n),e?(t.updateLoading(!0,"删除中"),i.deleteOrder(o,s,n).then((function(){r.setLoadingOrders(!1),t.refreshData(),wx.showToast({title:"删除成功"}),i.report({26:"8",27:"8018"})})).catch((function(){return Promise.reject({confirm:e})}))):Promise.reject({confirm:e})})).catch((function(e){var a=e.confirm;t.updateLoading(!1),a&&t.showFailToast("删除失败")}))},showDeleteConfirmModal:function(){var e=this;return this.deleteModalHandler||(this.deleteModalHandler={},this.deleteModalHandler.promise=new Promise((function(t){return e.deleteModalHandler.resolve=t})).then((function(t){return e.deleteModalHandler=null,t})),this.setData({"modal.visible":!0}),i.report({26:"8",27:"8016",36:"confirmModal"})),this.deleteModalHandler},onClickModalBtn:function(e){var t;this.setData({"modal.visible":!1});var a=e.currentTarget.dataset.confirm,n=this.showDeleteConfirmModal();i.report({26:"8",27:"8017",36:String(a)}),null==n||null===(t=n.resolve)||void 0===t||t.call(n,!!a)},onReachBottom:function(){var e=this;this.data.end.visible||this.data.loadingOrders||(this.resetSideSlip(),this.updateLoading(!0,"加载中"),i.loadMore().then((function(){r.setLoadingOrders(!1),e.refreshData()})).catch((function(t){e.log("error","加载更多订单失败",t),r.setLoadingOrders(!1),e.showFailToast("加载失败"),e.refreshData()})))},onUnload:function(){i.onUnload()},viewMoreOrders:function(e){this.resetSideSlip();var t=e.currentTarget.dataset.link;t&&a.default.openEmbeddedSinanMp(t)},updateLoading:function(e,t){r.setLoadingOrders(e,t);var a=r.viewModel,n=a.loadingOrders,i=a.loadingText;this.setData({loadingOrders:n,loadingText:i})},showFailToast:function(e){var t=this,a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:1500;this.clearFailToastTimeout&&clearTimeout(this.clearFailToastTimeout),this.setData({toast:{visible:!0,msg:e}}),this.clearFailToastTimeout=setTimeout((function(){t.setData({"toast.visible":!1}),t.clearFailToastTimeout=null}),a)},log:function(){for(var e,t,a,n,i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"info",r=getApp({allowDefault:!0}),o=null==r||null===(e=r.tms)||void 0===e||null===(t=e.getLogManager())||void 0===t?void 0:t[i],s=null==r||null===(a=r.tms)||void 0===a||null===(n=a.getRealtimeLogManager())||void 0===n?void 0:n[i],l=arguments.length,d=new Array(l>1?l-1:0),u=1;u<l;u++)d[u-1]=arguments[u];null==o||o.apply(void 0,d),null==s||s.apply(void 0,d)},stopPropagation:function(){},entryMonthOrder:function(){a.default.openEmbeddedSinanMp("/modules/me/pages/monthlyorder/monthlyorder?from=order")},tmsAutoReport:!0,tmsReportEvents:[{name:"updateNavBarHeight",type:"bind:navBarAttached"},{name:"toggleNav",type:"catch:tap"},{name:"onTabClick",type:"catch:tap"},{name:"onTopTipTap",type:"bind:tap"},{name:"showDetail",type:"bind:tap"},{name:"onSlipStart",type:"bind:slipstart"},{name:"onSlipOpen",type:"bind:slipopen"},{name:"deleteOrder",type:"catch:tap"},{name:"viewMoreOrders",type:"bind:tap"},{name:"stopPropagation",type:"catch:tap"},{name:"entryMonthOrder",type:"catch:tap"},{name:"onClickModalBtn",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/me/pages/orders/orders.js'});require("modules/me/pages/orders/orders.js");$gwx8_XC_49=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_49 || [];
function gz$gwx8_XC_49_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_49_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_49_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_49_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'protocolList']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_49_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_49_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_49=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_49=true;
var x=['./modules/me/pages/protocol/protocol.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_49_1()
var hON=_v()
_(r,hON)
if(_oz(z,0,e,s,gg)){hON.wxVkey=1
}
hON.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_49";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_49();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/protocol/protocol.wxml'] = [$gwx8_XC_49, './modules/me/pages/protocol/protocol.wxml'];else __wxAppCode__['modules/me/pages/protocol/protocol.wxml'] = $gwx8_XC_49( './modules/me/pages/protocol/protocol.wxml' );
	;__wxRoute = "modules/me/pages/protocol/protocol";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/protocol/protocol.js";define("modules/me/pages/protocol/protocol.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../@babel/runtime/helpers/slicedToArray"),o=(e=require("../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},r=require("../../../../@babel/runtime/helpers/asyncToGenerator");var n,a=getApp({allowDefault:!0}).tms,c={getUserId:(n=r(o.default.mark((function e(){var t,r;return o.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,a.getLoginInfo();case 2:return t=e.sent,r=t.userId,e.abrupt("return",r);case 5:case"end":return e.stop()}}),e)}))),function(){return n.apply(this,arguments)})},i=a.createRequest(),s=a.getRealtimeLogManager();Page({data:{protocolList:[]},onLoad:function(e){var t=this;return r(o.default.mark((function e(){var r,n;return o.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!(r=wx.getStorageSync("protocolConfig"))||!r.protocolList){e.next=6;break}console.log("~~~protocol onLoad protocolConfig",r),t.setData({protocolList:r.protocolList}),e.next=11;break;case 6:return e.next=8,t.fetchConfig();case 8:n=e.sent,console.log("~~~protocol onLoad fetchConfig",n),n&&n.protocolList&&t.setData({protocolList:n.protocolList});case 11:case"end":return e.stop()}}),e)})))()},fetchConfig:function(){return r(o.default.mark((function e(){var r,n,a,u,l,f,p,g;return o.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.showLoading({title:"加载中..."}),e.prev=1,e.next=4,c.getUserId();case 4:return r=e.sent,a=[n="/mycar/wecar/config"],e.next=9,i.post("marketing/config",{userId:r,configPaths:a});case 9:return u=e.sent,l=u.resData,f=l.filter((function(e){return e.configPath===n})),p=t(f,1),g=p[0],wx.hideLoading(),e.abrupt("return",JSON.parse(g.configValue));case 16:return e.prev=16,e.t0=e.catch(1),s.error("FAQ fetchConfig Error:",e.t0),wx.hideLoading(),e.abrupt("return",null);case 21:case"end":return e.stop()}}),e,null,[[1,16]])})))()},navWebProtocol:function(e){var t=e.target.dataset;console.log("~~~protocol navWebProtocol",t);var o=this.data.protocolList[t.index].url;console.log("~~~protocol link",o),wx.navigateTo({url:"../webviewprotocol/webviewprotocol?url=".concat(o)})},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},tmsAutoReport:!0,tmsReportEvents:[{name:"navWebProtocol",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/me/pages/protocol/protocol.js'});require("modules/me/pages/protocol/protocol.js");$gwx8_XC_50=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_50 || [];
function gz$gwx8_XC_50_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_50_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_50_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_50_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_50_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_50_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_50=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_50=true;
var x=['./modules/me/pages/webviewprotocol/webviewprotocol.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_50_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_50";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_50();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/webviewprotocol/webviewprotocol.wxml'] = [$gwx8_XC_50, './modules/me/pages/webviewprotocol/webviewprotocol.wxml'];else __wxAppCode__['modules/me/pages/webviewprotocol/webviewprotocol.wxml'] = $gwx8_XC_50( './modules/me/pages/webviewprotocol/webviewprotocol.wxml' );
	;__wxRoute = "modules/me/pages/webviewprotocol/webviewprotocol";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/webviewprotocol/webviewprotocol.js";define("modules/me/pages/webviewprotocol/webviewprotocol.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes");var e,n=(e=require("../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},t=require("../../../../@babel/runtime/helpers/asyncToGenerator");var o=["none","offline","unknown"];Page({data:{url:""},onLoad:function(e){console.log("webviewprotocol onload",e);var n=e.url;this.setData({url:n}),this.checkNetwork()},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onShareAppMessage:function(){return{title:""}},checkNetwork:function(){return t(n.default.mark((function e(){var t,r,u;return n.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,new Promise((function(e){return wx.getNetworkType({complete:function(n){return e(n)}})}));case 2:t=e.sent,r=t.networkType,u=void 0===r?"":r,console.log("networkType",u),o.includes(u)&&wx.showToast({icon:"none",title:"网络异常，请联网后重试",duration:3e3});case 7:case"end":return e.stop()}}),e)})))()},tmsAutoReport:!0,tmsReportEvents:[]});
},{isPage:true,isComponent:true,currentFile:'modules/me/pages/webviewprotocol/webviewprotocol.js'});require("modules/me/pages/webviewprotocol/webviewprotocol.js");