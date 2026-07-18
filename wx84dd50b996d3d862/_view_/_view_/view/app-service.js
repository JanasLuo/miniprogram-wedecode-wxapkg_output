var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['view/bbs/city.json'] = {"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/bbs/classlist.json'] = {"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/bbs/index.json'] = {"navigationBarTitleText":"论坛","enablePullDownRefresh":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/bbs/list.json'] = {"navigationBarTitleText":"论坛","enablePullDownRefresh":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/calculator/components/add-cost-item/add-cost-item.json'] = {"component":true,"usingComponents":{"pop-up":"/component/pop-up/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/calculator/components/calc-seriescard/relevant-series.json'] = {"component":true,"usingComponents":{"safe-icon":"./safe-icon/index","check-code":"../check-code/check-code","privacy-policy":"/component/app-privacy-policy/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/calculator/components/calc-seriescard/safe-icon/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/calculator/components/channel-wrapper/channel-wrapper.json'] = {"component":true,"usingComponents":{"add-cost-item":"../add-cost-item/add-cost-item","counter-item":"../counter-item/counter-item","loan-config":"../loan-config/loan-config","popup-rule":"../popup-rule/popup-rule","custom-sheet":"/view/components/custom-actionsheet/index","getprice":"../getprice/index","relevant-series":"../calc-seriescard/relevant-series","month-chat-bottom":"/component/month-chat-bottom/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/calculator/components/check-code/check-code.json'] = {"component":true,"usingComponents":{"pop-up":"/component/pop-up/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/calculator/components/counter-item/counter-item.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/calculator/components/exchange/index.json'] = {"component":true,"usingComponents":{"privacy-policy":"/component/app-privacy-policy/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/calculator/components/getprice/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/calculator/components/header/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/calculator/components/loan-config/loan-config.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/calculator/components/loan-options/loan-options.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/calculator/components/popup-instalment/popup-instalment.json'] = {"component":true,"usingComponents":{"pop-up":"/component/pop-up/index","privacy-policy":"/component/app-privacy-policy/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/calculator/components/popup-rule/popup-rule.json'] = {"component":true,"usingComponents":{"pop-up":"/component/pop-up/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/calculator/components/select-car-price/select-car-price.json'] = {"component":true,"usingComponents":{"pop-up":"/component/pop-up/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/calculator/index.json'] = {"navigationBarTitleText":"购车计算器","navigationBarTextStyle":"white","usingComponents":{"app-tab-list":"/component/app-tab-list/index","channel-wrapper":"./components/channel-wrapper/channel-wrapper","select-car-price":"./components/select-car-price/select-car-price","loan-options":"./components/loan-options/loan-options","popup-instalment":"./components/popup-instalment/popup-instalment","count-header":"./components/header/index","exchange":"./components/exchange/index","custom-sheet":"/view/components/custom-actionsheet/index","app-inquiry-popup":"/component/app-inquiry-popup/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/carcontrast/component/competitor/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/carcontrast/component/pk-list/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/carcontrast/detail.json'] = {"navigationBarTitleText":"车型对比","usingComponents":{"poster":"/component/interactive/playbill/index","interactive-forward":"/component/interactive/common/index","footer-inquiry-and-im":"/component/footer-inquiry-and-im/index","talk-price-entrance":"/comp-package/talk-price-entrance/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"},"componentPlaceholder":{"talk-price-entrance":"view"}};
		__wxAppCode__['view/carcontrast/list.json'] = {"navigationBarTitleText":"车型对比","usingComponents":{"switch-tabs":"/component/common/switch-tabs/index","competitor":"./component/competitor/index","pk-list":"./component/pk-list/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/city/index.json'] = {"navigationStyle":"default","navigationBarTitleText":"选择城市","usingComponents":{"pop-up":"/component/pop-up/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/club/detail/detail.json'] = {"navigationBarTitleText":"汽车之家","usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/collect/component/article/index.json'] = {"component":true,"usingComponents":{"list-nodata":"/component/common/list-nodata/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/collect/component/chejiahao/index.json'] = {"component":true,"usingComponents":{"list-nodata":"/component/common/list-nodata/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/collect/component/club/index.json'] = {"component":true,"usingComponents":{"list-nodata":"/component/common/list-nodata/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/collect/component/footer/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/collect/component/koubei/index.json'] = {"component":true,"usingComponents":{"list-nodata":"/component/common/list-nodata/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/collect/component/series/index.json'] = {"component":true,"usingComponents":{"list-nodata":"/component/common/list-nodata/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/collect/component/switch-menu/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/collect/component/travel/index.json'] = {"component":true,"usingComponents":{"list-loading":"/component/common/list-loading/index","list-nodata":"/component/common/list-nodata/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/collect/component/video/index.json'] = {"component":true,"usingComponents":{"list-nodata":"/component/common/list-nodata/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/collect/index.json'] = {"navigationBarTitleText":"我的收藏","usingComponents":{"switchTabs":"./component/switch-menu/index","series":"./component/series/index","article":"./component/article/index","videos":"./component/video/index","chejiahao":"./component/chejiahao/index","club":"./component/club/index","travel":"./component/travel/index","koubei":"./component/koubei/index","footer":"./component/footer/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/components/custom-actionsheet/index.json'] = {"component":true,"usingComponents":{"pop-up":"/component/pop-up/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/history/index.json'] = {"navigationBarTitleText":"浏览历史","usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/home/index.json'] = {"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/index/brand/list.json'] = {"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/index/index.json'] = {"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/koubei/detail/detail.json'] = {"navigationBarTitleText":"口碑详情","usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/login/authorize/index.json'] = {"usingComponents":{"pop-up":"/component/pop-up/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/login/check-code/index.json'] = {"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/login/login.json'] = {"disableScroll":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/select/brand.json'] = {"navigationBarTitleText":"品牌","usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/select/series.json'] = {"navigationBarTitleText":"选择车系","usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/select/spec.json'] = {"navigationBarTitleText":"选择车型","usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/selectSpec/index.json'] = {"navigationBarTitleText":"选择车型","usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/series/config.json'] = {"navigationBarTitleText":"参数配置","usingComponents":{"app-nodata":"/component/common/list-nodata/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/series/configdetail.json'] = {"navigationStyle":"default","usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/series/imageview.json'] = {"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/series/index.json'] = {"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/series/inquiry/protection-statement.json'] = {"navigationStyle":"default","navigationBarTitleText":"个人信息保护声明","usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/series/param/param.json'] = {"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/series/video.json'] = {"navigationBarTitleText":"车系视频","navigationBarTextStyle":"white","navigationBarBackgroundColor":"#000000","usingComponents":{"switchtap":"/component/switchvideo/switchvideo","final-price":"/component/final-price/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/spec/index.json'] = {"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/transferpage/index.json'] = {"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/wxpay/h5/index.json'] = {"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['view/wxpay/index.json'] = {"usingComponents":{"pop-up":"/component/pop-up/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./view/bbs/city.wxml"]=["./tmpl/list-view.wxml","./tmpl/loading/index.wxml","./tmpl/toast/react.wxml",];__WXML_DEP__["./view/bbs/index.wxml"]=["./view/bbs/tmpl.wxml",];__WXML_DEP__["./view/bbs/list.wxml"]=["./view/bbs/tmpl.wxml",];__WXML_DEP__["./view/carcontrast/detail.wxml"]=["./tmpl/loading/index.wxml","./tmpl/toast/react.wxml","./view/series/tmpl/config-list.wxml","./view/series/tmpl/config-pk.wxml",];__WXML_DEP__["./view/city/index.wxml"]=["./tmpl/prompt/prompt.wxml",];__WXML_DEP__["./view/select/brand.wxml"]=["./tmpl/loading/index.wxml","./tmpl/toast/react.wxml",];__WXML_DEP__["./view/series/config.wxml"]=["./tmpl/list-view.wxml","./tmpl/loading/index.wxml","./tmpl/toast/react.wxml",];/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3 || [];
function gz$gwx3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_1)return __WXML_GLOBAL__.ops_cached.$gwx3_1
__WXML_GLOBAL__.ops_cached.$gwx3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'bbs'])
Z([3,'tapBbs'])
Z([3,'news__item_box'])
Z([[7],[3,'bbs']])
Z([[7],[3,'bbsid']])
Z([[7],[3,'id']])
Z([[7],[3,'topicid']])
Z([3,'pushFormSubmit'])
Z([3,'true'])
Z([[7],[3,'H240180']])
Z([3,'video'])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z([[7],[3,'originalpic']])
Z([3,'tmpl_ad'])
Z([3,'bbscard'])
Z([[6],[[7],[3,'item']],[3,'topicId']])
Z([3,'bbsview'])
Z([3,'bbs-item'])
Z(z[22])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'avatar']],[[6],[[7],[3,'item']],[3,'memberName']]])
Z([3,'bbs__writer'])
Z([[6],[[7],[3,'item']],[3,'avatar']])
Z([[6],[[7],[3,'item']],[3,'memberName']])
Z([[2,'&&'],[[2,'=='],[[7],[3,'menucurrent']],[1,1]],[[2,'>='],[[6],[[6],[[7],[3,'item']],[3,'listImages']],[3,'length']],[1,3]]])
Z([3,'idx'])
Z([3,'img'])
Z([[6],[[7],[3,'item']],[3,'listImages']])
Z([3,''])
Z([[2,'<'],[[7],[3,'idx']],[1,3]])
Z([3,'bbs-msg'])
Z([[2,'=='],[[7],[3,'menucurrent']],[1,1]])
Z([[6],[[7],[3,'item']],[3,'imageCount']])
Z([[6],[[7],[3,'item']],[3,'question']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_1);return __WXML_GLOBAL__.ops_cached.$gwx3_1
}
function gz$gwx3_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_2)return __WXML_GLOBAL__.ops_cached.$gwx3_2
__WXML_GLOBAL__.ops_cached.$gwx3_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'config-list'])
Z([3,'bindscrollY'])
Z([3,'parameter-all'])
Z([[7],[3,'intoView']])
Z([[2,'!'],[[7],[3,'pageDisableScrollY']]])
Z([3,'height: 100vh;'])
Z([[7],[3,'clist']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'list']])
Z(z[7])
Z([3,'itemName'])
Z([[6],[[7],[3,'item']],[3,'twolist']])
Z(z[7])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'twoname']],[1,'经销商报价']])
Z([3,'config-list-1'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_2);return __WXML_GLOBAL__.ops_cached.$gwx3_2
}
function gz$gwx3_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_3)return __WXML_GLOBAL__.ops_cached.$gwx3_3
__WXML_GLOBAL__.ops_cached.$gwx3_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'configSwitch'])
Z([3,'circleProgress'])
Z([3,'progress'])
Z([3,'progress0'])
Z([3,'progress1'])
Z([3,'configDetail'])
Z([[2,'||'],[[6],[[7],[3,'detail']],[3,'blue']],[[6],[[7],[3,'detail']],[3,'red']]])
Z([3,'part_comp'])
Z([3,'comp_ comp_lft'])
Z([[6],[[6],[[7],[3,'detail']],[3,'blue']],[3,'introduce']])
Z([3,'cont'])
Z([[6],[[6],[[7],[3,'detail']],[3,'blue']],[3,'goodinfo']])
Z([[6],[[6],[[7],[3,'detail']],[3,'blue']],[3,'badinfo']])
Z([3,'comp_ comp_rgt'])
Z([[6],[[6],[[7],[3,'detail']],[3,'red']],[3,'introduce']])
Z(z[10])
Z([[6],[[6],[[7],[3,'detail']],[3,'red']],[3,'goodinfo']])
Z([[6],[[6],[[7],[3,'detail']],[3,'red']],[3,'badinfo']])
Z([3,'configKoubei'])
Z([[2,'||'],[[6],[[6],[[7],[3,'koubei']],[3,'blue']],[3,'length']],[[6],[[6],[[7],[3,'koubei']],[3,'red']],[3,'length']]])
Z([3,'configScores'])
Z([[2,'||'],[[6],[[6],[[7],[3,'scores']],[3,'blue']],[3,'modulescores']],[[6],[[6],[[7],[3,'scores']],[3,'red']],[3,'modulescores']]])
Z([3,'config_part'])
Z(z[7])
Z([3,'comp_'])
Z([[2,'>'],[[6],[[6],[[7],[3,'scores']],[3,'blue']],[3,'score']],[1,0]])
Z([[9],[[9],[[8],'realScore',[[6],[[6],[[7],[3,'scores']],[3,'blue']],[3,'score']]],[[8],'totalScore',[[6],[[6],[[7],[3,'scores']],[3,'blue']],[3,'totalscore']]]],[[8],'color',[1,'blue']]])
Z(z[1])
Z(z[24])
Z([[2,'>'],[[6],[[6],[[7],[3,'scores']],[3,'red']],[3,'score']],[1,0]])
Z([[9],[[9],[[8],'realScore',[[6],[[6],[[7],[3,'scores']],[3,'red']],[3,'score']]],[[8],'totalScore',[[6],[[6],[[7],[3,'scores']],[3,'red']],[3,'totalscore']]]],[[8],'color',[1,'red']]])
Z(z[1])
Z(z[7])
Z([3,'cont cont_blue'])
Z([[2,'&&'],[[6],[[6],[[7],[3,'scores']],[3,'blue']],[3,'modulescores']],[[6],[[6],[[7],[3,'scores']],[3,'red']],[3,'modulescores']]])
Z([3,'idx'])
Z([[6],[[6],[[7],[3,'scores']],[3,'blue']],[3,'modulescores']])
Z([3,'index'])
Z([[9],[[9],[[9],[[9],[[8],'type',[1,'score']],[[8],'title',[[6],[[7],[3,'item']],[3,'title']]]],[[8],'real',[[6],[[7],[3,'item']],[3,'automodelitemscore']]]],[[8],'total',[[6],[[7],[3,'item']],[3,'automodelitemtotalscore']]]],[[8],'status',[[2,'>='],[[6],[[7],[3,'item']],[3,'automodelitemscore']],[[6],[[6],[[6],[[6],[[7],[3,'scores']],[3,'red']],[3,'modulescores']],[[7],[3,'idx']]],[3,'automodelitemscore']]]]])
Z(z[4])
Z([[2,'&&'],[[2,'!'],[[6],[[6],[[7],[3,'scores']],[3,'blue']],[3,'modulescores']]],[[6],[[6],[[7],[3,'scores']],[3,'red']],[3,'modulescores']]])
Z(z[35])
Z([[6],[[6],[[7],[3,'scores']],[3,'red']],[3,'modulescores']])
Z(z[37])
Z([[9],[[9],[[8],'type',[1,'score']],[[8],'title',[[6],[[6],[[6],[[6],[[7],[3,'scores']],[3,'red']],[3,'modulescores']],[[7],[3,'idx']]],[3,'title']]]],[[8],'status',[[2,'=='],[[6],[[6],[[6],[[6],[[7],[3,'scores']],[3,'red']],[3,'modulescores']],[[7],[3,'idx']]],[3,'automodelitemscore']],[1,0]]]])
Z(z[3])
Z([[2,'&&'],[[6],[[6],[[7],[3,'scores']],[3,'blue']],[3,'modulescores']],[[2,'!'],[[6],[[6],[[7],[3,'scores']],[3,'red']],[3,'modulescores']]]])
Z(z[35])
Z(z[36])
Z(z[37])
Z([[9],[[9],[[9],[[9],[[8],'type',[1,'score']],[[8],'title',[[6],[[7],[3,'item']],[3,'title']]]],[[8],'real',[[6],[[7],[3,'item']],[3,'automodelitemscore']]]],[[8],'total',[[6],[[7],[3,'item']],[3,'automodelitemtotalscore']]]],[[8],'status',[1,true]]])
Z(z[4])
Z([3,'cont cont_red'])
Z([[2,'&&'],[[6],[[6],[[7],[3,'scores']],[3,'red']],[3,'modulescores']],[[6],[[6],[[7],[3,'scores']],[3,'blue']],[3,'modulescores']]])
Z(z[35])
Z(z[42])
Z(z[37])
Z([[9],[[9],[[9],[[9],[[8],'type',[1,'score']],[[8],'title',[[6],[[7],[3,'item']],[3,'title']]]],[[8],'real',[[6],[[7],[3,'item']],[3,'automodelitemscore']]]],[[8],'total',[[6],[[7],[3,'item']],[3,'automodelitemtotalscore']]]],[[8],'status',[[2,'>='],[[6],[[7],[3,'item']],[3,'automodelitemscore']],[[6],[[6],[[6],[[6],[[7],[3,'scores']],[3,'blue']],[3,'modulescores']],[[7],[3,'idx']]],[3,'automodelitemscore']]]]])
Z(z[4])
Z([[2,'&&'],[[2,'!'],[[6],[[6],[[7],[3,'scores']],[3,'red']],[3,'modulescores']]],[[6],[[6],[[7],[3,'scores']],[3,'blue']],[3,'modulescores']]])
Z(z[35])
Z(z[36])
Z(z[37])
Z([[9],[[9],[[8],'type',[1,'score']],[[8],'title',[[6],[[6],[[6],[[6],[[7],[3,'scores']],[3,'blue']],[3,'modulescores']],[[7],[3,'idx']]],[3,'title']]]],[[8],'status',[[2,'=='],[[6],[[6],[[6],[[6],[[7],[3,'scores']],[3,'blue']],[3,'modulescores']],[[7],[3,'idx']]],[3,'automodelitemscore']],[1,0]]]])
Z(z[3])
Z(z[40])
Z(z[35])
Z(z[42])
Z(z[37])
Z(z[50])
Z(z[4])
Z([3,'configSatisfied'])
Z([[2,'||'],[[6],[[7],[3,'satisfied']],[3,'blue']],[[6],[[7],[3,'satisfied']],[3,'red']]])
Z(z[7])
Z(z[24])
Z([[2,'>'],[[6],[[6],[[7],[3,'satisfied']],[3,'blue']],[3,'length']],[1,0]])
Z(z[35])
Z([[6],[[7],[3,'satisfied']],[3,'blue']])
Z(z[37])
Z([[9],[[9],[[8],'type',[1,'ratio']],[[8],'info',[[7],[3,'item']]]],[[8],'status',[[2,'?:'],[[6],[[6],[[6],[[7],[3,'satisfied']],[3,'red']],[[7],[3,'idx']]],[3,'countPercent']],[[2,'>='],[[6],[[7],[3,'item']],[3,'countPercent']],[[6],[[6],[[6],[[7],[3,'satisfied']],[3,'red']],[[7],[3,'idx']]],[3,'countPercent']]],[1,true]]]])
Z(z[2])
Z(z[24])
Z([[6],[[6],[[7],[3,'satisfied']],[3,'red']],[3,'length']])
Z(z[35])
Z([[6],[[7],[3,'satisfied']],[3,'red']])
Z(z[37])
Z([[9],[[9],[[8],'type',[1,'ratio']],[[8],'info',[[7],[3,'item']]]],[[8],'status',[[2,'?:'],[[6],[[6],[[6],[[7],[3,'satisfied']],[3,'blue']],[[7],[3,'idx']]],[3,'countPercent']],[[2,'>='],[[6],[[7],[3,'item']],[3,'countPercent']],[[6],[[6],[[6],[[7],[3,'satisfied']],[3,'blue']],[[7],[3,'idx']]],[3,'countPercent']]],[1,true]]]])
Z(z[2])
Z([3,'configDisSatisfied'])
Z([[2,'||'],[[6],[[7],[3,'dissatisfied']],[3,'blue']],[[6],[[7],[3,'dissatisfied']],[3,'red']]])
Z(z[7])
Z(z[24])
Z([[2,'>'],[[6],[[6],[[7],[3,'dissatisfied']],[3,'blue']],[3,'length']],[1,0]])
Z(z[35])
Z([[6],[[7],[3,'dissatisfied']],[3,'blue']])
Z(z[37])
Z([[9],[[9],[[8],'type',[1,'ratio']],[[8],'info',[[7],[3,'item']]]],[[8],'status',[[2,'?:'],[[6],[[6],[[6],[[7],[3,'dissatisfied']],[3,'red']],[[7],[3,'idx']]],[3,'countPercent']],[[2,'>='],[[6],[[7],[3,'item']],[3,'countPercent']],[[6],[[6],[[6],[[7],[3,'dissatisfied']],[3,'red']],[[7],[3,'idx']]],[3,'countPercent']]],[1,true]]]])
Z(z[2])
Z(z[24])
Z([[2,'>'],[[6],[[6],[[7],[3,'dissatisfied']],[3,'red']],[3,'length']],[1,0]])
Z(z[35])
Z([[6],[[7],[3,'dissatisfied']],[3,'red']])
Z(z[37])
Z([[9],[[9],[[8],'type',[1,'ratio']],[[8],'info',[[7],[3,'item']]]],[[8],'status',[[2,'?:'],[[6],[[6],[[6],[[7],[3,'dissatisfied']],[3,'blue']],[[7],[3,'idx']]],[3,'countPercent']],[[2,'>='],[[6],[[7],[3,'item']],[3,'countPercent']],[[6],[[6],[[6],[[7],[3,'dissatisfied']],[3,'blue']],[[7],[3,'idx']]],[3,'countPercent']]],[1,true]]]])
Z(z[2])
Z([3,'configHotEval'])
Z([[2,'||'],[[6],[[6],[[7],[3,'hoteval']],[3,'blue']],[3,'id']],[[6],[[6],[[7],[3,'hoteval']],[3,'red']],[3,'id']]])
Z([3,'configOneByOne'])
Z([[2,'||'],[[6],[[6],[[7],[3,'onebyone']],[3,'blue']],[3,'infoid']],[[6],[[6],[[7],[3,'onebyone']],[3,'red']],[3,'infoid']]])
Z([3,'configSellerPrice'])
Z([[2,'||'],[[6],[[7],[3,'sellerprice']],[3,'blue']],[[6],[[7],[3,'sellerprice']],[3,'red']]])
Z([3,'configMasterPrice'])
Z([[2,'||'],[[6],[[7],[3,'masterprice']],[3,'blue']],[[6],[[7],[3,'masterprice']],[3,'red']]])
Z([3,'configBorrowPrice'])
Z([[2,'||'],[[6],[[6],[[7],[3,'borrowprice']],[3,'blue']],[3,'firstpay']],[[6],[[6],[[7],[3,'borrowprice']],[3,'red']],[3,'firstpay']]])
Z([3,'configCostPrice'])
Z([[2,'||'],[[6],[[6],[[7],[3,'costprice']],[3,'blue']],[3,'total']],[[6],[[6],[[7],[3,'costprice']],[3,'red']],[3,'total']]])
Z([3,'configHistoryRate'])
Z([[2,'||'],[[6],[[6],[[7],[3,'historyRate']],[3,'blue']],[3,'specid']],[[6],[[6],[[7],[3,'historyRate']],[3,'red']],[3,'specid']]])
})(__WXML_GLOBAL__.ops_cached.$gwx3_3);return __WXML_GLOBAL__.ops_cached.$gwx3_3
}
__WXML_GLOBAL__.ops_set.$gwx3=z;
__WXML_GLOBAL__.ops_init.$gwx3=true;
var nv_require=function(){var nnm={"p_./view/calculator/toLocaleString.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./view/calculator/components/channel-wrapper/channel-wrapper.wxml']={};
f_['./view/calculator/components/channel-wrapper/channel-wrapper.wxml']['toLocaleString'] =f_['./view/calculator/toLocaleString.wxs'] || nv_require("p_./view/calculator/toLocaleString.wxs");
f_['./view/calculator/components/channel-wrapper/channel-wrapper.wxml']['toLocaleString']();

f_['./view/calculator/components/counter-item/counter-item.wxml']={};
f_['./view/calculator/components/counter-item/counter-item.wxml']['toLocaleString'] =f_['./view/calculator/toLocaleString.wxs'] || nv_require("p_./view/calculator/toLocaleString.wxs");
f_['./view/calculator/components/counter-item/counter-item.wxml']['toLocaleString']();

f_['./view/calculator/components/exchange/index.wxml']={};
f_['./view/calculator/components/exchange/index.wxml']['toLocaleString'] =f_['./view/calculator/toLocaleString.wxs'] || nv_require("p_./view/calculator/toLocaleString.wxs");
f_['./view/calculator/components/exchange/index.wxml']['toLocaleString']();

f_['./view/calculator/toLocaleString.wxs'] = nv_require("p_./view/calculator/toLocaleString.wxs");
function np_0(){var nv_module={nv_exports:{}};function nv_toLocaleString(nv_num){nv_num=undefined===nv_num?0:nv_num;if (typeof nv_num === 'string'){return(nv_num)};nv_num = nv_num || 0;return(nv_num.nv_toLocaleString())};nv_module.nv_exports = ({nv_toLocaleString:nv_toLocaleString,});return nv_module.nv_exports;}

var x=['./view/bbs/tmpl.wxml','./view/series/tmpl/config-list.wxml','./view/series/tmpl/config-pk.wxml'];d_[x[0]]={}
d_[x[0]]["bbs"]=function(e,s,r,gg){
var z=gz$gwx3_1()
var b=x[0]+':bbs'
r.wxVkey=b
gg.f=$gdc(f_["./view/bbs/tmpl.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',1,'class',1,'data-bbs',2,'data-bbsid',3,'data-id',4,'data-topicid',5],[],e,s,gg)
var xC=_mz(z,'form',['bindsubmit',7,'reportSubmit',1],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,9,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["video"]=function(e,s,r,gg){
var z=gz$gwx3_1()
var b=x[0]+':video'
r.wxVkey=b
gg.f=$gdc(f_["./view/bbs/tmpl.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',11,'class',1,'data-bbs',2,'data-bbsid',3,'data-id',4,'data-topicid',5],[],e,s,gg)
var xC=_mz(z,'form',['bindsubmit',17,'reportSubmit',1],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,19,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_ad"]=function(e,s,r,gg){
var z=gz$gwx3_1()
var b=x[0]+':tmpl_ad'
r.wxVkey=b
gg.f=$gdc(f_["./view/bbs/tmpl.wxml"],"",1)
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
d_[x[0]]["bbscard"]=function(e,s,r,gg){
var z=gz$gwx3_1()
var b=x[0]+':bbscard'
r.wxVkey=b
gg.f=$gdc(f_["./view/bbs/tmpl.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,22,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['bindtap',23,'class',1,'data-id',2],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,26,e,s,gg)){oD.wxVkey=1
var cF=_n('view')
_rz(z,cF,'class',27,e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,28,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(cF,oH)
if(_oz(z,29,e,s,gg)){oH.wxVkey=1
}
hG.wxXCkey=1
oH.wxXCkey=1
_(oD,cF)
}
var fE=_v()
_(xC,fE)
if(_oz(z,30,e,s,gg)){fE.wxVkey=1
var cI=_v()
_(fE,cI)
var oJ=function(aL,lK,tM,gg){
var bO=_v()
_(tM,bO)
if(_oz(z,35,aL,lK,gg)){bO.wxVkey=1
}
bO.wxXCkey=1
return tM
}
cI.wxXCkey=2
_2z(z,33,oJ,e,s,gg,cI,'img','idx','')
}
var oP=_n('view')
_rz(z,oP,'class',36,e,s,gg)
var xQ=_v()
_(oP,xQ)
if(_oz(z,37,e,s,gg)){xQ.wxVkey=1
}
var oR=_v()
_(oP,oR)
if(_oz(z,38,e,s,gg)){oR.wxVkey=1
}
var fS=_v()
_(oP,fS)
if(_oz(z,39,e,s,gg)){fS.wxVkey=1
}
xQ.wxXCkey=1
oR.wxXCkey=1
fS.wxXCkey=1
_(xC,oP)
oD.wxXCkey=1
fE.wxXCkey=1
_(oB,xC)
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
var z=gz$gwx3_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["config-list"]=function(e,s,r,gg){
var z=gz$gwx3_2()
var b=x[1]+':config-list'
r.wxVkey=b
gg.f=$gdc(f_["./view/series/tmpl/config-list.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_mz(z,'scroll-view',['bindscroll',1,'class',1,'scrollIntoView',2,'scrollY',3,'style',4],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=function(aL,lK,tM,gg){
var bO=_v()
_(tM,bO)
var oP=function(oR,xQ,fS,gg){
var hU=_v()
_(fS,hU)
if(_oz(z,13,oR,xQ,gg)){hU.wxVkey=1
}
hU.wxXCkey=1
return fS
}
bO.wxXCkey=2
_2z(z,11,oP,aL,lK,gg,bO,'itemName','index','index')
return tM
}
cI.wxXCkey=2
_2z(z,8,oJ,cF,fE,gg,cI,'item','index','index')
return hG
}
xC.wxXCkey=2
_2z(z,6,oD,e,s,gg,xC,'item','index','index')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[1]]["config-list-1"]=function(e,s,r,gg){
var z=gz$gwx3_2()
var b=x[1]+':config-list-1'
r.wxVkey=b
gg.f=$gdc(f_["./view/series/tmpl/config-list.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx3_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
d_[x[2]]["configSwitch"]=function(e,s,r,gg){
var z=gz$gwx3_3()
var b=x[2]+':configSwitch'
r.wxVkey=b
gg.f=$gdc(f_["./view/series/tmpl/config-pk.wxml"],"",1)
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
d_[x[2]]["circleProgress"]=function(e,s,r,gg){
var z=gz$gwx3_3()
var b=x[2]+':circleProgress'
r.wxVkey=b
gg.f=$gdc(f_["./view/series/tmpl/config-pk.wxml"],"",1)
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
d_[x[2]]["progress"]=function(e,s,r,gg){
var z=gz$gwx3_3()
var b=x[2]+':progress'
r.wxVkey=b
gg.f=$gdc(f_["./view/series/tmpl/config-pk.wxml"],"",1)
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
d_[x[2]]["progress0"]=function(e,s,r,gg){
var z=gz$gwx3_3()
var b=x[2]+':progress0'
r.wxVkey=b
gg.f=$gdc(f_["./view/series/tmpl/config-pk.wxml"],"",1)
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
d_[x[2]]["progress1"]=function(e,s,r,gg){
var z=gz$gwx3_3()
var b=x[2]+':progress1'
r.wxVkey=b
gg.f=$gdc(f_["./view/series/tmpl/config-pk.wxml"],"",1)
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
d_[x[2]]["configDetail"]=function(e,s,r,gg){
var z=gz$gwx3_3()
var b=x[2]+':configDetail'
r.wxVkey=b
gg.f=$gdc(f_["./view/series/tmpl/config-pk.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,6,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',7,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',8,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,9,e,s,gg)){fE.wxVkey=1
var cF=_n('view')
_rz(z,cF,'class',10,e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,11,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(cF,oH)
if(_oz(z,12,e,s,gg)){oH.wxVkey=1
}
hG.wxXCkey=1
oH.wxXCkey=1
_(fE,cF)
}
else{fE.wxVkey=2
}
fE.wxXCkey=1
_(xC,oD)
var cI=_n('view')
_rz(z,cI,'class',13,e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,14,e,s,gg)){oJ.wxVkey=1
var lK=_n('view')
_rz(z,lK,'class',15,e,s,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,16,e,s,gg)){aL.wxVkey=1
}
var tM=_v()
_(lK,tM)
if(_oz(z,17,e,s,gg)){tM.wxVkey=1
}
aL.wxXCkey=1
tM.wxXCkey=1
_(oJ,lK)
}
else{oJ.wxVkey=2
}
oJ.wxXCkey=1
_(xC,cI)
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["configKoubei"]=function(e,s,r,gg){
var z=gz$gwx3_3()
var b=x[2]+':configKoubei'
r.wxVkey=b
gg.f=$gdc(f_["./view/series/tmpl/config-pk.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,19,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["configScores"]=function(e,s,r,gg){
var z=gz$gwx3_3()
var b=x[2]+':configScores'
r.wxVkey=b
gg.f=$gdc(f_["./view/series/tmpl/config-pk.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,21,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',22,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',23,e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',24,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,25,e,s,gg)){cF.wxVkey=1
var hG=_v()
_(cF,hG)
var oH=_oz(z,27,e,s,gg)
var cI=_gd(x[2],oH,e_,d_)
if(cI){
var oJ=_1z(z,26,e,s,gg) || {}
var cur_globalf=gg.f
hG.wxXCkey=3
cI(oJ,oJ,hG,gg)
gg.f=cur_globalf
}
else _w(oH,x[2],23,246)
}
else{cF.wxVkey=2
}
cF.wxXCkey=1
_(oD,fE)
var lK=_n('view')
_rz(z,lK,'class',28,e,s,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,29,e,s,gg)){aL.wxVkey=1
var tM=_v()
_(aL,tM)
var eN=_oz(z,31,e,s,gg)
var bO=_gd(x[2],eN,e_,d_)
if(bO){
var oP=_1z(z,30,e,s,gg) || {}
var cur_globalf=gg.f
tM.wxXCkey=3
bO(oP,oP,tM,gg)
gg.f=cur_globalf
}
else _w(eN,x[2],23,513)
}
else{aL.wxVkey=2
}
aL.wxXCkey=1
_(oD,lK)
_(xC,oD)
var xQ=_n('view')
_rz(z,xQ,'class',32,e,s,gg)
var oR=_n('view')
_rz(z,oR,'class',33,e,s,gg)
var fS=_v()
_(oR,fS)
if(_oz(z,34,e,s,gg)){fS.wxVkey=1
var oV=_v()
_(fS,oV)
var cW=function(lY,oX,aZ,gg){
var e2=_v()
_(aZ,e2)
var b3=_oz(z,39,lY,oX,gg)
var o4=_gd(x[2],b3,e_,d_)
if(o4){
var x5=_1z(z,38,lY,oX,gg) || {}
var cur_globalf=gg.f
e2.wxXCkey=3
o4(x5,x5,e2,gg)
gg.f=cur_globalf
}
else _w(b3,x[2],23,930)
return aZ
}
oV.wxXCkey=2
_2z(z,36,cW,e,s,gg,oV,'item','idx','index')
}
var cT=_v()
_(oR,cT)
if(_oz(z,40,e,s,gg)){cT.wxVkey=1
var o6=_v()
_(cT,o6)
var f7=function(h9,c8,o0,gg){
var oBB=_v()
_(o0,oBB)
var lCB=_oz(z,45,h9,c8,gg)
var aDB=_gd(x[2],lCB,e_,d_)
if(aDB){
var tEB=_1z(z,44,h9,c8,gg) || {}
var cur_globalf=gg.f
oBB.wxXCkey=3
aDB(tEB,tEB,oBB,gg)
gg.f=cur_globalf
}
else _w(lCB,x[2],23,1319)
return o0
}
o6.wxXCkey=2
_2z(z,42,f7,e,s,gg,o6,'item','idx','index')
}
var hU=_v()
_(oR,hU)
if(_oz(z,46,e,s,gg)){hU.wxVkey=1
var eFB=_v()
_(hU,eFB)
var bGB=function(xIB,oHB,oJB,gg){
var cLB=_v()
_(oJB,cLB)
var hMB=_oz(z,51,xIB,oHB,gg)
var oNB=_gd(x[2],hMB,e_,d_)
if(oNB){
var cOB=_1z(z,50,xIB,oHB,gg) || {}
var cur_globalf=gg.f
cLB.wxXCkey=3
oNB(cOB,cOB,cLB,gg)
gg.f=cur_globalf
}
else _w(hMB,x[2],23,1646)
return oJB
}
eFB.wxXCkey=2
_2z(z,48,bGB,e,s,gg,eFB,'item','idx','index')
}
fS.wxXCkey=1
cT.wxXCkey=1
hU.wxXCkey=1
_(xQ,oR)
var oPB=_n('view')
_rz(z,oPB,'class',52,e,s,gg)
var lQB=_v()
_(oPB,lQB)
if(_oz(z,53,e,s,gg)){lQB.wxVkey=1
var eTB=_v()
_(lQB,eTB)
var bUB=function(xWB,oVB,oXB,gg){
var cZB=_v()
_(oXB,cZB)
var h1B=_oz(z,58,xWB,oVB,gg)
var o2B=_gd(x[2],h1B,e_,d_)
if(o2B){
var c3B=_1z(z,57,xWB,oVB,gg) || {}
var cur_globalf=gg.f
cZB.wxXCkey=3
o2B(c3B,c3B,cZB,gg)
gg.f=cur_globalf
}
else _w(h1B,x[2],23,2032)
return oXB
}
eTB.wxXCkey=2
_2z(z,55,bUB,e,s,gg,eTB,'item','idx','index')
}
var aRB=_v()
_(oPB,aRB)
if(_oz(z,59,e,s,gg)){aRB.wxVkey=1
var o4B=_v()
_(aRB,o4B)
var l5B=function(t7B,a6B,e8B,gg){
var o0B=_v()
_(e8B,o0B)
var xAC=_oz(z,64,t7B,a6B,gg)
var oBC=_gd(x[2],xAC,e_,d_)
if(oBC){
var fCC=_1z(z,63,t7B,a6B,gg) || {}
var cur_globalf=gg.f
o0B.wxXCkey=3
oBC(fCC,fCC,o0B,gg)
gg.f=cur_globalf
}
else _w(xAC,x[2],23,2423)
return e8B
}
o4B.wxXCkey=2
_2z(z,61,l5B,e,s,gg,o4B,'item','idx','index')
}
var tSB=_v()
_(oPB,tSB)
if(_oz(z,65,e,s,gg)){tSB.wxVkey=1
var cDC=_v()
_(tSB,cDC)
var hEC=function(cGC,oFC,oHC,gg){
var aJC=_v()
_(oHC,aJC)
var tKC=_oz(z,70,cGC,oFC,gg)
var eLC=_gd(x[2],tKC,e_,d_)
if(eLC){
var bMC=_1z(z,69,cGC,oFC,gg) || {}
var cur_globalf=gg.f
aJC.wxXCkey=3
eLC(bMC,bMC,aJC,gg)
gg.f=cur_globalf
}
else _w(tKC,x[2],23,2751)
return oHC
}
cDC.wxXCkey=2
_2z(z,67,hEC,e,s,gg,cDC,'item','idx','index')
}
lQB.wxXCkey=1
aRB.wxXCkey=1
tSB.wxXCkey=1
_(xQ,oPB)
_(xC,xQ)
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["configSatisfied"]=function(e,s,r,gg){
var z=gz$gwx3_3()
var b=x[2]+':configSatisfied'
r.wxVkey=b
gg.f=$gdc(f_["./view/series/tmpl/config-pk.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,72,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',73,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',74,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,75,e,s,gg)){fE.wxVkey=1
var cF=_v()
_(fE,cF)
var hG=function(cI,oH,oJ,gg){
var aL=_v()
_(oJ,aL)
var tM=_oz(z,80,cI,oH,gg)
var eN=_gd(x[2],tM,e_,d_)
if(eN){
var bO=_1z(z,79,cI,oH,gg) || {}
var cur_globalf=gg.f
aL.wxXCkey=3
eN(bO,bO,aL,gg)
gg.f=cur_globalf
}
else _w(tM,x[2],26,342)
return oJ
}
cF.wxXCkey=2
_2z(z,77,hG,e,s,gg,cF,'item','idx','index')
}
else{fE.wxVkey=2
}
fE.wxXCkey=1
_(xC,oD)
var oP=_n('view')
_rz(z,oP,'class',81,e,s,gg)
var xQ=_v()
_(oP,xQ)
if(_oz(z,82,e,s,gg)){xQ.wxVkey=1
var oR=_v()
_(xQ,oR)
var fS=function(hU,cT,oV,gg){
var oX=_v()
_(oV,oX)
var lY=_oz(z,87,hU,cT,gg)
var aZ=_gd(x[2],lY,e_,d_)
if(aZ){
var t1=_1z(z,86,hU,cT,gg) || {}
var cur_globalf=gg.f
oX.wxXCkey=3
aZ(t1,t1,oX,gg)
gg.f=cur_globalf
}
else _w(lY,x[2],26,752)
return oV
}
oR.wxXCkey=2
_2z(z,84,fS,e,s,gg,oR,'item','idx','index')
}
else{xQ.wxVkey=2
}
xQ.wxXCkey=1
_(xC,oP)
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["configDisSatisfied"]=function(e,s,r,gg){
var z=gz$gwx3_3()
var b=x[2]+':configDisSatisfied'
r.wxVkey=b
gg.f=$gdc(f_["./view/series/tmpl/config-pk.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,89,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',90,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',91,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,92,e,s,gg)){fE.wxVkey=1
var cF=_v()
_(fE,cF)
var hG=function(cI,oH,oJ,gg){
var aL=_v()
_(oJ,aL)
var tM=_oz(z,97,cI,oH,gg)
var eN=_gd(x[2],tM,e_,d_)
if(eN){
var bO=_1z(z,96,cI,oH,gg) || {}
var cur_globalf=gg.f
aL.wxXCkey=3
eN(bO,bO,aL,gg)
gg.f=cur_globalf
}
else _w(tM,x[2],29,360)
return oJ
}
cF.wxXCkey=2
_2z(z,94,hG,e,s,gg,cF,'item','idx','index')
}
else{fE.wxVkey=2
}
fE.wxXCkey=1
_(xC,oD)
var oP=_n('view')
_rz(z,oP,'class',98,e,s,gg)
var xQ=_v()
_(oP,xQ)
if(_oz(z,99,e,s,gg)){xQ.wxVkey=1
var oR=_v()
_(xQ,oR)
var fS=function(hU,cT,oV,gg){
var oX=_v()
_(oV,oX)
var lY=_oz(z,104,hU,cT,gg)
var aZ=_gd(x[2],lY,e_,d_)
if(aZ){
var t1=_1z(z,103,hU,cT,gg) || {}
var cur_globalf=gg.f
oX.wxXCkey=3
aZ(t1,t1,oX,gg)
gg.f=cur_globalf
}
else _w(lY,x[2],29,785)
return oV
}
oR.wxXCkey=2
_2z(z,101,fS,e,s,gg,oR,'item','idx','index')
}
else{xQ.wxVkey=2
}
xQ.wxXCkey=1
_(xC,oP)
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["configHotEval"]=function(e,s,r,gg){
var z=gz$gwx3_3()
var b=x[2]+':configHotEval'
r.wxVkey=b
gg.f=$gdc(f_["./view/series/tmpl/config-pk.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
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
d_[x[2]]["configOneByOne"]=function(e,s,r,gg){
var z=gz$gwx3_3()
var b=x[2]+':configOneByOne'
r.wxVkey=b
gg.f=$gdc(f_["./view/series/tmpl/config-pk.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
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
d_[x[2]]["configSellerPrice"]=function(e,s,r,gg){
var z=gz$gwx3_3()
var b=x[2]+':configSellerPrice'
r.wxVkey=b
gg.f=$gdc(f_["./view/series/tmpl/config-pk.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,110,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["configMasterPrice"]=function(e,s,r,gg){
var z=gz$gwx3_3()
var b=x[2]+':configMasterPrice'
r.wxVkey=b
gg.f=$gdc(f_["./view/series/tmpl/config-pk.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,112,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["configBorrowPrice"]=function(e,s,r,gg){
var z=gz$gwx3_3()
var b=x[2]+':configBorrowPrice'
r.wxVkey=b
gg.f=$gdc(f_["./view/series/tmpl/config-pk.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,114,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["configCostPrice"]=function(e,s,r,gg){
var z=gz$gwx3_3()
var b=x[2]+':configCostPrice'
r.wxVkey=b
gg.f=$gdc(f_["./view/series/tmpl/config-pk.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,116,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["configHistoryRate"]=function(e,s,r,gg){
var z=gz$gwx3_3()
var b=x[2]+':configHistoryRate'
r.wxVkey=b
gg.f=$gdc(f_["./view/series/tmpl/config-pk.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,118,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m2=function(e,s,r,gg){
var z=gz$gwx3_3()
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/bbs/tmpl.wxml'] = [$gwx3, './view/bbs/tmpl.wxml'];else __wxAppCode__['view/bbs/tmpl.wxml'] = $gwx3( './view/bbs/tmpl.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['view/series/tmpl/config-list.wxml'] = [$gwx3, './view/series/tmpl/config-list.wxml'];else __wxAppCode__['view/series/tmpl/config-list.wxml'] = $gwx3( './view/series/tmpl/config-list.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['view/series/tmpl/config-pk.wxml'] = [$gwx3, './view/series/tmpl/config-pk.wxml'];else __wxAppCode__['view/series/tmpl/config-pk.wxml'] = $gwx3( './view/series/tmpl/config-pk.wxml' );
	$gwx3_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_0 || [];
function gz$gwx3_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'series']])
Z([3,'name'])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[8],'dataList',[[6],[[7],[3,'item']],[3,'list']]],[[8],'listIndex',[[7],[3,'index']]]],[[8],'classPrefix',[1,'list-series']]],[[8],'classModify',[1,'list-series-brand']]],[[8],'bindtap',[1,'tapSeries']]],[[8],'hiddenNumber',[1,true]]],[[8],'hiddenIcon',[1,true]]])
Z([3,'list-series'])
Z([[10],[[7],[3,'toast']]])
Z([3,'react-toast'])
Z([[9],[[8],'networkAwait',[[7],[3,'networkAwait']]],[[8],'networkFailed',[[7],[3,'networkFailed']]]])
Z([3,'page-loading'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_0=true;
var x=['./view/bbs/city.wxml','/tmpl/list-view.wxml','/tmpl/toast/react.wxml','/tmpl/loading/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_0_1()
var fE=e_[x[0]].i
_ai(fE,x[1],e_,x[0],1,1)
var cF=_mz(z,'app-navigation',['back',-1,'home',-1],[],e,s,gg)
_(r,cF)
var hG=_v()
_(r,hG)
var oH=function(oJ,cI,lK,gg){
var tM=_v()
_(lK,tM)
var eN=_oz(z,3,oJ,cI,gg)
var bO=_gd(x[0],eN,e_,d_)
if(bO){
var oP=_1z(z,2,oJ,cI,gg) || {}
var cur_globalf=gg.f
tM.wxXCkey=3
bO(oP,oP,tM,gg)
gg.f=cur_globalf
}
else _w(eN,x[0],7,374)
return lK
}
hG.wxXCkey=2
_2z(z,0,oH,e,s,gg,hG,'item','index','name')
_ai(fE,x[2],e_,x[0],9,2)
var xQ=_v()
_(r,xQ)
var oR=_oz(z,5,e,s,gg)
var fS=_gd(x[0],oR,e_,d_)
if(fS){
var cT=_1z(z,4,e,s,gg) || {}
var cur_globalf=gg.f
xQ.wxXCkey=3
fS(cT,cT,xQ,gg)
gg.f=cur_globalf
}
else _w(oR,x[0],10,14)
_ai(fE,x[3],e_,x[0],11,2)
var hU=_v()
_(r,hU)
var oV=_oz(z,7,e,s,gg)
var cW=_gd(x[0],oV,e_,d_)
if(cW){
var oX=_1z(z,6,e,s,gg) || {}
var cur_globalf=gg.f
hU.wxXCkey=3
cW(oX,oX,hU,gg)
gg.f=cur_globalf
}
else _w(oV,x[0],12,14)
fE.pop()
fE.pop()
fE.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2],x[3]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/bbs/city.wxml'] = [$gwx3_XC_0, './view/bbs/city.wxml'];else __wxAppCode__['view/bbs/city.wxml'] = $gwx3_XC_0( './view/bbs/city.wxml' );
	;__wxRoute = "view/bbs/city";__wxRouteBegin = true;__wxAppCurrentFile__="view/bbs/city.js";define("view/bbs/city.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../requests/request"),e=require("../../utils/club/web-client.js"),i=require("../../utils/util"),a=require("../../tmpl/toast/react"),n=[],s={show:!1,into:"",tips:"",list:[]},r={id:35,name:"阿斯顿·马丁"};["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"].forEach((function(t){var e={};e.into=t,e.list=[];for(var i=Math.floor(2+4*Math.random()),a=0;a<i;a++)e.list.push(r);n.push(e)})),s.list.push({into:"jump__star",name:"✰",tips:"✰"},{into:"jump__hot-brand",name:"热",tips:"热"}),n.forEach((function(t){s.list.push({into:"jump__list-brand_".concat(t.into),name:t.into,tips:t.into})}));var o=function(a){var n,s;a.query.ad&&(a.setData({source:a.query.ad}),a.event("qq_ad_show",{source:a.query.ad})),s=a,e.pGet("v1/api/bbs/getarealist",{},(function(t){console.log(t);var e=[],a={};for(var r in t.result.forEach((function(t){a[t.firstletter]||(a[t.firstletter]=[]),a[t.firstletter].push({id:t.bbsid,name:t.bbsname})})),a)e.push({firstletter:r,branditems:a[r]});var o=e.map((function(t){return{into:"jump__list-brand_"+t.firstletter,name:t.firstletter,tips:t.firstletter}}));s.setData({brandItems:e,"intoView.list":o}),n?setTimeout((function(){wx.stopPullDownRefresh(),wx.hideToast()}),500):i.hideToastDelay()})),function(e){t.getNewSeriesItems().then((function(t){if(0==t.returncode){var i=t.result.slice(0,8);e.setData({dataListNewCar:i}),setTimeout((function(){e.setData({networkAwait:!1,networkFailed:!1})}),1e3)}})).catch((function(t){i.error(t),e.setData({networkAwait:!1,networkFailed:!0})}))}(a)};Page({data:{networkAwait:!0,networkFailed:!1,pageType:"condtion",selected:{text:"全部条件",list:[],price:{value:null,text:null}},source:"",specCount:0,hotBrandItems:[],labelItems:[],brandItems:[],intoView:s,dataListPvRank:[],dataListNewCar:[],seriesItems:[],seriesCount:0,navigationBarHeight:getApp().globalData.navigationBarHeight},onShow:function(){this.setData({navigationHidden:!1,navigationBarHeight:getApp().globalData.navigationBarHeight})},onShareAppMessage:function(){return this.setData({navigationHidden:!0,navigationBarHeight:0}),getApp().globalShareAction(this)},onLoad:function(t){getApp().ah_stat().Page.init(),this.data.type=t.type,this.query=t,o(this)},reloadData:function(){this.data.networkFailed&&(this.setData({networkAwait:!0,networkFailed:!1}),o(this))},viewScroll:function(t){try{!this.data.intoView.show&&t.detail.scrollTop>200?this.setData({"intoView.show":!0}):this.data.intoView.show&&t.detail.scrollTop<200&&this.setData({"intoView.show":!1})}catch(t){}},intoViewStart:function(t){var e=this;1===t.touches.length&&wx.createSelectorQuery?wx.createSelectorQuery().select(".quickjump").boundingClientRect((function(i){var a=i.height,n=e.data.intoView.list.length,s=a/n,r=Math.floor((t.touches[0].pageY-i.top)/s);r=(r=r<0?0:r)<n?r:n-1;var o=e.data.intoView.list[r],u=o.into,c=o.tips;e.setData({"intoView.into":u,"intoView.tips":c})})).exec():this.setData({"intoView.into":t.target.dataset.into,"intoView.tips":t.target.dataset.tips})},intoViewEnd:function(){var t=this;setTimeout((function(){t.setData({"intoView.tips":""})}),300)},tapBrandItem:function(t){var e=t.currentTarget.dataset,i=e.id,a=e.item;wx.navigateTo({url:"/view/bbs/list?type=city&bbs=a&bbsid=".concat(i,"&bbsname=").concat(a.name)})},tapBrandMask:function(){this.setData({series:[]})},tapSeries:function(t){var e=t.currentTarget.dataset.series;wx.navigateTo({url:"/view/select/series?seriesid=".concat(e,"&type=brand")})},bindBackCondtion:function(t){this.setData({pageType:"condtion"})},bindSeries:function(t){var e=t.currentTarget.dataset.series;wx.navigateTo({url:"/car-package/pages/series/index?seriesid="+e}),i.log(t.target.dataset,t.currentTarget.dataset)},showToast:a});
},{isPage:true,isComponent:true,currentFile:'view/bbs/city.js'});require("view/bbs/city.js");$gwx3_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_1 || [];
function gz$gwx3_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'title']])
Z([[8],'loadBottomShow',[[7],[3,'loadBottomShow']]])
Z([3,'listLoading'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_1=true;
var x=['./view/bbs/classlist.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_1_1()
var aZ=_mz(z,'app-navigation',['back',-1,'home',-1,'title',0],[],e,s,gg)
_(r,aZ)
var t1=_v()
_(r,t1)
var e2=_oz(z,2,e,s,gg)
var b3=_gd(x[0],e2,e_,d_)
if(b3){
var o4=_1z(z,1,e,s,gg) || {}
var cur_globalf=gg.f
t1.wxXCkey=3
b3(o4,o4,t1,gg)
gg.f=cur_globalf
}
else _w(e2,x[0],2,383)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/bbs/classlist.wxml'] = [$gwx3_XC_1, './view/bbs/classlist.wxml'];else __wxAppCode__['view/bbs/classlist.wxml'] = $gwx3_XC_1( './view/bbs/classlist.wxml' );
	;__wxRoute = "view/bbs/classlist";__wxRouteBegin = true;__wxAppCurrentFile__="view/bbs/classlist.js";define("view/bbs/classlist.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../requests/request");var t=require("../../utils/club/web-client.js"),e=require("../../utils/util.js");Page({data:{list:[],pageIndex:1},onLoad:function(t){getApp().ah_stat().Page.init(),e.bindUserInfo();this.setData({type:t.type}),"hot"==t.type?(this.setData({title:"热门论坛"}),this.getHotList()):"theme"==t.type&&(this.setData({title:"主题论坛"}),this.getThemeList())},onReady:function(){},onShareAppMessage:function(){return this.setData({navigationHidden:!0,navigationBarHeight:0}),getApp().globalShareAction({title:"汽车之家",desc:"汽车生活由此开始",path:"/view/bbs/classlist?type=".concat(this.data.type)})},onShow:function(){this.setData({navigationHidden:!1,navigationBarHeight:getApp().globalData.navigationBarHeight})},getThemeList:function(){var e=this;t.pGet("v1/api/bbs/getthemelist",{rowcount:20*this.data.pageIndex},(function(t){t.result.length>0&&e.setData({lowerbusy:!1,list:t.result})}))},getHotList:function(){var e=this;this.data.pageIndex>5?this.data.pageIndex=5:t.pGet("v1/api/bbs/gethotlist",{rowcount:20*this.data.pageIndex},(function(t){t.result.length>0&&e.setData({lowerbusy:!1,list:t.result})}))},itemTap:function(t){var e=t.currentTarget.dataset.url;wx.navigateTo({url:e})},onReachBottom:function(t){this.data.lowerbusy?console.log("加载正忙…"):(this.setData({lowerbusy:!0}),this.setData({pageIndex:this.data.pageIndex+1}),"hot"==this.data.type?this.getHotList():"theme"==this.data.type&&this.getThemeList())}});
},{isPage:true,isComponent:true,currentFile:'view/bbs/classlist.js'});require("view/bbs/classlist.js");$gwx3_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_2 || [];
function gz$gwx3_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'bbs-cnt'])
Z([3,'bbs-listbox'])
Z([3,'index'])
Z([[7],[3,'list']])
Z([3,'id'])
Z([3,'adIndex'])
Z([[7],[3,'adFeeds']])
Z([[2,'=='],[[7],[3,'index']],[[2,'-'],[[2,'-'],[[6],[[7],[3,'item']],[3,'SortNum']],[[7],[3,'adIndex']]],[1,1]]])
Z([[8],'item',[[7],[3,'item']]])
Z([3,'tmpl_ad'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'isvideo']],[1,1]])
Z([[10],[[7],[3,'item']]])
Z([3,'video'])
Z(z[11])
Z([3,'bbs'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_2=true;
var x=['./view/bbs/index.wxml','./tmpl.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_2_1()
var o6=_n('view')
_rz(z,o6,'class',0,e,s,gg)
var f7=_mz(z,'app-navigation',['back',-1,'home',-1],[],e,s,gg)
_(o6,f7)
var c8=_n('view')
_rz(z,c8,'class',1,e,s,gg)
var h9=e_[x[0]].i
_ai(h9,x[1],e_,x[0],1,599)
var o0=_v()
_(c8,o0)
var cAB=function(lCB,oBB,aDB,gg){
var bGB=_v()
_(aDB,bGB)
var oHB=function(oJB,xIB,fKB,gg){
var hMB=_v()
_(fKB,hMB)
if(_oz(z,7,oJB,xIB,gg)){hMB.wxVkey=1
var oNB=_v()
_(hMB,oNB)
var cOB=_oz(z,9,oJB,xIB,gg)
var oPB=_gd(x[0],cOB,e_,d_)
if(oPB){
var lQB=_1z(z,8,oJB,xIB,gg) || {}
var cur_globalf=gg.f
oNB.wxXCkey=3
oPB(lQB,lQB,oNB,gg)
gg.f=cur_globalf
}
else _w(cOB,x[0],1,808)
}
hMB.wxXCkey=1
return fKB
}
bGB.wxXCkey=2
_2z(z,6,oHB,lCB,oBB,gg,bGB,'item','adIndex','')
var eFB=_v()
_(aDB,eFB)
if(_oz(z,10,lCB,oBB,gg)){eFB.wxVkey=1
var aRB=_v()
_(eFB,aRB)
var tSB=_oz(z,12,lCB,oBB,gg)
var eTB=_gd(x[0],tSB,e_,d_)
if(eTB){
var bUB=_1z(z,11,lCB,oBB,gg) || {}
var cur_globalf=gg.f
aRB.wxXCkey=3
eTB(bUB,bUB,aRB,gg)
gg.f=cur_globalf
}
else _w(tSB,x[0],1,911)
}
else{eFB.wxVkey=2
var oVB=_v()
_(eFB,oVB)
var xWB=_oz(z,14,lCB,oBB,gg)
var oXB=_gd(x[0],xWB,e_,d_)
if(oXB){
var fYB=_1z(z,13,lCB,oBB,gg) || {}
var cur_globalf=gg.f
oVB.wxXCkey=3
oXB(fYB,fYB,oVB,gg)
gg.f=cur_globalf
}
else _w(xWB,x[0],1,978)
}
eFB.wxXCkey=1
return aDB
}
o0.wxXCkey=2
_2z(z,3,cAB,e,s,gg,o0,'item','index','id')
h9.pop()
_(o6,c8)
_(r,o6)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/bbs/index.wxml'] = [$gwx3_XC_2, './view/bbs/index.wxml'];else __wxAppCode__['view/bbs/index.wxml'] = $gwx3_XC_2( './view/bbs/index.wxml' );
	;__wxRoute = "view/bbs/index";__wxRouteBegin = true;__wxAppCurrentFile__="view/bbs/index.js";define("view/bbs/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";e(require("../../utils/cache/cacheutil.js"));var t=e(require("../../utils/debounce.js"));function e(t){return t&&t.__esModule?t:{default:t}}var a=require("../../requests/request"),i=require("../../utils/util.js");require("../../service/user.js");Page({data:{clubs:[{img:"https://www2.autoimg.cn/newsdfs/g27/M01/7A/48/autohomecar__ChsEnV1DzRCAWdUXAAAB2yAUgGc694.png",text:"车系",jumpto:"/view/select/brand?type=bbs"},{img:"https://www2.autoimg.cn/newsdfs/g29/M08/79/37/autohomecar__ChsEn11DzS2AMppMAAACj3F8Gec497.png",text:"地区",jumpto:"/view/bbs/city"},{img:"https://www2.autoimg.cn/newsdfs/g3/M04/75/20/autohomecar__ChsEm11DzUSAA4NUAAABaMcehoI612.png",text:"主题",jumpto:"/view/bbs/classlist?type=theme"},{img:"https://www3.autoimg.cn/newsdfs/g1/M04/92/04/autohomecar__ChsEj11DzVOARNVWAAACsPmOM0o799.png",text:"热门",jumpto:"/view/bbs/classlist?type=hot"}],list:[],pageIndex:1,networkAwait:!0,networkFailed:!1},onLoad:function(t){getApp().ah_stat().Page.init(),getApp().ah_stat().Event.stat("evt","click","forum_click"),this.GetClubVideo(),this.getSwiperHadActivity()},onReady:function(){},onShareAppMessage:function(){return this.setData({navigationHidden:!0,navigationBarHeight:0}),getApp().globalShareAction({title:"汽车之家",path:"/view/bbs/index"})},onShow:function(){this.setData({navigationHidden:!1,navigationBarHeight:getApp().globalData.navigationBarHeight})},onPullDownRefresh:function(){this.setData({recommendPageIndex:1}),this.GetClubVideo(),this.getSwiperHadActivity(),wx.stopPullDownRefresh()},tapBbs:function(t){var e=t.currentTarget.dataset.topicid;getApp().ah_stat().Event.stat("evt","click","forum_list",e),wx.navigateTo({url:"/detailpackage/pages/post-detail/index?id=".concat(e,"&type=0")})},GetClubVideo:function(){var t=this,e=this,n={data:{pageIndex:this.data.pageIndex}};a.GetClubVideo(n).then((function(e){t.setData({networkAwait:!1,networkFailed:!1}),0==e.result.list.length&&t.setData({BBSLoadingEnd:!0});var a=t.data.list.concat(e.result.list);a=a.map((function(t){if(t.imgs){var e=t.imgs.split(",");t.img=e[0]}return t})),t.setData({list:a,lowerbusy:!1})})).catch((function(t){i.error(t),e.setData({networkAwait:!1,networkFailed:!0}),wx.showToast({title:"加载失败"})}))},reloadData:function(){this.data.networkFailed&&(this.setData({networkAwait:!0,networkFailed:!1}),this.GetClubVideo(),that.getSwiperHadActivity())},onReachBottom:function(t){this.data.lowerbusy?console.log("加载正忙…"):(this.setData({pageIndex:this.data.pageIndex+1}),this.GetClubVideo())},tapHuoDong:function(){var t=encodeURIComponent("https://activity.app.autohome.com.cn/static/active_brand_car_v2/index.html?pvareaid=6832432&v=15585045661020");getApp().ah_stat().Event.stat("evt","click","auto_club_top_banner_click"),wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(t)})},jumptoClub:(0,t.default)((function(t){var e=t.currentTarget.dataset,a=e.index,i=e.jumpto;switch(a){case"0":getApp().ah_stat().Event.stat("evt","click","forum_top_series_click");break;case"1":getApp().ah_stat().Event.stat("evt","click","forum_top_area_click");break;case"2":getApp().ah_stat().Event.stat("evt","click","forum_top_topic_click");break;case"3":getApp().ah_stat().Event.stat("evt","click","forum_top_hot_click")}wx.navigateTo({url:i})}),500),getSwiperHadActivity:function(){var t=this;a.getSwiperHadActivity({data:{cid:"wxcar",clientType:105,status:0}}).then((function(e){var a=e.result;if(0!=a.slist.length){try{getApp().ah_stat().Event.stat("evt","show","auto_club_clublist_feed4_show","论坛4")}catch(t){console.warn(t)}t.setData({adFeeds:a.slist})}})).catch((function(t){console.warn(t)}))},bannerTapToNext:function(t){var e=t.currentTarget.dataset.item;try{var a=e.reportPoint,n={name:e.SweetName};getApp().ah_stat().Event.stat("evt","click",a,n)}catch(t){console.warn(t)}i.sweetJumpToNext(e)}});
},{isPage:true,isComponent:true,currentFile:'view/bbs/index.js'});require("view/bbs/index.js");$gwx3_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_3 || [];
function gz$gwx3_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'barTitle']])
Z([3,'bbs-cnt'])
Z([[2,'&&'],[[2,'=='],[[7],[3,'type']],[1,'bbs']],[[7],[3,'seriescard']]])
Z([[2,'||'],[[6],[[7],[3,'club']],[3,'isgeting']],[[2,'>'],[[6],[[6],[[7],[3,'club']],[3,'list']],[3,'length']],[1,0]]])
Z([3,'bbs-items'])
Z([[6],[[7],[3,'club']],[3,'list']])
Z([[9],[[8],'item',[[7],[3,'item']]],[[8],'menucurrent',[[7],[3,'menucurrent']]]])
Z([3,'bbscard'])
Z([[2,'>='],[[6],[[6],[[7],[3,'club']],[3,'list']],[3,'length']],[1,10]])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_3=true;
var x=['./view/bbs/list.wxml','tmpl.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_3_1()
var h1B=e_[x[0]].i
_ai(h1B,x[1],e_,x[0],1,1)
var o2B=_n('app-navigation')
_rz(z,o2B,'title',0,e,s,gg)
_(r,o2B)
var c3B=_n('view')
_rz(z,c3B,'class',1,e,s,gg)
var o4B=_v()
_(c3B,o4B)
if(_oz(z,2,e,s,gg)){o4B.wxVkey=1
}
var l5B=_v()
_(c3B,l5B)
if(_oz(z,3,e,s,gg)){l5B.wxVkey=1
var a6B=_n('view')
_rz(z,a6B,'class',4,e,s,gg)
var e8B=_v()
_(a6B,e8B)
var b9B=function(xAC,o0B,oBC,gg){
var cDC=_v()
_(oBC,cDC)
var hEC=_oz(z,7,xAC,o0B,gg)
var oFC=_gd(x[0],hEC,e_,d_)
if(oFC){
var cGC=_1z(z,6,xAC,o0B,gg) || {}
var cur_globalf=gg.f
cDC.wxXCkey=3
oFC(cGC,cGC,cDC,gg)
gg.f=cur_globalf
}
else _w(hEC,x[0],3,1292)
return oBC
}
e8B.wxXCkey=2
_2z(z,5,b9B,e,s,gg,e8B,'item','index','')
var t7B=_v()
_(a6B,t7B)
if(_oz(z,8,e,s,gg)){t7B.wxVkey=1
}
t7B.wxXCkey=1
_(l5B,a6B)
}
else{l5B.wxVkey=2
}
o4B.wxXCkey=1
l5B.wxXCkey=1
_(r,c3B)
h1B.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/bbs/list.wxml'] = [$gwx3_XC_3, './view/bbs/list.wxml'];else __wxAppCode__['view/bbs/list.wxml'] = $gwx3_XC_3( './view/bbs/list.wxml' );
	;__wxRoute = "view/bbs/list";__wxRouteBegin = true;__wxAppCurrentFile__="view/bbs/list.js";define("view/bbs/list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/toConsumableArray"),t=require("../../@babel/runtime/helpers/objectSpread2"),a=n(require("../../utils/debounce.js")),i=n(require("../../service/location.js"));function n(e){return e&&e.__esModule?e:{default:e}}var s=require("../../requests/request"),r=require("../../utils/club/web-client.js"),c=require("../../utils/util.js"),u=(require("../../utils/club/dialog.js"),{pageindex:1,pagesize:20}),o={list:[],isgeting:!1,isend:!1};Page({data:{switchs:[{text:"帖子",hide:[]},{text:"精华帖",hide:[]},{text:"问答",hide:["city","theme"]}],menucurrent:0,putong:t({},u),jinghua:t({},u),wenda:t({},u),club:t({},o)},handleNavSeries:function(){var e=this.data.seriescard.seriesid;wx.navigateTo({url:"/car-package/pages/series/index?seriesid=".concat(e)})},handleNavPost:function(){var e=this.data.bbsid;wx.navigateTo({url:"/view/club/post/post?bbs=c&bbsid=".concat(e)})},onLoad:function(e){getApp().ah_stat().Page.init(),c.bindUserInfo();var t=this,a=e.type,i=e.bbsname,n=e.bbsid,s=e.bbs,r=e.menucurrent;a||(a="c"===s?"bbs":"a"===s?"city":"theme"),t.data.type=a,t.data.bbs=s,t.data.bbsid=n,t.setData({barTitle:i||"汽车之家论坛",bbsname:i||"汽车之家论坛",type:a,menucurrent:r||1},(function(){"bbs"==a&&t.locagetArea(n);var e=t.data.menucurrent;e?1==e?t.jinghua(n):2==e&&t.wenda(n):t.putong(s,n)}))},onReady:function(){},onShareAppMessage:function(){this.setData({navigationHidden:!0,navigationBarHeight:0});var e=this.data,t=e.type,a=e.bbsname,i=e.bbsid,n=(e.bbs,e.menucurrent);return getApp().globalShareAction({title:"汽车之家",desc:"汽车生活由此开始",path:"/view/bbs/list?type=".concat(t,"&bbsid=").concat(i,"&bbsname=").concat(a,"&menucurrent=").concat(n)})},onShow:function(){this.setData({navigationHidden:!1,navigationBarHeight:getApp().globalData.navigationBarHeight})},onPullDownRefresh:function(){"bbs"==this.data.type&&this.locagetArea(this.data.bbsid),this.refreshDate(this.data.menucurrent),setTimeout((function(){wx.stopPullDownRefresh()}),800)},onReachBottom:function(e){var t=this.data,a=t.menucurrent,i=t.bbs,n=t.bbsid,s=(t.putong,t.jinghua,t.wenda,t.club);s.isgeting||s.isend||(0==a?(this.data.putong.pageindex+=1,this.putong(i,n)):1==a?(this.data.jinghua.pageindex+=1,this.jinghua(n)):2==a&&(this.data.wenda.pageindex+=1,this.wenda(n)))},switchmenus:(0,a.default)((function(e){var t=this,a=t.data.menucurrent,i=e.currentTarget.dataset.current;a!=i&&t.setData({menucurrent:i},(function(){t.refreshDate(i)}))}),300),refreshDate:function(e){var a=this;a.setData({putong:t({},u),jinghua:t({},u),wenda:t({},u),club:t({},o)},(function(){e?1==e?a.jinghua():2==e&&a.wenda():a.putong()}))},bbsview:(0,a.default)((function(e){var t=e.currentTarget.dataset.id;getApp().ah_stat().Event.stat("evt","click","forum_list",t),wx.navigateTo({url:"/view/club/detail/detail?id=".concat(t,"&type=0")})}),500),locagetArea:function(e){var t=this;i.default.getArea().then((function(a){t.data.cityid=a.cityid,t.getSeriesCard(e,a.cityid)})).catch((function(a){console.warn(a),t.getSeriesCard(e,"110100")}))},toMinimumPrice:(0,a.default)((function(e){var t=e.currentTarget.dataset.seriesid;wx.navigateTo({url:"/package2/pages/minimumPrice/index?seriesid=".concat(t)})}),300),getSeriesCard:function(e,t){var a,i=this;(a={data:{bbsId:e,seriesId:e,cityId:t}},new Promise((function(e,t){s.getClubSeriesInfo(a).then((function(a){0==a.returncode&&a.result.dealerInfo?e(a.result):t(a)})).catch((function(e){t(e)}))}))).then((function(e){var t=e.clubInfo.carFriendNum,a=e.clubInfo.topicNum,n=e.seriesInfo.minprice,s=e.dealerInfo.lastMonthDealPrice,r=e.dealerInfo.lastMonthDealPriceFormat.replace(/[\u4e00-\u9fa5]/g,""),c={carfriendnum:t>1e4?(t/1e4).toFixed(1).toString()+"万":t,topicnum:a>1e4?(a/1e4).toFixed(1).toString()+"万":a,originprice:(n/1e4).toFixed(2).toString()+"万",dealerprice:(s/1e4).toFixed(1).toString()+"万",formatprice:r,seriesimg:e.seriesInfo.seriespnglogo,seriesid:e.seriesInfo.seriesid};i.setData({seriescard:c})})).catch((function(e){console.warn(e),i.setData({seriescard:!1})}))},putong:function(t,a){var i=this;i.setData({"club.isgeting":!0});var n=i.data.putong,s=n.pageindex,u=n.pagesize;(function(e){return new Promise((function(t,a){r.pGet("v1/topic/list",e,(function(e){0==e.returncode?(e.result.list.forEach((function(e){e.replyCount=e.replyCount>=1e4?"".concat((e.replyCount/1e4).toFixed(1),"万"):e.replyCount,e.lastReplyDate=e.lastReplyDate?c.timeDiff(e.lastReplyDate):""})),t(e.result.list)):a(e)})).catch((function(e){a(e)}))}))})({pageindex:s,pagesize:u,refine:0,bbs:t||i.data.bbs,bbsid:a||i.data.bbsid}).then((function(t){i.setData({"putong.pageindex":t.length==u?s+1:s,"club.list":[].concat(e(i.data.club.list),e(t)),"club.isgeting":!1,"club.isend":t.length!=u})})).catch((function(e){console.warn("普通全量贴",e)}))},jinghua:function(t){var a=this;a.setData({"club.isgeting":!0});var i=a.data.jinghua,n=i.pageindex,r=i.pagesize;(function(e){return new Promise((function(t,a){s.getSeriesClub(e).then((function(e){0==e.returncode?(e.result.list.forEach((function(e){e.avatar=e.postMemberimg||"https://x.autoimg.cn/space/images/head_120X120.png",e.memberName=e.post_membername||"",e.topicTitle=e.title||"",e.replyCount=e.replycount>=1e4?"".concat((e.replycount/1e4).toFixed(1),"万"):e.replycount,e.topicId=e.topicid||0,e.listImages=e.imglist||[],e.imageCount=e.listImages.length,e.lastReplyDate=e.lastreplydate?c.timeDiff(e.lastreplydate):""})),t(e.result.list)):a(e)})).catch((function(e){a(e)}))}))})({data:{sourceFromType:"quickapp",pageindex:n,pagesize:20,bbsid:t||a.data.bbsid}}).then((function(t){a.setData({"jinghua.pageindex":t.length==r?n+1:n,"club.list":[].concat(e(a.data.club.list),e(t)),"club.isgeting":!1,"club.isend":t.length!=r})})).catch((function(e){console.warn("精华帖",e)}))},wenda:function(t){var a=this;a.setData({"club.isgeting":!0});var i=a.data.wenda,n=i.pageindex,r=i.pagesize;(function(e){return new Promise((function(t,a){s.getSeriesClubAnswer(e).then((function(e){0==e.returncode?(e.result.list.forEach((function(e){e.topicTitle=e.title,e.replyCount=e.replycount>=1e4?"".concat((e.replycount/1e4).toFixed(1),"万"):e.replycount,e.topicId=e.topicid,e.avatar=e.userModel.headImage,e.memberName=e.userModel.nickname,e.lastReplyDate=e.firstreplydate?c.wenDaTimeDiff(e.firstreplydate,e.postdate)+"回答":""})),t(e.result.list)):a(e)})).catch((function(e){a(e)}))}))})({data:{pageindex:n,pagesize:r,type:2,orderby:"lastpostdate+",bbsid:t||a.data.bbsid}}).then((function(t){a.setData({"wenda.pageindex":t.length==r?n+1:n,"club.list":[].concat(e(a.data.club.list),e(t)),"club.isgeting":!1,"club.isend":t.length!=r})})).catch((function(e){console.warn("问答帖",e)}))}});
},{isPage:true,isComponent:true,currentFile:'view/bbs/list.js'});require("view/bbs/list.js");$gwx3_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_4 || [];
function gz$gwx3_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'<'],[[6],[[7],[3,'list']],[3,'length']],[1,10]])
Z([3,'hideItemClick'])
Z([3,'custom__popup'])
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_4=true;
var x=['./view/calculator/components/add-cost-item/add-cost-item.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_4_1()
var lIC=_v()
_(r,lIC)
if(_oz(z,0,e,s,gg)){lIC.wxVkey=1
}
var aJC=_mz(z,'pop-up',['bind:close',1,'class',1,'show',2],[],e,s,gg)
_(r,aJC)
lIC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/calculator/components/add-cost-item/add-cost-item.wxml'] = [$gwx3_XC_4, './view/calculator/components/add-cost-item/add-cost-item.wxml'];else __wxAppCode__['view/calculator/components/add-cost-item/add-cost-item.wxml'] = $gwx3_XC_4( './view/calculator/components/add-cost-item/add-cost-item.wxml' );
	;__wxRoute = "view/calculator/components/add-cost-item/add-cost-item";__wxRouteBegin = true;__wxAppCurrentFile__="view/calculator/components/add-cost-item/add-cost-item.js";define("view/calculator/components/add-cost-item/add-cost-item.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/toConsumableArray");Component({data:{show:!1,itemName:"",itemValue:"",itemValueNumber:0,isEdit:!1,editIdx:null,focusCustomLabel:!1},properties:{list:{type:Object,value:[]}},lifetimes:{attached:function(){var t=getCurrentPages();this.pageThis=t[t.length-1]}},methods:{onChangeCustom:function(t){var e=this,i=t.currentTarget.dataset,a=i.item,s=i.idx;this.setData({show:!0,isEdit:!0,itemName:a.name,itemValue:a.value,editIdx:s},(function(){setTimeout((function(){e.setData({focusCustomLabel:!0})}),10)}))},showItemClick:function(){var t=this;this.pageThis.checkPageClickEvent()&&this.setData({itemName:"",itemValue:"",show:!0},(function(){setTimeout((function(){t.setData({focusCustomLabel:!0})}),10)}))},hideItemClick:function(){var t=this;this.setData({show:!1,itemName:"",itemValue:"",editIdx:!1,isEdit:!1},(function(){setTimeout((function(){t.setData({focusCustomLabel:!1})}),10)}))},onBlurCustom:function(){this.setData({focusCustomLabel:!1})},cinItemName:function(t){var e=t.detail.value;this.setData({itemName:e})},cinItemValue:function(t){var e=t.detail.value;this.setData({itemValue:e,itemValueNumber:1*e})},submitAddInfoClick:function(){var e=this.data,i=e.itemName,a=e.itemValue,s=e.editIdx,u=e.list;if(this.data.isEdit)this.triggerEvent("edit",{item:{name:i,value:a},idx:s}),this.setData({isEdit:!1});else{var n={id:u.length?u[u.length-1].id+1:1,name:this.data.itemName,value:this.data.itemValue};this.pageThis.handleCostItem([].concat(t(u),[n]))}this.hideItemClick()},deleteOptionClick:function(t){var e=t.currentTarget.dataset.id,i=this.data.list.filter((function(t){return t.id!==e}));this.pageThis.handleCostItem(i)}}});
},{isPage:false,isComponent:true,currentFile:'view/calculator/components/add-cost-item/add-cost-item.js'});require("view/calculator/components/add-cost-item/add-cost-item.js");$gwx3_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_5 || [];
function gz$gwx3_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'seriesInfo']],[3,'seriesId']])
Z([a,[3,'related__box '],[[7],[3,'themcla']]])
Z([[7],[3,'jrxsData']])
Z([3,'inquiry__options'])
Z([3,'inquiry__option__phone'])
Z([[6],[[7],[3,'submitPhone']],[3,'length']])
Z([[2,'!'],[[7],[3,'isShowPhone']]])
Z([[7],[3,'noPhoneInitStatus']])
Z([3,'selectDealer'])
Z([3,'inquiry__tipbox'])
Z([[6],[[7],[3,'dealerIds']],[3,'length']])
Z([3,'onCheckCode'])
Z([3,'checkCodeId'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_5=true;
var x=['./view/calculator/components/calc-seriescard/relevant-series.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_5_1()
var eLC=_v()
_(r,eLC)
if(_oz(z,0,e,s,gg)){eLC.wxVkey=1
var bMC=_n('view')
_rz(z,bMC,'class',1,e,s,gg)
var oNC=_v()
_(bMC,oNC)
if(_oz(z,2,e,s,gg)){oNC.wxVkey=1
}
var xOC=_n('view')
_rz(z,xOC,'class',3,e,s,gg)
var oPC=_n('view')
_rz(z,oPC,'class',4,e,s,gg)
var fQC=_v()
_(oPC,fQC)
if(_oz(z,5,e,s,gg)){fQC.wxVkey=1
var hSC=_n('safe-icon')
_rz(z,hSC,'isEncryp',6,e,s,gg)
_(fQC,hSC)
}
var cRC=_v()
_(oPC,cRC)
if(_oz(z,7,e,s,gg)){cRC.wxVkey=1
}
fQC.wxXCkey=1
fQC.wxXCkey=3
cRC.wxXCkey=1
_(xOC,oPC)
var oTC=_mz(z,'view',['bindtap',8,'class',1],[],e,s,gg)
var cUC=_v()
_(oTC,cUC)
if(_oz(z,10,e,s,gg)){cUC.wxVkey=1
}
cUC.wxXCkey=1
_(xOC,oTC)
_(bMC,xOC)
oNC.wxXCkey=1
_(eLC,bMC)
}
var oVC=_mz(z,'check-code',['bind:code',11,'id',1],[],e,s,gg)
_(r,oVC)
eLC.wxXCkey=1
eLC.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/calculator/components/calc-seriescard/relevant-series.wxml'] = [$gwx3_XC_5, './view/calculator/components/calc-seriescard/relevant-series.wxml'];else __wxAppCode__['view/calculator/components/calc-seriescard/relevant-series.wxml'] = $gwx3_XC_5( './view/calculator/components/calc-seriescard/relevant-series.wxml' );
	;__wxRoute = "view/calculator/components/calc-seriescard/relevant-series";__wxRouteBegin = true;__wxAppCurrentFile__="view/calculator/components/calc-seriescard/relevant-series.js";define("view/calculator/components/calc-seriescard/relevant-series.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/defineProperty");require("../../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../../@babel/runtime/helpers/typeof"),r=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=p(require("../../../../utils/util")),s=p(require("../../../../utils/cache/cacheutil.js")),i=p(require("../../../../requests/request")),c=p(require("../../../../utils/debounce.js")),o=p(require("../../../../service/user")),u=require("../../../../utils/verify.js"),d=p(require("../../../../service/getWxPhone")),l=require("../../../../service/getOrderCity");function p(e){return e&&e.__esModule?e:{default:e}}var h,f="xs_wxapp_9999999999_WXQCZJJSBSYTJGCJSQCCJJ_0000_Rc67TBBP";function g(e){for(var t="",r=e.split(""),n=e.length,a=0;a<n;a++){var s=r[a];a>2&&a<7&&(s="*"),t+=s}return t}function v(e){wx.showToast({icon:"none",title:e})}Component({properties:{cityid:{type:Number,value:110100},cityname:{type:String,value:"北京"},seriesIds:{type:String,value:""},specid:{type:String,value:""},themcla:{type:String,value:""},linkid:{type:String,value:""},jrxsData:{type:Object,value:"{}"}},data:{carPageUrl:[{key:"config",name:"参数配置",url:"/view/series/config?seriesid="},{key:"picture",name:"实拍图片",url:"/car-package/pages/pic/list/index?seriesid="},{key:"information",name:"精选资讯",url:"/car-package/pages/series/index?current=article&seriesid="},{key:"series",name:"车型列表",url:"/car-package/pages/series/index?seriesid="}],isReadPolicyChecked:!1,isShowPhone:!1,submitName:"客户",submitPhone:"",hiddenPhone:"",submitCode:"",codeTimeCount:60,dealerIds:[]},lifetimes:{attached:(h=n(r().mark((function e(){return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,this.hannelIsShowSeries();case 2:case"end":return e.stop()}}),e,this)}))),function(){return h.apply(this,arguments)})},pageLifetimes:{show:function(){var e=this,a=getCurrentPages(),s=a[a.length-1],i=s.data,c=i.selcity,o=i.selectDealerIds,u=this.data.cityid;if(c){if(c.id===u)return void this.getOrderCityFn();this.setData({cityid:c.id,cityname:c.name},n(r().mark((function t(){return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return s.data.selcity="",t.next=3,e.getDealers();case 3:return t.next=5,e.getSpecInfoBySpecId(e.data.specid);case 5:case"end":return t.stop()}}),t)}))))}o&&"object"===t(o)&&o.length>0&&(this.setData({dealerIds:o}),s.data.selectDealerIds=[])}},methods:{hannelIsShowSeries:function(){var e=this;console.log("seriesIds",this.data.seriesIds);var t=this.data.seriesIds;if("number"==typeof t&&(t=t.toString()),t){var r=t.split(",").slice(0,3).map((function(e){return{seriesId:e,isInquiry:!0}}));console.log("_seriesIds",r),this.setData({_seriesIds:r},(function(){e.data.specid?e.getSpecInfoBySpecId(e.data.specid):e.getSeriesInfo(r[0].seriesId),d.default.init()}))}},getSpecInfoBySpecId:function(){var e=arguments,t=this;return n(r().mark((function n(){var a,s,c,o;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return a=e.length>0&&void 0!==e[0]?e[0]:0,r.prev=1,r.next=4,i.default.getSpecInfoquick({data:{specId:a}});case 4:throw s=r.sent,c=s.result,([20,30].includes(c.state)||10===c.state&&0!==c.maxprice&&0!==c.minprice)&&((o={}).specId=c.specid,o.seriesId=c.seriesid,o.seriesName=c.seriesname,t.getSeriesData(o)),"".concat(c.seriesname,"是停售或者预售不展示");case 10:r.prev=10,r.t0=r.catch(1),console.error("获取车型信息",r.t0),t.setData({seriesInfo:{}});case 14:case"end":return r.stop()}}),n,null,[[1,10]])})))()},getSeriesInfo:function(e){var t=this;return n(r().mark((function n(){var a,s,c;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.prev=0,r.next=3,i.default.getAttentionBySeries({data:{seriesId:e}});case 3:if(!(a=r.sent).returncode&&a.result){r.next=6;break}throw a;case 6:if(s={},c=a.result,s.specId=c.id,s.seriesId=c.seriesid,s.seriesName=c.seriesname,!([20,30].includes(c.state)||10===c.state&&0!==c.maxprice&&0!==c.minprice)){r.next=14;break}return t.getSeriesData(s),r.abrupt("return");case 14:throw"".concat(c.seriesname,"是停售或者预售不展示");case 17:r.prev=17,r.t0=r.catch(0),console.error("获取热门车型",r.t0),t.setData({seriesInfo:{}},(function(){t.inquiryCarShow()}));case 21:case"end":return r.stop()}}),n,null,[[0,17]])})))()},getSeriesData:function(e){var t=this;return n(r().mark((function a(){var s,c,o;return r().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return s=t.data.cityid,a.prev=1,a.next=4,i.default.getSeriesInfoById({data:{seriesid:e.seriesId,cityid:s}});case 4:if(!(c=a.sent).returncode){a.next=7;break}throw c;case 7:o=c.result,e.seriesImgUrl=o.transparentphone,e.seriesPrice=o.price,t.setData({seriesInfo:e},n(r().mark((function e(){return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.getSwitchDefaultStatus();case 2:return e.next=4,t.getDefaultBaseData();case 4:t.inquiryCarShow();case 5:case"end":return e.stop()}}),e)})))),a.next=17;break;case 13:a.prev=13,a.t0=a.catch(1),console.error("获取车系信息",a.t0),t.setData({seriesInfo:{}},(function(){t.inquiryCarShow()}));case 17:case"end":return a.stop()}}),a,null,[[1,13]])})))()},getDefaultBaseData:function(){var e=arguments,t=this;return n(r().mark((function a(){var i,c;return r().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return e.length>0&&void 0!==e[0]&&e[0],a.prev=1,a.next=4,s.default.get(s.default.InquPhone);case 4:i=a.sent,t.setData({submitPhone:i,hiddenPhone:g(i),isShowPhone:!1,noPhoneInitStatus:!1}),a.next=21;break;case 8:return a.prev=8,a.t0=a.catch(1),a.prev=10,a.next=13,s.default.get(s.default.USERPHONE);case 13:c=a.sent,t.setData({submitPhone:c,checkIcsEnd:!0,hiddenPhone:g(c),isShowPhone:!1,noPhoneInitStatus:!1}),a.next=21;break;case 17:a.prev=17,a.t1=a.catch(10),t.setData({isShowPhone:!0,noPhoneInitStatus:!0}),getApp().AH_STAT.Event.stat("evt","show","auto_login_enter_window_show",{source:3});case 21:if(t.data.cityid){a.next=25;break}Location.getArea().then(function(){var e=n(r().mark((function e(n){return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t.setData({cityid:n.cityid,cityname:n.cityname}),e.next=3,t.getOrderCityFn();case 3:case"end":return e.stop()}}),e)})));return function(t){return e.apply(this,arguments)}}()),a.next=28;break;case 25:return t.setData({cityid:t.data.cityid,cityname:t.data.cityname}),a.next=28,t.getOrderCityFn();case 28:case"end":return a.stop()}}),a,null,[[1,8],[10,17]])})))()},selectCity:(0,c.default)((function(){wx.navigateTo({url:"/view/city/index"})})),inquiryCarShow:function(){var e=this.data.seriesInfo,t=getCurrentPages(),r=t[t.length-1],n=r.selectComponent("#interactiveFixed");console.log("seriesInfo",e),e?r.setData({detailLookItem:e,isDetailLookCar:!0},(function(){n&&n.hannelIcon()})):r.setData({detailLookItem:{},isDetailLookCar:!0},(function(){n&&setTimeout((function(){n.hannelIcon()}),1e3)}))},saveRelevantSeries:function(e){var t=this;return n(r().mark((function n(){var a,s;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(a=t.data._seriesIds,(s=JSON.parse(JSON.stringify(a)).map((function(t){return t.seriesId==e&&(t.isInquiry=!1),t}))).sort((function(e,t){return t.isInquiry-e.isInquiry})),JSON.stringify(s)!==JSON.stringify(t.data._seriesIds)){r.next=7;break}return r.next=6,t.getDefaultBaseData();case 6:return r.abrupt("return");case 7:t.setData({_seriesIds:s},(function(){t.getSeriesInfo(s[0].seriesId)}));case 8:case"end":return r.stop()}}),n)})))()},cinSubmitInfo:function(t){var r=this,n=t.currentTarget.dataset.value,a=t.detail.value,s=a.trim();this.setData(e({},n,s)),"submitPhone"===n&&((0,u.clearCountDown)(this),this.setData({checkIcsEnd:!1,hiddenPhone:g(a.trim())},(function(){11===s.length&&r.getOrderCityFn()})))},focusClick:function(e){"submitPhone"!==e.currentTarget.dataset.value||this.data.isShowPhone||this.setData({isShowPhone:!0})},blurClick:function(e){var t=e.currentTarget.dataset.value,r=e.detail.value;"submitPhone"===t&&11===r.length&&this.data.isShowPhone&&this.setData({isShowPhone:!1})},clearSubmitInfo:function(t){var r=t.currentTarget.dataset.value;this.setData(e({},r,"")),"submitPhone"===r&&((0,u.clearCountDown)(this),this.setData({hiddenPhone:"",isShowPhone:!0}))},getSwitchDefaultStatus:function(){var e=this;return n(r().mark((function t(){var n,a,s;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.data.isReadPolicyChecked){t.next=3;break}return console.log("默认已勾选了, 减少请求次数"),t.abrupt("return");case 3:return n=e.data.seriesInfo,a=0,n&&n.seriesId&&(a=n.seriesId),t.prev=6,t.next=9,(0,u.getPrivacyConfig)(a);case 9:s=t.sent,e.setData({isReadPolicyChecked:s}),t.next=15;break;case 13:t.prev=13,t.t0=t.catch(6);case 15:case"end":return t.stop()}}),t,null,[[6,13]])})))()},yinsiTap:(0,c.default)((function(){wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent("https://zt.autohome.com.cn/ics/static/license/clue-protect.html?cache_ttl=600"))})})),shengmingTap:(0,c.default)((function(){wx.navigateTo({url:"/view/series/inquiry/protection-statement"})})),checkSwitchTap:(0,c.default)((function(){this.setData({isReadPolicyChecked:!this.data.isReadPolicyChecked})})),isNeedCheckPhone:function(){var e=arguments,t=this;return n(r().mark((function n(){var a,s,i,c,d,l,p,h,f,g;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return a=e.length>0&&void 0!==e[0]&&e[0],s=t.data,i=s.seriesInfo,c=i.seriesId,d=i.specId,l=s.cityid,p=s.submitName,h=s.submitPhone,f=!0,g=!0,r.prev=4,r.next=7,(0,u.smsIcsCode)({source:"smallapp",memberId:o.default.getUser()?o.default.getUser().userid:0,seriesList:"".concat(c),specList:"".concat(d),userName:p,phone:h,cid:l});case 7:g=r.sent,a&&!g&&t.submitClick({detail:{checkIcsEnd:!0}}),f=g,r.next=15;break;case 12:r.prev=12,r.t0=r.catch(4),console.error("校验",r.t0);case 15:return r.abrupt("return",f);case 16:case"end":return r.stop()}}),n,null,[[4,12]])})))()},onPage:function(e){var t=e.currentTarget.dataset.item;getApp().AH_STAT.Event.stat("evt","click","series_page_enter_click",{key:t.key}),wx.navigateTo({url:t.url+this.data.seriesInfo.seriesId})},getPhoneNumberClick:function(e){e.detail.iv&&this.getPhoneNumberAsync(e)},getPhoneNumberAsync:function(e){var t=this;return n(r().mark((function a(){var s;return r().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return a.prev=0,a.next=3,d.default.getMobileNumber({data:{iv:e.detail.iv,encryptedData:e.detail.encryptedData}});case 3:s=a.sent,t.setData({submitPhone:s,hiddenPhone:g(s),isShowPhone:!1,noPhoneInitStatus:!1},n(r().mark((function n(){return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.next=2,t.getOrderCityFn();case 2:return r.next=4,t.isNeedCheckPhone();case 4:if(!r.sent){r.next=9;break}throw t.selectComponent("#checkCodeId").showClick(s),"需要校验手机号";case 9:if(t.data.isReadPolicyChecked){r.next=12;break}return getApp().privacyPopup((function(){t.setData({isReadPolicyChecked:!0}),t.submitClick(e)})),r.abrupt("return");case 12:t.submitClick({detail:{checkIcsEnd:!0}});case 13:case"end":return r.stop()}}),n)})))),a.next=10;break;case 7:a.prev=7,a.t0=a.catch(0),console.error(a.t0);case 10:case"end":return a.stop()}}),a,null,[[0,7]])})))()},onCheckCode:(0,c.default)((function(e){try{this.submitClick({detail:{checkIcsEnd:!0}})}catch(e){console.error(e)}}),300),submitClick:(0,c.default)(function(){var e=n(r().mark((function e(t){var n,i,c,u,d,l,p,h,g,y,m,I,k,x,w,b,P=this;return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(wx.hideKeyboard(),n=t.detail.checkIcsEnd,i=this.data,c=i.isReadPolicyChecked,u=i.seriesInfo,d=u.seriesId,l=u.specId,p=i.dealerid,h=i.cityid,g=i.submitName,y=i.submitPhone,i.submitCode,m=i.keyExt1,i.eid,i.noPhoneInitStatus,I=i.dealerIds,getApp().AH_STAT.Event.stat("evt","click","auto_link_send_click",{seriesid:d,specid:l,linkid:this.data.linkid||f}),!(k=a.default.regExpPhone(y))){e.next=8;break}return v(k),e.abrupt("return");case 8:if(c){e.next=11;break}try{getApp().privacyPopup((function(){P.setData({isReadPolicyChecked:!0}),P.submitClick(t)}))}catch(e){v("请勾选《汽车之家隐私政策-询价功能》")}return e.abrupt("return");case 11:if(n){e.next=28;break}return wx.showLoading({title:"加载中"}),e.next=15,this.isNeedCheckPhone();case 15:if(!e.sent){e.next=27;break}return e.prev=17,wx.hideLoading(),this.selectComponent("#checkCodeId").showClick(y),e.abrupt("return");case 24:e.prev=24,e.t0=e.catch(17),wx.hideLoading();case 27:wx.hideLoading();case 28:s.default.put(s.default.InquName,g,-1),s.default.put(s.default.InquPhone,y,-1),x=getApp().inquiryKeyExt4(),w={seriesid:d,specid:l,cityid:h,linkid:this.data.linkid||f,keyext:getApp().inquiryKeyExt7(),keyExt4:x,userName:g,phoneNum:a.default.encode64(y),appKey:getApp().globalData.inquiryAppKey,appKeyId:getApp().globalData.inquiryAppKeyId,openid:getApp().globalData.openid,userid:o.default.getUser()?o.default.getUser().userid:0,type:getApp().globalData.isQB?0:1,checkzh:0},(b=getApp().inquiryPhoneEncrypted(y))&&(w.mobilePhoneEncrypted=b),m&&(w.keyExt1=m,w.keyReleaseId=376),w.dealerId=p||I.join(","),console.log("params",w),this.submitFunc(w);case 38:case"end":return e.stop()}}),e,this,[[17,24]])})));return function(t){return e.apply(this,arguments)}}(),300),submitFunc:function(e){var t=this;return n(r().mark((function n(){var a;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.prev=0,r.next=3,i.default.selinquiryBySpecId({data:e});case 3:if(0!==(a=r.sent).returncode){r.next=11;break}return r.next=7,t.submitNewCarInquiryDealer(e.dealerId);case 7:return wx.showToast({title:"询价成功",icon:"none",mask:!1}),console.log("data",e),t.saveRelevantSeries(e.seriesid),r.abrupt("return");case 11:throw a;case 14:r.prev=14,r.t0=r.catch(0),wx.showToast({title:"询价失败",icon:"none",mask:!1}),console.error("线索上报",r.t0);case 18:return r.prev=18,(0,u.clearCountDown)(t),r.finish(18);case 21:case"end":return r.stop()}}),n,null,[[0,14,18,21]])})))()},submitNewCarInquiryDealer:function(e){var t=this;return n(r().mark((function n(){var a,s,c;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return a=t.data.seriesInfo.specId,s={data:{specId:a,dealerIds:e,openId:getApp().globalData.openid}},r.prev=2,r.next=5,i.default.newCarInquiryDealer(s);case 5:c=r.sent,console.log("经销商提交",c),r.next=12;break;case 9:r.prev=9,r.t0=r.catch(2),console.log(r.t0);case 12:case"end":return r.stop()}}),n,null,[[2,9]])})))()},getDealers:function(){var e=this;return n(r().mark((function t(){var n,a,s,c,o,u,d,l,p;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.data.dealerIds=[],e.setData({dealerIds:[]}),n=e.data,a=n.seriesInfo,s=a.seriesId,c=a.specId,o=n.cityid,t.prev=3,u={data:{seriesIds:s,specIds:c,cityId:o,appKey:"leads",type:"ctrl",complement:1,sortType:0}},t.next=7,i.default.getDealerListFromCluePlatform(u);case 7:if(1!==(d=t.sent).status||!d.data){t.next=16;break}if(0!==(l=(l=d.data.dealerList)||[]).length){t.next=13;break}throw d;case 13:return p=l.filter((function(e,t){return t<3})).map((function(e){return e.id})),e.setData({dealerIds:p}),t.abrupt("return");case 16:throw d;case 19:t.prev=19,t.t0=t.catch(3),e.setData({dealerIds:[]}),console.log("获取经销商信息",t.t0);case 23:case"end":return t.stop()}}),t,null,[[3,19]])})))()},selectDealer:(0,c.default)((function(){var e=this.data,t=e.seriesInfo,r=t.seriesId,n=t.specId,s=e.dealerIds,i=e.cityid;if(console.log("this.data",this.data),s.length){var c=a.default.setQueryParam({seriesid:r,specid:n,cityid:i,dealerIds:s.join(",")});wx.navigateTo({url:"/publicPackage/pages/selectDealer/index".concat(c)})}}),200),getOrderCityFn:function(){var e=this;return n(r().mark((function t(){var n,a,s,i,c;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=e.data,a=n.submitPhone,s=n.cityid,i=n.dealerIds,t.next=3,(0,l.onGetOrderCity)({submitPhone:a,cityid:s});case 3:if(c=t.sent){t.next=6;break}return t.abrupt("return");case 6:e.setData({cityid:c.cityid,cityname:c.cityname},(function(){s==c.cityid&&0!=i.length||e.getDealers()}));case 7:case"end":return t.stop()}}),t)})))()},goJRXS:function(e){var t=e.currentTarget.dataset.obj;this.triggerEvent("jrxsCall",t)}}});
},{isPage:false,isComponent:true,currentFile:'view/calculator/components/calc-seriescard/relevant-series.js'});require("view/calculator/components/calc-seriescard/relevant-series.js");$gwx3_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_6 || [];
function gz$gwx3_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_6=true;
var x=['./view/calculator/components/calc-seriescard/safe-icon/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_6_1()
var aXC=_v()
_(r,aXC)
if(_oz(z,0,e,s,gg)){aXC.wxVkey=1
}
aXC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/calculator/components/calc-seriescard/safe-icon/index.wxml'] = [$gwx3_XC_6, './view/calculator/components/calc-seriescard/safe-icon/index.wxml'];else __wxAppCode__['view/calculator/components/calc-seriescard/safe-icon/index.wxml'] = $gwx3_XC_6( './view/calculator/components/calc-seriescard/safe-icon/index.wxml' );
	;__wxRoute = "view/calculator/components/calc-seriescard/safe-icon/index";__wxRouteBegin = true;__wxAppCurrentFile__="view/calculator/components/calc-seriescard/safe-icon/index.js";define("view/calculator/components/calc-seriescard/safe-icon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{isEncryp:{type:Boolean,value:!1},tipTxt:{type:String,value:"手机号已加密处理"}},data:{show:!1},methods:{handleTipClick:function(){this.setData({show:!this.data.show})}}});
},{isPage:false,isComponent:true,currentFile:'view/calculator/components/calc-seriescard/safe-icon/index.js'});require("view/calculator/components/calc-seriescard/safe-icon/index.js");$gwx3_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_7 || [];
function gz$gwx3_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'channel-container'])
Z([[2,'!'],[[7],[3,'isDaiKuan']]])
Z([3,'channel-total'])
Z([[2,'!'],[[7],[3,'priceShow']]])
Z([[6],[[7],[3,'customCostItems']],[3,'length']])
Z([[7],[3,'priceShow']])
Z([[7],[3,'isDaiKuan']])
Z([3,'channel-daikuan'])
Z(z[2])
Z(z[3])
Z(z[5])
Z(z[3])
Z([[6],[[7],[3,'loanConfig']],[3,'priceShowTitle']])
Z([[2,'&&'],[[7],[3,'priceShow']],[[7],[3,'costResult']]])
Z([[12],[[6],[[7],[3,'toLocaleString']],[3,'toLocaleString']],[[5],[[6],[[7],[3,'costResult']],[3,'daiKuanShouFu']]]])
Z([[12],[[6],[[7],[3,'toLocaleString']],[3,'toLocaleString']],[[5],[[6],[[7],[3,'costResult']],[3,'daiKuanZonge']]]])
Z([[12],[[6],[[7],[3,'toLocaleString']],[3,'toLocaleString']],[[5],[[6],[[7],[3,'costResult']],[3,'daiKuanDuoHua']]]])
Z([3,'onScrollClick'])
Z([3,'channel-scroll-view'])
Z([1,true])
Z([3,'channel-scroll-content'])
Z(z[1])
Z([[2,'&&'],[[7],[3,'isDaiKuan']],[[7],[3,'costResult']]])
Z(z[14])
Z(z[15])
Z(z[16])
Z([3,'channel-list'])
Z([3,'handleCarPriceClick'])
Z([[2,'||'],[[6],[[7],[3,'costResult']],[3,'carPrice']],[1,0]])
Z([3,'裸车价'])
Z([[7],[3,'biYaoShow']])
Z([3,'handleBiYaoClick'])
Z([3,'qaBiYaoClick'])
Z([[2,'||'],[[6],[[7],[3,'costResult']],[3,'biYaoHueFei']],[1,0]])
Z([3,'购置税、交强险等'])
Z([3,'必要花费'])
Z([[2,'&&'],[[7],[3,'biYaoShow']],[[7],[3,'costResult']]])
Z([[7],[3,'biYaoList']])
Z([3,'randomId'])
Z([3,'option__box__item'])
Z([3,'option__box__name'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'key']],[1,'usageTax']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'key']],[1,'trafficinsuranceTax']])
Z([3,'editPriceClick'])
Z([a,[3,'option__box__iconbox '],[[2,'||'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'key']],[1,'trafficinsuranceTax']],[1,'option__box__iconbox__nomargin']]])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'canEidt']])
Z([[7],[3,'shangYeShow']])
Z([3,'handleShangYeClick'])
Z([3,'qaShangYeClick'])
Z([[2,'||'],[[6],[[7],[3,'costResult']],[3,'shangYeBaoXian']],[1,0]])
Z([3,'第三责任险、车辆损失险等'])
Z([3,'商业保险'])
Z([[2,'&&'],[[7],[3,'shangYeShow']],[[7],[3,'costResult']]])
Z([[7],[3,'shangYeList']])
Z([3,'index'])
Z([3,'handleShangYeItemClick'])
Z([3,'option__box__select'])
Z(z[45])
Z([3,'option__box__select1'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'key']],[1,'disanfangzerenxian']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'key']],[1,'chesunjueduimianpeilv']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'key']],[1,'cheshenhuahenxian']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'key']],[1,'sanzhexianjueduimianpeilv']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'key']],[1,'cheshangrenyuanzerenxiansiji']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'key']],[1,'cheshangrenyuanzerenxianchengke']])
Z([[6],[[7],[3,'item']],[3,'selectSubItemsKey']])
Z([3,'onEditCustom'])
Z([[7],[3,'customCostItems']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isDaiKuan']]],[[7],[3,'seriesPriceInfo']]],[[7],[3,'jrxsData']]],[[6],[[7],[3,'seriesPriceInfo']],[3,'seriesId']]],[[7],[3,'cityInfo']]])
Z([3,'goJRXS'])
Z([[6],[[7],[3,'cityInfo']],[3,'cityid']])
Z([[6],[[7],[3,'cityInfo']],[3,'cityname']])
Z([3,'relevant-series'])
Z([[7],[3,'jrxsData']])
Z([3,'xs_wxapp_9999999999_WXQCZJJSBSYTJGCJSQCCJJ_0000_Rc67TBBP'])
Z([[6],[[7],[3,'seriesPriceInfo']],[3,'seriesId']])
Z([[6],[[7],[3,'specInfo']],[3,'specid']])
Z([3,'calc-relevant'])
Z(z[6])
Z([[2,'||'],[[7],[3,'saleIM']],[[7],[3,'seriesPriceInfo']]])
Z([3,'imClick'])
Z([3,'toInquiry'])
Z([[7],[3,'saleIM']])
Z([[7],[3,'seriesPriceInfo']])
Z([[2,'&&'],[[6],[[7],[3,'specInfo']],[3,'canInquiry']],[[2,'||'],[[2,'>'],[[6],[[7],[3,'specInfo']],[3,'originprice']],[1,0]],[[2,'>'],[[6],[[7],[3,'specInfo']],[3,'price']],[1,0]]]])
Z([3,'savePopupRef'])
Z([3,'handleSheet'])
Z([3,'handleCloseSheet'])
Z([[7],[3,'sheetNameList']])
Z([[7],[3,'sheetShow']])
Z([[7],[3,'sheetTitle']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_7=true;
var x=['./view/calculator/components/channel-wrapper/channel-wrapper.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_7_1()
var eZC=_n('view')
_rz(z,eZC,'class',0,e,s,gg)
var b1C=_v()
_(eZC,b1C)
if(_oz(z,1,e,s,gg)){b1C.wxVkey=1
var x3C=_n('view')
_rz(z,x3C,'class',2,e,s,gg)
var o4C=_v()
_(x3C,o4C)
if(_oz(z,3,e,s,gg)){o4C.wxVkey=1
var c6C=_v()
_(o4C,c6C)
if(_oz(z,4,e,s,gg)){c6C.wxVkey=1
}
c6C.wxXCkey=1
}
var f5C=_v()
_(x3C,f5C)
if(_oz(z,5,e,s,gg)){f5C.wxVkey=1
}
o4C.wxXCkey=1
f5C.wxXCkey=1
_(b1C,x3C)
}
var o2C=_v()
_(eZC,o2C)
if(_oz(z,6,e,s,gg)){o2C.wxVkey=1
var h7C=_n('view')
_rz(z,h7C,'class',7,e,s,gg)
var o0C=_n('view')
_rz(z,o0C,'class',8,e,s,gg)
var lAD=_v()
_(o0C,lAD)
if(_oz(z,9,e,s,gg)){lAD.wxVkey=1
}
var aBD=_v()
_(o0C,aBD)
if(_oz(z,10,e,s,gg)){aBD.wxVkey=1
}
lAD.wxXCkey=1
aBD.wxXCkey=1
_(h7C,o0C)
var o8C=_v()
_(h7C,o8C)
if(_oz(z,11,e,s,gg)){o8C.wxVkey=1
var tCD=_v()
_(o8C,tCD)
if(_oz(z,12,e,s,gg)){tCD.wxVkey=1
}
tCD.wxXCkey=1
}
var c9C=_v()
_(h7C,c9C)
if(_oz(z,13,e,s,gg)){c9C.wxVkey=1
var eDD=_mz(z,'loan-config',['firstPay',14,'loadPay',1,'morePay',2],[],e,s,gg)
_(c9C,eDD)
}
o8C.wxXCkey=1
c9C.wxXCkey=1
c9C.wxXCkey=3
_(o2C,h7C)
}
var bED=_mz(z,'scroll-view',['bindscroll',17,'class',1,'scrollY',2],[],e,s,gg)
var oFD=_n('view')
_rz(z,oFD,'class',20,e,s,gg)
var xGD=_v()
_(oFD,xGD)
if(_oz(z,21,e,s,gg)){xGD.wxVkey=1
}
var oHD=_v()
_(oFD,oHD)
if(_oz(z,22,e,s,gg)){oHD.wxVkey=1
var fID=_mz(z,'loan-config',['firstPay',23,'loadPay',1,'morePay',2],[],e,s,gg)
_(oHD,fID)
}
var cJD=_n('view')
_rz(z,cJD,'class',26,e,s,gg)
var aPD=_mz(z,'counter-item',['bind:click',27,'price',1,'title',2],[],e,s,gg)
_(cJD,aPD)
var tQD=_n('slot')
_(cJD,tQD)
var eRD=_mz(z,'counter-item',['arrowLight',30,'bind:click',1,'bind:qaClick',2,'price',3,'text',4,'title',5],[],e,s,gg)
_(cJD,eRD)
var hKD=_v()
_(cJD,hKD)
if(_oz(z,36,e,s,gg)){hKD.wxVkey=1
var bSD=_v()
_(hKD,bSD)
var oTD=function(oVD,xUD,fWD,gg){
var hYD=_n('view')
_rz(z,hYD,'class',39,oVD,xUD,gg)
var oZD=_n('view')
_rz(z,oZD,'class',40,oVD,xUD,gg)
var c1D=_v()
_(oZD,c1D)
if(_oz(z,41,oVD,xUD,gg)){c1D.wxVkey=1
}
var o2D=_v()
_(oZD,o2D)
if(_oz(z,42,oVD,xUD,gg)){o2D.wxVkey=1
}
c1D.wxXCkey=1
o2D.wxXCkey=1
_(hYD,oZD)
var l3D=_mz(z,'view',['bindtap',43,'class',1,'data-item',2],[],oVD,xUD,gg)
var a4D=_v()
_(l3D,a4D)
if(_oz(z,46,oVD,xUD,gg)){a4D.wxVkey=1
}
a4D.wxXCkey=1
_(hYD,l3D)
_(fWD,hYD)
return fWD
}
bSD.wxXCkey=2
_2z(z,37,oTD,e,s,gg,bSD,'item','index','randomId')
}
var t5D=_mz(z,'counter-item',['arrowLight',47,'bind:click',1,'bind:qaClick',2,'price',3,'text',4,'title',5],[],e,s,gg)
_(cJD,t5D)
var oLD=_v()
_(cJD,oLD)
if(_oz(z,53,e,s,gg)){oLD.wxVkey=1
var e6D=_v()
_(oLD,e6D)
var b7D=function(x9D,o8D,o0D,gg){
var cBE=_mz(z,'view',['bindtap',56,'class',1,'data-item',2],[],x9D,o8D,gg)
var oDE=_n('view')
_rz(z,oDE,'class',59,x9D,o8D,gg)
var cEE=_v()
_(oDE,cEE)
if(_oz(z,60,x9D,o8D,gg)){cEE.wxVkey=1
}
var oFE=_v()
_(oDE,oFE)
if(_oz(z,61,x9D,o8D,gg)){oFE.wxVkey=1
}
var lGE=_v()
_(oDE,lGE)
if(_oz(z,62,x9D,o8D,gg)){lGE.wxVkey=1
}
var aHE=_v()
_(oDE,aHE)
if(_oz(z,63,x9D,o8D,gg)){aHE.wxVkey=1
}
var tIE=_v()
_(oDE,tIE)
if(_oz(z,64,x9D,o8D,gg)){tIE.wxVkey=1
}
var eJE=_v()
_(oDE,eJE)
if(_oz(z,65,x9D,o8D,gg)){eJE.wxVkey=1
}
cEE.wxXCkey=1
oFE.wxXCkey=1
lGE.wxXCkey=1
aHE.wxXCkey=1
tIE.wxXCkey=1
eJE.wxXCkey=1
_(cBE,oDE)
var hCE=_v()
_(cBE,hCE)
if(_oz(z,66,x9D,o8D,gg)){hCE.wxVkey=1
}
hCE.wxXCkey=1
_(o0D,cBE)
return o0D
}
e6D.wxXCkey=2
_2z(z,54,b7D,e,s,gg,e6D,'item','index','index')
}
var bKE=_mz(z,'add-cost-item',['bind:edit',67,'list',1],[],e,s,gg)
_(cJD,bKE)
var cMD=_v()
_(cJD,cMD)
if(_oz(z,69,e,s,gg)){cMD.wxVkey=1
var oLE=_mz(z,'relevant-series',['bind:jrxsCall',70,'cityid',1,'cityname',2,'id',3,'jrxsData',4,'linkid',5,'seriesIds',6,'specid',7,'themcla',8],[],e,s,gg)
_(cMD,oLE)
}
var oND=_v()
_(cJD,oND)
if(_oz(z,79,e,s,gg)){oND.wxVkey=1
var xME=_v()
_(oND,xME)
if(_oz(z,80,e,s,gg)){xME.wxVkey=1
var oNE=_mz(z,'month-chat-bottom',['bind:chat',81,'bind:inquiry',1,'saleIMInfo',2,'seriesPriceInfo',3],[],e,s,gg)
_(xME,oNE)
}
xME.wxXCkey=1
xME.wxXCkey=3
}
var lOD=_v()
_(cJD,lOD)
if(_oz(z,85,e,s,gg)){lOD.wxVkey=1
}
hKD.wxXCkey=1
oLD.wxXCkey=1
cMD.wxXCkey=1
cMD.wxXCkey=3
oND.wxXCkey=1
oND.wxXCkey=3
lOD.wxXCkey=1
_(oFD,cJD)
xGD.wxXCkey=1
oHD.wxXCkey=1
oHD.wxXCkey=3
_(bED,oFD)
_(eZC,bED)
b1C.wxXCkey=1
o2C.wxXCkey=1
o2C.wxXCkey=3
_(r,eZC)
var fOE=_n('popup-rule')
_rz(z,fOE,'id',86,e,s,gg)
_(r,fOE)
var cPE=_mz(z,'custom-sheet',['bind:click',87,'bind:close',1,'list',2,'show',3,'title',4],[],e,s,gg)
_(r,cPE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/calculator/components/channel-wrapper/channel-wrapper.wxml'] = [$gwx3_XC_7, './view/calculator/components/channel-wrapper/channel-wrapper.wxml'];else __wxAppCode__['view/calculator/components/channel-wrapper/channel-wrapper.wxml'] = $gwx3_XC_7( './view/calculator/components/channel-wrapper/channel-wrapper.wxml' );
	;__wxRoute = "view/calculator/components/channel-wrapper/channel-wrapper";__wxRouteBegin = true;__wxAppCurrentFile__="view/calculator/components/channel-wrapper/channel-wrapper.js";define("view/calculator/components/channel-wrapper/channel-wrapper.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../../@babel/runtime/helpers/asyncToGenerator"),s=(e=require("../../../../utils/debounce.js"))&&e.__esModule?e:{default:e},i=require("../../../../utils/getAccessIm.js");var n="xs_wxapp_9999999999_WXXCXGCJSQ_0000_uhsGMazk";Component({data:{priceShowTop:0,priceShow:!1,biYaoShow:!1,shangYeShow:!1,editValueFocus:!1,editValueCursor:0,isInput:!1,isIphoneX:getApp().globalData.isIphoneX,biYaoList:[{key:"purchaseTax",name:"购置税",isEditing:!1,canEidt:!0,value:0},{key:"licenseTax",name:"综合服务费",isEditing:!1,canEidt:!0,value:0},{key:"usageTax",name:"车船使用税",isEditing:!1,canEidt:!0,value:0},{key:"trafficinsuranceTax",name:"交通事故责任强制险",canEidt:!1,value:0},{key:"saleTax",name:"消费税",isEditing:!1,canEidt:!0,value:0}],shangYeList:[{key:"disanfangzerenxian",selectStatusKey:"isselectthird",selectSubItemsKey:"disanfangzerenxianList",sheetTitle:"选择赔付额度",selectStatus:!1,name:"第三者责任险",value:0},{key:"cheliangsunshixian",selectStatusKey:"isselecchexun",selectStatus:!1,name:"车辆损失险",value:0},{key:"fadongjijinshuisunhuaichuwaixian",selectStatusKey:"isselectfadongjijinshuisunhuaichuwaixian",selectPermissions:"cheliangsunshixian",selectStatus:!1,name:"发动机进水损坏除外险",value:0},{key:"chesunjueduimianpeilv",selectStatusKey:"isselectchesunjueduimianpeilv",selectPermissions:"cheliangsunshixian",selectSubItemsKey:"chesunjueduimianpeilvList",sheetTitle:"选择车损绝对免赔率险额度",selectStatus:!1,name:"车损绝对免赔率险",value:0},{key:"cheshenhuahenxian",selectStatusKey:"isselectcheshenhuahengxian",selectPermissions:"cheliangsunshixian",selectSubItemsKey:"cheshenhuahenxianList",sheetTitle:"选择赔付额度",selectStatus:!1,name:"车身划痕险",value:0},{key:"sanzhexianjueduimianpeilv",selectStatusKey:"isselectsanzhexianjueduimianpeilv",selectPermissions:"disanfangzerenxian",selectSubItemsKey:"sanzhexianjueduimianpeilvList",sheetTitle:"选择三者绝对免赔率额度",selectStatus:!1,name:"三者绝对免赔率险",value:0},{key:"sanzhefadingjiarifanbeixian",selectStatusKey:"isselectsanzhefadingjiarifanbeixia",selectPermissions:"disanfangzerenxian",selectStatus:!1,name:"三者法定节假日翻倍险",value:0},{key:"cheshangrenyuanzerenxiansiji",selectStatusKey:"isselectcheshangrenyuanzerenxiansiji",selectSubItemsKey:"cheshangrenyuanzerenxiansijiList",sheetTitle:"车上人员责任险-司机",selectStatus:!1,name:"车上人员责任险-司机",value:0},{key:"cheshangrenyuanzerenxianchengke",selectStatusKey:"isselectcheshangrenyuanzerenxianchengke",selectPermissions:"cheshangrenyuanzerenxiansiji",selectSubItemsKey:"cheshangrenyuanzerenxianchengkeList",sheetTitle:"车上人员责任险-乘客",selectStatus:!1,name:"车上人员责任险-乘客",value:0}],sheetList:[]},properties:{isDaiKuan:{type:Boolean,value:!1},loanConfig:Object,specInfo:Object,jrxsData:Object,jxsData:Object,seriesPriceInfo:Object,costResult:{type:Object,observer:function(e){var t=this.data.isDaiKuan;e&&t&&this.getSaleIm()}},baseCostData:Object,selectData:Object,busData:Object,busChannel:{type:Object,value:[]},customCostItems:{type:Object,value:[]},busChannelIndex:{type:Number,value:0},cityInfo:{type:Object,value:null},canInquiry:Boolean},observers:{costResult:function(e){var t=this.data,a=t.costResult,s=t.biYaoList,i=t.shangYeList,n=t.selectData,c=t.busData;if(e){var l=!1,u=!1;a&&a.randomId!==e.randomId&&(l=!0),s.map((function(t){e[t.key]!==t.value&&(l=!0)})),i.map((function(t){e[t.key]!==t.value&&(u=!0),n[t.selectStatusKey]!==t.selectStatus&&(u=!0)})),l&&this.setData({biYaoList:s.map((function(e){return e.randomId=Math.random(),e.value=a[e.key],e}))}),u&&this.setData({shangYeList:i.map((function(e){return e.value=a[e.key],e.selectStatus=n[e.selectStatusKey],e.selectSheetItems=[],e.selectSubItemsKey&&(e.selectSheetItems=c[e.selectSubItemsKey]),e}))})}}},lifetimes:{attached:function(){var e=this,t=getCurrentPages();this.$page=t[t.length-1],this.createSelectorQuery().select(".channel-scroll-content").boundingClientRect().select(".channel-list").boundingClientRect().exec((function(t){e.setData({priceShowTop:t[1].top-t[0].top})}))}},methods:{onScrollClick:function(e){e.detail.scrollTop>=this.data.priceShowTop?this.setData({priceShow:!0}):this.setData({priceShow:!1})},selectCarClick:function(){wx.navigateTo({url:"/publicPackage/pages/selectBrand/index?hackPage=spec&extentName=all"})},handleCarPriceClick:function(){var e=getCurrentPages(),t=e[e.length-1];this.$page.checkPageClickEvent()&&t.selectComponent("#saveSelectCar").showPriceList()},handleInstalmentClick:function(){this.$page.selectComponent("#instalmentPopRef").showPriceList(),getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_page_show",{linkid:"xs_wxapp_9999999999_GDZJXCXGCJSQBDYH_0000_NUnwTIUL",seriesid:this.$page.data.seriesid})},handleBiYaoClick:function(){this.$page.checkPageClickEvent()&&this.setData({biYaoShow:!this.data.biYaoShow})},handleShangYeClick:function(){this.$page.checkPageClickEvent()&&this.setData({shangYeShow:!this.data.shangYeShow})},qaBiYaoClick:function(){this.selectComponent("#savePopupRef").showContent({title:"必要花费说明",list:this.$page.data.mustpayexplain})},qaShangYeClick:function(){this.selectComponent("#savePopupRef").showContent({title:"商业保险说明",list:this.$page.data.commercialexplain})},switchBusChannelClick:function(e){var t=this,a=e.currentTarget.dataset.current;this.$page.data.baseBusinessChannelIndex!==parseInt(a)&&this.$page.setData({baseBusinessChannelIndex:parseInt(a)},(function(){t.$page.changeItemBySwitchClick()}))},editPriceClick:function(e){var t=e.currentTarget.dataset.item,a=this.data.biYaoList;return!!t.canEidt&&(!t.isEditing&&void this.setData({biYaoList:a.map((function(e){return e.isEditing=e.key===t.key,e}))}))},cinItemValueInput:function(){},cinItemValueBlur:function(e){var t=this.data.biYaoList;this.setData({biYaoList:t.map((function(e){return e.isEditing=!1,e}))});var a=e.currentTarget.dataset.item,s=e.detail.value,i=Math.random()/10;this.triggerEvent("change",{key:a.key,value:s||0===s?s:i})},handleShangYeItemClick:(0,s.default)((function(e){var t=e.currentTarget.dataset.item;t.selectStatus&&t.selectSubItemsKey?this.setData({sheetShow:!0,sheetTitle:t.sheetTitle,sheetList:t.selectSheetItems,sheetNameList:t.selectSheetItems.map((function(e){return e.name})),sheetKey:t.key}):this.selectBusOptionClick(e)}),300),handleCloseSheet:function(){this.setData({sheetShow:!1})},handleSheet:function(e){var t=e.detail.index,a=this.data,s=a.busData,i=a.sheetList,n=a.sheetKey;s[n]=Math.round(i[t].value),s["".concat(n,"Name")]=i[t].name,this.triggerEvent("check",s)},selectBusOptionClick:function(e){var t=e.currentTarget.dataset.item,a=this.data,s=a.selectData,i=a.shangYeList,n=JSON.parse(JSON.stringify(s));return t.selectStatus?(i.filter((function(e){return e.key===t.key||e.selectPermissions&&e.selectPermissions.indexOf(t.key)>=0})).map((function(e){n[e.selectStatusKey]=0})),this.triggerEvent("select",n),!1):t.selectPermissions?i.filter((function(e){return e.key===t.selectPermissions}))[0].selectStatus?(n[t.selectStatusKey]=1,this.triggerEvent("select",n),!1):void 0:(n[t.selectStatusKey]=1,this.triggerEvent("select",n),!1)},onEditCustom:function(e){this.triggerEvent("edit",e)},goJRXS:(0,s.default)((function(e){var t=e.detail,a=t.seriesid,s=t.specid,i=t.link;wx.navigateTo({url:i}),getApp().ah_stat().Event.stat("evt","click","auto_wxapp_counter_jrxs_click"),getApp().ah_stat().Event.stat("evt","click","auto_link_enter_click",{linkid:"xs_wxapp_9999999999_QCZJXCX（UC）CXTPJHYCCJJ_0000_BW6Xkd0B",seriesid:a,specid:s})}),300),gotoInquiry:(0,s.default)((function(){var e=this.data.specInfo,t=e.seriesid,a=e.specid;getApp().inquiry({seriesid:t,specid:a,linkid:n}),getApp().ah_stat().Event.stat("evt","click","auto_home_gouche_xunjia_click"),getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:n,seriesid:t,specid:a})}),300),getSaleIm:function(){var e=this;return a(t().mark((function a(){var s,n,c,l;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return s=e.data,n=s.cityInfo.cityid,c=s.specInfo,t.next=3,(0,i.getSaleIm)({specInfo:c,cityId:n,componentName:"calculator-bottom"});case 3:l=t.sent,e.setData({saleIM:l});case 5:case"end":return t.stop()}}),a)})))()},imClick:(0,s.default)((function(){var e=this.data.saleIM.h51v1Url;wx.navigateTo({url:"/package/pages/h5/index/index?needlogin=1&url=".concat(encodeURIComponent(e))}),getApp().ah_stat().Event.stat("evt","click","auto_mini_tools_calculator_im_click")})),toInquiry:(0,s.default)((function(e){var t=this.data.specInfo,a=t.seriesid,s=t.specid;getApp().inquiry({windowType:-1,seriesid:a,specid:s,linkid:"xs_wxapp_9999999999_CXCCJJ_0000_wDsFnzn7"})}))}});
},{isPage:false,isComponent:true,currentFile:'view/calculator/components/channel-wrapper/channel-wrapper.js'});require("view/calculator/components/channel-wrapper/channel-wrapper.js");$gwx3_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_8 || [];
function gz$gwx3_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'hideClick'])
Z([3,'center'])
Z([[7],[3,'show']])
Z([3,'9999'])
Z([[2,'!=='],[[7],[3,'codeTimeCount']],[1,60]])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_8=true;
var x=['./view/calculator/components/check-code/check-code.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_8_1()
var oRE=_mz(z,'pop-up',['bind:hide',0,'position',1,'show',1,'zIndex',2],[],e,s,gg)
var cSE=_v()
_(oRE,cSE)
if(_oz(z,4,e,s,gg)){cSE.wxVkey=1
}
cSE.wxXCkey=1
_(r,oRE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/calculator/components/check-code/check-code.wxml'] = [$gwx3_XC_8, './view/calculator/components/check-code/check-code.wxml'];else __wxAppCode__['view/calculator/components/check-code/check-code.wxml'] = $gwx3_XC_8( './view/calculator/components/check-code/check-code.wxml' );
	;__wxRoute = "view/calculator/components/check-code/check-code";__wxRouteBegin = true;__wxAppCurrentFile__="view/calculator/components/check-code/check-code.js";define("view/calculator/components/check-code/check-code.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/defineProperty"),t=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=u(require("../../../../utils/debounce")),i=u(require("../../../../utils/util")),s=require("../../../../utils/verify");function u(e){return e&&e.__esModule?e:{default:e}}var o,a="";Component({properties:{inputNum:{type:Number,value:6}},data:{show:!1,inputWidth:"58rpx",inputHeight:"74rpx",codeTimeCount:60,codeIsFocus:!1},lifetimes:{attached:(o=n(t().mark((function e(){return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:this.initCode();case 1:case"end":return e.stop()}}),e,this)}))),function(){return o.apply(this,arguments)})},pageLifetimes:{show:function(){this.initCode()}},methods:{hideClick:(0,r.default)((function(){this.setData({show:!1})}),300),showClick:(0,r.default)((function(e){var t=this;this.setData({submitPhone:e,codeTimeCount:60},(function(){t.getCodeClick("onLoad")}))}),300),initCode:function(){var e=this.data.inputNum,t=Array.from({length:e},(function(){return""}));this.setData({inputLength:t})},resetFocus:function(){this.setData({codeIsFocus:!0})},blurFocus:function(){this.setData({codeIsFocus:!1})},cinSubmitInfo:function(r){for(var i=this,u=r.currentTarget.dataset.value,o=r.detail.value,c=this.data,h=c.inputLength,f=c.submitPhone,l=o.trim(),d=l.split(""),p=0;p<6;p++)null!=d[p]?h[p]=d[p]:h[p]="";this.setData(e(e({},u,l),"inputLength",h),n(t().mark((function e(){return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(6!==l.length){e.next=17;break}if(a!==l){e.next=3;break}return e.abrupt("return");case 3:return a=l,e.prev=4,e.next=7,(0,s.smsValidateCodeV2)(f,l);case 7:if(e.sent){e.next=11;break}return wx.showToast({icon:"none",title:"验证码不正确"}),e.abrupt("return");case 11:i.setData({show:!1,submitCode:"",inputLength:Array(6).fill("")},(function(){i.triggerEvent("code")})),e.next=17;break;case 14:e.prev=14,e.t0=e.catch(4),console.error(e.t0);case 17:case"end":return e.stop()}}),e,null,[[4,14]])}))))},getCodeClick:(0,r.default)(function(){var e=n(t().mark((function e(n){var r,u,o,a;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=this.data,u=r.submitPhone,60===r.codeTimeCount){e.next=4;break}return console.log("已发送验证码，请稍等。。。"),e.abrupt("return");case 4:if(!(o=i.default.regExpPhone(u))){e.next=8;break}return wx.showToast({icon:"none",title:o}),e.abrupt("return");case 8:if("onLoad"!==n){e.next=28;break}return e.prev=9,e.next=12,new Promise((function(e){wx.getNetworkType({success:function(t){"none"===t.networkType&&e(!0),e(!1)},fail:function(){e(!1)}})}));case 12:if(!e.sent){e.next=16;break}return wx.showToast({icon:"none",title:"当前无法访问网络"}),e.abrupt("return");case 16:return e.next=18,(0,s.smsSendCodeV2)(this,{keyName:"codeTimeCount",mobile:u},!0);case 18:if(!((a=e.sent)&&11===a.returncode||a&&13===a.returncode)){e.next=21;break}return e.abrupt("return");case 21:return this.setData({show:!0,code_isFocus:!0}),e.abrupt("return");case 25:e.prev=25,e.t0=e.catch(9),console.error(e.t0);case 28:(0,s.smsSendCodeV2)(this,{keyName:"codeTimeCount",mobile:u},!0),this.setData({show:!0});case 30:case"end":return e.stop()}}),e,this,[[9,25]])})));return function(t){return e.apply(this,arguments)}}())}});
},{isPage:false,isComponent:true,currentFile:'view/calculator/components/check-code/check-code.js'});require("view/calculator/components/check-code/check-code.js");$gwx3_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_9 || [];
function gz$gwx3_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClick'])
Z([3,'counter'])
Z([3,'counter-item'])
Z([3,'counter-item-left'])
Z([[2,'!=='],[[7],[3,'title']],[1,'裸车价']])
Z([[7],[3,'text']])
Z([[2,'!=='],[[7],[3,'price']],[1,'-']])
Z([[2,'!'],[[7],[3,'arrowLight']]])
Z([[7],[3,'arrowLight']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_9=true;
var x=['./view/calculator/components/counter-item/counter-item.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_9_1()
var lUE=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var aVE=_n('view')
_rz(z,aVE,'class',2,e,s,gg)
var eXE=_n('view')
_rz(z,eXE,'class',3,e,s,gg)
var bYE=_v()
_(eXE,bYE)
if(_oz(z,4,e,s,gg)){bYE.wxVkey=1
}
var oZE=_v()
_(eXE,oZE)
if(_oz(z,5,e,s,gg)){oZE.wxVkey=1
}
bYE.wxXCkey=1
oZE.wxXCkey=1
_(aVE,eXE)
var tWE=_v()
_(aVE,tWE)
if(_oz(z,6,e,s,gg)){tWE.wxVkey=1
var x1E=_v()
_(tWE,x1E)
if(_oz(z,7,e,s,gg)){x1E.wxVkey=1
}
var o2E=_v()
_(tWE,o2E)
if(_oz(z,8,e,s,gg)){o2E.wxVkey=1
}
x1E.wxXCkey=1
o2E.wxXCkey=1
}
tWE.wxXCkey=1
_(lUE,aVE)
_(r,lUE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/calculator/components/counter-item/counter-item.wxml'] = [$gwx3_XC_9, './view/calculator/components/counter-item/counter-item.wxml'];else __wxAppCode__['view/calculator/components/counter-item/counter-item.wxml'] = $gwx3_XC_9( './view/calculator/components/counter-item/counter-item.wxml' );
	;__wxRoute = "view/calculator/components/counter-item/counter-item";__wxRouteBegin = true;__wxAppCurrentFile__="view/calculator/components/counter-item/counter-item.js";define("view/calculator/components/counter-item/counter-item.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({data:{},properties:{arrowLight:{type:Boolean,value:!1},title:{type:String,value:""},text:{type:String,value:""},price:{value:"",optionalTypes:[Number,String]}},methods:{onClick:function(){this.triggerEvent("click")},qaClick:function(){this.triggerEvent("qaClick")}}});
},{isPage:false,isComponent:true,currentFile:'view/calculator/components/counter-item/counter-item.js'});require("view/calculator/components/counter-item/counter-item.js");$gwx3_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_10 || [];
function gz$gwx3_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'exchange-box'])
Z([[7],[3,'diffShowStr']])
Z([[2,'&&'],[[7],[3,'specInfo']],[[7],[3,'formShow']]])
Z([3,'submit-box'])
Z([[7],[3,'submitPhone']])
Z([[7],[3,'showCode']])
Z([3,'selectDealer'])
Z([3,'submit__item'])
Z([[6],[[7],[3,'dealerIds']],[3,'length']])
Z([[2,'&&'],[[7],[3,'costResult']],[[6],[[7],[3,'costResult']],[3,'quanKuan']]])
Z([3,'privacyPolicy'])
Z([1,true])
Z([3,'7000'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_10=true;
var x=['./view/calculator/components/exchange/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_10_1()
var c4E=_n('view')
_rz(z,c4E,'class',0,e,s,gg)
var h5E=_v()
_(c4E,h5E)
if(_oz(z,1,e,s,gg)){h5E.wxVkey=1
}
var o6E=_v()
_(c4E,o6E)
if(_oz(z,2,e,s,gg)){o6E.wxVkey=1
var o8E=_n('view')
_rz(z,o8E,'class',3,e,s,gg)
var l9E=_v()
_(o8E,l9E)
if(_oz(z,4,e,s,gg)){l9E.wxVkey=1
}
var a0E=_v()
_(o8E,a0E)
if(_oz(z,5,e,s,gg)){a0E.wxVkey=1
}
var tAF=_mz(z,'view',['bindtap',6,'class',1],[],e,s,gg)
var eBF=_v()
_(tAF,eBF)
if(_oz(z,8,e,s,gg)){eBF.wxVkey=1
}
eBF.wxXCkey=1
_(o8E,tAF)
l9E.wxXCkey=1
a0E.wxXCkey=1
_(o6E,o8E)
}
var c7E=_v()
_(c4E,c7E)
if(_oz(z,9,e,s,gg)){c7E.wxVkey=1
}
h5E.wxXCkey=1
o6E.wxXCkey=1
c7E.wxXCkey=1
_(r,c4E)
var bCF=_mz(z,'privacy-policy',['id',10,'usedCar',1,'zIndex',2],[],e,s,gg)
_(r,bCF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/calculator/components/exchange/index.wxml'] = [$gwx3_XC_10, './view/calculator/components/exchange/index.wxml'];else __wxAppCode__['view/calculator/components/exchange/index.wxml'] = $gwx3_XC_10( './view/calculator/components/exchange/index.wxml' );
	;__wxRoute = "view/calculator/components/exchange/index";__wxRouteBegin = true;__wxAppCurrentFile__="view/calculator/components/exchange/index.js";define("view/calculator/components/exchange/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../../@babel/runtime/helpers/typeof"),n=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),i=f(require("../../../../utils/debounce")),s=f(require("../../../../requests/request")),c=f(require("../../../../service/location")),o=f(require("../../../../utils/cache/cacheutil")),u=f(require("../../../../service/user")),d=f(require("../../../../utils/util")),l=require("../../../../utils/verify"),p=require("../../../../service/getOrderCity");function f(e){return e&&e.__esModule?e:{default:e}}Component({properties:{newCarData:{type:Object,observer:"updateNewCar"},costResult:Object},data:{specId:0,specInfo:"",formShow:!1,cityInfo:"",submitPhone:"",diffStr:"",diffShowStr:"",dealerIds:[],statementChecked:!1,codeValue:"",codeTime:60,showCode:!1},lifetimes:{created:(e=r(n().mark((function e(){var t,a,r=this;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t=getCurrentPages(),this.$page=t[t.length-1],!(a=wx.getStorageSync("oldCarId"))){e.next=8;break}if(this.data.specId=a,!this.$page.checkPageClickEvent()){e.next=8;break}return e.next=8,this.getSpecInfo();case 8:return o.default.get("cachekey.InquPhone").then((function(e){r.setData({submitPhone:e})})).catch((function(){o.default.get("cachekey.userphone").then((function(e){r.setData({submitPhone:e})})).catch((function(){r.setData({showCode:!0})}))})),c.default.getArea().then((function(e){r.setData({cityInfo:JSON.parse(JSON.stringify(e))},(function(){console.log("aaaaaaaaaaaaaa"),r.hannelCityEscalation()}))})),e.next=12,this.getStatementChecked();case 12:case"end":return e.stop()}}),e,this)}))),function(){return e.apply(this,arguments)})},pageLifetimes:{show:function(){var e=this,t=getCurrentPages(),n=t[t.length-1],r=n.data,i=r.selSpec,s=r.selcity,c=r.selectDealerIds,o=this.data,u=o.cityInfo,d=(o.specInfo,setTimeout((function(){clearTimeout(d),n.checkPageClickEvent()||e.setData({diffStr:"",diffShowStr:"",specInfo:null})}),1e3));if(i&&(this.data.specId=i.specid,this.setData({diffStr:"",diffShowStr:""},(function(){wx.setStorageSync("oldCarId",i.specid),e.triggerEvent("result",e.data.diffStr||"--"),e.getSpecInfo()})),n.setData({selSpec:""})),s){if(parseInt(s.id)===parseInt(u.cityid))return;this.setData({cityInfo:{cityid:s.id,cityname:s.name}},(function(){e.getDealers(),n.setData({selcity:""})}))}c&&"object"===a(c)&&c.length>0&&(this.setData({dealerIds:c}),n.data.selectDealerIds=[])}},methods:{selOldCar:function(){this.$page.checkPageClickEvent()&&wx.navigateTo({url:"/view/select/brand"})},selSpec:function(){wx.navigateTo({url:"/publicPackage/pages/selectBrand/index?hackPage=spec&extentName=all"})},updateNewCar:function(){this.getDealers(),this.diffMoney()},selCity:(0,i.default)((function(){wx.navigateTo({url:"/view/city/index"})}),300),diffMoney:function(){var e=this.data,t=e.specInfo,a=e.costResult;if(0!==a.quanKuan&&0!==t.specprice){var n=a.quanKuan-t.specprice;this.setData({diffStr:n>=0?d.default.outputdollars(n):"--"})}},cinPhone:function(e){var t=this,a=e.detail.value;this.setData({showCode:!0,submitPhone:a},(function(){11===a.length&&t.hannelCityEscalation()}))},clearInput:function(){this.setData({submitPhone:""}),(0,l.clearCountDown)(this)},cinCode:function(e){this.setData({codeValue:e.detail.value})},toInquiry:(0,i.default)(r(n().mark((function e(){var a,r,i,s,c,p,f,h,y,g,m,v,I=this;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=this.data,r=a.newCarData,i=a.specInfo,s=a.submitPhone,c=a.dealerIds,p=a.cityInfo.cityid,f=a.diffStr,!(h=d.default.regExpPhone(s))){e.next=5;break}return wx.showToast({icon:"none",title:h}),e.abrupt("return");case 5:if(o.default.put(o.default.InquPhone,s,-1),y=d.default.encode64(s),g={keyext:getApp().inquiryKeyExt7(),keyExt4:getApp().inquiryKeyExt4(),cityid:p,userName:"客户",phoneNum:y,openid:getApp().globalData.openid,userid:u.default.getUser()?u.default.getUser().userid:0,linkid:"xs_wxapp_9999999999_QCZJXCX（UC）SYXXLCXWZXJ_0000_3vcrEdBs",appKey:getApp().globalData.inquiryAppKey,appKeyId:getApp().globalData.inquiryAppKeyId,type:1},(m=getApp().inquiryPhoneEncrypted(s))&&(g.mobilePhoneEncrypted=m),this.data.statementChecked){e.next=14;break}return this.selectComponent("#privacyPolicy").showPopup((function(){I.setData({statementChecked:!0}),I.toInquiry()})),e.abrupt("return");case 14:if(!this.data.showCode){e.next=27;break}return e.prev=15,e.next=18,(0,l.smsValidateCodeV2)(this.data.submitPhone,this.data.codeValue);case 18:if(e.sent){e.next=22;break}return wx.showToast({icon:"none",title:"验证码不正确"}),e.abrupt("return");case 22:e.next=27;break;case 24:e.prev=24,e.t0=e.catch(15),console.error(e.t0);case 27:return e.next=29,this._inquiry({data:t(t({},g),{},{seriesid:i.seriesid,specid:i.specid,keyTypeId:11,checkzh:1})});case 29:return v={data:t(t({},g),{},{seriesid:r.seriesid,specid:r.specid,keyTypeId:2,checkzh:0})},c.length&&(v.data.dealerId=c.join(",")),e.next=33,this._inquiry(v);case 33:this.setData({showCode:!1,diffShowStr:"--"===f?"":f,formShow:!1},(function(){(0,l.clearCountDown)(I),o.default.put(o.default.LatelyInquirySeriesId,r.seriesid,-1),I.triggerEvent("result",f)}));case 34:case"end":return e.stop()}}),e,this,[[15,24]])}))),300),_inquiry:function(e){return r(n().mark((function t(){return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,s.default.selinquiryBySpecId(e);case 3:t.next=7;break;case 5:t.prev=5,t.t0=t.catch(0);case 7:case"end":return t.stop()}}),t,null,[[0,5]])})))()},getSpecInfo:function(){var e=this;return r(n().mark((function t(){var a,r,i,c,o,u,l,p,f,h,y;return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a={data:{specId:e.data.specId}},t.prev=1,t.next=4,s.default.getSpecInfoquick(a);case 4:0==(r=t.sent).returncode&&(i=r.result,c=i.specid,o=i.specname,u=i.seriesid,l=i.seriesname,p=i.whiteimg,f=i.spceprice,y="","暂无报价"!==(h=f)&&(h=parseInt(1e4*parseFloat(h)),y=d.default.outputdollars(h)),e.setData({specInfo:{specid:c,specname:o,seriesid:u,seriesname:l,whiteimg:p,specprice:h,specpriceStr:y,dealerId:""},formShow:!0},(function(){e.diffMoney()}))),t.next=11;break;case 8:t.prev=8,t.t0=t.catch(1),console.error(t.t0);case 11:case"end":return t.stop()}}),t,null,[[1,8]])})))()},hannelCityEscalation:function(){var e=this;return r(n().mark((function t(){var a,r,i,s,c;return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.data,r=a.cityInfo.cityid,i=a.submitPhone,s=a.dealerIds,t.prev=1,t.next=4,(0,p.onGetOrderCity)({submitPhone:i,cityid:r});case 4:if(c=t.sent){t.next=7;break}return t.abrupt("return");case 7:e.setData({cityInfo:{cityid:c.cityid,cityname:c.cityname}},(function(){r==c.cityid&&0!=s.length||e.getDealers()})),t.next=12;break;case 10:t.prev=10,t.t0=t.catch(1);case 12:case"end":return t.stop()}}),t,null,[[1,10]])})))()},getDealers:function(){var e=this;return r(n().mark((function t(){var a,r,i,c,o,u,d,l;return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(e.data.dealerIds=[],e.setData({dealerIds:[]}),e.data.newCarData){t.next=5;break}return t.abrupt("return");case 5:return a=e.data,r=a.cityInfo.cityid,i=a.newCarData,c=i.specid,o=i.seriesid,u={data:{seriesIds:"".concat(o),specIds:"".concat(c),cityId:r,appKey:"leads",type:"ctrl",complement:1,sortType:0}},t.prev=7,t.next=10,s.default.getDealerListFromCluePlatform(u);case 10:if(1!==(d=t.sent).status||!d.data){t.next=17;break}l=((l=d.data.dealerList)||[]).filter((function(e,t){return t<3})).map((function(e){return e.id})),e.setData({dealerIds:l}),t.next=18;break;case 17:throw d;case 18:t.next=23;break;case 20:t.prev=20,t.t0=t.catch(7),e.setData({dealerIds:[]});case 23:case"end":return t.stop()}}),t,null,[[7,20]])})))()},selectDealer:(0,i.default)((function(){var e=this.data,t=e.cityInfo.cityid,a=e.newCarData,n=a.specid,r=a.seriesid,i=e.dealerIds;if(i.length){var s=d.default.setQueryParam({seriesid:r,specid:n,cityid:t,dealerIds:i.join(",")});wx.navigateTo({url:"/publicPackage/pages/selectDealer/index".concat(s)})}}),200),toXieyi:(0,i.default)((function(){wx.navigateTo({url:"/view/series/inquiry/protection-statement"})}),300),handlePriClick:function(){wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent("https://m.che168.com/html/declaration202210.html"))})},statementCheckTap:function(){this.setData({statementChecked:!this.data.statementChecked})},getStatementChecked:function(){var e=this;return r(n().mark((function t(){var a,r;return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,a=e.data.specInfo,t.next=4,(0,l.getPrivacyConfig)(a.seriesid||0);case 4:r=t.sent,e.setData({statementChecked:r}),t.next=11;break;case 8:t.prev=8,t.t0=t.catch(0),console.error(t.t0);case 11:case"end":return t.stop()}}),t,null,[[0,8]])})))()},getCodeTap:function(){var e=d.default.regExpPhone(this.data.submitPhone);e?wx.showToast({icon:"none",title:e}):(0,l.smsSendCodeV2)(this,{keyName:"codeTime",mobile:this.data.submitPhone})}}});
},{isPage:false,isComponent:true,currentFile:'view/calculator/components/exchange/index.js'});require("view/calculator/components/exchange/index.js");$gwx3_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_11 || [];
function gz$gwx3_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'seriesPriceInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_11=true;
var x=['./view/calculator/components/getprice/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_11_1()
var xEF=_v()
_(r,xEF)
if(_oz(z,0,e,s,gg)){xEF.wxVkey=1
}
xEF.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/calculator/components/getprice/index.wxml'] = [$gwx3_XC_11, './view/calculator/components/getprice/index.wxml'];else __wxAppCode__['view/calculator/components/getprice/index.wxml'] = $gwx3_XC_11( './view/calculator/components/getprice/index.wxml' );
	;__wxRoute = "view/calculator/components/getprice/index";__wxRouteBegin = true;__wxAppCurrentFile__="view/calculator/components/getprice/index.js";define("view/calculator/components/getprice/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e="xs_wxapp_9999999999_CXCCJJ_0000_wDsFnzn7";Component({properties:{seriesPriceInfo:Object,eventid:String,remark:String},data:{isIphoneX:getApp().globalData.isIphoneX},lifetimes:{attached:function(){var t=this.data.seriesPriceInfo,i=t.seriesId,s=t.specId;getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:e,seriesid:i,specid:s})},detached:function(){}},methods:{toMinimumprice:function(t){var i=t.currentTarget.dataset,s=i.eventid,n=i.remark,a=i.seriesinfo;try{s=s||"",n=n||"",getApp().ah_stat().Event.stat("evt","click",s,n)}catch(e){console.warn(e)}var c=a.seriesId,r=a.specId||"";wx.navigateTo({url:"/package2/pages/minimumPrice/index?seriesid=".concat(c,"&specid=").concat(r,"&linkid=").concat(e)}),getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:e,seriesid:c,specid:r})}}});
},{isPage:false,isComponent:true,currentFile:'view/calculator/components/getprice/index.js'});require("view/calculator/components/getprice/index.js");$gwx3_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_12 || [];
function gz$gwx3_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_12=true;
var x=['./view/calculator/components/header/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_12_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/calculator/components/header/index.wxml'] = [$gwx3_XC_12, './view/calculator/components/header/index.wxml'];else __wxAppCode__['view/calculator/components/header/index.wxml'] = $gwx3_XC_12( './view/calculator/components/header/index.wxml' );
	;__wxRoute = "view/calculator/components/header/index";__wxRouteBegin = true;__wxAppCurrentFile__="view/calculator/components/header/index.js";define("view/calculator/components/header/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{exchangeDiff:String},data:{},methods:{}});
},{isPage:false,isComponent:true,currentFile:'view/calculator/components/header/index.js'});require("view/calculator/components/header/index.js");$gwx3_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_13 || [];
function gz$gwx3_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_13=true;
var x=['./view/calculator/components/loan-config/loan-config.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_13_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/calculator/components/loan-config/loan-config.wxml'] = [$gwx3_XC_13, './view/calculator/components/loan-config/loan-config.wxml'];else __wxAppCode__['view/calculator/components/loan-config/loan-config.wxml'] = $gwx3_XC_13( './view/calculator/components/loan-config/loan-config.wxml' );
	;__wxRoute = "view/calculator/components/loan-config/loan-config";__wxRouteBegin = true;__wxAppCurrentFile__="view/calculator/components/loan-config/loan-config.js";define("view/calculator/components/loan-config/loan-config.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({data:{},properties:{firstPay:String,loadPay:String,morePay:String},methods:{}});
},{isPage:false,isComponent:true,currentFile:'view/calculator/components/loan-config/loan-config.js'});require("view/calculator/components/loan-config/loan-config.js");$gwx3_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_14 || [];
function gz$gwx3_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,'interestFocus'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_14=true;
var x=['./view/calculator/components/loan-options/loan-options.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_14_1()
var hIF=_v()
_(r,hIF)
if(_oz(z,0,e,s,gg)){hIF.wxVkey=1
}
hIF.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/calculator/components/loan-options/loan-options.wxml'] = [$gwx3_XC_14, './view/calculator/components/loan-options/loan-options.wxml'];else __wxAppCode__['view/calculator/components/loan-options/loan-options.wxml'] = $gwx3_XC_14( './view/calculator/components/loan-options/loan-options.wxml' );
	;__wxRoute = "view/calculator/components/loan-options/loan-options";__wxRouteBegin = true;__wxAppCurrentFile__="view/calculator/components/loan-options/loan-options.js";define("view/calculator/components/loan-options/loan-options.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2");Component({data:{scaleList:["30","40","50","60"],actionSheetList:["0%","10%","20%","30%","40%","50%","60%","70%","80%","90%","100%"],repaymentperiodListNow:[12,24,36,48,60],scaleChannelIndex:0,monthChannelIndex:2,interestNumber:"",lastInterestNumber:"",interestFocus:!1,currentScale:"30",currentMonth:0,firstShow:1,interestNumberSelected:!1},properties:{loanData:{type:Object},costResult:Object,repaymentperiodList:{type:Object,observer:"onRepaymentperiodList"},paymentList:Object},lifetimes:{attached:function(){console.log(this.data.loanData,"---this.data.loanData"),this.data.loanData&&this.setData(e({},this.data.loanData));var t=getCurrentPages();this.$page=t[t.length-1]}},methods:{onRepaymentperiodList:function(e){var t=this.data,a=t.monthChannelIndex,n=t.firstShow;e&&1===n&&(this.setData({interestNumber:100*e[a].value,firstShow:this.data.firstShow+1}),console.log(this.data.interestNumber,"----贷款利率初始值"))},switchScalesChannelClick:function(e){var t=this,a=e.currentTarget.dataset,n=a.current,r=a.scale,s=this.data,i=s.scaleChannelIndex,l=s.monthChannelIndex,c=s.interestNumber;i!==parseInt(n)&&this.setData({scaleChannelIndex:n,currentScale:r},(function(){t.triggerEvent("change",{key:"paymentValue",value:t.data.currentScale.replace("%","")/100,idx:n,interestNumberSelected:t.data.interestNumberSelected,data:{scaleChannelIndex:n,monthChannelIndex:l,interestNumber:c,currentScale:r,interestNumberSelected:t.data.interestNumberSelected}})}))},switchMonthChannelClick:function(e){var t=this,a=e.currentTarget.dataset,n=a.current,r=a.month,s=this.data,i=s.monthChannelIndex,l=s.scaleChannelIndex,c=s.interestNumber,d=s.currentScale;i!==parseInt(n)&&this.setData({monthChannelIndex:n},(function(){t.triggerEvent("change",{key:"repaymentperiodValue",value:parseInt(r),idx:n,interestNumberSelected:t.data.interestNumberSelected,data:{scaleChannelIndex:l,monthChannelIndex:n,interestNumber:c,currentScale:d,interestNumberSelected:t.data.interestNumberSelected}})}))},handleTapInput:function(){this.setData({interestFocus:!1})},onInputInterest:function(e){var t=this,a=e.detail.value,n=this.data,r=n.monthChannelIndex,s=n.scaleChannelIndex,i=n.currentScale;this.setData({interestNumber:a.trim(),lastInputValue:this.data.interestNumber,interestNumberSelected:!0},(function(){var e=new RegExp(/^\d*\.{0,1}\d{0,4}$/);if(new RegExp(/^(0[0-9]{1,})$/).test(a))t.setData({interestNumber:"00"==a?"":a.substr(1)});else{if(a>10||!e.test(a))return t.setData({interestNumber:t.data.lastInputValue}),void wx.showToast({icon:"none",title:"输入不正确"});var n=100*t.data.repaymentperiodList[r].value;t.triggerEvent("change",{key:"repaymentperiodRate",value:t.data.interestNumber||n,interestNumberSelected:t.data.interestNumberSelected,data:{scaleChannelIndex:s,monthChannelIndex:r,interestNumber:t.data.interestNumber,currentScale:i,interestNumberSelected:t.data.interestNumberSelected}})}}))},handleMore:function(){this.$page.setData({sheetShow:!0})},handleCloseSheet:function(){this.$page.setData({sheetShow:!1})},handleSheet:function(e){var t=this,a=e.detail.index,n=this.data,r=n.monthChannelIndex,s=n.interestNumber,i=this.data.actionSheetList[a],l=this.data.scaleList.indexOf(i.replace("%",""));this.setData({currentScale:i.replace("%",""),scaleChannelIndex:l},(function(){t.triggerEvent("change",{key:"paymentValue",value:t.data.currentScale.replace("%","")/100,interestNumberSelected:t.data.interestNumberSelected,data:{scaleChannelIndex:l,monthChannelIndex:r,interestNumber:s,currentScale:t.data.currentScale,interestNumberSelected:t.data.interestNumberSelected}})}))},onFocusInterest:function(){this.setData({interestNumber:"",lastInterestNumber:this.data.interestNumber})},onBlurInterest:function(){var e=this.data,t=e.interestNumber,a=e.lastInterestNumber;this.setData({interestNumber:t||a})}}});
},{isPage:false,isComponent:true,currentFile:'view/calculator/components/loan-options/loan-options.js'});require("view/calculator/components/loan-options/loan-options.js");$gwx3_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_15 || [];
function gz$gwx3_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closePopupInstalment'])
Z([[7],[3,'show']])
Z([3,'inquiry__options'])
Z([[6],[[7],[3,'submitName']],[3,'length']])
Z([[6],[[7],[3,'submitPhone']],[3,'length']])
Z([[2,'!'],[[7],[3,'isShowPhone']]])
Z([[7],[3,'isCodeBoxShow']])
Z([3,'selectDealer'])
Z([3,'inquiry__tipbox'])
Z([[6],[[7],[3,'dealerIds']],[3,'length']])
Z([3,'privacyPolicy'])
Z([3,'7000'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_15=true;
var x=['./view/calculator/components/popup-instalment/popup-instalment.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_15_1()
var cKF=_mz(z,'pop-up',['bind:close',0,'show',1],[],e,s,gg)
var oLF=_n('view')
_rz(z,oLF,'class',2,e,s,gg)
var lMF=_v()
_(oLF,lMF)
if(_oz(z,3,e,s,gg)){lMF.wxVkey=1
}
var aNF=_v()
_(oLF,aNF)
if(_oz(z,4,e,s,gg)){aNF.wxVkey=1
var ePF=_n('safe-icon')
_rz(z,ePF,'isEncryp',5,e,s,gg)
_(aNF,ePF)
}
var tOF=_v()
_(oLF,tOF)
if(_oz(z,6,e,s,gg)){tOF.wxVkey=1
}
var bQF=_mz(z,'view',['bindtap',7,'class',1],[],e,s,gg)
var oRF=_v()
_(bQF,oRF)
if(_oz(z,9,e,s,gg)){oRF.wxVkey=1
}
oRF.wxXCkey=1
_(oLF,bQF)
lMF.wxXCkey=1
aNF.wxXCkey=1
aNF.wxXCkey=3
tOF.wxXCkey=1
_(cKF,oLF)
_(r,cKF)
var xSF=_mz(z,'privacy-policy',['id',10,'zIndex',1],[],e,s,gg)
_(r,xSF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/calculator/components/popup-instalment/popup-instalment.wxml'] = [$gwx3_XC_15, './view/calculator/components/popup-instalment/popup-instalment.wxml'];else __wxAppCode__['view/calculator/components/popup-instalment/popup-instalment.wxml'] = $gwx3_XC_15( './view/calculator/components/popup-instalment/popup-instalment.wxml' );
	;__wxRoute = "view/calculator/components/popup-instalment/popup-instalment";__wxRouteBegin = true;__wxAppCurrentFile__="view/calculator/components/popup-instalment/popup-instalment.js";define("view/calculator/components/popup-instalment/popup-instalment.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/defineProperty");require("../../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../../@babel/runtime/helpers/typeof"),a=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),i=l(require("../../../../utils/debounce.js")),n=l(require("../../../../utils/cache/cacheutil.js")),s=l(require("../../../../service/location.js")),c=l(require("../../../../utils/util.js")),u=l(require("../../../../requests/request")),o=l(require("../../../../service/user.js")),d=require("../../../../utils/verify.js"),h=require("../../../../service/getOrderCity");function l(e){return e&&e.__esModule?e:{default:e}}function p(e){wx.showToast({icon:"none",title:e})}function f(e){for(var t="",a=e.split(""),r=e.length,i=0;i<r;i++){var n=a[i];i>2&&i<7&&(n="*"),t+=n}return t}Component({data:{show:!1,cityInfo:{cityId:110100,cityName:"北京"},submitName:"",submitPhone:"",hiddenPhone:"",submitCode:"",codeTimeCount:60,isCodeBoxShow:!1,isReadPolicyChecked:!1,isShowPhone:!1,linkid:"xs_wxapp_9999999999_GDZJXCXGCJSQBDYH_0000_NUnwTIUL",checkIcsEnd:!1,dealerIds:[]},properties:{loanConfig:Object,specid:{type:Number,value:0},cityId:{type:Number,value:0},cityName:String,seriesid:{type:Number,value:0}},lifetimes:{attached:function(){var e=this;return r(a().mark((function t(){return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.getDefaultBaseData();case 2:return t.next=4,e.getSwitchDefaultStatus();case 4:case"end":return t.stop()}}),t)})))()}},pageLifetimes:{show:function(){var e=this;if(this.data.show){var a=getCurrentPages(),r=a[a.length-1],i=r.data,n=i.selcity,s=i.selectDealerIds,c=i.cityInfo;n&&this.data.show&&(this.setData({cityInfo:{cityId:n.id,cityName:n.name},cityId:n.id,cityName:n.name},(function(){parseInt(n.id)!=parseInt(c.cityid)&&e.getDealers(),e.triggerEvent("updateCity")})),r.data.selcity=""),s&&"object"===t(s)&&s.length>0&&(this.setData({dealerIds:s}),r.data.selectDealerIds=[])}}},methods:{getDefaultBaseData:function(){var e=this;return r(a().mark((function t(){var r,i,c,u,o,d,h;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r=e.data,i=r.submitName,c=r.submitPhone,!i||!c){t.next=3;break}return t.abrupt("return");case 3:return t.prev=3,t.next=6,n.default.get("cache.historyinputname");case 6:return u=t.sent,t.next=9,n.default.get("cache.historyinputphone");case 9:o=t.sent,t.next=25;break;case 12:if(t.prev=12,t.t0=t.catch(3),o){t.next=25;break}return t.prev=15,t.next=18,n.default.get("cachekey.userinfo");case 18:d=t.sent,o=d.mobilePhone,t.next=25;break;case 22:t.prev=22,t.t1=t.catch(15),console.error(t.t1);case 25:return o?e.setData({submitPhone:o,hiddenPhone:f(o)}):e.setData({isShowPhone:!0}),u&&e.setData({submitName:u}),t.next=29,s.default.getArea();case 29:return h=t.sent,e.setData({cityInfo:{cityId:h.cityid,cityName:h.cityname}}),t.next=33,e.getOrderCityFn();case 33:case"end":return t.stop()}}),t,null,[[3,12],[15,22]])})))()},getOrderCityFn:function(){var e=this;return r(a().mark((function t(){var r,i,n,s,c;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.data,i=r.submitPhone,n=r.cityInfo.cityId,s=r.dealerIds,t.next=3,(0,h.onGetOrderCity)({submitPhone:i,cityid:n});case 3:if(c=t.sent){t.next=6;break}return t.abrupt("return");case 6:e.setData({cityInfo:{cityId:c.cityid,cityName:c.cityname},cityId:c.cityid,cityName:c.cityname},(function(){n==c.cityid&&0!=s.length||e.getDealers()}));case 7:case"end":return t.stop()}}),t)})))()},submitClick:(0,i.default)(r(a().mark((function e(){var t,r,i,s,u,h,l,f,m,y,b,v,g,x,k=this;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(this.manualHideKeyboard(),t=this.data,r=t.isCodeBoxShow,i=t.isReadPolicyChecked,s=t.linkid,u=t.submitName,h=t.submitPhone,l=t.submitCode,f=t.seriesid,m=t.specid,y=t.cityId,b=t.dealerIds,getApp().AH_STAT.Event.stat("evt","click","auto_link_send_click",{seriesid:f,specid:m,linkid:s}),v=c.default.regExpName(u),g=c.default.regExpPhone(h),!v&&!g){e.next=8;break}return p(v||g),e.abrupt("return");case 8:if(i){e.next=12;break}this.setData({show:!1});try{this.selectComponent("#privacyPolicy").showPopup((function(){k.setData({isReadPolicyChecked:!0,show:!0}),k.submitClick()}),(function(){k.setData({show:!0})}))}catch(e){this.setData({show:!0}),p("请勾选《汽车之家隐私政策-询价功能》")}return e.abrupt("return");case 12:if(!r){e.next=25;break}return e.prev=13,e.next=16,(0,d.smsValidateCodeV2)(h,l);case 16:if(e.sent){e.next=20;break}return p("验证码不正确"),e.abrupt("return");case 20:e.next=25;break;case 22:e.prev=22,e.t0=e.catch(13),console.error(e.t0);case 25:return n.default.put("cache.historyinputname",u,-1),n.default.put("cache.historyinputphone",h,-1),e.prev=27,e.next=30,o.default.getUser();case 30:e.sent,e.next=36;break;case 33:e.prev=33,e.t1=e.catch(27),console.error(e.t1);case 36:x={seriesid:f,specid:m,cityid:y,linkid:s,keyext:getApp().inquiryKeyExt7(),keyExt4:getApp().inquiryKeyExt4(),userName:u,phoneNum:c.default.encode64(h),appKey:getApp().globalData.inquiryAppKey,appKeyId:getApp().globalData.inquiryAppKeyId,openid:getApp().globalData.openid,userid:o.default.getUser()?o.default.getUser().userid:0,type:getApp().globalData.isQB?0:1,checkzh:0,keyExt1:3846599,keyReleaseId:3846599,keyTypeId:5,dealerId:b.join(",")},this.submitFunc(x,h);case 38:case"end":return e.stop()}}),e,this,[[13,22],[27,33]])}))),300),submitFunc:function(e){var t=this;return r(a().mark((function r(){var i;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return a.prev=0,a.next=3,u.default.selinquiryBySpecId({data:e});case 3:if(0!==(i=a.sent).returncode){a.next=7;break}return wx.showToast({icon:"success",title:"提交成功",duration:1e3}),a.abrupt("return");case 7:throw i;case 10:a.prev=10,a.t0=a.catch(0),console.error("线索上报",a.t0);case 13:return a.prev=13,(0,d.clearCountDown)(t),t.hidePriceList(),a.finish(13);case 17:case"end":return a.stop()}}),r,null,[[0,10,13,17]])})))()},getDealers:function(){var e=this;return r(a().mark((function t(){var r,i,n,s,c,o,d,h;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.data.dealerIds=[],e.setData({dealerIds:[]}),r=e.data,i=r.seriesid,n=r.specid,s=r.cityId,t.prev=3,c={seriesIds:i,specIds:n,cityId:s,appKey:"leads",type:"ctrl",complement:1,sortType:0},t.next=7,u.default.getDealerListFromCluePlatform({data:c});case 7:if(1!==(o=t.sent).status||!o.data){t.next=16;break}if(0!==(d=(d=o.data.dealerList)||[]).length){t.next=13;break}throw o;case 13:return h=d.filter((function(e,t){return t<3})).map((function(e){return e.id})),e.setData({dealerIds:h}),t.abrupt("return");case 16:throw o;case 19:t.prev=19,t.t0=t.catch(3),e.setData({dealerIds:[]}),console.log("获取经销商信息",t.t0);case 23:case"end":return t.stop()}}),t,null,[[3,19]])})))()},selectDealer:(0,i.default)((function(){var e=this.data,t=e.seriesid,a=e.specid,r=e.cityId,i=e.dealerIds;if(console.log("this.data",this.data),i.length){var n=c.default.setQueryParam({seriesid:t,specid:a,cityid:r,dealerIds:i.join(",")});wx.navigateTo({url:"/publicPackage/pages/selectDealer/index".concat(n)})}}),200),showPriceList:function(){this.data.submitPhone&&!c.default.regExpPhone(this.data.submitPhone)&&this.isNeedCheckPhone(),this.getDealers(),this.setData({submitCode:"",show:!0})},hidePriceList:function(){this.setData({show:!1,submitCode:"",checkIcsEnd:!1})},closePopupInstalment:function(){this.setData({submitCode:""})},selectCity:(0,i.default)((function(){wx.navigateTo({url:"/view/city/index"})})),yinsiTap:(0,i.default)((function(){wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent("https://zt.autohome.com.cn/ics/static/license/clue-protect.html?cache_ttl=600"))})})),shengmingTap:(0,i.default)((function(){wx.navigateTo({url:"/view/series/inquiry/protection-statement"})})),checkSwitchTap:(0,i.default)((function(){this.setData({isReadPolicyChecked:!this.data.isReadPolicyChecked})})),focusClick:function(e){"submitPhone"!==e.currentTarget.dataset.value||this.data.isShowPhone||this.setData({isShowPhone:!0})},blurClick:function(e){var t=e.currentTarget.dataset.value,a=e.detail.value;"submitPhone"===t&&11===a.length&&this.data.isShowPhone&&this.setData({isShowPhone:!1})},manualHideKeyboard:function(){this.setData({focusStatusBottom:0},(function(){wx.hideKeyboard()}))},cinSubmitInfo:function(t){var a=this,r=t.currentTarget.dataset.value,i=t.detail.value,n=i.includes("*")?this.data.submitPhone.toString().substring(0,i.length):i.trim();this.setData(e({},r,n)),"submitPhone"===r&&((0,d.clearCountDown)(this),this.setData({checkIcsEnd:!1,hiddenPhone:f(i.trim())},(function(){11===n.length&&(a.isNeedCheckPhone(),a.getOrderCityFn())})))},clearSubmitInfo:function(t){var a=t.currentTarget.dataset.value;this.setData(e({},a,"")),"submitPhone"===a&&((0,d.clearCountDown)(this),this.setData({checkIcsEnd:!1,hiddenPhone:"",isShowPhone:!0}))},getCodeClick:(0,i.default)((function(){var e=this.data.submitPhone,t=c.default.regExpPhone(e);t?p(t):(0,d.smsSendCodeV2)(this,{keyName:"codeTimeCount",mobile:e},!0)})),getSwitchDefaultStatus:function(){var e=this;return r(a().mark((function t(){var r;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.data.isReadPolicyChecked){t.next=3;break}return console.log("默认已勾选了, 减少请求次数"),t.abrupt("return");case 3:return t.prev=3,t.next=6,(0,d.getPrivacyConfig)(e.data.seriesid||0);case 6:r=t.sent,e.setData({isReadPolicyChecked:r}),t.next=13;break;case 10:t.prev=10,t.t0=t.catch(3),console.error(t.t0);case 13:case"end":return t.stop()}}),t,null,[[3,10]])})))()},isNeedCheckPhone:function(){var e=this;return r(a().mark((function t(){var r,i,n,s,c,u,h,l,p;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.data,i=r.cityId,n=r.cityInfo,s=r.submitName,c=r.submitPhone,u=r.seriesid,h=r.specid,t.prev=1,t.next=4,o.default.getUser();case 4:l=t.sent,t.next=9;break;case 7:t.prev=7,t.t0=t.catch(1);case 9:return t.prev=9,t.next=12,(0,d.smsIcsCode)({source:"smallapp",memberId:l?l.userid:0,seriesList:"".concat(u),specList:"".concat(h),userName:s,phone:c,cid:i||n.cityId});case 12:p=t.sent,e.setData({isCodeBoxShow:p,checkIcsEnd:!0}),t.next=20;break;case 16:t.prev=16,t.t1=t.catch(9),console.error("校验",t.t1),e.setData({isCodeBoxShow:!0,checkIcsEnd:!0});case 20:case"end":return t.stop()}}),t,null,[[1,7],[9,16]])})))()}}});
},{isPage:false,isComponent:true,currentFile:'view/calculator/components/popup-instalment/popup-instalment.js'});require("view/calculator/components/popup-instalment/popup-instalment.js");$gwx3_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_16 || [];
function gz$gwx3_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_16=true;
var x=['./view/calculator/components/popup-rule/popup-rule.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_16_1()
var fUF=_n('pop-up')
_rz(z,fUF,'show',0,e,s,gg)
_(r,fUF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/calculator/components/popup-rule/popup-rule.wxml'] = [$gwx3_XC_16, './view/calculator/components/popup-rule/popup-rule.wxml'];else __wxAppCode__['view/calculator/components/popup-rule/popup-rule.wxml'] = $gwx3_XC_16( './view/calculator/components/popup-rule/popup-rule.wxml' );
	;__wxRoute = "view/calculator/components/popup-rule/popup-rule";__wxRouteBegin = true;__wxAppCurrentFile__="view/calculator/components/popup-rule/popup-rule.js";define("view/calculator/components/popup-rule/popup-rule.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/objectSpread2");Component({data:{title:"",list:[]},methods:{showContent:function(e){this.setData(t(t({},e),{},{show:!0}))},closeTapClick:function(){this.setData({show:!1})}}});
},{isPage:false,isComponent:true,currentFile:'view/calculator/components/popup-rule/popup-rule.js'});require("view/calculator/components/popup-rule/popup-rule.js");$gwx3_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_17 || [];
function gz$gwx3_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'popup-box'])
Z([[6],[[7],[3,'dealerList']],[3,'length']])
Z([[7],[3,'dealerList']])
Z([3,'index'])
Z([3,'checkPrice'])
Z([3,'popup__content__card'])
Z([[6],[[7],[3,'item']],[3,'dealerprice']])
Z([[6],[[7],[3,'item']],[3,'downpriceinfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_17=true;
var x=['./view/calculator/components/select-car-price/select-car-price.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_17_1()
var hWF=_n('pop-up')
_rz(z,hWF,'show',0,e,s,gg)
var oXF=_n('view')
_rz(z,oXF,'class',1,e,s,gg)
var cYF=_v()
_(oXF,cYF)
if(_oz(z,2,e,s,gg)){cYF.wxVkey=1
}
var oZF=_v()
_(oXF,oZF)
var l1F=function(t3F,a2F,e4F,gg){
var o6F=_mz(z,'view',['bindtap',5,'class',1,'data-price',2],[],t3F,a2F,gg)
var x7F=_v()
_(o6F,x7F)
if(_oz(z,8,t3F,a2F,gg)){x7F.wxVkey=1
}
x7F.wxXCkey=1
_(e4F,o6F)
return e4F
}
oZF.wxXCkey=2
_2z(z,3,l1F,e,s,gg,oZF,'item','index','index')
cYF.wxXCkey=1
_(hWF,oXF)
_(r,hWF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/calculator/components/select-car-price/select-car-price.wxml'] = [$gwx3_XC_17, './view/calculator/components/select-car-price/select-car-price.wxml'];else __wxAppCode__['view/calculator/components/select-car-price/select-car-price.wxml'] = $gwx3_XC_17( './view/calculator/components/select-car-price/select-car-price.wxml' );
	;__wxRoute = "view/calculator/components/select-car-price/select-car-price";__wxRouteBegin = true;__wxAppCurrentFile__="view/calculator/components/select-car-price/select-car-price.js";define("view/calculator/components/select-car-price/select-car-price.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({data:{show:!1,itemValue:"",itemValueNumber:0},properties:{specInfo:Object,dealerList:{type:Object,value:[]}},methods:{showPriceList:function(){this.setData({show:!0})},hidePriceList:function(){this.setData({show:!1})},cinItemValue:function(e){var t=e.detail.value;this.setData({itemValue:t,itemValueNumber:1*t})},confirmPriceClick:function(){this.triggerEvent("select",this.data.itemValueNumber),this.hidePriceList()},checkPrice:function(e){var t=e.currentTarget.dataset.price;this.triggerEvent("select",t),this.hidePriceList()}}});
},{isPage:false,isComponent:true,currentFile:'view/calculator/components/select-car-price/select-car-price.js'});require("view/calculator/components/select-car-price/select-car-price.js");$gwx3_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_18 || [];
function gz$gwx3_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'count-page'])
Z([1,true])
Z([3,'#0F1B31'])
Z([3,'#ffffff'])
Z(z[1])
Z([3,'white'])
Z([3,'购车计算器'])
Z([[7],[3,'currentTab']])
Z([3,'switchClick'])
Z([1,false])
Z([3,'#FFFFFF'])
Z([3,'transparent'])
Z(z[10])
Z([[7],[3,'switchTabs']])
Z(z[9])
Z(z[9])
Z([[2,'&&'],[[2,'==='],[[7],[3,'currentTab']],[1,'2']],[[7],[3,'changedCar']]])
Z([[7],[3,'baseCostData']])
Z([3,'changeBiYaoClick'])
Z([3,'changeShangYeItemClick'])
Z([3,'onEditCustom'])
Z([3,'changeShangYeClick'])
Z([[7],[3,'baseBusinessChannel']])
Z([[7],[3,'baseBusinessChannelIndex']])
Z([[7],[3,'baseBusinessData']])
Z([[7],[3,'cityInfo']])
Z([[7],[3,'costResult']])
Z([[7],[3,'customCostItems']])
Z([[7],[3,'jrxsData']])
Z([[7],[3,'jxsData']])
Z([[7],[3,'baseSelectData']])
Z([[7],[3,'seriesPriceInfo']])
Z([[7],[3,'specInfo']])
Z([[2,'==='],[[7],[3,'currentTab']],[1,'1']])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[26])
Z(z[27])
Z(z[1])
Z(z[28])
Z(z[29])
Z([[7],[3,'loanConfig']])
Z(z[30])
Z(z[31])
Z(z[32])
Z([[7],[3,'baseLoanData']])
Z([3,'onchangeLoan'])
Z(z[26])
Z([3,'loanOptions'])
Z([[7],[3,'loanData']])
Z([[6],[[7],[3,'baseBusinessData']],[3,'paymentList']])
Z([[6],[[7],[3,'baseBusinessData']],[3,'repaymentperiodList']])
Z([[2,'==='],[[7],[3,'currentTab']],[1,'100']])
Z([3,'count-page-channel exchang__container'])
Z([[7],[3,'exchangeDiff']])
Z([3,'getDiffResult'])
Z([3,'exchange_content'])
Z(z[26])
Z([3,'saveRefExchange'])
Z(z[32])
Z([3,'handleSheet'])
Z([3,'handleCloseSheet'])
Z([[7],[3,'actionSheetList']])
Z([[7],[3,'sheetShow']])
Z([1,'首付额度'])
Z([3,'changeCarPriceClick'])
Z([[7],[3,'dealerList']])
Z([3,'saveSelectCar'])
Z(z[32])
Z([3,'updateSeletCity'])
Z([[6],[[7],[3,'cityInfo']],[3,'cityid']])
Z([[6],[[7],[3,'cityInfo']],[3,'cityname']])
Z([3,'instalmentPopRef'])
Z(z[48])
Z([[7],[3,'seriesid']])
Z([[7],[3,'specid']])
Z(z[77])
Z(z[78])
Z(z[1])
Z([3,'appInquiry'])
Z([3,'appLogin'])
Z([3,'wx_official_j,wx_private_f'])
Z([3,'privacySetting'])
Z([3,'appPrivacyPolicy'])
Z([3,'7000'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_18=true;
var x=['./view/calculator/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_18_1()
var f9F=_n('view')
_rz(z,f9F,'class',0,e,s,gg)
var cCG=_mz(z,'app-navigation',['back',1,'background',1,'color',2,'home',3,'iconTheme',4,'title',5],[],e,s,gg)
_(f9F,cCG)
var oDG=_mz(z,'app-tab-list',['activeTab',7,'bind:switch',1,'isBlueImg',2,'tabActiveTextColor',3,'tabBackgroundColor',4,'tabInactiveTextColor',5,'tabs',6,'tabsFlex',7,'underline',8],[],e,s,gg)
_(f9F,oDG)
var c0F=_v()
_(f9F,c0F)
if(_oz(z,16,e,s,gg)){c0F.wxVkey=1
var lEG=_mz(z,'channel-wrapper',['baseCostData',17,'bind:change',1,'bind:check',2,'bind:edit',3,'bind:select',4,'busChannel',5,'busChannelIndex',6,'busData',7,'cityInfo',8,'costResult',9,'customCostItems',10,'jrxsData',11,'jxsData',12,'selectData',13,'seriesPriceInfo',14,'specInfo',15],[],e,s,gg)
_(c0F,lEG)
}
var hAG=_v()
_(f9F,hAG)
if(_oz(z,33,e,s,gg)){hAG.wxVkey=1
var aFG=_mz(z,'channel-wrapper',['baseCostData',34,'bind:change',1,'bind:check',2,'bind:edit',3,'bind:select',4,'busChannel',5,'busChannelIndex',6,'busData',7,'cityInfo',8,'costResult',9,'customCostItems',10,'isDaiKuan',11,'jrxsData',12,'jxsData',13,'loanConfig',14,'selectData',15,'seriesPriceInfo',16,'specInfo',17],[],e,s,gg)
var tGG=_mz(z,'loan-options',['baseLoanData',52,'bind:change',1,'costResult',2,'id',3,'loanData',4,'paymentList',5,'repaymentperiodList',6],[],e,s,gg)
_(aFG,tGG)
_(hAG,aFG)
}
var oBG=_v()
_(f9F,oBG)
if(_oz(z,59,e,s,gg)){oBG.wxVkey=1
var eHG=_n('view')
_rz(z,eHG,'class',60,e,s,gg)
var bIG=_n('count-header')
_rz(z,bIG,'exchangeDiff',61,e,s,gg)
_(eHG,bIG)
var oJG=_mz(z,'exchange',['bind:result',62,'class',1,'costResult',2,'id',3,'newCarData',4],[],e,s,gg)
_(eHG,oJG)
_(oBG,eHG)
}
c0F.wxXCkey=1
c0F.wxXCkey=3
hAG.wxXCkey=1
hAG.wxXCkey=3
oBG.wxXCkey=1
oBG.wxXCkey=3
_(r,f9F)
var xKG=_mz(z,'custom-sheet',['bind:click',67,'bind:close',1,'list',2,'show',3,'title',4],[],e,s,gg)
_(r,xKG)
var oLG=_mz(z,'select-car-price',['bind:select',72,'dealerList',1,'id',2,'specInfo',3],[],e,s,gg)
_(r,oLG)
var fMG=_mz(z,'popup-instalment',['bind:updateCity',76,'cityId',1,'cityName',2,'id',3,'loanConfig',4,'seriesid',5,'specid',6],[],e,s,gg)
_(r,fMG)
var cNG=_mz(z,'app-inquiry',['cityId',83,'cityName',1,'customSelSpec',2,'id',3],[],e,s,gg)
_(r,cNG)
var hOG=_n('app-user-login')
_rz(z,hOG,'id',87,e,s,gg)
_(r,hOG)
var oPG=_n('app-inquiry-popup')
_rz(z,oPG,'sceneNames',88,e,s,gg)
_(r,oPG)
var cQG=_n('app-privacy-setting')
_rz(z,cQG,'id',89,e,s,gg)
_(r,cQG)
var oRG=_mz(z,'app-privacy-policy',['id',90,'zIndex',1],[],e,s,gg)
_(r,oRG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/calculator/index.wxml'] = [$gwx3_XC_18, './view/calculator/index.wxml'];else __wxAppCode__['view/calculator/index.wxml'] = $gwx3_XC_18( './view/calculator/index.wxml' );
	;__wxRoute = "view/calculator/index";__wxRouteBegin = true;__wxAppCurrentFile__="view/calculator/index.js";define("view/calculator/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../@babel/runtime/helpers/asyncToGenerator"),t=require("../../@babel/runtime/helpers/defineProperty"),n=require("../../@babel/runtime/helpers/objectSpread2"),i=l(require("../../requests/request")),s=l(require("../../utils/debounce")),r=l(require("../../utils/carCost/index")),c=function(e,a){if(!a&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var t=u(a);if(t&&t.has(e))return t.get(e);var n={},i=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var s in e)if("default"!==s&&Object.prototype.hasOwnProperty.call(e,s)){var r=i?Object.getOwnPropertyDescriptor(e,s):null;r&&(r.get||r.set)?Object.defineProperty(n,s,r):n[s]=e[s]}n.default=e,t&&t.set(e,n);return n}(require("../../utils/carCost/handleBusinessInfo")),o=l(require("../../service/location.js"));function u(e){if("function"!=typeof WeakMap)return null;var a=new WeakMap,t=new WeakMap;return(u=function(e){return e?t:a})(e)}function l(e){return e&&e.__esModule?e:{default:e}}var d="xs_wxapp_9999999999_QCZJXCX（UC）CXTPJHYCCJJ_0000_BW6Xkd0B";function h(e,a){return p.apply(this,arguments)}function p(){return(p=a(e().mark((function a(t,n){var s,r,c,o,u,l,h,p,f,g;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return s=t.data.cityInfo.cityid,r=n.seriesid,c=n.specid,o=null,e.prev=3,e.next=6,i.default.getInquiryByFinance({data:{cityId:s,seriesId:r,specId:c,portType:36,isM:0}});case 6:if(!(u=e.sent).returncode&&u.result){e.next=9;break}throw u;case 9:l=u.result,h=l.leftTag,p=l.stagesHead,f=l.seriesId,g=l.specId,o={seriesid:f,specid:g,tag:h,text:p,link:"/package2/tools/finance-loan/index?seriesid=".concat(f,"&specid=").concat(g,"&linkid=").concat(d)},getApp().ah_stat().Event.stat("evt","show","auto_link_enter_show",{linkid:d,seriesid:r,specid:c}),e.next=17;break;case 14:e.prev=14,e.t0=e.catch(3),console.log("底部--金融线索error",e.t0);case 17:t.setData({jrxsData:o});case 18:case"end":return e.stop()}}),a,null,[[3,14]])})))).apply(this,arguments)}function f(e){return e.state=parseInt(e.state),!(e.state<=10||e.state>30)}Page({data:{switchTabs:[{key:"2",value:"全款",_click:"countbd_home_allpayment_click",_pv:"countbd_home_allpayment_pv"},{key:"1",value:"贷款",_click:"countbd_home_loanpayment_click",_pv:"countbd_home_loanpayment_pv"},{key:"100",value:"以旧换新",_click:"",_pv:""}],currentTab:"2",cityInfo:null,seriesid:0,specid:0,mustpayexplain:[],commercialexplain:[],loanConfig:null,costResult:null,baseCostData:null,baseBusinessChannel:[],baseBusinessChannelIndex:0,baseBusinessData:{disanfangzerenxian:0,disanfangzerenxianName:"",disanfangzerenxianList:[],chesunjueduimianpeilv:0,chesunjueduimianpeilvName:"",chesunjueduimianpeilvList:[],cheshenhuahenxian:0,cheshenhuahenxianName:"",cheshenhuahenxianList:[],sanzhexianjueduimianpeilv:0,sanzhexianjueduimianpeilvName:"",sanzhexianjueduimianpeilvList:[],cheshangrenyuanzerenxiansiji:0,cheshangrenyuanzerenxiansijiName:"",cheshangrenyuanzerenxiansijiList:[],cheshangrenyuanzerenxianchengke:0,cheshangrenyuanzerenxianchengkeName:"",cheshangrenyuanzerenxianchengkeList:[]},baseSelectData:{isselectthird:0,isselecchexun:0,isselectcheshenhuahengxian:0,isselectsanzhefadingjiarifanbeixia:0,isselectcheshangrenyuanzerenxiansiji:0,isselectcheshangrenyuanzerenxianchengke:0,isselectfadongjijinshuisunhuaichuwaixian:0,isselectchesunjueduimianpeilv:0,isselectsanzhexianjueduimianpeilv:0},baseLoanData:{paymentValue:.3,repaymentperiodValue:36,repaymentperiodRate:.0475},customCarPrice:0,customBiYao:{purchaseTax:0,licenseTax:0,usageTax:0,saleTax:0},customCostItems:[],selectedSpec:null,selectCity:null,popupSel:"",popupCityId:0,popupCityName:"",actionSheetList:["0%","10%","20%","30%","40%","50%","60%","70%","80%","90%","100%"],sheetShow:!1,jxsData:null,jrxsData:null,changedCar:!1},onLoad:function(e){var a=this;getApp().ah_stat().Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_tools_calculator_pv",e),this.setData({specid:Math.floor(e.objid||e.specid||0),seriesid:Math.floor(e.seriesid||0)},(function(){a.getCounterData()}))},onUnload:function(){console.log(1111,"----卸载"),this.setData({loanData:null})},onShow:function(){var e=this,a=this.data,t=a.selectedSpec,i=a.selcity,s=a.cityInfo;t&&this.setData({seriesid:parseInt(t.seriesid),specid:parseInt(t.specid),selectedSpec:null,baseBusinessChannelIndex:0},(function(){e.reSetCustomData()}));var r=wx.getStorageSync("cacheselcity");if(i){if(i.id===s.cityid)return;this.setData({cityInfo:n(n({},s),{},{cityid:i.id,cityname:i.name,provinceid:i.provinceid}),selcity:null},(function(){e.getCostConfig(),h(e,e.data.specInfo)}))}else r&&this.setData({cityInfo:n(n({},s),{},{cityid:r.id,cityname:r.name,provinceid:r.provinceid})},(function(){e.getCostConfig(),h(e,e.data.specInfo),wx.removeStorageSync("cacheselcity")}))},onShareTimeline:function(){var e=this.data,a=(e.specInfo.specimage,e.currentTab),t=e.specid;return{imageUrl:"https://z.autoimg.cn/miniprogram_service/wxapp/share/timeline/jisuanqi.jpg",title:"购车计算器-全款贷款买车一键计算价格，费用明细一目了然",query:"/view/calculator/index&currentTab=".concat(a,"&specid=").concat(t)}},onShareAppMessage:function(){this.setData({navigationHidden:!0,navigationBarHeight:0});var e=this.data,a=e.specid,t=e.currentTab;return getApp().globalShareAction({title:"购车计算器-全款贷款买车一键计算价格，费用明细一目了然",imageUrl:"https://z.autoimg.cn/miniprogram_service/wxapp/share/app/jisuanqi.jpg",path:"/view/calculator/index?currentTab=".concat(t,"&specid=").concat(a)})},handleSheet:function(e){this.selectComponent("#loanOptions").handleSheet(e)},handleCloseSheet:function(){this.setData({sheetShow:!1})},switchClick:function(e){var a=this.data.currentTab,t=e.detail,n=t.current,i=t.obj,s=i._click,r=i._pv;n!==a&&this.setData({currentTab:n},(function(){s&&getApp().AH_STAT.Event.stat("evt","click",s),r&&getApp().AH_STAT.Event.stat("evt","pv",r)}))},updateSeletCity:function(){this.getCounterData()},changeCarPriceClick:function(e){var a=this;this.setData({customCarPrice:e.detail,baseBusinessChannelIndex:0},(function(){a.getCostInfo(),a.getCostConfig()}))},onchangeLoan:function(e){var a=this,n=e.detail,i=n.key,s=n.value,r=n.idx,c=n.interestNumberSelected,o=n.data,u="baseLoanData.".concat(i);this.setData(t(t({},u,"repaymentperiodRate"===i?parseFloat(s)/100:s),"loanData",o),(function(){if("repaymentperiodValue"===i&&!c){a.setData(t({},"baseLoanData.repaymentperiodRate",a.data.baseBusinessData.repaymentperiodList[r].value))}a.getCostInfo()}))},changeBiYaoClick:function(e){var a=this,n=e.detail,i=n.key,s=n.value,r="customBiYao.".concat(i);this.setData(t({},r,s),(function(){a.getCostInfo()}))},changeShangYeClick:function(e){var a=this;this.setData({baseBusinessChannelIndex:-1,baseSelectData:e.detail},(function(){a.getCostInfo()}))},changeShangYeItemClick:function(e){var a=this;this.setData({baseBusinessData:e.detail},(function(){a.getCostInfo()}))},handleCostItem:function(){var e=this,a=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];this.setData({customCostItems:a},(function(){e.getCostInfo()}))},onCheckCode:(0,s.default)((function(e){var a=this.selectComponent("#relevant-series");a?a.onCheckCode():console.log("获取组件失败")}),300),reSetCustomData:function(){var e=this;this.setData({baseCostData:null,customCarPrice:0,customBiYao:{purchaseTax:0,licenseTax:0,usageTax:0,saleTax:0},customCostItems:[],changedCar:!1},(function(){e.getSpecInfoBySpecId()}))},getCounterData:function(){var t=this;return a(e().mark((function a(){var n,i,s,r;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=t.data,i=n.seriesid,s=n.specid,e.next=3,o.default.getArea();case 3:r=e.sent,t.setData({cityInfo:JSON.parse(JSON.stringify(r))},(function(){var e=wx.getStorageSync({key:"counterSpecId"});if(e=e?e.data:0,t.setData({changedCar:!0}),s)return t.getSpecInfoBySpecId(),!1;if(i)return t.getHotSpecBySeries(),!1;if(e)return t.setData({specid:e},(function(){t.getSpecInfoBySpecId()})),!1;var a=wx.getStorageSync("cachekey.userinfo");a&&a.data&&a.data.data?t.getUserFavoriteCar(a.data.data.userid,a.data.data.session):t.getFollowRanking()}));case 5:case"end":return e.stop()}}),a)})))()},getUserFavoriteCar:function(t,n){var s=this;return a(e().mark((function a(){var r,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,i.default.getFavoriteSeriesItems({data:{userid:t,sessionid:n}});case 3:if(0!=(r=e.sent).returncode||!r.result.length){e.next=9;break}c=r.result[0],s.setData({seriesid:c.seriesid},(function(){s.getHotSpecBySeries()})),e.next=10;break;case 9:throw r;case 10:e.next=16;break;case 12:e.prev=12,e.t0=e.catch(0),console.error(e.t0),s.setData({seriesid:3170},(function(){s.getHotSpecBySeries()}));case 16:case"end":return e.stop()}}),a,null,[[0,12]])})))()},getFollowRanking:function(){var t=this;return a(e().mark((function a(){var n,s,r;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=t.data.cityInfo.cityid,e.prev=1,e.next=4,i.default.getSeriesHotRank({data:{cityid:n,isnewenergy:0,areatype:2,level:0}});case 4:if(0!==(s=e.sent).returncode||!s.result.length){e.next=14;break}if(!(r=s.result[0]).series.length){e.next=11;break}t.setData({seriesid:r.series[0].seriesId},(function(){t.getHotSpecBySeries()})),e.next=12;break;case 11:throw s;case 12:e.next=15;break;case 14:throw s;case 15:e.next=21;break;case 17:e.prev=17,e.t0=e.catch(1),console.error(e.t0),t.setData({seriesid:3170},(function(){t.getHotSpecBySeries()}));case 21:case"end":return e.stop()}}),a,null,[[1,17]])})))()},getHotSpecBySeries:function(){var t=this;return a(e().mark((function a(){var n,s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=t.data.seriesid,e.prev=1,e.next=4,i.default.getAttentionBySeries({data:{seriesId:n}});case 4:if(0!==(s=e.sent).returncode||!s.result){e.next=9;break}t.setData({specid:s.result.id},(function(){t.getSpecInfoBySpecId()})),e.next=10;break;case 9:throw s;case 10:e.next=16;break;case 12:e.prev=12,e.t0=e.catch(1),console.error(e.t0),t.setData({seriesid:3170,specid:43593},(function(){t.getSpecInfoBySpecId()}));case 16:case"end":return e.stop()}}),a,null,[[1,12]])})))()},getSpecInfoBySpecId:function(){var t=this;return a(e().mark((function n(){var s,r,c,o,u,l,d;return e().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return s=t.data,r=s.specid,c=s.cityInfo,n.prev=1,n.next=4,i.default.getCostCarPrice({data:{pm:1,provinceid:c.provinceid,cityid:c.cityid,specid:r}});case 4:if(!(o=n.sent).returncode){n.next=7;break}throw o;case 7:wx.setStorageSync("counterSpecId",r),u=o.result,l=u.specinfo,d=u.dealerlist,t.setData({specInfo:l,dealerList:d,changedCar:!0},a(e().mark((function a(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.getHotSpecBySeriesId(l.seriesid);case 2:return e.next=4,h(t,l);case 4:case"end":return e.stop()}}),a)})))),n.next=15;break;case 12:n.prev=12,n.t0=n.catch(1),console.error(n.t0);case 15:t.getCostConfig(),t.getHotSpecInfoBySpecId();case 17:case"end":return n.stop()}}),n,null,[[1,12]])})))()},getHotSpecBySeriesId:function(t){var n=this;return a(e().mark((function a(){var s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,i.default.getAttentionBySeries({data:{seriesId:t}});case 3:if(0!==(s=e.sent).returncode){e.next=8;break}n.getHotSpecInfoBySpecId(s.result.id),e.next=9;break;case 8:throw s;case 9:e.next=14;break;case 11:e.prev=11,e.t0=e.catch(0),console.error(e.t0,"----根据车系获取热门车型");case 14:case"end":return e.stop()}}),a,null,[[0,11]])})))()},getHotSpecInfoBySpecId:function(){var t=arguments,s=this;return a(e().mark((function a(){var r,c,o,u,l,d,p,g,x,v,m,y,I,b,S,C;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=t.length>0&&void 0!==t[0]?t[0]:0,c=s.data.specInfo,e.prev=2,console.log("remend",r),e.next=6,i.default.getSpecInfoquick({data:{specId:r||s.data.specid}});case 6:if(!(o=e.sent).returncode){e.next=9;break}throw o;case 9:if(u=o.result,l=u.seriesid,d=u.series,p=u.specid,g=u.specname,x=u.whiteimg,v=u.spceprice,m=u.state,y=u.minNewsPrice,c.spceprice="暂无报价"===v?"":v.replace("万",""),!r){e.next=15;break}s.setData({_specInfo:n(n({},c),{},{seriesId:l,seriesName:d,specId:p,specName:g,specImage:x})},(function(){s.getFinalPrice()})),e.next=29;break;case 15:return console.log("specinfo",c),wx.setStorageSync("counterSpecId",p),I=0,b=0,"暂无报价"!=c.spceprice&&(I=(1e4*parseFloat(c.spceprice)).toFixed(0),console.log(I,"__price")),y&&"暂无报价"!=y&&(S=parseFloat(y.replace(/万/gi,"")),b=(1e4*S).toFixed(0),console.log(b,"__dealer")),(C=n(n({},c),{},{state:m,price:I||b,outputdollprice:I,prev:!0})).canInquiry=f(C),console.log("_specInfo",C),s.setData({_specInfo:C},(function(){s.getFinalPrice()})),e.next=27,s.getHotSpecBySeriesId(c.seriesid);case 27:return e.next=29,h(s,C);case 29:e.next=34;break;case 31:e.prev=31,e.t0=e.catch(2),console.error("获取车型信息",e.t0);case 34:case"end":return e.stop()}}),a,null,[[2,31]])})))()},getFinalPrice:function(){var t=this;return a(e().mark((function a(){var n,s,r,c,o,u,l,d;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=t.data,s=n.cityInfo.cityid,r=n.specInfo.specid,c={data:{specIds:r,cityId:s}},e.prev=2,e.next=5,i.default.getCitySpec(c);case 5:if(!(o=e.sent).returncode&&o.result.list.length){e.next=8;break}throw o;case 8:if(0!=o.returncode||!o.result){e.next=15;break}if(0!==(u=o.result).list.length){e.next=12;break}return e.abrupt("return");case 12:l=u.list,d=l[0],t.setData({seriesPriceInfo:{mainTitle:d.mainTitle,lastMonthDealPriceFormat:d.lastMonthDealPriceFormat,subTitle:d.subTitle,seriesId:d.seriesId,specId:d.specId,rightsCount:d.bargainUV>1e4?(d.bargainUV/1e4).toFixed(0)+"万":d.bargainUV}});case 15:e.next=21;break;case 17:e.prev=17,e.t0=e.catch(2),t.setData({seriesPriceInfo:{}}),console.error(e.t0,"---查成交价");case 21:case"end":return e.stop()}}),a,null,[[2,17]])})))()},onEditCustom:function(e){var a=this,n=e.detail.detail,i=n.item,s=n.idx,r="customCostItems[".concat(s,"]");this.setData(t({},r,i),(function(){a.handleCostItem(a.data.customCostItems)}))},getDiffResult:(0,s.default)((function(e){this.setData({exchangeDiff:e.detail})}),300),getCostConfig:function(){var t=this;return a(e().mark((function a(){var n,s,r,o,u,l,d,h,p,f,g,x,v,m,y,I;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=t.data,s=n.seriesid,r=n.specid,o=n.cityInfo,u=n.baseBusinessChannelIndex,l=0,e.prev=2,e.next=5,i.default.getCostParams({data:{appid:2,platform:2,cityid:o.cityid,specid:r,version:"11.22.5",pluginversion:"11.22.5"}});case 5:if(!(d=e.sent).returncode){e.next=8;break}throw d;case 8:l=d.result.dealerprice||d.result.specprice,t.setData({baseCostData:d.result}),e.next=15;break;case 12:e.prev=12,e.t0=e.catch(2),console.error(e.t0);case 15:return e.prev=15,e.next=18,i.default.getCostInfos({data:{pm:1,platform:2,price:l,specid:r,cityid:o.cityid,pluginversion:"11.22.5"}});case 18:if(!(h=e.sent).returncode){e.next=21;break}throw h;case 21:p=h.result,f=p.channel,g=p.metalist,x=p.mustpayexplain,v=p.commercialexplain,m=f.map((function(e,a){var n=(0,c.default)(f,a,g),i={isselectthird:(0,c.handleIsSelectByKey)(f,a,"disanfangzerenxian"),isselecchexun:(0,c.handleIsSelectByKey)(f,a,"cheliangsunshixian"),isselectfadongjijinshuisunhuaichuwaixian:0,isselectchesunjueduimianpeilv:0,isselectcheshenhuahengxian:(0,c.handleIsSelectByKey)(f,a,"cheshenhuahenxian"),isselectsanzhexianjueduimianpeilv:0,isselectsanzhefadingjiarifanbeixia:(0,c.handleIsSelectByKey)(f,a,"sanzhefadingjiarifanbeixian"),isselectcheshangrenyuanzerenxiansiji:(0,c.handleIsSelectByKey)(f,a,"cheshangrenyuanzerenxiansiji"),isselectcheshangrenyuanzerenxianchengke:(0,c.handleIsSelectByKey)(f,a,"cheshangrenyuanzerenxianchengke")},s=t.returnCostResult(i,n);return e.businessData=n,e.selectData=i,e.value=s.shangYeBaoXian,e})),t.data.mustpayexplain=x,t.data.commercialexplain=v,t.setData({baseBusinessChannel:m,baseBusinessData:m[m.length-1].businessData,baseSelectData:m[u].selectData}),e.next=31;break;case 28:e.prev=28,e.t1=e.catch(15),console.error(e.t1);case 31:return e.prev=31,t.getCostInfo(),e.finish(31);case 34:return e.prev=34,e.next=37,i.default.getCostLoanConfig({data:{pm:2,pluginversion:"11.22.5",seriesid:s,specid:r,price:l,loanyear:3,percent:30,cityid:o.cityid,cityname:o.cityname,deviceid:"5ae8ee5f9a9326b2d33a7912d9eb0c6f8f9bd618",model:1}});case 37:if(!(y=e.sent).returncode){e.next=40;break}throw y;case 40:I=y.result,t.setData({loanConfig:{priceShowTitle:I.dialoginfo.parentshowtitle,dialogTitle:I.dialoginfo.maintitle,dialogSubTitle1:I.loan.pricetitle,dialogSubTitle2:parseInt(I.loan.priceinfo),dialogSubTitle3:I.loan.priceinfotip,dialogTip:I.dialoginfo.titletwo,dialogFirstPay:I.dialoginfo.firstpay,dialogMounthPay:I.dialoginfo.mounthpay}}),e.next=47;break;case 44:e.prev=44,e.t2=e.catch(34),console.error(e.t2);case 47:case"end":return e.stop()}}),a,null,[[2,12],[15,28,31,34],[34,44]])})))()},changeItemBySwitchClick:function(){var e=this,a=this.data,t=a.baseBusinessChannel,n=a.baseBusinessChannelIndex;this.setData({baseSelectData:t[n].selectData},(function(){e.getCostInfo()}))},getCostInfo:function(){var e=this.data,a=e.baseSelectData,t=e.baseBusinessData,n=this.returnCostResult(a,t);this.setData({costResult:n})},returnCostResult:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},t=this.data,i=t.customBiYao,s=t.baseCostData,c=t.customCarPrice,o=t.customCostItems,u=t.baseLoanData;if(console.log(u,"----baseLoanData"),!s)return console.error("没有基础数据"),!1;var l=0;1===o.length?l=1*o[0].value:o.length>1&&(l=o.map((function(e){return 1*e.value})).reduce((function(e,a){return e+a})));var d=new r.default,h=d.getResult({paraObj:n({carPrice:s.dealerprice||s.specprice,taxes:s.taxes,plates:s.plates,traveltax:s.traveltax,trafficinsurance:s.trafficinsurance,seatCount:s.seatno,thirdInsureClaim:a.disanfangzerenxian,carBodyInsureClaim:a.cheshenhuahenxian,driveramount:a.cheshangrenyuanzerenxiansiji,passengeramount:a.cheshangrenyuanzerenxianchengke,chesunjueduimianpeilv:a.chesunjueduimianpeilv,sanzhexianjueduimianpeilv:a.sanzhexianjueduimianpeilv},u),selectObj:e,customObj:{customAddTotal:l,carPrice:c,gouzhishui:i.purchaseTax,zonghefuwufei:i.licenseTax,chechuanshiyongshui:i.usageTax,xiaofeishui:i.saleTax}}),p={randomId:Math.random(),carPrice:h.carPrice,_carPrice:h.carPrice,quanKuan:h.getQuanKuan(),biYaoHueFei:h.getBiYaoTotal(),purchaseTax:h.carPurchaseTax.purchaseTax,licenseTax:h.carPurchaseTax.licenseTax,usageTax:h.carPurchaseTax.usageTax,trafficinsuranceTax:h.carPurchaseTax.trafficinsuranceTax,saleTax:h.carPurchaseTax.saleTax,shangYeBaoXian:h.getShangYeTotal(),disanfangzerenxian:h.carInsuranceInfo.disanfangzerenxian,cheliangsunshixian:h.carInsuranceInfo.cheliangsunshixian,fadongjijinshuisunhuaichuwaixian:h.carInsuranceInfo.fadongjijinshuisunhuaichuwaixian,chesunjueduimianpeilv:h.carInsuranceInfo.chesunjueduimianpeilv,cheshenhuahenxian:h.carInsuranceInfo.cheshenhuahenxian,sanzhexianjueduimianpeilv:h.carInsuranceInfo.sanzhexianjueduimianpeilv,sanzhefadingjiarifanbeixian:h.carInsuranceInfo.sanzhefadingjiarifanbeixian,cheshangrenyuanzerenxiansiji:h.carInsuranceInfo.cheshangrenyuanzerenxiansiji,cheshangrenyuanzerenxianchengke:h.carInsuranceInfo.cheshangrenyuanzerenxianchengke,daiKuan:h.getDaiKuanTotal(),daiKuanShouFu:h.getDaiKuanShouFu(),daiKuanZonge:h.getDaiKuanZonge(),daiKuanDuoHua:h.getDuoHuaFei(),daiKuanYue:h.carLoanFee.monthPay},f="- -",g="-";return h.carPrice||(p=n(n({},p),{},{carPrice:g,quanKuan:f,biYaoHueFei:g,shangYeBaoXian:g,daiKuanYue:g,daiKuan:f,daiKuanShouFu:f,daiKuanZonge:f,daiKuanDuoHua:f}),this.setData({exchangeDiff:null})),p},checkPageClickEvent:function(){return!!this.data.costResult._carPrice}});
},{isPage:true,isComponent:true,currentFile:'view/calculator/index.js'});require("view/calculator/index.js");$gwx3_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_19 || [];
function gz$gwx3_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_19=true;
var x=['./view/carcontrast/component/competitor/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_19_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/carcontrast/component/competitor/index.wxml'] = [$gwx3_XC_19, './view/carcontrast/component/competitor/index.wxml'];else __wxAppCode__['view/carcontrast/component/competitor/index.wxml'] = $gwx3_XC_19( './view/carcontrast/component/competitor/index.wxml' );
	;__wxRoute = "view/carcontrast/component/competitor/index";__wxRouteBegin = true;__wxAppCurrentFile__="view/carcontrast/component/competitor/index.js";define("view/carcontrast/component/competitor/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{seriesname:String,items:Array},data:{},methods:{toPk:function(t){var e=t.target.dataset.specid;this.triggerEvent("click",e)}}});
},{isPage:false,isComponent:true,currentFile:'view/carcontrast/component/competitor/index.js'});require("view/carcontrast/component/competitor/index.js");$gwx3_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_20 || [];
function gz$gwx3_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'items']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_20=true;
var x=['./view/carcontrast/component/pk-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_20_1()
var tUG=_v()
_(r,tUG)
if(_oz(z,0,e,s,gg)){tUG.wxVkey=1
}
tUG.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/carcontrast/component/pk-list/index.wxml'] = [$gwx3_XC_20, './view/carcontrast/component/pk-list/index.wxml'];else __wxAppCode__['view/carcontrast/component/pk-list/index.wxml'] = $gwx3_XC_20( './view/carcontrast/component/pk-list/index.wxml' );
	;__wxRoute = "view/carcontrast/component/pk-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="view/carcontrast/component/pk-list/index.js";define("view/carcontrast/component/pk-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/objectSpread2");Component({properties:{hideArrow:{type:Boolean,value:!1},slide:{type:Boolean,value:!1},items:Array},data:{},methods:{touchstart:function(t){var e=t.changedTouches[0],a=e.clientX,i=e.clientY;this.data.startX=a,this.data.startY=i},touchmove:function(t){var e=this.data,a=e.slide,i=e.startX,n=e.startY;if(a){var r=t.currentTarget.dataset.index,s=t.changedTouches[0].clientX,c=t.changedTouches[0].clientY,o=this.angle({X:i,Y:n},{X:s,Y:c});this.data.items.forEach((function(t,e){t.isTouchMove=!1,Math.abs(o)>30||e==r&&(t.isTouchMove=!(s>i))})),this.setData({items:this.data.items})}},angle:function(t,e){var a=e.X-t.X,i=e.Y-t.Y;return 360*Math.atan(i/a)/(2*Math.PI)},delClick:function(e){var a=e.currentTarget.dataset,i=a.item,n=a.index;this.triggerEvent("del",t(t({},i),{},{index:n}))},contentClick:function(e){var a=this.data.items;if(a.filter((function(t){return t.isTouchMove})).length>0)this.setData({items:a.map((function(e){return t(t({},e),{},{isTouchMove:!1})}))});else{var i=e.currentTarget.dataset,n=i.item,r=i.index;this.triggerEvent("sel",t(t({},n),{},{index:r}))}},toSpecIndex:function(t){var e=t.currentTarget.dataset.item;wx.navigateTo({url:"/car-package/pages/spec/index?seriesid=".concat(e.seriesid,"&specid=").concat(e.specid)})}}});
},{isPage:false,isComponent:true,currentFile:'view/carcontrast/component/pk-list/index.js'});require("view/carcontrast/component/pk-list/index.js");$gwx3_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_21 || [];
function gz$gwx3_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'sharedata']])
Z([3,'pk'])
Z([3,'sharePoster'])
Z(z[0])
Z([1,true])
Z([3,'car'])
Z(z[4])
Z(z[4])
Z([3,'车型对比'])
Z([[7],[3,'showTimeLine']])
Z([[6],[[7],[3,'forwardInfo']],[3,'extInfo']])
Z(z[1])
Z(z[10])
Z([[2,'!='],[[7],[3,'categoryId']],[1,0]])
Z([[9],[[8],'compItems',[[7],[3,'seriesInfo']]],[[8],'current',[[7],[3,'current']]]])
Z([3,'configSwitch'])
Z([[2,'=='],[[7],[3,'categoryId']],[1,0]])
Z([[2,'!'],[[7],[3,'configListEmpty']]])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'pageDisableScrollY',[[7],[3,'pageDisableScrollY']]],[[8],'page',[[7],[3,'currentPage']]]],[[8],'configs',[[6],[[7],[3,'config']],[3,'configs']]]],[[8],'title',[[7],[3,'title']]]],[[8],'distance',[[7],[3,'distance']]]],[[8],'intoView',[[7],[3,'intoView']]]],[[8],'showList',[[7],[3,'showList']]]],[[8],'titlelist',[[7],[3,'seriesInfo']]]],[[8],'namelist',[[7],[3,'namelist']]]],[[8],'clist',[[7],[3,'clist']]]],[[8],'isEmpty',[[7],[3,'isEmpty']]]],[[8],'isSame',[[7],[3,'isSame']]]],[[8],'checkboxItem',[[7],[3,'checkboxItem']]]],[[8],'hiddenButton',[[7],[3,'hiddenButton']]]],[[8],'stateDatas',[[7],[3,'stateDatas']]]])
Z([3,'config-list-1'])
Z([[2,'=='],[[7],[3,'categoryId']],[1,1]])
Z([3,'config_content'])
Z([3,'seeCar'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[6],[[6],[[7],[3,'seeCar']],[3,'detail']],[3,'blue']],[3,'introduce']]],[[2,'!'],[[6],[[6],[[6],[[7],[3,'seeCar']],[3,'detail']],[3,'red']],[3,'introduce']]]],[[2,'!'],[[6],[[6],[[6],[[6],[[7],[3,'seeCar']],[3,'koubei']],[3,'blue']],[3,'Summary']],[3,'length']]]],[[2,'!'],[[6],[[6],[[6],[[6],[[7],[3,'seeCar']],[3,'koubei']],[3,'red']],[3,'Summary']],[3,'length']]]],[[2,'!'],[[6],[[7],[3,'seeCar']],[3,'scores']]]],[[2,'!'],[[6],[[7],[3,'seeCar']],[3,'satisfied']]]],[[2,'!'],[[6],[[7],[3,'seeCar']],[3,'dissatisfied']]]],[[2,'!'],[[6],[[6],[[6],[[7],[3,'seeCar']],[3,'onebyone']],[3,'blue']],[3,'infoid']]]],[[2,'!'],[[6],[[6],[[6],[[7],[3,'seeCar']],[3,'onebyone']],[3,'red']],[3,'infoid']]]])
Z([[8],'detail',[[6],[[7],[3,'seeCar']],[3,'detail']]])
Z([3,'configDetail'])
Z([[8],'koubei',[[6],[[7],[3,'seeCar']],[3,'koubei']]])
Z([3,'configKoubei'])
Z([[8],'scores',[[6],[[7],[3,'seeCar']],[3,'scores']]])
Z([3,'configScores'])
Z([[8],'satisfied',[[6],[[7],[3,'seeCar']],[3,'satisfied']]])
Z([3,'configSatisfied'])
Z([[8],'dissatisfied',[[6],[[7],[3,'seeCar']],[3,'dissatisfied']]])
Z([3,'configDisSatisfied'])
Z([[8],'onebyone',[[6],[[7],[3,'seeCar']],[3,'onebyone']]])
Z([3,'configOneByOne'])
Z([[2,'=='],[[7],[3,'categoryId']],[1,2]])
Z(z[21])
Z([3,'buyCar'])
Z([3,'height: 1200rpx;'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'buyCar']],[3,'sellerprice']]],[[2,'!'],[[6],[[7],[3,'buyCar']],[3,'masterprice']]]],[[2,'=='],[[6],[[6],[[6],[[7],[3,'buyCar']],[3,'borrowprice']],[3,'blue']],[3,'firstpay']],[1,0]]],[[2,'=='],[[6],[[6],[[6],[[7],[3,'buyCar']],[3,'borrowprice']],[3,'red']],[3,'firstpay']],[1,0]]])
Z([[8],'sellerprice',[[6],[[7],[3,'buyCar']],[3,'sellerprice']]])
Z([3,'configSellerPrice'])
Z([[8],'masterprice',[[6],[[7],[3,'buyCar']],[3,'masterprice']]])
Z([3,'configMasterPrice'])
Z([[8],'borrowprice',[[6],[[7],[3,'buyCar']],[3,'borrowprice']]])
Z([3,'configBorrowPrice'])
Z([[2,'=='],[[7],[3,'categoryId']],[1,3]])
Z(z[21])
Z([3,'useCar'])
Z([3,'height: 800rpx;'])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'useCar']],[3,'costprice']]],[[2,'!'],[[6],[[7],[3,'useCar']],[3,'historyRate']]]])
Z([[8],'costprice',[[6],[[7],[3,'useCar']],[3,'costprice']]])
Z([3,'configCostPrice'])
Z([[8],'historyRate',[[6],[[7],[3,'useCar']],[3,'historyRate']]])
Z([3,'configHistoryRate'])
Z([[7],[3,'cityId']])
Z(z[1])
Z([[7],[3,'firstSpecId']])
Z([[6],[[6],[[7],[3,'seriesInfo']],[1,0]],[3,'seriesid']])
Z([[6],[[6],[[7],[3,'seriesInfo']],[1,0]],[3,'specid']])
Z([[6],[[6],[[7],[3,'seriesInfo']],[1,0]],[3,'state']])
Z([[10],[[7],[3,'toast']]])
Z([3,'react-toast'])
Z([[9],[[8],'networkAwait',[[7],[3,'networkAwait']]],[[8],'networkFailed',[[7],[3,'networkFailed']]]])
Z([3,'page-loading'])
Z([3,'appInquiry'])
Z([3,'timelineClick'])
Z([3,'sharePopup'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_21=true;
var x=['./view/carcontrast/detail.wxml','../series/tmpl/config-list.wxml','../series/tmpl/config-pk.wxml','/tmpl/toast/react.wxml','/tmpl/loading/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_21_1()
var bWG=e_[x[0]].i
_ai(bWG,x[1],e_,x[0],1,1)
_ai(bWG,x[2],e_,x[0],2,2)
var oXG=_v()
_(r,oXG)
if(_oz(z,0,e,s,gg)){oXG.wxVkey=1
var c5G=_mz(z,'poster',['bizType',1,'id',1,'sharedata',2],[],e,s,gg)
_(oXG,c5G)
}
var o6G=_mz(z,'app-navigation',['back',4,'from',1,'home',2,'share',3,'title',4],[],e,s,gg)
var l7G=_v()
_(o6G,l7G)
if(_oz(z,9,e,s,gg)){l7G.wxVkey=1
}
l7G.wxXCkey=1
_(r,o6G)
var xYG=_v()
_(r,xYG)
if(_oz(z,10,e,s,gg)){xYG.wxVkey=1
var a8G=_mz(z,'interactive-forward',['bizType',11,'extInfo',1],[],e,s,gg)
_(xYG,a8G)
}
var oZG=_v()
_(r,oZG)
if(_oz(z,13,e,s,gg)){oZG.wxVkey=1
var t9G=_v()
_(oZG,t9G)
var e0G=_oz(z,15,e,s,gg)
var bAH=_gd(x[0],e0G,e_,d_)
if(bAH){
var oBH=_1z(z,14,e,s,gg) || {}
var cur_globalf=gg.f
t9G.wxXCkey=3
bAH(oBH,oBH,t9G,gg)
gg.f=cur_globalf
}
else _w(e0G,x[0],8,307)
}
var f1G=_v()
_(r,f1G)
if(_oz(z,16,e,s,gg)){f1G.wxVkey=1
var xCH=_v()
_(f1G,xCH)
if(_oz(z,17,e,s,gg)){xCH.wxVkey=1
var oDH=_v()
_(xCH,oDH)
var fEH=_oz(z,19,e,s,gg)
var cFH=_gd(x[0],fEH,e_,d_)
if(cFH){
var hGH=_1z(z,18,e,s,gg) || {}
var cur_globalf=gg.f
oDH.wxXCkey=3
cFH(hGH,hGH,oDH,gg)
gg.f=cur_globalf
}
else _w(fEH,x[0],12,100)
}
else{xCH.wxVkey=2
}
xCH.wxXCkey=1
}
var c2G=_v()
_(r,c2G)
if(_oz(z,20,e,s,gg)){c2G.wxVkey=1
var oHH=_mz(z,'view',['class',21,'id',1],[],e,s,gg)
var cIH=_v()
_(oHH,cIH)
if(_oz(z,23,e,s,gg)){cIH.wxVkey=1
}
else{cIH.wxVkey=2
var oJH=_v()
_(cIH,oJH)
var lKH=_oz(z,25,e,s,gg)
var aLH=_gd(x[0],lKH,e_,d_)
if(aLH){
var tMH=_1z(z,24,e,s,gg) || {}
var cur_globalf=gg.f
oJH.wxXCkey=3
aLH(tMH,tMH,oJH,gg)
gg.f=cur_globalf
}
else _w(lKH,x[0],17,667)
var eNH=_v()
_(cIH,eNH)
var bOH=_oz(z,27,e,s,gg)
var oPH=_gd(x[0],bOH,e_,d_)
if(oPH){
var xQH=_1z(z,26,e,s,gg) || {}
var cur_globalf=gg.f
eNH.wxXCkey=3
oPH(xQH,xQH,eNH,gg)
gg.f=cur_globalf
}
else _w(bOH,x[0],17,740)
var oRH=_v()
_(cIH,oRH)
var fSH=_oz(z,29,e,s,gg)
var cTH=_gd(x[0],fSH,e_,d_)
if(cTH){
var hUH=_1z(z,28,e,s,gg) || {}
var cur_globalf=gg.f
oRH.wxXCkey=3
cTH(hUH,hUH,oRH,gg)
gg.f=cur_globalf
}
else _w(fSH,x[0],17,813)
var oVH=_v()
_(cIH,oVH)
var cWH=_oz(z,31,e,s,gg)
var oXH=_gd(x[0],cWH,e_,d_)
if(oXH){
var lYH=_1z(z,30,e,s,gg) || {}
var cur_globalf=gg.f
oVH.wxXCkey=3
oXH(lYH,lYH,oVH,gg)
gg.f=cur_globalf
}
else _w(cWH,x[0],17,886)
var aZH=_v()
_(cIH,aZH)
var t1H=_oz(z,33,e,s,gg)
var e2H=_gd(x[0],t1H,e_,d_)
if(e2H){
var b3H=_1z(z,32,e,s,gg) || {}
var cur_globalf=gg.f
aZH.wxXCkey=3
e2H(b3H,b3H,aZH,gg)
gg.f=cur_globalf
}
else _w(t1H,x[0],17,968)
var o4H=_v()
_(cIH,o4H)
var x5H=_oz(z,35,e,s,gg)
var o6H=_gd(x[0],x5H,e_,d_)
if(o6H){
var f7H=_1z(z,34,e,s,gg) || {}
var cur_globalf=gg.f
o4H.wxXCkey=3
o6H(f7H,f7H,o4H,gg)
gg.f=cur_globalf
}
else _w(x5H,x[0],17,1059)
}
cIH.wxXCkey=1
_(c2G,oHH)
}
var h3G=_v()
_(r,h3G)
if(_oz(z,36,e,s,gg)){h3G.wxVkey=1
var c8H=_mz(z,'view',['class',37,'id',1,'style',2],[],e,s,gg)
var h9H=_v()
_(c8H,h9H)
if(_oz(z,40,e,s,gg)){h9H.wxVkey=1
}
else{h9H.wxVkey=2
var o0H=_v()
_(h9H,o0H)
var cAI=_oz(z,42,e,s,gg)
var oBI=_gd(x[0],cAI,e_,d_)
if(oBI){
var lCI=_1z(z,41,e,s,gg) || {}
var cur_globalf=gg.f
o0H.wxXCkey=3
oBI(lCI,lCI,o0H,gg)
gg.f=cur_globalf
}
else _w(cAI,x[0],20,514)
var aDI=_v()
_(h9H,aDI)
var tEI=_oz(z,44,e,s,gg)
var eFI=_gd(x[0],tEI,e_,d_)
if(eFI){
var bGI=_1z(z,43,e,s,gg) || {}
var cur_globalf=gg.f
aDI.wxXCkey=3
eFI(bGI,bGI,aDI,gg)
gg.f=cur_globalf
}
else _w(tEI,x[0],20,602)
var oHI=_v()
_(h9H,oHI)
var xII=_oz(z,46,e,s,gg)
var oJI=_gd(x[0],xII,e_,d_)
if(oJI){
var fKI=_1z(z,45,e,s,gg) || {}
var cur_globalf=gg.f
oHI.wxXCkey=3
oJI(fKI,fKI,oHI,gg)
gg.f=cur_globalf
}
else _w(xII,x[0],20,690)
}
h9H.wxXCkey=1
_(h3G,c8H)
}
var o4G=_v()
_(r,o4G)
if(_oz(z,47,e,s,gg)){o4G.wxVkey=1
var cLI=_mz(z,'view',['class',48,'id',1,'style',2],[],e,s,gg)
var hMI=_v()
_(cLI,hMI)
if(_oz(z,51,e,s,gg)){hMI.wxVkey=1
}
else{hMI.wxVkey=2
var oNI=_v()
_(hMI,oNI)
var cOI=_oz(z,53,e,s,gg)
var oPI=_gd(x[0],cOI,e_,d_)
if(oPI){
var lQI=_1z(z,52,e,s,gg) || {}
var cur_globalf=gg.f
oNI.wxXCkey=3
oPI(lQI,lQI,oNI,gg)
gg.f=cur_globalf
}
else _w(cOI,x[0],23,430)
var aRI=_v()
_(hMI,aRI)
var tSI=_oz(z,55,e,s,gg)
var eTI=_gd(x[0],tSI,e_,d_)
if(eTI){
var bUI=_1z(z,54,e,s,gg) || {}
var cur_globalf=gg.f
aRI.wxXCkey=3
eTI(bUI,bUI,aRI,gg)
gg.f=cur_globalf
}
else _w(tSI,x[0],23,512)
}
hMI.wxXCkey=1
_(o4G,cLI)
}
var oVI=_mz(z,'footer-inquiry-and-im',['cityid',56,'scene',1,'specid',2],[],e,s,gg)
_(r,oVI)
var xWI=_mz(z,'talk-price-entrance',['seriesid',59,'specid',1,'state',2],[],e,s,gg)
_(r,xWI)
_ai(bWG,x[3],e_,x[0],30,2)
var oXI=_v()
_(r,oXI)
var fYI=_oz(z,63,e,s,gg)
var cZI=_gd(x[0],fYI,e_,d_)
if(cZI){
var h1I=_1z(z,62,e,s,gg) || {}
var cur_globalf=gg.f
oXI.wxXCkey=3
cZI(h1I,h1I,oXI,gg)
gg.f=cur_globalf
}
else _w(fYI,x[0],31,14)
_ai(bWG,x[4],e_,x[0],32,2)
var o2I=_v()
_(r,o2I)
var c3I=_oz(z,65,e,s,gg)
var o4I=_gd(x[0],c3I,e_,d_)
if(o4I){
var l5I=_1z(z,64,e,s,gg) || {}
var cur_globalf=gg.f
o2I.wxXCkey=3
o4I(l5I,l5I,o2I,gg)
gg.f=cur_globalf
}
else _w(c3I,x[0],33,14)
var a6I=_n('activity-open-float')
_(r,a6I)
var t7I=_n('app-guide-addrule')
_(r,t7I)
var e8I=_mz(z,'app-inquiry',['scrollPage',-1,'id',66],[],e,s,gg)
_(r,e8I)
var b9I=_mz(z,'app-share-popup',['bind:timeline',67,'id',1],[],e,s,gg)
_(r,b9I)
var o0I=_n('app-privacy-setting')
_rz(z,o0I,'id',69,e,s,gg)
_(r,o0I)
oXG.wxXCkey=1
oXG.wxXCkey=3
xYG.wxXCkey=1
xYG.wxXCkey=3
oZG.wxXCkey=1
f1G.wxXCkey=1
c2G.wxXCkey=1
h3G.wxXCkey=1
o4G.wxXCkey=1
bWG.pop()
bWG.pop()
bWG.pop()
bWG.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2],x[3],x[4]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/carcontrast/detail.wxml'] = [$gwx3_XC_21, './view/carcontrast/detail.wxml'];else __wxAppCode__['view/carcontrast/detail.wxml'] = $gwx3_XC_21( './view/carcontrast/detail.wxml' );
	;__wxRoute = "view/carcontrast/detail";__wxRouteBegin = true;__wxAppCurrentFile__="view/carcontrast/detail.js";define("view/carcontrast/detail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../@babel/runtime/helpers/toConsumableArray"),a=require("../../@babel/runtime/helpers/asyncToGenerator"),s=(e=require("../../utils/debounce"))&&e.__esModule?e:{default:e},n=require("../../service/getWxCode.js");var r,o,c,d=require("../../requests/request"),u=require("../../utils/util.js"),l=require("../../service/location.js"),p="xs_wxapp_9999999999_CXCXPK_0000_gqPDQNJI",f="https://z.autoimg.cn/miniprogram_service/wxapp/share/common/pk_def.jpg",h="",g={config:"4|127|1837|0|206086|305454",maiche:"4|127|1837|0|206088|305454"};function v(e,t){for(var i=t,a=t+1,s=e,n=0,r=s.length;n<r;n++)n==i||n==a?(s[i].checked=!0,s[a].checked=!0):s[n].checked=!1;return s}function m(e,t){var i=[];return t.forEach((function(e){e.checked&&i.push(e)})),"specids"==e?i.map((function(e){return e.specid})).join(","):"seriesids"==e?i.map((function(e){return e.seriesid})).join(","):void 0}function y(e,t){for(var i,a=0;a<t.length;a++)if(parseInt(e)==t[a].specid){i=t[a].state;break}return i}function I(e,t){if(t[0].list.length){var a=t,s=[];return e.split(",").map((function(e,a){var n=t[0].list.filter((function(t){return parseInt(e)===t.specId}));n.length?s=[].concat(i(s),i(n)):s.push({specId:e,newsPrice:"--",minOriginalPrice:"--",maxOriginalPrice:"--"})})),a[0].list=s,a}return t}function b(e,t){return w.apply(this,arguments)}function w(){return(w=a(t().mark((function e(i,a){var s,n,r,o,c,u,l,p,f,h;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,s=this.data,n=s.seriesInfo,r=s.cityid,o=n.map((function(e){return e.seriesid})),c={data:{showWhere:0,excludeFree:0,cityId:r||110100,seriesIds:o.toString()}},e.next=6,d.getFacSkuListByShowWhere(c);case 6:return u=e.sent,l=u.result,p={twoname:"购车优惠",twolist:[]},f="",l.length?(console.log(l),n.map((function(e,t){f=l.filter((function(t){return e.seriesid==t.seriesId})),p.twolist.push(f[0]||{price:"-",rebatePrice:!1})}))):n.forEach((function(e,t){e.price="-",p.twolist[t]=e})),h={name:"购车优惠",isSame:!1,isEmpty:!1},a[0].list.splice(1,0,p),i[0].twoname.splice(1,0,h),console.log(a),e.abrupt("return",{clist:a,namelist:i});case 18:return e.prev=18,e.t0=e.catch(0),console.log("购车优惠",e.t0),e.abrupt("return",{clist:a,namelist:i});case 22:case"end":return e.stop()}}),e,this,[[0,18]])})))).apply(this,arguments)}Page({data:{showTimeLine:!0,cityId:0,category:[{value:0,text:"配置"},{value:1,text:"看车"},{value:2,text:"买车"},{value:3,text:"用车"}],categoryId:0,config:{configs:[],pageIndex:1,totalcount:0,hidden:!0},parlist:{},seriesId:"",specid:[],seriesInfo:null,current:0,isHide:!0,logo:"",navigationBarHeight:getApp().globalData.navigationBarHeight,showCustom:!1,navData:{blackShare:"https://z.autoimg.cn/miniprogram_service/wxapp/share/playbill-share@2x.png",theme:"black",color:"#000000"},sharedata:null,forwardInfo:{imageUrlResult:f},firstSpecId:0},onLoad:function(e){var t=this;if(getApp().globalCurrentPageStatus())getApp().globalCutOutShareAction(this);else{getApp().ah_stat().Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_tools_carcontrast_result_pv",e),this.data.cityid=e.cityid,e.m&&(this.data.momentsInto=!0);var i=this;wx.showToast({title:"加载中...",icon:"loading",duration:1e4});var a,s={};if(e.specid){this.data.optionSpecid=e.specid;try{e.specid=JSON.parse(e.specid);var n=[];e.specid.map((function(e,i){i>=5?t.data.overtop=!0:(n.push(e.id),s[e.id]=e.state)})),this.data.specid=n.join(",")}catch(t){this.data.specid=e.specid}this.setData({stateDatas:s})}else e.id&&(this.setData({specid:e.id,firstSpecId:e.id.split(",")[0]}),e.s&&(this.data.overtop=!0),d.GetSpecInfos({data:{speclist:e.id,isconfig:1}}).then((function(e){console.log(e),(e.result.specitems||[]).map((function(e){s[e.id]=e.state})),t.setData({stateDatas:s})})).catch((function(e){u.error(e)})));l.getArea().then((function(e){i.setData({cityId:e.cityid})})),1036==getApp().globalData.scene&&getApp().ah_stat().Event.stat("evt","show","share_pk_app"),a="autohome://carcompare/comprehensivecontrast?specids=".concat(this.data.specid,"&fromtype=14"),this.setData({appParameter:a}),this.getSeriesConfig(i.data.specid)}},onReady:function(){getApp().globalIsPc()&&this.setData({showTimeLine:!1})},onShow:function(){var e=this;this.setData({navigationHidden:!1,navigationBarHeight:getApp().globalData.navigationBarHeight}),u.isFriendsInfo()?(h="view/share/modelPK/friends",getApp().ah_stat().pvBegin(h)):this.data.momentsInto?(h="view/share/modelPK/moments",getApp().ah_stat().pvBegin(h)):(h="view/carcontrast/detail",getApp().ah_stat().pvBegin(h)),0==this.data.order&&(this.data.commentList.length>0?loadReplyList(this,-1):loadReplyList(this,1));var t=this.data,i=t.selcity,a=t.cityId;if(i){if(i.id===a)return;this.setData({cityId:i.id},(function(){e.data.selcity=""}))}},pvEnd:function(){getApp().ah_stat().pvEnd(h,{seriesid:this.data.pvSeriesIds})},onHide:function(){this.pvEnd()},onUnload:function(){this.pvEnd()},onClose:function(e){var t=this,i=e.currentTarget.dataset.index,a=this.data.current,s=this.data.seriesInfo;if(2!=s.length){var r=[];s.forEach((function(e,t){t!=i&&r.push(e)})),s.length-a<=2&&a--,r.forEach((function(e,t){e.checked=!1,t!=a&&t!=a+1||(e.checked=!0)})),this.setData({current:a,seriesInfo:r});var o=this.data.sharedata;if(o&&o.seriesInfo){var c=o.seriesInfo.filter((function(e,t){return t!=i}));this.options.id=c.map((function(e){return e.id})).join(","),(0,n.getWxCodeByUrl)("view/carcontrast/detail","".concat(u.queryString(this.options))).then((function(e){t.setData({"sharedata.codeImg":e,"sharedata.seriesInfo":c})}))}var d=this.data.forwardInfo;if(d&&d.extInfo&&d.extInfo.seriesInfo){var l=d.extInfo.seriesInfo.filter((function(e,t){return t!=i})),p="";p=r.map((function(e){return e.specid})),this.setData({"forwardInfo.imageUrlResult":f,"forwardInfo.extInfo.seriesInfo":l,specid:p.join(",")})}this.getSomeThing(parseInt(this.data.categoryId))}else wx.showToast({title:"至少对比两款哦",icon:"none"})},checkboxChange:function(e){var t=e.currentTarget.dataset.id;"1"===t&&this.setData({isEmpty:!this.data.isEmpty}),"2"===t&&this.setData({isSame:!this.data.isSame})},bindscrollXHead:function(e){"head"===r&&this.setData({distance:e.detail.scrollLeft}),r="head"},bindscrollXBody:function(e){"body"===r&&this.setData({distance:e.detail.scrollLeft}),r="body"},bindscrollY:function(e){var t=this;wx.createSelectorQuery();if(this.data.typeTapStatus)return clearTimeout(void 0),void setTimeout((function(){t.data.typeTapStatus=!1}),500);var i=0;try{i=e.detail.scrollTop}catch(e){}var a=e&&e.detail&&i||0,s="";this.data.titleTops.map((function(e){a+200>=e.top&&(s=e.title)})),s!=this.data.title&&s&&(clearTimeout(o),o=setTimeout((function(){t.setData({title:s})}),100))},intoViewStart:function(e){var t=e.currentTarget.dataset;this.setData({title:t.name,intoView:t.id,typeTapStatus:!0})},onShowList:function(){this.setData({showList:!0})},onHideList:function(){this.setData({showList:!1})},onReturnTop:function(){var e=this;this.setData({intoView:"a0"}),setTimeout((function(){e.setData({intoView:""})}),100)},onLowPrice:function(e){var t=this.data.seriesInfo,i=e.currentTarget.dataset,a=i.seriesid,s=i.specid,n=i.state;n>=10&&n<=30&&(getApp().inquiry({linkid:p,seriesid:a,specid:s}),getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:p,position:t.map((function(e){return e.specid})).indexOf(s),seriesid:a,specid:s}))},onTapFenqi:function(e){var t=e.currentTarget.dataset,i=t.seriesid,a=t.specid,s=t.from,n=g[s];getApp().ah_stat().Event.stat("evt","click","auto_link_enter_click",{linkid:n,seriesid:i||0,specid:a}),wx.navigateTo({url:"/package2/tools/finance-loan/index?seriesid=".concat(i||0,"&specid=").concat(a,"&linkid=").concat(n)})},onTapCardInquiry:function(e){var t=e.currentTarget.dataset.item,i=t.seriesid,a=t.specid,s=t.state;if(20===s||30===s){var n="4|127|1837|0|206084|305454";getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:n,seriesid:i,specid:a}),getApp().inquiry({seriesid:i,specid:a,linkid:n})}},onTapFinal:function(e){var t=e.currentTarget.dataset.obj.specid;if(t){var i="4|127|1837|0|206087|305454";getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:i,specid:t}),getApp().inquiry({windowType:-1,specid:t,linkid:i})}},onShareTimeline:function(){var e="id=".concat(this.data.specid);return this.data.optionSpecid&&(e="specid=".concat(this.data.optionSpecid)),{imageUrl:"https://z.autoimg.cn/miniprogram_service/wxapp/share/common/pk_timeline.jpg",title:"选车PK-全方位对比多个车型，不同参数配置一目了然",query:e}},onShareAppMessage:function(){this.setData({navigationHidden:!0,navigationBarHeight:0});var e=this.data.forwardInfo,t=getApp().globalIsPc();return getApp().globalShareAction({title:"选车PK-全方位对比多个车型，不同参数配置一目了然",imageUrl:t?f:e.imageUrlResult,path:"/view/carcontrast/detail?id=".concat(this.data.specid)})},getSeriesInfo:function(){var e=this,t=this.data.pvSeriesIds,i=t.split(",")?t.split(",")[0]:"";if(i){var a={data:{seriesid:i}};d.getSeriesInfoById(a).then((function(t){0==t.returncode&&e.setData({logo:t.result.logo})})).catch((function(e){console.error(e)}))}},toSeeVideo:function(e){var t=e.currentTarget.dataset.id;wx.navigateTo({url:"/detailpackage/pages/chejiahao-video/index?objectid=".concat(t)})},chezhuTap:function(e){var t,i=e.currentTarget.dataset.specid;this.data.seriesInfo.forEach((function(e){e.specid==i&&(t=e.seriesid)})),wx.navigateTo({url:"/package2/pages/price/index?seriesid=".concat(t,"&specid=").concat(i)})},switchTap:function(e){var t=e.currentTarget.dataset.value;this.setData({categoryId:t}),this.getSomeThing(t),this.observerInquiry()},swiperChange:function(e){var t=e.detail.current,i=this.data.seriesInfo;this.setData({current:t,seriesInfo:v(i,t)}),this.getSomeThing(parseInt(this.data.categoryId)),this.observerInquiry()},getSomeThing:function(e){var t=this.data.seriesInfo;console.log(t);var i=t.map((function(e){return e.specid})).join(",");console.log(i);var a,s=m("specids",t),n=m("seriesids",t),r=(a=[],t.forEach((function(e){e.checked&&a.push({specSeries:e.specid.toString()+"-"+e.seriesid.toString()})})),a.map((function(e){return e.specSeries})).join(","));switch(e){case 0:this.getSeriesConfig(i);break;case 1:this.getSeeCar(s,n,r);break;case 2:this.getBuyCar(s);break;case 3:this.getUseCar(s)}},getSeriesConfig:function(e){var t=this;wx.showLoading({title:"加载中...",mask:!0});var i=this,a={_appid:"app",isconfig:1,speclist:e};d.getSeriesId({data:a}).then((function(a){var s=a.result,n=[];s.forEach((function(e){n.push({specid:e.id,seriesid:e.seriesid,title:e.seriesname+" "+e.name,price:0==e.minprice?0:(e.minprice/1e4).toFixed(2),state:e.state,checked:!1})})),n[0].checked=!0,n[1].checked=!0,i.data.pvSeriesIds=n.map((function(e){return e.seriesid})).join(","),i.setData({seriesInfo:n,checkboxItem:n.length<2},(function(){t.setShareData(s),t.setAppShareData(s)})),i.getSpecConfig(e),t.getSeriesInfo(),setTimeout((function(){var e=wx.createSelectorQuery(),t=[];try{e.selectAll(".parameter-all-title").boundingClientRect((function(e){e.map((function(e){t.push({top:e.top,title:e.dataset.title})}))})).exec()}catch(e){}i.data.titleTops=t}),500)})).catch((function(e){console.error(e),wx.hideLoading()}))},getSpecConfig:(c=a(t().mark((function e(a){var s,n,r,o,c,u,l,p,f,h,g,v;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return s=this,e.prev=1,n={specid:a,cityid:this.data.cityid||110100},e.next=5,d.getCarParamPkConfig({data:n});case 5:if(!(r=e.sent).result||!r.result.items){e.next=20;break}return o=r.result.items[0],c=o.namelist,u=o.clist,l="",l=u.filter((function(e){return"经销商报价"==e.name})),p=u.filter((function(e){return"经销商报价"!=e.name})),l&&((l=I(a,l))[0].list.length||a.split(",").map((function(e,t){l[0].list[t]={specId:e,newsPrice:"--",minOriginalPrice:"--",maxOriginalPrice:"--"}})),f={twoname:l[0].name,twolist:l[0].list},p.forEach((function(e){"基本参数"==e.name&&(e.list=[f].concat(i(e.list)))})),c.forEach((function(e){"基本参数"==e.onetabname&&e.twoname.unshift({name:"参考价(元)",isEmpty:!1,isSame:!1})}))),e.next=14,b.call(this,c,p);case 14:h=e.sent,g=h.namelist,v=h.clist,s.setData({namelist:g,clist:v,configListEmpty:0===u.length},(function(){s.observerInquiry()})),e.next=21;break;case 20:s.setData({configListEmpty:!0});case 21:wx.hideLoading(),e.next=28;break;case 24:e.prev=24,e.t0=e.catch(1),console.error(e.t0),wx.hideLoading();case 28:case"end":return e.stop()}}),e,this,[[1,24]])}))),function(e){return c.apply(this,arguments)}),onClickGetDiscount:function(e){var t=wx.getStorageSync("cachekey.userinfo");if(t&&t.data&&t.data.userid){var i=e.currentTarget.dataset,a=i.seriesid,s=i.url,n=getApp().globalData.inquiryAppKeyId,r="".concat(s,"&seriesId=").concat(a,"&pmo-business-id=").concat(n,"&pmo-task-id=376&pmo-link-id=xs_iOS_9999999999_XCXCPSGGLCXDBY_0000_N3q2I7bB"),o=encodeURIComponent(r);console.log(o),wx.navigateTo({url:"/view/wxpay/h5/index?returnUrl=".concat(o)}),getApp().AH_STAT.Event.stat("evt","show","cps_entry_page_click",{flbnb:6848420,sku_id:"5454",city_id:this.data.cityId||0,series_id:this.data.seriesId||0,ext_jump_series:this.data.seriesId||0,ext_entry_series:this.data.seriesId||0})}else wx.navigateTo({url:"/view/login/authorize/index"})},getSeeCar:function(e,t,i){this.getDetail(t),this.getKoubei(e),this.getSorce(t,i),this.getEvaluate(t),this.getOneByOne(t)},getBuyCar:function(e,t){this.getSellerPrice(e),this.getMasterPrice(e),this.getBorrowPrice(e)},getUseCar:function(e){this.getRaiseCar(e),this.getRate(e)},getDetail:function(e){var t=this,i={_appid:"app",ids:e};d.getConfigDetail({data:i}).then((function(i){if(0==i.returncode){var a=[],s=i.result;if(null==s[0].introduce&&null==s[1].introduce)return console.log(s),void t.setData({"seeCar.detail":!1});for(var n=e.split(","),r=0;r<n.length;r++){for(var o=!1,c=void 0,d=void 0,u=void 0,l=void 0,p=0;p<s.length;p++)if(n[r]==s[p].seriesid){c=s[p].specid,d=s[p].introduce,u=s[p].goodinfo,l=s[p].badinfo,o=!0;break}o?a.push({seriesid:n[r],specid:c,introduce:d,goodinfo:u,badinfo:l}):a.push({seriesid:null,specid:null,introduce:null,goodinfo:null,badinfo:null})}t.setData({"seeCar.detail.blue":a[0],"seeCar.detail.red":a[1]})}})).catch((function(e){console.error(e)}))},getKoubei:function(e){var t=this,i={_appid:"app",specIds:e};d.getConfigKoubei({data:i}).then((function(i){if(0==i.returncode){for(var a=[],s=i.result,n=e.split(","),r=0;r<n.length;r++){for(var o=!1,c=void 0,d=0;d<s.length;d++)if(n[r]==s[d].SpecId){c=s[d].Summary,o=!0;break}o?a.push({specid:n[r],Summary:c}):a.push({specid:null,Summary:null})}t.setData({"seeCar.koubei.blue":a[0].Summary,"seeCar.koubei.red":a[1].Summary})}})).catch((function(e){console.error(e)}))},getSorce:function(e,t){var i=this,a={_appid:"app",specSeries:t};d.getConfigSorce({data:a}).then((function(t){var a=[],s=t.result.result;if(0!=s.length){for(var n=e.split(","),r=0;r<n.length;r++){for(var o=!1,c=void 0,d=void 0,u=void 0,l=0;l<s.length;l++)if(n[r]==s[l].seriesid){c=s[l].automodelscore,d=s[l].automodeltotalscore,u=s[l].modulecontents,o=!0;break}o?a.push({seriesid:n[r],score:c,totalscore:d,modulescores:u}):a.push({seriesid:null,score:0,totalscore:0,modulescores:null})}i.setData({"seeCar.scores.blue":a[0]?a[0]:null,"seeCar.scores.red":a[1]?a[1]:null})}else i.setData({"seeCar.scores":!1})})).catch((function(e){console.error(e)}))},getEvaluate:function(e){var t=this,i={_appid:"app",seriesid:e};d.getConfigEvaluate({data:i}).then((function(e){var i=e.result.list,a=!0;i.forEach((function(e){0==e.satisfiedinfo.length&&0==e.dissatisfiedinfo.length&&(t.setData({"seeCar.satisfied":!1,"seeCar.dissatisfied":!1}),a=!1),a&&(e.satisfiedinfo.forEach((function(e){e.countPercent=parseInt(e.countPercent)})),e.dissatisfiedinfo.forEach((function(e){e.countPercent=parseInt(e.countPercent)})))})),a&&t.setData({"seeCar.satisfied.blue":i[0].satisfiedinfo?i[0].satisfiedinfo:null,"seeCar.satisfied.red":i[1].satisfiedinfo?i[1].satisfiedinfo:null,"seeCar.dissatisfied.blue":i[0].dissatisfiedinfo?i[0].dissatisfiedinfo:null,"seeCar.dissatisfied.red":i[1].dissatisfiedinfo?i[1].dissatisfiedinfo:null})})).catch((function(e){console.error(e)}))},getOneByOne:function(e){var t=this,i={_appid:"app",tagIds:5,count:2,orderType:0,infoType:3,isYouXuan:!0,isWaiTui:!0,seriesId:e};d.getConfigOneByOne({data:i}).then((function(i){if(0==i.returncode){for(var a=[],s=i.result,n=e.split(","),r=0;r<n.length;r++){for(var o=!1,c=void 0,d=void 0,u=void 0,l=0;l<s.length;l++)if(n[r]==s[l].seriesid){var p=s[l].pageListByTag.items[0];p?(c=p.video.infoid,d=p.image,u=p.title):(c=!1,d=null,u=null),o=!0}o?a.push({seriesid:n[r],image:d,title:u,infoid:c}):a.push({seriesid:n[r],image:null,title:null,infoid:!1})}t.setData({"seeCar.onebyone.blue":a[0],"seeCar.onebyone.red":a[1]})}})).catch((function(e){console.error(e)}))},getSellerPrice:function(e){console.log("经销商报价");var t=this,i={_appid:"app",cityid:t.data.cityId,specIds:e};d.getConfigSellerPrice({data:i}).then((function(i){if(0==i.returncode){var a=[];if(null==i.result)return void t.setData({"buyCar.sellerprice":!1});for(var s=i.result.list,n=e.split(","),r=0;r<n.length;r++){for(var o=!1,c=void 0,d=void 0,u=y(n[r],t.data.seriesInfo),l=0;l<s.length;l++)if(parseInt(n[r])==s[l].specId){d=s[l].dealPriceDetails?s[l].dealPriceDetails.seriesID:0,c=(s[l].minPrice/1e4).toFixed(2),o=!0;break}o?a.push({seriesid:d,specid:n[r],state:u,dealPrice:c}):a.push({seriesid:0,specid:null,state:null,dealPrice:null})}t.setData({"buyCar.sellerprice.blue":a[0],"buyCar.sellerprice.red":a[1]})}})).catch((function(e){console.error(e)}))},getMasterPrice:function(e){var t=this,i={_appid:"app",specIds:e};d.getConfigMasterPrice({data:i}).then((function(i){if(0==i.returncode){var a=[],s=i.result,n=e.split(",");if(!s)return void t.setData({"buyCar.masterprice":!1});for(var r=0;r<n.length;r++){var o=!1,c=0,d=0;if(!s)return void a.push({specid:null});for(var u=0;u<s.length;u++)if(n[r]==s[u].specId){c=s[u].minPrice,d=s[u].memberCount,o=!0;break}o?a.push({specid:n[r],memberCount:d,avgPrice:(c/1e4).toFixed(2)}):a.push({specid:null,avgPrice:null})}t.setData({"buyCar.masterprice.blue":a[0]?a[0]:null,"buyCar.masterprice.red":a[1]?a[1]:null})}})).catch((function(e){console.error(e)}))},getBorrowPrice:function(e){var t=this,i={_appid:"app",specids:e};d.getConfigBuyCar({data:i}).then((function(i){for(var a=[],s=i.result,n=e.split(","),r=0;r<n.length;r++){for(var o=!1,c=void 0,d=void 0,u=0;u<s.length;u++)if(n[r]==s[u].specid){c=s[u].firstpay?(s[u].firstpay/1e4).toFixed(2):0,d=s[u].monthpay,o=!0;break}o?a.push({specid:n[r],firstpay:c,monthpay:d}):a.push({specid:null,firstpay:null,monthpay:null})}t.setData({"buyCar.borrowprice.blue":a[0],"buyCar.borrowprice.red":a[1]})})).catch((function(e){console.error(e)}))},getRaiseCar:function(e){var t=this,i={_appid:"app",specids:e};d.getConfigCostCar({data:i}).then((function(i){var a=[],s=i.result;if(0!=s.length){for(var n=e.split(","),r=0;r<n.length;r++){for(var o=!1,c=void 0,d=void 0,u=void 0,l=void 0,p=0;p<s.length;p++)if(n[r]==s[p].specid){c=s[p].maintaincost,d=s[p].oilTotalFee,u=s[p].businessinsurance,l=s[p].totalExpend,o=!0;break}o?a.push({specid:n[r],main:c,oil:d,business:u,total:l}):a.push({specid:null,main:null,oil:null,business:null,total:null})}t.setData({"useCar.costprice.blue":a[0],"useCar.costprice.red":a[1]})}else t.setData({"useCar.costprice":!1})})).catch((function(e){console.error(e)}))},getRate:function(e){var t=this,i={_appid:"app",specids:e};d.getConfigRate({data:i}).then((function(i){var a=[],s=i.result;if(0!=s.length){if(0==i.returncode){for(var n=e.split(","),r=0;r<n.length;r++){for(var o=!1,c=void 0,d=0;d<s.length;d++)if(n[r]==s[d].specid){c=(100*s[d].rate).toFixed(2),o=!0;break}o?a.push({specid:n[r],rate:c}):a.push({specid:null,rate:null})}t.setData({"useCar.historyRate.blue":a[0]?a[0]:null,"useCar.historyRate.red":a[1]?a[1]:null})}}else t.setData({"useCar.historyRate":!1})})).catch((function(e){console.error(e)}))},observerInquiry:function(){var e=this.data,t=e.categoryId,i=e.seriesInfo,a=e.current;if(-1!==[0,2].indexOf(t)&&0!=i.filter((function(e){return[10,20,30].indexOf(e.state)>-1})).length){if(0===t){var s=i.filter((function(e){return[10,20,30].indexOf(e.state)>-1})),n=s.map((function(e){return e.seriesid})).join(","),r=s.map((function(e){return e.specid})).join(",");getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:p,seriesid:n,specid:r})}if(2===t){var o=i.filter((function(e,t){return[a,a+1].indexOf(t)>-1})),c=(o=o.filter((function(e){return[10,20,30].indexOf(e.state)>-1}))).map((function(e){return e.seriesid})).join(","),d=o.map((function(e){return e.specid})).join(",");getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:p,seriesid:c,specid:d})}}},shareClick:function(){this.selectComponent("#sharePopup").show()},timelineClick:(0,s.default)((function(){var e=this.selectComponent("#sharePoster");e?e.handlePoster():wx.showToast({icon:"none",title:"生成海报失败"})}),300),setShareData:function(e){var t=this,i=[];e.forEach((function(e){i.push({id:e.id,seriesname:e.seriesname,name:e.name,price:0==e.minprice?0:(e.minprice/1e4).toFixed(2),logo:e.logo})})),d.getSpecWhitePhotoBySpecIds({data:{specIds:this.data.specid}}).then((function(e){if(0==e.returncode){e.result.specitems.forEach((function(e,t){var a=i.findIndex((function(t){return t.id==e.id}));e.seriespicpath&&(i[a].logo=e.seriespicpath)}));var a={};a.seriesInfo=i,(0,n.getWxCodeByUrl)("view/carcontrast/detail","".concat(u.queryString(t.options))).then((function(e){a.codeImg=e,t.setData({sharedata:a})}))}}))},setAppShareData:function(e){var t=this.data.forwardInfo;t.title="选车PK-全方位对比多个车型，不同参数配置一目了然";var i=[];e.forEach((function(e){i.push({seriesname:e.seriesname,name:e.name,price:0==e.minprice?0:(e.minprice/1e4).toFixed(2)})})),e=e.filter((function(e,t){return t<=1})),t.extInfo={seriesInfo:i},this.setData({forwardInfo:t})}});
},{isPage:true,isComponent:true,currentFile:'view/carcontrast/detail.js'});require("view/carcontrast/detail.js");$gwx3_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_22 || [];
function gz$gwx3_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([a,[3,'cnt '],[[2,'?:'],[[7],[3,'isIos']],[1,'iphonePadding'],[1,'']]])
Z([[7],[3,'isEditing']])
Z([[2,'&&'],[[6],[[7],[3,'currentSpecInfo']],[3,'seriesname']],[[2,'>'],[[6],[[7],[3,'similarCars']],[3,'length']],[1,0]]])
Z([3,'competitorPK'])
Z([[7],[3,'similarCars']])
Z([[6],[[7],[3,'currentSpecInfo']],[3,'seriesname']])
Z([3,'list-content'])
Z([a,[3,'min-height: calc(100vh - '],[[7],[3,'navigationBarHeight']],[3,'px);']])
Z([3,'switchtabs'])
Z([a,[3,'top: '],z[9][2],[3,'px;']])
Z([3,'switchClick'])
Z([[7],[3,'currentTab']])
Z([[7],[3,'switchTabs']])
Z([[2,'>'],[[6],[[7],[3,'pklist']],[3,'length']],[1,0]])
Z([[2,'==='],[[7],[3,'currentTab']],[[6],[[6],[[7],[3,'switchTabs']],[1,0]],[3,'key']]])
Z([3,'deletedPK'])
Z([3,'selectedPK'])
Z([[7],[3,'pklist']])
Z([[2,'&&'],[[7],[3,'pkGot']],[[2,'=='],[[6],[[7],[3,'pklist']],[3,'length']],[1,0]]])
Z([[2,'==='],[[7],[3,'currentTab']],[[6],[[6],[[7],[3,'switchTabs']],[1,1]],[3,'key']]])
Z([3,'selectedHisTory'])
Z([[7],[3,'historys']])
Z([[2,'&&'],[[7],[3,'hisGot']],[[2,'=='],[[6],[[7],[3,'historys']],[3,'length']],[1,0]]])
Z(z[8])
Z([a,z[9][1],z[9][2],z[9][3]])
Z(z[10])
Z([a,z[11][1],z[9][2],z[11][3]])
Z([3,'wddb'])
Z([[7],[3,'editTabs']])
Z(z[15])
Z([3,'prepareClick'])
Z([[7],[3,'prepareDelList']])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_22=true;
var x=['./view/carcontrast/list.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_22_1()
var oBJ=_mz(z,'app-navigation',['back',0,'home',1],[],e,s,gg)
_(r,oBJ)
var fCJ=_mz(z,'view',['class',2,'hidden',1],[],e,s,gg)
var cDJ=_v()
_(fCJ,cDJ)
if(_oz(z,4,e,s,gg)){cDJ.wxVkey=1
var hEJ=_mz(z,'competitor',['bind:click',5,'items',1,'seriesname',2],[],e,s,gg)
_(cDJ,hEJ)
}
var oFJ=_mz(z,'view',['class',8,'style',1],[],e,s,gg)
var lIJ=_mz(z,'view',['class',10,'style',1],[],e,s,gg)
var tKJ=_mz(z,'switch-tabs',['bind:nav',12,'current',1,'items',2],[],e,s,gg)
_(lIJ,tKJ)
var aJJ=_v()
_(lIJ,aJJ)
if(_oz(z,15,e,s,gg)){aJJ.wxVkey=1
}
aJJ.wxXCkey=1
_(oFJ,lIJ)
var cGJ=_v()
_(oFJ,cGJ)
if(_oz(z,16,e,s,gg)){cGJ.wxVkey=1
var bMJ=_mz(z,'pk-list',['slide',-1,'bind:del',17,'bind:sel',1,'items',2],[],e,s,gg)
_(cGJ,bMJ)
var eLJ=_v()
_(cGJ,eLJ)
if(_oz(z,20,e,s,gg)){eLJ.wxVkey=1
}
eLJ.wxXCkey=1
}
var oHJ=_v()
_(oFJ,oHJ)
if(_oz(z,21,e,s,gg)){oHJ.wxVkey=1
var xOJ=_mz(z,'pk-list',['bind:sel',22,'items',1],[],e,s,gg)
_(oHJ,xOJ)
var oNJ=_v()
_(oHJ,oNJ)
if(_oz(z,24,e,s,gg)){oNJ.wxVkey=1
}
oNJ.wxXCkey=1
}
cGJ.wxXCkey=1
cGJ.wxXCkey=3
oHJ.wxXCkey=1
oHJ.wxXCkey=3
_(fCJ,oFJ)
cDJ.wxXCkey=1
cDJ.wxXCkey=3
_(r,fCJ)
var oPJ=_mz(z,'view',['class',25,'style',1],[],e,s,gg)
var fQJ=_mz(z,'view',['class',27,'style',1],[],e,s,gg)
var hSJ=_mz(z,'switch-tabs',['current',29,'items',1],[],e,s,gg)
_(fQJ,hSJ)
var cRJ=_v()
_(fQJ,cRJ)
if(_oz(z,31,e,s,gg)){cRJ.wxVkey=1
}
cRJ.wxXCkey=1
_(oPJ,fQJ)
var oTJ=_mz(z,'pk-list',['hideArrow',-1,'bind:sel',32,'items',1],[],e,s,gg)
_(oPJ,oTJ)
_(r,oPJ)
var cUJ=_n('app-privacy-setting')
_rz(z,cUJ,'id',34,e,s,gg)
_(r,cUJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/carcontrast/list.wxml'] = [$gwx3_XC_22, './view/carcontrast/list.wxml'];else __wxAppCode__['view/carcontrast/list.wxml'] = $gwx3_XC_22( './view/carcontrast/list.wxml' );
	;__wxRoute = "view/carcontrast/list";__wxRouteBegin = true;__wxAppCurrentFile__="view/carcontrast/list.js";define("view/carcontrast/list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/toConsumableArray"),t=require("../../@babel/runtime/helpers/defineProperty"),i=require("../../@babel/runtime/helpers/objectSpread2"),a=d(require("../../utils/cache/cacheutil.js")),s=d(require("../../service/location.js")),n=d(require("../../service/favorite.js")),c=d(require("../../requests/request.js")),r=d(require("../../utils/debounce.js")),o=d(require("../../service/history.js"));d(require("../../utils/util.js"));function d(e){return e&&e.__esModule?e:{default:e}}var p=[{key:"wddb",value:"我的对比",ext:1,clickEvent:"",pvEvent:""},{key:"llls",value:"浏览历史",ext:1,clickEvent:"",pvEvent:""}];function l(e,t,i,a){var s=i||[];t&&(s=s.filter((function(e){return e.specid!=t.specid})),t.checked=s.filter((function(e){return e.checked})).length<5,s.unshift(t)),"onshow"!==a&&s.forEach((function(e,t){e.checked=t<5})),e.setData({pklist:s,pkGot:!0},(function(){u(e)}))}function u(t){var i=t.data,a=i.pklist,s=i.historys,n=a.filter((function(e){return e.checked})),c=s.filter((function(e){return e.checked}));t.data.pvSeriesIds=[].concat(e(n),e(c)).map((function(e){return e.seriesid})).filter((function(e){return e})).join(",");var r=[].concat(e(n),e(c)).map((function(e){return parseInt(e.specid)}));r=e(new Set(r)),t.setData({selSpecids:r})}function h(e){var t=e.data.prepareDelList.filter((function(e){return e.checked}));e.setData({delButtonShow:t.length>0})}Page({data:{navigationBarHeight:getApp().globalData.navigationBarHeight,isIos:getApp().globalData.isIos,currentSpecInfo:{seriesid:0,seriesname:"",specid:0,specname:"",specprice:0},isEditing:!1,editTabs:[{key:"wddb",value:"我的对比",ext:1,clickEvent:"",pvEvent:""}],switchTabs:p,currentTab:p[0].key,similarCars:[],selSpecids:[],prepareDelList:[]},onLoad:function(e){var t=this;getApp().globalCurrentPageStatus()?getApp().globalCutOutShareAction(this):(getApp().AH_STAT.Event.stat("evt","pv","auto_mini_tools_carcontrast_pv",e),this.data.options=e,this.data.currentSpecInfo.seriesid=e.seriesid||0,this.data.currentSpecInfo.specid=e.specid||0,s.default.getArea().then((function(e){t.data.cityid=e.cityid,function(e){var t=e.data,i=t.cityid,a=t.currentSpecInfo.seriesid;if(!a)return;var s={data:{seriesid:a,cityid:i||0}};c.default.getSimilarCarSeriesDealer(s).then((function(t){0===t.returncode&&t.result&&t.result.length>0&&e.setData({similarCars:t.result},(function(){getApp().ah_stat().Event.stat("evt","show","chexingpk_jingping_show",{seriesid:t.result.map((function(e){return e.seriesid})).join(",")})}))}))}(t),t.loadChannelData()})))},onShow:function(){try{getApp().ah_stat().pvBegin("view/carcontrast/list")}catch(e){}var e=this.data,t=e.selSpec,i=e.pklist;if(t){var a=t.seriesid,s=t.seriesname,c=t.id,r=t.specname,o=t.name,d=t.price,p=t.state;l(this,{seriesid:parseInt(a),specid:parseInt(c),seriesSpecName:o,specprice:d,state:p},i,"onshow"),n.default.putContrast({id:c,seriesid:parseInt(a),seriesname:s,specid:parseInt(c),specname:r,specprice:d,state:p}),this.setData({currentTab:"wddb"}),this.data.selSpec=""}},onHide:function(){try{getApp().ah_stat().pvEnd("view/carcontrast/list",{seriesid:this.data.pvSeriesIds,options:this.data.options})}catch(e){}},onUnload:function(){try{getApp().ah_stat().pvEnd("view/carcontrast/list",{seriesid:this.data.pvSeriesIds,options:this.data.options})}catch(e){}},onShareAppMessage:function(){return this.setData({navigationHidden:!0,navigationBarHeight:0}),getApp().globalShareAction()},onPageScroll:function(e){this.scrollTop=e.scrollTop},startEditing:(0,r.default)((function(){var e=this;this.data.pkScrollTop=this.scrollTop||0,console.log("点击编辑",this.data.pkScrollTop);var t=this.data.pklist,i=JSON.parse(JSON.stringify(t));i.forEach((function(e){return e.checked=!1})),this.setData({prepareDelList:i,isEditing:!0},(function(){wx.pageScrollTo({scrollTop:0,duration:0}),h(e)}))}),300),finishEditing:(0,r.default)((function(){var e=this;console.log("点击完成",this.data.pkScrollTop),this.setData({isEditing:!1,prepareDelList:[]},(function(){wx.pageScrollTo({scrollTop:e.data.pkScrollTop,duration:0}),u(e),h(e)}))}),300),competitorPK:(0,r.default)((function(e){var t=e.detail,i=this.data,a=i.cityid,s=i.currentSpecInfo,n="".concat(s.specid,",").concat(t);wx.navigateTo({url:"/view/carcontrast/detail?cityid=".concat(a,"&id=").concat(n)}),getApp().ah_stat().Event.stat("evt","show","chexingpk_jingping_click",{specids:n})}),300),switchClick:function(e){var t=this.data.currentTab,i=e.detail.key;t!==i&&this.setData({currentTab:i})},loadChannelData:function(){var e=this.data.currentSpecInfo,t=e.seriesid,s=e.specid,r=wx.getStorageSync(a.default.CONTRASTITEMSNEW),d=[];r&&r.data&&(console.log(r.data),d=r.data.map((function(e){return i({specid:e.id,seriesSpecName:"".concat(e.seriesname," ").concat(e.specname),specprice:e.price},e)}))),s?function(e,t,a){var s={data:{specId:t}};c.default.getSpecInfoquick(s).then((function(t){if(0===t.returncode){var s=t.result,c=s.seriesid,r=s.series,o=s.specid,d=s.specname,p=s.spceprice,u=s.state,h={seriesid:c,seriesname:r,specid:o,specname:d,seriesSpecName:"".concat(r," ").concat(d),specprice:p,state:u};e.setData({currentSpecInfo:h}),l(e,h,a,"车型1"),n.default.putContrast(i({id:o},h))}else l(e,!1,a,"车型2")})).catch((function(t){l(e,!1,a,"车型3")}))}(this,s,d):t?function(e,t,a){var s={data:{seriesId:t}};c.default.getAttentionBySeries(s).then((function(t){if(0===t.returncode){var s=t.result,c=s.seriesid,r=s.seriesname,o=s.id,d=s.name,p=s.minprice,u=s.state;p=0===p?"暂无报价":(p/1e4).toFixed(2)+"万";var h={seriesid:c,seriesname:r,specid:o,specname:d,seriesSpecName:"".concat(r," ").concat(d),specprice:p,state:u};e.setData({currentSpecInfo:h}),-1===a.map((function(e){return e.seriesid})).indexOf(h.seriesid)?(l(e,h,a,"车系1"),n.default.putContrast(i({id:o},h))):l(e,!1,a,"车系2")}else l(e,!1,a,"车系3")})).catch((function(t){l(e,!1,a,"车系4")}))}(this,t,d):l(this,!1,d,"onload");var p=o.default.getListByPk("spec");p=p.map((function(e){return i(i({},e.data),{},{seriesSpecName:"".concat(e.data.seriesname," ").concat(e.data.specname),specprice:"".concat(e.data.specprice)})})),this.setData({historys:p,hisGot:!0})},deletedPK:(0,r.default)((function(e){var t=this,i=this.data.pklist,a=e.detail.specid;n.default.removeContrast(a);var s=i.filter((function(e){return e.specid!=a}));this.setData({pklist:s},(function(){u(t)}))}),300),selectedPK:(0,r.default)((function(e){var i=this,a=this.data.selSpecids,s=e.detail,n=s.index,c=(s.specid,s.checked);c||5!==a.length?this.setData(t({},"pklist[".concat(n,"].checked"),!c),(function(){u(i)})):wx.showToast({icon:"none",title:"最多选中5个车型"})}),300),selectedHisTory:(0,r.default)((function(e){var i=this,a=this.data.selSpecids,s=e.detail,n=s.index,c=(s.specid,s.checked);c||5!==a.length?this.setData(t({},"historys[".concat(n,"].checked"),!c),(function(){u(i)})):wx.showToast({icon:"none",title:"最多选中5个车型"})}),300),prepareClick:(0,r.default)((function(e){var i=this,a=e.detail,s=a.index,n=a.checked;this.setData(t({},"prepareDelList[".concat(s,"].checked"),!n),(function(){h(i)}))}),300),clearAll:(0,r.default)((function(e){var t=this;this.data.pklist.map((function(e){n.default.removeContrast(e.specid)})),this.setData({pklist:[]},(function(){t.finishEditing()}))}),300),delButtonClick:(0,r.default)((function(e){var t=this,i=this.data.prepareDelList;i.map((function(e){e.checked&&n.default.removeContrast(e.specid)}));var a=i.filter((function(e){return!e.checked}));this.setData({prepareDelList:a,pklist:a},(function(){0==a.length&&t.finishEditing()}))}),300),addSpec:(0,r.default)((function(){wx.navigateTo({url:"/view/select/brand?type=zaishou"})}),300),pkStart:(0,r.default)((function(){var e=this.data,t=e.cityid,i=e.selSpecids;i.length>5?wx.showToast({icon:"none",title:"最多选中5个车型"}):wx.navigateTo({url:"/view/carcontrast/detail?cityid=".concat(t,"&id=").concat(i.join(","))})}),300)});
},{isPage:true,isComponent:true,currentFile:'view/carcontrast/list.js'});require("view/carcontrast/list.js");$gwx3_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_23 || [];
function gz$gwx3_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[10],[[7],[3,'prompt']]])
Z([3,'prompt'])
Z([1,false])
Z([3,'popup-oil'])
Z([3,'center'])
Z([[7],[3,'showPop']])
Z([3,'privacyAgree'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_23=true;
var x=['./view/city/index.wxml','/tmpl/prompt/prompt.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_23_1()
var lWJ=e_[x[0]].i
_ai(lWJ,x[1],e_,x[0],9,2)
var aXJ=_v()
_(r,aXJ)
var tYJ=_oz(z,1,e,s,gg)
var eZJ=_gd(x[0],tYJ,e_,d_)
if(eZJ){
var b1J=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
aXJ.wxXCkey=3
eZJ(b1J,b1J,aXJ,gg)
gg.f=cur_globalf
}
else _w(tYJ,x[0],10,14)
var o2J=_mz(z,'pop-up',['backgroundClick',2,'id',1,'position',2,'show',3],[],e,s,gg)
_(r,o2J)
var x3J=_mz(z,'app-privacy-setting',['bind:agree',6,'id',1],[],e,s,gg)
_(r,x3J)
lWJ.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/city/index.wxml'] = [$gwx3_XC_23, './view/city/index.wxml'];else __wxAppCode__['view/city/index.wxml'] = $gwx3_XC_23( './view/city/index.wxml' );
	;__wxRoute = "view/city/index";__wxRouteBegin = true;__wxAppCurrentFile__="view/city/index.js";define("view/city/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=require("../../@babel/runtime/helpers/defineProperty"),i=require("../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../@babel/runtime/helpers/asyncToGenerator"),n=(t=require("../../service/location.js"))&&t.__esModule?t:{default:t};var c=require("../../utils/city.js");Page({data:{city:{current:"北京",show:!1,list:[],data:[]},cityItems:c.searchCity(),hotcityList:[{cname:"北京",cid:"110100",pid:"110000"},{cname:"上海",cid:"310100",pid:"310000"},{cname:"广州",cid:"440100",pid:"440000"},{cname:"深圳",cid:"440300",pid:"440000"},{cname:"杭州",cid:"330100",pid:"330000"},{cname:"南京",cid:"320100",pid:"320000"},{cname:"武汉",cid:"420100",pid:"420000"},{cname:"天津",cid:"120100",pid:"120000"},{cname:"成都",cid:"510100",pid:"510000"}],navigationBarHeight:getApp().globalData.navigationBarHeight,unauthorized:!1,showPop:!1},onLoad:function(t){this.data.pageType=t.pageType,this.data.renderKey=t.renderKey,getApp().ah_stat().Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_tools_select_city_pv");var e=0;try{e=getApp().globalData.windowWidth/750*100+getApp().globalData.navigationBarHeight}catch(t){}if(t.nationwide){var i=this.data.hotcityList;i.splice(-1),i.unshift({cname:"全国",cid:"0",pid:"0"}),this.setData({hotcityList:i})}this.checkLocation(),void 0!==t.cityid&&this.setData({cityid:t.cityid});for(var a=c.searchLetter,n=c.cityList(),r=wx.getSystemInfoSync().windowHeight,s=r/a.length,o=[],h=0;h<a.length;h++){var p={};p.name=a[h],p.tHeight=h*s,p.bHeight=(h+1)*s,o.push(p)}this.setData({pageWrapTop:e,winHeight:r,itemH:s,searchLetter:o,cityList:n})},onShow:function(){},checkLocation:function(){var t,e=this,n=getApp().globalData;wx.getSetting({success:(t=a(i().mark((function t(a){return i().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(a.authSetting["scope.userLocation"]&&-1!=n.locateInfo.errCode){t.next=3;break}return e.setData({showPop:!0,unauthorized:!0}),t.abrupt("return");case 3:e.getLocateArea();case 4:case"end":return t.stop()}}),t)}))),function(e){return t.apply(this,arguments)})})},closePop:function(){this.setData({showPop:!1})},openLocate:function(){var t=this,e=getApp().globalData;e.refusePrivacySetting?getApp().privacySetting():wx.openSetting({success:function(i){i.authSetting["scope.userLocation"]&&(e.locateArea=null,t.getLocateArea())}})},getLocateArea:function(){var t=this;n.default.getArea(!0,!0).then((function(e){t.setData({showPop:!1,unauthorized:!1,dingwei:{cityid:e.cityid,cityname:e.cityname,pid:e.provinceid,provincename:e.provincename}})}))},searchTap:function(){this.setData({showSearch:!0,"search.focus":!0})},searchBlur:function(){this.data.search.keyword||this.setData({showSearch:!1})},tapCity:function(){this.setData({"city.show":!0})},intoViewStart:function(t){var e=t.target.dataset.into;this.setData({intoProvinceView:"jump__".concat(e)})},selectProvince:function(t){var e=t.currentTarget.dataset,i=e.intoindex,a=e.provinceindex;this.data.city.list[i].list[a].list;wx.navigateTo({url:"/view/city/selcity?intoindex=".concat(i,"&provinceindex=").concat(a)})},searchChange:function(t){var e=t.detail.value,i=this.data.cityItems.filter((function(t,i){return t.cname.indexOf(e)>-1}));e?this.setData({"city.show":!1,"city.data":i}):this.setData({"city.show":!1,"city.data":[]}),this.setData({"search.keyword":e})},selectCity:function(t){var i=t.currentTarget.dataset,a=i.id,n=i.name,c=i.provinceid,r=i.provincename;if(a){getApp().globalData.cityVerify=!0;var s=getCurrentPages();if(this.setSelectCityTimes(),"pop"===this.data.pageType)return s[s.length-2].setData({selcity:{pageType:"pop",id:a,name:n,provinceid:c,provincename:r}}),void wx.navigateBack();if(parseInt(a)&&wx.setStorageSync("selcity",{isCache:!0,id:a,name:n,provinceid:c}),this.data.renderKey)return s[s.length-2].setData(e({},this.data.renderKey,{isCache:!0,id:a,name:n,provinceid:c})),void wx.navigateBack();s[s.length-2].setData({selcity:{isCache:!0,id:a,name:n,provinceid:c}}),wx.navigateBack()}},setSelectCityTimes:function(){var t=!(arguments.length>0&&void 0!==arguments[0])||arguments[0],e=Date.parse(new Date)/(t?1e3:1);wx.setStorageSync("selectCityTimestamp",e)},privacyAgree:function(){var t=this;n.default.getArea(!0,!0).then((function(e){t.checkLocation()}))}});
},{isPage:true,isComponent:true,currentFile:'view/city/index.js'});require("view/city/index.js");$gwx3_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_24 || [];
function gz$gwx3_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_24=true;
var x=['./view/club/detail/detail.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_24_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/club/detail/detail.wxml'] = [$gwx3_XC_24, './view/club/detail/detail.wxml'];else __wxAppCode__['view/club/detail/detail.wxml'] = $gwx3_XC_24( './view/club/detail/detail.wxml' );
	;__wxRoute = "view/club/detail/detail";__wxRouteBegin = true;__wxAppCurrentFile__="view/club/detail/detail.js";define("view/club/detail/detail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../../utils/util.js"))&&e.__esModule?e:{default:e};Page({onLoad:function(e){getApp().globalCurrentPageStatus()?getApp().globalCutOutShareAction(this,"/detailpackage/pages/post-detail/index"):wx.redirectTo({url:"/detailpackage/pages/post-detail/index".concat(t.default.setQueryParam(e))})}});
},{isPage:true,isComponent:true,currentFile:'view/club/detail/detail.js'});require("view/club/detail/detail.js");$gwx3_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_25 || [];
function gz$gwx3_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'items']],[3,'length']],[1,0]])
Z([[2,'!'],[[7],[3,'pageLoading']]])
Z([3,'暂无内容'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_25=true;
var x=['./view/collect/component/article/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_25_1()
var c6J=_v()
_(r,c6J)
if(_oz(z,0,e,s,gg)){c6J.wxVkey=1
}
else if(_oz(z,1,e,s,gg)){c6J.wxVkey=2
var h7J=_n('list-nodata')
_rz(z,h7J,'text',2,e,s,gg)
_(c6J,h7J)
}
c6J.wxXCkey=1
c6J.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/collect/component/article/index.wxml'] = [$gwx3_XC_25, './view/collect/component/article/index.wxml'];else __wxAppCode__['view/collect/component/article/index.wxml'] = $gwx3_XC_25( './view/collect/component/article/index.wxml' );
	;__wxRoute = "view/collect/component/article/index";__wxRouteBegin = true;__wxAppCurrentFile__="view/collect/component/article/index.js";define("view/collect/component/article/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2");Component({properties:{pageLoading:{type:Boolean,value:!1},isEditing:{type:Boolean,value:!1,observer:"changeEditing"},items:{type:Array,value:[],observer:"changeItems"}},data:{},methods:{changeItems:function(e){if(0!==e.length){var t=this.data.items,a=e.filter((function(e){return e.checked}));this.triggerEvent("select",{checkedNum:a.length,checkedAll:t.length===a.length,checkedIds:a})}},changeEditing:function(t){if(t){var a=this.data.items.map((function(t){return e(e({},t),{},{checked:!1})}));this.setData({items:a})}},bindChange:function(t){var a=this.data.items,i=t.detail.value.map((function(e){return parseInt(e)})),n=a.map((function(t){return e(e({},t),{},{checked:i.indexOf(t.objid)>=0})}));this.setData({items:n},(function(){}))},itemClick:function(e){if(!this.data.isEditing){var t=e.currentTarget.dataset.item,a="";switch(parseInt(t.subtype)){case 0:case 1:a="/detailpackage/pages/original-article/index?articleid=".concat(t.objid,"&type=1");break;case 12:a="/detailpackage/pages/chejiahao-article/index?articleid=".concat(t.objid);break;case 13:a="/detailpackage/pages/lighttext/lighttext?id=".concat(t.objid,"&type=4");break;case 14:a="/detailpackage/pages/short-article/index?id=".concat(t.objid,"&type=4")}this.triggerEvent("jump",{url:a})}}}});
},{isPage:false,isComponent:true,currentFile:'view/collect/component/article/index.js'});require("view/collect/component/article/index.js");$gwx3_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_26 || [];
function gz$gwx3_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'items']],[3,'length']],[1,0]])
Z([[2,'!'],[[7],[3,'pageLoading']]])
Z([3,'暂无内容'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_26=true;
var x=['./view/collect/component/chejiahao/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_26_1()
var c9J=_v()
_(r,c9J)
if(_oz(z,0,e,s,gg)){c9J.wxVkey=1
}
else if(_oz(z,1,e,s,gg)){c9J.wxVkey=2
var o0J=_n('list-nodata')
_rz(z,o0J,'text',2,e,s,gg)
_(c9J,o0J)
}
c9J.wxXCkey=1
c9J.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/collect/component/chejiahao/index.wxml'] = [$gwx3_XC_26, './view/collect/component/chejiahao/index.wxml'];else __wxAppCode__['view/collect/component/chejiahao/index.wxml'] = $gwx3_XC_26( './view/collect/component/chejiahao/index.wxml' );
	;__wxRoute = "view/collect/component/chejiahao/index";__wxRouteBegin = true;__wxAppCurrentFile__="view/collect/component/chejiahao/index.js";define("view/collect/component/chejiahao/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=i(require("../../../../service/user.js")),a=i(require("../../../../requests/request.js"));function i(e){return e&&e.__esModule?e:{default:e}}Component({properties:{pageLoading:{type:Boolean,value:!1},isEditing:{type:Boolean,value:!1,observer:"changeEditing"},items:{type:Array,value:[],observer:"changeItems"}},data:{},methods:{changeItems:function(e){if(0!==e.length){var t=this.data.items,a=e.filter((function(e){return e.checked}));this.triggerEvent("select",{checkedNum:a.length,checkedAll:t.length===a.length,checkedIds:a})}},changeEditing:function(t){if(t){var a=this.data.items.map((function(t){return e(e({},t),{},{checked:!1})}));this.setData({items:a})}},bindChange:function(t){var a=this.data.items,i=t.detail.value.map((function(e){return parseInt(e)})),r=a.map((function(t){return e(e({},t),{},{checked:i.indexOf(t.objid)>=0})}));this.setData({items:r},(function(){}))},itemClick:function(e){var i=this;if(!i.data.isEditing){var r=e.currentTarget.dataset.item,n={articleid:r.objid,type:4},c=t.default.getUser();c&&c.userid&&(n.userId=c.userid),a.default.getArticleDetailById({data:n}).then((function(e){if(0===e.returncode&&e.result){var t=e.result.infotype,a="";switch(parseInt(t)){case 1:a="/detailpackage/pages/chejiahao-article/index?articleid=".concat(r.objid);break;case 2:a="/detailpackage/pages/lighttext/lighttext?id=".concat(r.objid);break;case 3:a="/detailpackage/pages/chejiahao-video/index?objectid=".concat(r.objid);break;case 7:a="/detailpackage/pages/carshow/carshow?id=".concat(r.objid)}i.triggerEvent("jump",{url:a})}else i.triggerEvent("jump")})).catch((function(e){i.triggerEvent("jump")}))}}}});
},{isPage:false,isComponent:true,currentFile:'view/collect/component/chejiahao/index.js'});require("view/collect/component/chejiahao/index.js");$gwx3_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_27 || [];
function gz$gwx3_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'items']],[3,'length']],[1,0]])
Z([[2,'!'],[[7],[3,'pageLoading']]])
Z([3,'暂无内容'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_27=true;
var x=['./view/collect/component/club/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_27_1()
var aBK=_v()
_(r,aBK)
if(_oz(z,0,e,s,gg)){aBK.wxVkey=1
}
else if(_oz(z,1,e,s,gg)){aBK.wxVkey=2
var tCK=_n('list-nodata')
_rz(z,tCK,'text',2,e,s,gg)
_(aBK,tCK)
}
aBK.wxXCkey=1
aBK.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/collect/component/club/index.wxml'] = [$gwx3_XC_27, './view/collect/component/club/index.wxml'];else __wxAppCode__['view/collect/component/club/index.wxml'] = $gwx3_XC_27( './view/collect/component/club/index.wxml' );
	;__wxRoute = "view/collect/component/club/index";__wxRouteBegin = true;__wxAppCurrentFile__="view/collect/component/club/index.js";define("view/collect/component/club/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2");Component({properties:{pageLoading:{type:Boolean,value:!1},isEditing:{type:Boolean,value:!1,observer:"changeEditing"},items:{type:Array,value:[],observer:"changeItems"}},data:{},methods:{changeItems:function(e){if(0!==e.length){var t=this.data.items,i=e.filter((function(e){return e.checked}));this.triggerEvent("select",{checkedNum:i.length,checkedAll:t.length===i.length,checkedIds:i})}},changeEditing:function(t){if(t){var i=this.data.items.map((function(t){return e(e({},t),{},{checked:!1})}));this.setData({items:i})}},bindChange:function(t){var i=this.data.items,n=t.detail.value.map((function(e){return parseInt(e)})),a=i.map((function(t){return e(e({},t),{},{checked:n.indexOf(t.objid)>=0})}));this.setData({items:a},(function(){}))},itemClick:function(e){if(!this.data.isEditing){var t=e.currentTarget.dataset.item;this.triggerEvent("jump",{url:"/view/club/detail/detail?id=".concat(t.objid,"&type=0")})}}}});
},{isPage:false,isComponent:true,currentFile:'view/collect/component/club/index.js'});require("view/collect/component/club/index.js");$gwx3_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_28 || [];
function gz$gwx3_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_28=true;
var x=['./view/collect/component/footer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_28_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/collect/component/footer/index.wxml'] = [$gwx3_XC_28, './view/collect/component/footer/index.wxml'];else __wxAppCode__['view/collect/component/footer/index.wxml'] = $gwx3_XC_28( './view/collect/component/footer/index.wxml' );
	;__wxRoute = "view/collect/component/footer/index";__wxRouteBegin = true;__wxAppCurrentFile__="view/collect/component/footer/index.js";define("view/collect/component/footer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=getApp().globalData.isIphoneX;Component({properties:{selectedAll:{type:Boolean,value:!1},selectedNum:{type:Number,value:0}},data:{isIphoneX:e},methods:{selAllItems:function(){var e=this.data.selectedAll;this.triggerEvent(e?"cancel":"confirm")},delItem:function(){0!==this.data.selectedNum&&this.triggerEvent("delete")}}});
},{isPage:false,isComponent:true,currentFile:'view/collect/component/footer/index.js'});require("view/collect/component/footer/index.js");$gwx3_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_29 || [];
function gz$gwx3_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'items']],[3,'length']],[1,0]])
Z([[2,'!'],[[7],[3,'pageLoading']]])
Z([3,'暂无内容'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_29=true;
var x=['./view/collect/component/koubei/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_29_1()
var oFK=_v()
_(r,oFK)
if(_oz(z,0,e,s,gg)){oFK.wxVkey=1
}
else if(_oz(z,1,e,s,gg)){oFK.wxVkey=2
var xGK=_n('list-nodata')
_rz(z,xGK,'text',2,e,s,gg)
_(oFK,xGK)
}
oFK.wxXCkey=1
oFK.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/collect/component/koubei/index.wxml'] = [$gwx3_XC_29, './view/collect/component/koubei/index.wxml'];else __wxAppCode__['view/collect/component/koubei/index.wxml'] = $gwx3_XC_29( './view/collect/component/koubei/index.wxml' );
	;__wxRoute = "view/collect/component/koubei/index";__wxRouteBegin = true;__wxAppCurrentFile__="view/collect/component/koubei/index.js";define("view/collect/component/koubei/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2");Component({properties:{pageLoading:{type:Boolean,value:!1},isEditing:{type:Boolean,value:!1,observer:"changeEditing"},items:{type:Array,value:[],observer:"changeItems"}},data:{},methods:{changeItems:function(e){if(0!==e.length){var t=this.data.items,i=e.filter((function(e){return e.checked}));this.triggerEvent("select",{checkedNum:i.length,checkedAll:t.length===i.length,checkedIds:i})}},changeEditing:function(t){if(t){var i=this.data.items.map((function(t){return e(e({},t),{},{checked:!1})}));this.setData({items:i})}},bindChange:function(t){var i=this.data.items,a=t.detail.value.map((function(e){return parseInt(e)})),n=i.map((function(t){return e(e({},t),{},{checked:a.indexOf(t.objid)>=0})}));this.setData({items:n},(function(){}))},itemClick:function(e){if(!this.data.isEditing){var t=e.currentTarget.dataset.item;this.triggerEvent("jump",{url:"/detailpackage/pages/koubei-detail/index?koubeiid=".concat(t.objid)})}}}});
},{isPage:false,isComponent:true,currentFile:'view/collect/component/koubei/index.js'});require("view/collect/component/koubei/index.js");$gwx3_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_30 || [];
function gz$gwx3_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'items']],[3,'length']],[1,0]])
Z([[2,'!'],[[7],[3,'pageLoading']]])
Z([3,'您暂时没有收藏任何车系'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_30=true;
var x=['./view/collect/component/series/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_30_1()
var fIK=_v()
_(r,fIK)
if(_oz(z,0,e,s,gg)){fIK.wxVkey=1
}
else if(_oz(z,1,e,s,gg)){fIK.wxVkey=2
var cJK=_n('list-nodata')
_rz(z,cJK,'text',2,e,s,gg)
_(fIK,cJK)
}
fIK.wxXCkey=1
fIK.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/collect/component/series/index.wxml'] = [$gwx3_XC_30, './view/collect/component/series/index.wxml'];else __wxAppCode__['view/collect/component/series/index.wxml'] = $gwx3_XC_30( './view/collect/component/series/index.wxml' );
	;__wxRoute = "view/collect/component/series/index";__wxRouteBegin = true;__wxAppCurrentFile__="view/collect/component/series/index.js";define("view/collect/component/series/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2");Component({properties:{pageLoading:{type:Boolean,value:!1},isEditing:{type:Boolean,value:!1,observer:"changeEditing"},items:{type:Array,value:[],observer:"changeItems"}},data:{},methods:{changeItems:function(e){if(0!==e.length){var t=this.data.items,i=e.filter((function(e){return e.checked}));this.triggerEvent("select",{checkedNum:i.length,checkedAll:t.length===i.length,checkedIds:i})}},changeEditing:function(t){if(t){var i=this.data.items.map((function(t){return e(e({},t),{},{checked:!1})}));this.setData({items:i})}},bindChange:function(t){var i=this,n=this.data.items,a=t.detail.value.map((function(e){return parseInt(e)})),r=n.map((function(t){return e(e({},t),{},{checked:a.indexOf(t.carnum)>=0})}));this.setData({items:r},(function(){i.triggerEvent("select",{checkedNum:a.length,checkedAll:n.length===a.length,checkedIds:a})}))},seriesClick:function(e){if(!this.data.isEditing){var t=e.currentTarget.dataset.item;this.triggerEvent("jump",{url:"/car-package/pages/series/index?seriesid=".concat(t.seriesid)})}}}});
},{isPage:false,isComponent:true,currentFile:'view/collect/component/series/index.js'});require("view/collect/component/series/index.js");$gwx3_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_31 || [];
function gz$gwx3_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_31=true;
var x=['./view/collect/component/switch-menu/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_31_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/collect/component/switch-menu/index.wxml'] = [$gwx3_XC_31, './view/collect/component/switch-menu/index.wxml'];else __wxAppCode__['view/collect/component/switch-menu/index.wxml'] = $gwx3_XC_31( './view/collect/component/switch-menu/index.wxml' );
	;__wxRoute = "view/collect/component/switch-menu/index";__wxRouteBegin = true;__wxAppCurrentFile__="view/collect/component/switch-menu/index.js";define("view/collect/component/switch-menu/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../@babel/runtime/helpers/objectSpread2"),r=(e=require("../../../../utils/debounce"))&&e.__esModule?e:{default:e};Component({properties:{current:{type:String,value:"",observer:"changeScroll"},items:{type:Array,value:[],observer:"changeScroll"},listClass:{type:String,value:""}},data:{},methods:{changeScroll:function(){var e=this.data,t=e.current,r=e.items;if(r&&0!==r.length){var a=r.map((function(e){return e.value})).indexOf(t),n=a<=1?0:a-2;this.setData({scrollCurrent:"common__".concat(r[n].value)})}},navClick:(0,r.default)((function(e){var r=e.currentTarget.dataset,a=r.obj,n=r.obj,l=n.value,u=n.eventid;this.triggerEvent("nav",t({current:l},a)),getApp().ah_stat().Event.stat("evt","click",u,l)}),300)}});
},{isPage:false,isComponent:true,currentFile:'view/collect/component/switch-menu/index.js'});require("view/collect/component/switch-menu/index.js");$gwx3_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_32 || [];
function gz$gwx3_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'items']],[3,'length']],[1,0]])
Z([3,'bindChange'])
Z([3,'list__box'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isEditing']]],[[2,'>='],[[6],[[7],[3,'items']],[3,'length']],[1,10]]])
Z([[7],[3,'pageEnd']])
Z([[2,'!'],[[7],[3,'pageLoading']]])
Z([3,'暂无内容'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_32=true;
var x=['./view/collect/component/travel/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_32_1()
var cMK=_v()
_(r,cMK)
if(_oz(z,0,e,s,gg)){cMK.wxVkey=1
var oNK=_mz(z,'checkbox-group',['bindchange',1,'class',1],[],e,s,gg)
var lOK=_v()
_(oNK,lOK)
if(_oz(z,3,e,s,gg)){lOK.wxVkey=1
var aPK=_n('list-loading')
_rz(z,aPK,'isEnd',4,e,s,gg)
_(lOK,aPK)
}
lOK.wxXCkey=1
lOK.wxXCkey=3
_(cMK,oNK)
}
else if(_oz(z,5,e,s,gg)){cMK.wxVkey=2
var tQK=_n('list-nodata')
_rz(z,tQK,'text',6,e,s,gg)
_(cMK,tQK)
}
cMK.wxXCkey=1
cMK.wxXCkey=3
cMK.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/collect/component/travel/index.wxml'] = [$gwx3_XC_32, './view/collect/component/travel/index.wxml'];else __wxAppCode__['view/collect/component/travel/index.wxml'] = $gwx3_XC_32( './view/collect/component/travel/index.wxml' );
	;__wxRoute = "view/collect/component/travel/index";__wxRouteBegin = true;__wxAppCurrentFile__="view/collect/component/travel/index.js";define("view/collect/component/travel/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2");Component({properties:{pageLoading:{type:Boolean,value:!1},pageEnd:{type:Boolean,value:!1},isEditing:{type:Boolean,value:!1,observer:"changeEditing"},items:{type:Array,value:[],observer:"changeItems"}},data:{},methods:{changeItems:function(e){if(0!==e.length){var t=this.data.items,a=e.filter((function(e){return e.checked}));this.triggerEvent("select",{checkedNum:a.length,checkedAll:t.length===a.length,checkedIds:a})}},changeEditing:function(t){if(t){var a=this.data.items.map((function(t){return e(e({},t),{},{checked:!1})}));this.setData({items:a})}},bindChange:function(t){var a=this.data.items,i=t.detail.value.map((function(e){return parseInt(e)})),n=a.map((function(t){return e(e({},t),{},{checked:i.indexOf(t.favoriteId)>=0})}));this.setData({items:n},(function(){}))},itemClick:function(e){if(!this.data.isEditing){var t=e.currentTarget.dataset.item,a="",i=parseInt(t.topicType);0===i&&(a="/package2/pages/travel/index?id=".concat(t.objid)),4===i&&(a="/package2/pages/travel/strategy/index?id=".concat(t.objid)),this.triggerEvent("jump",{url:a})}}}});
},{isPage:false,isComponent:true,currentFile:'view/collect/component/travel/index.js'});require("view/collect/component/travel/index.js");$gwx3_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_33 || [];
function gz$gwx3_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'items']],[3,'length']],[1,0]])
Z([[2,'!'],[[7],[3,'pageLoading']]])
Z([3,'暂无内容'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_33=true;
var x=['./view/collect/component/video/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_33_1()
var bSK=_v()
_(r,bSK)
if(_oz(z,0,e,s,gg)){bSK.wxVkey=1
}
else if(_oz(z,1,e,s,gg)){bSK.wxVkey=2
var oTK=_n('list-nodata')
_rz(z,oTK,'text',2,e,s,gg)
_(bSK,oTK)
}
bSK.wxXCkey=1
bSK.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/collect/component/video/index.wxml'] = [$gwx3_XC_33, './view/collect/component/video/index.wxml'];else __wxAppCode__['view/collect/component/video/index.wxml'] = $gwx3_XC_33( './view/collect/component/video/index.wxml' );
	;__wxRoute = "view/collect/component/video/index";__wxRouteBegin = true;__wxAppCurrentFile__="view/collect/component/video/index.js";define("view/collect/component/video/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2");Component({properties:{pageLoading:{type:Boolean,value:!1},isEditing:{type:Boolean,value:!1,observer:"changeEditing"},items:{type:Array,value:[],observer:"changeItems"}},data:{},methods:{changeItems:function(e){if(0!==e.length){var t=this.data.items,i=e.filter((function(e){return e.checked}));this.triggerEvent("select",{checkedNum:i.length,checkedAll:t.length===i.length,checkedIds:i})}},changeEditing:function(t){if(t){var i=this.data.items.map((function(t){return e(e({},t),{},{checked:!1})}));this.setData({items:i})}},bindChange:function(t){var i=this.data.items,a=t.detail.value.map((function(e){return parseInt(e)})),n=i.map((function(t){return e(e({},t),{},{checked:a.indexOf(t.objid)>=0})}));this.setData({items:n},(function(){}))},itemClick:function(e){if(!this.data.isEditing){var t=e.currentTarget.dataset.item,i="";switch(parseInt(t.subtype)){case 0:case 2:i="/detailpackage/pages/original-video/index?objectid=".concat(t.objid);break;case 14:i="/detailpackage/pages/chejiahao-video/index?objectid=".concat(t.objid)}this.triggerEvent("jump",{url:i})}}}});
},{isPage:false,isComponent:true,currentFile:'view/collect/component/video/index.js'});require("view/collect/component/video/index.js");$gwx3_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_34 || [];
function gz$gwx3_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'collect'])
Z(z[0])
Z([[7],[3,'showEdit']])
Z([3,'cnt'])
Z([[2,'!'],[[7],[3,'isEditing']]])
Z([3,'changeCurrentMenu'])
Z([[7],[3,'current']])
Z([[7],[3,'switchMenus']])
Z([3,'list-box'])
Z([[2,'==='],[[7],[3,'current']],[1,'series']])
Z([3,'jumpToNext'])
Z([3,'selectItems'])
Z([[7],[3,'isEditing']])
Z([[6],[[7],[3,'series']],[3,'list']])
Z([[7],[3,'pageLoading']])
Z([[2,'==='],[[7],[3,'current']],[1,'article']])
Z(z[11])
Z(z[12])
Z(z[13])
Z([[6],[[7],[3,'article']],[3,'list']])
Z(z[15])
Z([[2,'==='],[[7],[3,'current']],[1,'videos']])
Z(z[11])
Z(z[12])
Z(z[13])
Z([[6],[[7],[3,'videos']],[3,'list']])
Z(z[15])
Z([[2,'==='],[[7],[3,'current']],[1,'chejiahao']])
Z(z[11])
Z(z[12])
Z(z[13])
Z([[6],[[7],[3,'chejiahao']],[3,'list']])
Z(z[15])
Z([[2,'==='],[[7],[3,'current']],[1,'club']])
Z(z[11])
Z(z[12])
Z(z[13])
Z([[6],[[7],[3,'club']],[3,'list']])
Z(z[15])
Z([[2,'==='],[[7],[3,'current']],[1,'travel']])
Z(z[11])
Z(z[12])
Z(z[13])
Z([[6],[[7],[3,'travel']],[3,'list']])
Z([[6],[[7],[3,'travel']],[3,'pageEnd']])
Z(z[15])
Z([[2,'==='],[[7],[3,'current']],[1,'koubei']])
Z(z[11])
Z(z[12])
Z(z[13])
Z([[6],[[7],[3,'koubei']],[3,'list']])
Z(z[15])
Z(z[13])
Z([3,'cancelSelected'])
Z([3,'selectAllItems'])
Z([3,'deleteSelected'])
Z([[7],[3,'checkedAll']])
Z([[7],[3,'checkedNum']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_34=true;
var x=['./view/collect/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_34_1()
var fWK=_mz(z,'app-navigation',['back',0,'from',1,'home',1],[],e,s,gg)
var cXK=_v()
_(fWK,cXK)
if(_oz(z,3,e,s,gg)){cXK.wxVkey=1
}
cXK.wxXCkey=1
_(r,fWK)
var hYK=_n('view')
_rz(z,hYK,'class',4,e,s,gg)
var oZK=_v()
_(hYK,oZK)
if(_oz(z,5,e,s,gg)){oZK.wxVkey=1
var c1K=_mz(z,'switchTabs',['bind:nav',6,'current',1,'items',2],[],e,s,gg)
_(oZK,c1K)
}
var o2K=_n('view')
_rz(z,o2K,'class',9,e,s,gg)
var l3K=_v()
_(o2K,l3K)
if(_oz(z,10,e,s,gg)){l3K.wxVkey=1
var o0K=_mz(z,'series',['bind:jump',11,'bind:select',1,'isEditing',2,'items',3,'pageLoading',4],[],e,s,gg)
_(l3K,o0K)
}
var a4K=_v()
_(o2K,a4K)
if(_oz(z,16,e,s,gg)){a4K.wxVkey=1
var fAL=_mz(z,'article',['bind:jump',17,'bind:select',1,'isEditing',2,'items',3,'pageLoading',4],[],e,s,gg)
_(a4K,fAL)
}
var t5K=_v()
_(o2K,t5K)
if(_oz(z,22,e,s,gg)){t5K.wxVkey=1
var cBL=_mz(z,'videos',['bind:jump',23,'bind:select',1,'isEditing',2,'items',3,'pageLoading',4],[],e,s,gg)
_(t5K,cBL)
}
var e6K=_v()
_(o2K,e6K)
if(_oz(z,28,e,s,gg)){e6K.wxVkey=1
var hCL=_mz(z,'chejiahao',['bind:jump',29,'bind:select',1,'isEditing',2,'items',3,'pageLoading',4],[],e,s,gg)
_(e6K,hCL)
}
var b7K=_v()
_(o2K,b7K)
if(_oz(z,34,e,s,gg)){b7K.wxVkey=1
var oDL=_mz(z,'club',['bind:jump',35,'bind:select',1,'isEditing',2,'items',3,'pageLoading',4],[],e,s,gg)
_(b7K,oDL)
}
var o8K=_v()
_(o2K,o8K)
if(_oz(z,40,e,s,gg)){o8K.wxVkey=1
var cEL=_mz(z,'travel',['bind:jump',41,'bind:select',1,'isEditing',2,'items',3,'pageEnd',4,'pageLoading',5],[],e,s,gg)
_(o8K,cEL)
}
var x9K=_v()
_(o2K,x9K)
if(_oz(z,47,e,s,gg)){x9K.wxVkey=1
var oFL=_mz(z,'koubei',['bind:jump',48,'bind:select',1,'isEditing',2,'items',3,'pageLoading',4],[],e,s,gg)
_(x9K,oFL)
}
l3K.wxXCkey=1
l3K.wxXCkey=3
a4K.wxXCkey=1
a4K.wxXCkey=3
t5K.wxXCkey=1
t5K.wxXCkey=3
e6K.wxXCkey=1
e6K.wxXCkey=3
b7K.wxXCkey=1
b7K.wxXCkey=3
o8K.wxXCkey=1
o8K.wxXCkey=3
x9K.wxXCkey=1
x9K.wxXCkey=3
_(hYK,o2K)
oZK.wxXCkey=1
oZK.wxXCkey=3
_(r,hYK)
var oVK=_v()
_(r,oVK)
if(_oz(z,53,e,s,gg)){oVK.wxVkey=1
var lGL=_mz(z,'footer',['bind:cancel',54,'bind:confirm',1,'bind:delete',2,'selectedAll',3,'selectedNum',4],[],e,s,gg)
_(oVK,lGL)
}
oVK.wxXCkey=1
oVK.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/collect/index.wxml'] = [$gwx3_XC_34, './view/collect/index.wxml'];else __wxAppCode__['view/collect/index.wxml'] = $gwx3_XC_34( './view/collect/index.wxml' );
	;__wxRoute = "view/collect/index";__wxRouteBegin = true;__wxAppCurrentFile__="view/collect/index.js";define("view/collect/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/toConsumableArray"),t=require("../../@babel/runtime/helpers/defineProperty"),i=n(require("../../utils/debounce.js")),a=n(require("../../service/collect.js"));function n(e){return e&&e.__esModule?e:{default:e}}var c=getApp().globalData.navigationBarHeight,o=[{text:"车系",value:"series",typeid:-100,eventid:"auto_collect_tab_chexi_click",pgname:"view/collect/index/chexi",eventPv:"auto_mini_mine_my_collect_car_pv"},{text:"文章",value:"article",typeid:5,eventid:"auto_collect_tab_wenzhang_click",pgname:"view/collect/index/wenzhang",eventPv:"auto_mini_mine_my_collect_article_pv"},{text:"视频",value:"videos",typeid:12,eventid:"auto_collect_tab_shipin_click",pgname:"view/collect/index/shipin",eventPv:"auto_mini_mine_my_collect_video_pv"},{text:"帖子",value:"club",typeid:1,eventid:"auto_collect_tab_tiezi_click",pgname:"view/collect/index/tiezi",eventPv:"auto_mini_mine_my_collect_post_pv"},{text:"自驾游",value:"travel",typeid:-101,eventid:"auto_collect_tab_zijiayou_click",pgname:"view/collect/index/zijiayou",eventPv:"auto_mini_mine_my_collect_tarvel_pv"},{text:"口碑",value:"koubei",typeid:11,eventid:"auto_collect_tab_koubei_click",pgname:"view/collect/index/koubei",eventPv:"auto_mini_mine_my_collect_koubei_pv"}];Page({data:{navigationBarHeight:c,switchMenus:o,current:o[0].value,pageLoading:!1,showEdit:!1,isEditing:!1,checkedNum:0,checkedAll:0,checkedIds:[],series:{list:[]},article:{list:[]},videos:{list:[]},chejiahao:{list:[]},club:{list:[]},koubei:{list:[]},travel:{pageIndex:1,pageSize:20,pageEnd:!1,list:[]}},onLoad:function(e){getApp().ah_stat().Page.init(e),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_mine_my_collect_pv"),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_mine_my_collect_car_pv"),this.getBaseData({value:"series"})},onReachBottom:function(){var e=this.data,t=e.isEditing,i=e.pageLoading,a=e.current,n=e.travel.pageEnd;if("travel"===a&&!i&&!n){if(t)return void console.log("正在编辑");this.getBaseData({value:"travel"})}},editClick:(0,i.default)((function(){wx.pageScrollTo({scrollTop:0,duration:0}),this.setData({isEditing:!0})}),300),cancelEdit:(0,i.default)((function(){wx.pageScrollTo({scrollTop:0,duration:0}),this.setData({isEditing:!1,checkedNum:0,checkedAll:0,checkedIds:[]})}),300),selectItems:function(e){var t=e.detail,i=t.checkedNum,a=t.checkedAll,n=t.checkedIds;console.log(e,"---event"),this.setData({checkedNum:i,checkedAll:a,checkedIds:n})},selectAllItems:function(){var e=this.data.current,i=this.data[e].list;i.forEach((function(e){return e.checked=!0})),this.setData(t({},"".concat(e,".list"),i))},cancelSelected:(0,i.default)((function(){var e=this.data.current,i=this.data[e].list;i.forEach((function(e){return e.checked=!1})),this.setData(t({},"".concat(e,".list"),i))}),300),deleteSelected:(0,i.default)((function(){var e,i,n=this.data,c=n.current,o=n.switchMenus,l=n.checkedIds,s=n.checkedAll,d=o.filter((function(e){return e.value===c}))[0];switch(d.value){case"series":!function(e,t){var i=[];wx.showLoading({title:"正在删除"}),console.log(t,"----items"),t.length&&t[0].carnum&&(i=t.map((function(e){return e.carnum})));a.default.removeSeries((i.length?i:t).join(",")).then((function(t){e.setData({"series.list":t,showEdit:t.length>0},(function(){e.cancelEdit(),wx.hideLoading(),wx.showToast({icon:"success",title:"删除成功"})}))})).catch((function(e){console.error(e),wx.hideLoading(),wx.showToast({icon:"none",title:"删除失败"})}))}(this,l);break;case"travel":e=this,i=l,wx.showLoading({title:"正在删除"}),a.default.removeTravel(i).then((function(i){e.setData(t(t({},"travel.list",i),"showEdit",i.length>0),(function(){e.cancelEdit(),wx.hideLoading(),wx.showToast({icon:"success",title:"删除成功"})}))})).catch((function(e){console.log(e),wx.hideLoading(),wx.showToast({icon:"none",title:"删除失败"})}));break;default:!function(e,i,n){wx.showLoading({title:"正在删除"}),a.default.removeList(i).then((function(i){e.setData(t(t({},"".concat(n.value,".list"),i),"showEdit",i.length>0),(function(){e.cancelEdit(),wx.hideLoading(),wx.showToast({icon:"success",title:"删除成功"})}))})).catch((function(e){console.error(e),wx.hideLoading(),wx.showToast({icon:"none",title:"删除失败"})}))}(this,l,d)}s&&this.cancelEdit()}),300),jumpToNext:(0,i.default)((function(e){var t=e.detail.url;t?wx.navigateTo({url:t}):wx.showToast({icon:"none",title:"暂不支持查看"})}),300),changeCurrentMenu:(0,i.default)((function(e){var t=this,i=this.data.current,a=e.detail,n=a.value,c=a.typeid,o=a.eventPv;n!==i&&(getApp().AH_STAT.Event.stat("evt","pv",o),this.setData({current:n,showEdit:!1},(function(){wx.pageScrollTo({scrollTop:0,duration:0}),"travel"===n&&t.setData({travel:{pageIndex:1,pageSize:20,pageEnd:!1,list:[]}}),t.getBaseData({value:n,typeid:c})})))}),300),getBaseData:function(i){switch(this.setData({pageLoading:!0}),wx.showLoading({title:"加载中"}),i.value){case"series":n=this,a.default.getSeriesList().then((function(e){n.setData({"series.list":e,pageLoading:!1,showEdit:e.length>0},(function(){wx.hideLoading()}))})).catch((function(e){console.error(e),wx.hideLoading()}));break;case"travel":!function(t){var i=t.data.travel,n=i.pageIndex,c=i.pageSize,o=i.list;a.default.getTravelerList({typeid:0,pageIndex:n,pageSize:c}).then((function(i){var a=[].concat(e(o),e(i));t.setData({"travel.list":a,"travel.pageIndex":i.length<c?n:n+1,"travel.pageEnd":i.length<c,pageLoading:!1,showEdit:a.length>0},(function(){wx.hideLoading()}))})).catch((function(e){console.error(e),wx.hideLoading()}))}(this);break;default:!function(e,i){a.default.getList(i).then((function(a){var n="";switch(parseInt(i)){case 5:n="article.list";break;case 12:n="videos.list";break;case 14:n="chejiahao.list";break;case 1:n="club.list";break;case 11:n="koubei.list"}e.setData(t(t(t({},n,a),"pageLoading",!1),"showEdit",a.length>0),(function(){wx.hideLoading()}))})).catch((function(e){console.error(e),wx.hideLoading()}))}(this,i.typeid)}var n}});
},{isPage:true,isComponent:true,currentFile:'view/collect/index.js'});require("view/collect/index.js");$gwx3_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_35 || [];
function gz$gwx3_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([[7],[3,'title']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_35=true;
var x=['./view/components/custom-actionsheet/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_35_1()
var tIL=_n('pop-up')
_rz(z,tIL,'show',0,e,s,gg)
var eJL=_v()
_(tIL,eJL)
if(_oz(z,1,e,s,gg)){eJL.wxVkey=1
}
eJL.wxXCkey=1
_(r,tIL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/components/custom-actionsheet/index.wxml'] = [$gwx3_XC_35, './view/components/custom-actionsheet/index.wxml'];else __wxAppCode__['view/components/custom-actionsheet/index.wxml'] = $gwx3_XC_35( './view/components/custom-actionsheet/index.wxml' );
	;__wxRoute = "view/components/custom-actionsheet/index";__wxRouteBegin = true;__wxAppCurrentFile__="view/components/custom-actionsheet/index.js";define("view/components/custom-actionsheet/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{show:{type:Boolean,value:!1},list:{type:Object,value:[]},title:String},data:{},methods:{onCloseSheet:function(){this.triggerEvent("close")},handleItem:function(e){var t=e.currentTarget.dataset,i=t.item,n=t.index;this.triggerEvent("click",{item:i,index:n}),this.onCloseSheet()}}});
},{isPage:false,isComponent:true,currentFile:'view/components/custom-actionsheet/index.js'});require("view/components/custom-actionsheet/index.js");$gwx3_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_36 || [];
function gz$gwx3_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'浏览历史'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_36=true;
var x=['./view/history/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_36_1()
var oLL=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,oLL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/history/index.wxml'] = [$gwx3_XC_36, './view/history/index.wxml'];else __wxAppCode__['view/history/index.wxml'] = $gwx3_XC_36( './view/history/index.wxml' );
	;__wxRoute = "view/history/index";__wxRouteBegin = true;__wxAppCurrentFile__="view/history/index.js";define("view/history/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../service/favorite");Page({data:{editor:!1,list:[],isIphoneX:getApp().globalData.isIphoneX,navigationBarHeight:getApp().globalData.navigationBarHeight},onLoad:function(t){getApp().ah_stat().Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_mine_my_history_pv")},onShow:function(){console.log(t.getAllHistorySeriesItems());var e=t.getAllHistorySeriesItems();e.forEach((function(t){t.price="暂无"!=t.price&&"暂无报价"!=t.price?t.price.replace("万","")+"万":t.price})),this.setData({list:e})},tapEditor:function(e){var i=e.target.dataset.action;if("editor"===i)this.setData({editor:!0});else if("delete"===i){var a=[],r=this.data.list.filter((function(e){return e.checked&&(a.push(e.id),t.removeHistorySeries(e.id)),!e.checked}));if(!a.length)return void wx.showModal({title:"提示",content:"请选择要删除的车型",showCancel:!1});console.log("删除项 id：",a),this.setData({editor:!1,list:r})}else if("cancel"===i){var o=this.data.list.map((function(t){return t.checked=!1,t}));this.setData({editor:!1,list:o})}},tapChangeItem:function(t){var e=t.detail.value,i=this.data.list.map((function(t){var i=-1!==e.indexOf(t.id.toString());return t.checked=i,t}));this.setData({list:i})},tapGotoView:function(t){if(!this.data.editor){var e=t.currentTarget.dataset.id,i="/car-package/pages/series/index?seriesid=".concat(e);wx.redirectTo({url:i})}},scrollToLower:function(t){console.log(t)}});
},{isPage:true,isComponent:true,currentFile:'view/history/index.js'});require("view/history/index.js");$gwx3_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_37 || [];
function gz$gwx3_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_37=true;
var x=['./view/home/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_37_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/home/index.wxml'] = [$gwx3_XC_37, './view/home/index.wxml'];else __wxAppCode__['view/home/index.wxml'] = $gwx3_XC_37( './view/home/index.wxml' );
	;__wxRoute = "view/home/index";__wxRouteBegin = true;__wxAppCurrentFile__="view/home/index.js";define("view/home/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../utils/util.js");getApp();Page({data:{},onLoad:function(e){getApp().ah_stat().Page.init(),e=a.handleParameters(e);var t=a.setQueryParam(e);wx.reLaunch({url:"/pages/home/index".concat(t)})}});
},{isPage:true,isComponent:true,currentFile:'view/home/index.js'});require("view/home/index.js");$gwx3_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_38 || [];
function gz$gwx3_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_38=true;
var x=['./view/index/brand/list.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_38_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/index/brand/list.wxml'] = [$gwx3_XC_38, './view/index/brand/list.wxml'];else __wxAppCode__['view/index/brand/list.wxml'] = $gwx3_XC_38( './view/index/brand/list.wxml' );
	;__wxRoute = "view/index/brand/list";__wxRouteBegin = true;__wxAppCurrentFile__="view/index/brand/list.js";define("view/index/brand/list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a,e=(a=require("../../../utils/util.js"))&&a.__esModule?a:{default:a};Page({onLoad:function(a){getApp().globalCurrentPageStatus()?getApp().globalCutOutShareAction(this,"/car-package/pages/brand/index"):wx.redirectTo({url:"/car-package/pages/brand/index".concat(e.default.setQueryParam(a))})}});
},{isPage:true,isComponent:true,currentFile:'view/index/brand/list.js'});require("view/index/brand/list.js");$gwx3_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_39 || [];
function gz$gwx3_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_39=true;
var x=['./view/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_39_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/index/index.wxml'] = [$gwx3_XC_39, './view/index/index.wxml'];else __wxAppCode__['view/index/index.wxml'] = $gwx3_XC_39( './view/index/index.wxml' );
	;__wxRoute = "view/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="view/index/index.js";define("view/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../utils/util.js");getApp();Page({data:{},onLoad:function(e){getApp().ah_stat().Page.init(),e=a.handleParameters(e);var t=a.setQueryParam(e);wx.reLaunch({url:"/pages/index/index".concat(t)})}});
},{isPage:true,isComponent:true,currentFile:'view/index/index.js'});require("view/index/index.js");$gwx3_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_40 || [];
function gz$gwx3_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_40=true;
var x=['./view/koubei/detail/detail.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_40_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/koubei/detail/detail.wxml'] = [$gwx3_XC_40, './view/koubei/detail/detail.wxml'];else __wxAppCode__['view/koubei/detail/detail.wxml'] = $gwx3_XC_40( './view/koubei/detail/detail.wxml' );
	;__wxRoute = "view/koubei/detail/detail";__wxRouteBegin = true;__wxAppCurrentFile__="view/koubei/detail/detail.js";define("view/koubei/detail/detail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,a=(e=require("../../../utils/util.js"))&&e.__esModule?e:{default:e};Page({onLoad:function(e){getApp().globalCurrentPageStatus()?getApp().globalCutOutShareAction(this,"/detailpackage/pages/koubei-detail/index"):wx.redirectTo({url:"/detailpackage/pages/koubei-detail/index".concat(a.default.setQueryParam(e))})}});
},{isPage:true,isComponent:true,currentFile:'view/koubei/detail/detail.js'});require("view/koubei/detail/detail.js");$gwx3_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_41 || [];
function gz$gwx3_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'rgba(255,255,255,0)'])
Z(z[0])
Z([3,''])
Z([3,'wxLoginTap'])
Z([3,'btn-sty'])
Z([[7],[3,'isChecked']])
Z([1,'rgba(0, 0, 0, 0.5)'])
Z([1,false])
Z([3,'popup-login'])
Z([[7],[3,'showPop']])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_41=true;
var x=['./view/login/authorize/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_41_1()
var oRL=_mz(z,'app-navigation',['back',0,'background',1,'home',1,'title',2],[],e,s,gg)
_(r,oRL)
var cSL=_mz(z,'view',['bindtap',4,'class',1],[],e,s,gg)
var oTL=_v()
_(cSL,oTL)
if(_oz(z,6,e,s,gg)){oTL.wxVkey=1
}
oTL.wxXCkey=1
_(r,cSL)
var lUL=_mz(z,'pop-up',['background',7,'backgroundClick',1,'id',2,'show',3],[],e,s,gg)
_(r,lUL)
var aVL=_n('app-privacy-setting')
_rz(z,aVL,'id',11,e,s,gg)
_(r,aVL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/login/authorize/index.wxml'] = [$gwx3_XC_41, './view/login/authorize/index.wxml'];else __wxAppCode__['view/login/authorize/index.wxml'] = $gwx3_XC_41( './view/login/authorize/index.wxml' );
	;__wxRoute = "view/login/authorize/index";__wxRouteBegin = true;__wxAppCurrentFile__="view/login/authorize/index.js";define("view/login/authorize/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=d(require("../../../utils/debounce.js")),r=d(require("../../../utils/aes.js")),i=d(require("../../../service/user.js")),o=d(require("../../../utils/util.js")),s=d(require("../../../utils/cache/cacheutil.js")),c=d(require("../../../utils/dayjs.js")),u=require("../../../service/getWxOpenId");function d(e){return e&&e.__esModule?e:{default:e}}function l(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";return"che168"===e?"https://topicm.che168.com/TopicApp/2021/miniRedirect.html":"https://quickapp-h5.autohome.com.cn/assets/miniRedirect.html"}function p(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",a=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"",n=l(e),i="_sessionFromMini",o=r.default.AES.encrypt(t,r.default.enc.Utf8.parse(i),{iv:r.default.enc.Utf8.parse("0000000000000000"),mode:r.default.mode.CBC,padding:r.default.pad.Pkcs7}).toString(),s=encodeURIComponent(o.trim().replace(/[\r\n]/g,""));return a?"".concat(n,"?_r=").concat(Math.random().toFixed(8),"&type=wxMiniprogram&sessionLogin=").concat(s,"&returnUrl=").concat(a):"".concat(n,"?_r=").concat(Math.random().toFixed(8),"&type=wxMiniprogram&delta=1&sessionLogin=").concat(s)}function g(e){try{var t=getCurrentPages();if(t.length<2)return;var a=t[t.length-2];(a.data.needLoginBackReload||e)&&(a.loginBackReload(),e&&a.setData({reloadAction:!0}))}catch(e){}}Page({data:{isChecked:!1,sessionKey:0,openFrom:"",needSession:"",locationUrl:"",showPop:!1},onLoad:function(e){getApp().ah_stat().Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_mine_login_authorize_pv"),this.data.openFrom=e.openFrom||"",this.data.statArgv=e.statArgv||"",this.data.needSession=e.needSession||"",this.data.locationUrl=e.locationUrl||"",this.data.backReload=e.backReload?parseInt(e.backReload):"";var t=wx.getStorageSync(s.default.MineRedirectLogin),a=(0,c.default)().format("YYYYMMDD");(!t||t&&t.time!==(0,c.default)().format("YYYY-MM-DD"))&&s.default.put(s.default.MineRedirectLogin,a,-1),this.wxLogin()},checkRead:(0,n.default)((function(){var e=this.data.isChecked;this.setData({isChecked:!e})}),300),navigatorTo:(0,n.default)((function(e){var t=e.currentTarget.dataset.url;wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent(t))})}),300),goLoginPage:(0,n.default)((function(){getApp().ah_stat().Event.stat("evt","click","wxapp_oauthpage_phonelogin_click");var e=this.data,t=e.openFrom,a=e.statArgv,n=e.isChecked,r=e.backReload,i=e.locationUrl,s=e.needSession,c=o.default.setQueryParam({openFrom:t,statArgv:a,locationUrl:i,needSession:s,backReload:r,agreementChecked:n?1:0});wx.redirectTo({url:"/view/login/login".concat(c)})}),300),wxLogin:function(){var e=this;return a(t().mark((function a(){var n;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,(0,u.getSessionKey)();case 2:n=t.sent,e.data.sessionKey=n;case 4:case"end":return t.stop()}}),a)})))()},getPhoneNumber:function(e){e.detail.iv&&this.loginAuthorize(e)},loginAuthorize:function(e){var n=this;return a(t().mark((function a(){var r,o,s,c,u,d,l,h,f;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=n.data,o=r.openFrom,s=r.backReload,c=r.sessionKey,u=r.needSession,d=r.locationUrl,t.next=3,i.default.appAuthorize(e.detail,c);case 3:if(l=t.sent){t.next=8;break}return wx.showToast({icon:"none",title:"系统开了小差~再试一次吧"}),n.wxLogin(),t.abrupt("return");case 8:if(n.loginSuccessStat(l.userid),g(s),n.setData({showPop:!1}),u){t.next=14;break}return wx.navigateBack(),t.abrupt("return");case 14:if(!o||"che168"!==o){t.next=19;break}return h=p(o,data.sessionLogin),d&&(h=p(o,data.sessionLogin,d)),wx.redirectTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent(h))}),t.abrupt("return");case 19:if(!d){t.next=22;break}return wx.redirectTo({url:"/package/pages/h5/index/index?needlogin=1&url=".concat(d)}),t.abrupt("return");case 22:f=p(o,l.session),wx.redirectTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent(f))});case 24:case"end":return t.stop()}}),a)})))()},loginSuccessStat:function(t){var a=this.data,n=a.statArgv,r=a.locationUrl,i=getCurrentPages(),o={userid:t};i.length>1&&!r&&(o.page=i[i.length-2].route),n&&(o=e(e({},JSON.parse(n)),o)),getApp().AH_STAT.Event.stat("evt","click","auto_login_success_click",o)},closePop:function(){this.setData({showPop:!1})},wxLoginTap:function(){var e=this.data.isChecked;getApp().ah_stat().Event.stat("evt","click","wxapp_oauthpage_authorize_click"),e||this.setData({showPop:!0})}});
},{isPage:true,isComponent:true,currentFile:'view/login/authorize/index.js'});require("view/login/authorize/index.js");$gwx3_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_42 || [];
function gz$gwx3_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'登录'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_42=true;
var x=['./view/login/check-code/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_42_1()
var eXL=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,eXL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/login/check-code/index.wxml'] = [$gwx3_XC_42, './view/login/check-code/index.wxml'];else __wxAppCode__['view/login/check-code/index.wxml'] = $gwx3_XC_42( './view/login/check-code/index.wxml' );
	;__wxRoute = "view/login/check-code/index";__wxRouteBegin = true;__wxAppCurrentFile__="view/login/check-code/index.js";define("view/login/check-code/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/objectSpread2"),e=r(require("../../../requests/request.js")),n=r(require("../../../utils/debounce.js")),a=r(require("../../../utils/aes.js")),o=r(require("../../../service/user.js")),i=r(require("../../../utils/util.js"));function r(t){return t&&t.__esModule?t:{default:t}}var c="";function s(t){for(var e="",n=t.split(""),a=t.length,o=0;o<a;o++){var i=n[o];o>2&&o<7&&(i="*"),e+=i}return e}Page({data:{noauth:!1,isTiming:!1,countDown:60,phoneNumber:"",phoneCode:"",isChecked:!1,backReload:!1},onLoad:function(t){getApp().AH_STAT.Event.stat("evt","pv","auto_mini_mine_login_code_pv");var e=t.phone,n=t.noauth,a=t.locationUrl,o=t.statArgv;this.setData({phoneNumber:e,phoneStr:s(e),noauth:!!n&&1===parseInt(n),locationUrl:a||"",statArgv:o||"",backReload:t.backReload||!1})},onReady:function(){c="",this.countDownStart()},onHide:function(){},onUnload:function(){this.countDownEnd()},cinPhoneCode:function(t){this.setData({phoneCode:t.detail.value||""})},checkRead:(0,n.default)((function(){var t=this.data.isChecked;this.setData({isChecked:!t})}),300),navigatorTo:(0,n.default)((function(t){var e=t.currentTarget.dataset.url;wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(e)})}),300),countDownStart:function(){var t=this;this.setData({isTiming:!0}),c=setInterval((function(){var e=t.data.countDown||60;e<=1?t.countDownEnd():t.setData({countDown:"".concat(e-1)})}),1e3)},countDownEnd:function(){this.setData({isTiming:!1,countDown:60}),clearInterval(c)},getCode:(0,n.default)((function(){var t,n,a=this,o=this.data.phoneNumber;(t=o,n={data:{mobile:i.default.encode64(t.toString()),validType:13}},new Promise((function(t,a){e.default.getCode(n).then((function(e){0===e.returncode?t():a(e.message)})).catch((function(){a("获取失败，请重新获取")}))}))).then((function(){a.countDownStart()})).catch((function(t){console.warn(t),wx.showToast({icon:"none",title:t})}))}),300),getUserInfo:function(){var t=this;wx.getUserProfile({desc:"用于展示用户基本信息",success:function(e){o.default.getUserInfo(e).then((function(){t.tapLoginAction({target:{dataset:{status:"signIn"}}})}))},fail:function(e){o.default.getUserInfo().then((function(){t.tapLoginAction({target:{dataset:{status:"signIn"}}})}))}})},tapLoginAction:function(e){var n=this,r=this.data,c=r.statArgv,s=r.locationUrl,u=r.phoneNumber,d=r.phoneCode,l=r.noauth;if(!r.isChecked||d.length<6)return!1;if(/^\d{6}$/.test(d)){var f=getCurrentPages();o.default.login(u,d,l).then((function(e){i.default.bindUserInfo();var o={userid:e.userid};try{s||(o.page=f[f.length-2].route)}catch(t){}c&&(o=t(t({},JSON.parse(c)),o)),getApp().AH_STAT.Event.stat("evt","click","auto_login_success_click",o),function(t){var e=getCurrentPages();if(e.length>2){var n=e[e.length-3];(n.data.needLoginBackReload||t&&"false"!=t)&&n.loginBackReload()}}(n.data.backReload);var r=function(t,e){var n="_sessionFromMini",o=a.default.AES.encrypt(t,a.default.enc.Utf8.parse(n),{iv:a.default.enc.Utf8.parse("0000000000000000"),mode:a.default.mode.CBC,padding:a.default.pad.Pkcs7}).toString(),i=a.default.AES.decrypt(o,a.default.enc.Utf8.parse(n),{iv:a.default.enc.Utf8.parse("0000000000000000"),mode:a.default.mode.CBC,padding:a.default.pad.Pkcs7}).toString(a.default.enc.Utf8);console.log("加密",t,"解密",i);var r=encodeURIComponent(o.trim().replace(/[\r\n]/g,""));if(e)return"https://quickapp-h5.autohome.com.cn/assets/miniRedirect.html?_r=".concat(Math.random().toFixed(8),"&type=wxMiniprogram&sessionLogin=").concat(r,"&returnUrl=").concat(e);return"https://quickapp-h5.autohome.com.cn/assets/miniRedirect.html?_r=".concat(Math.random().toFixed(8),"&type=wxMiniprogram&delta=2&sessionLogin=").concat(r)}(e.session);s?wx.redirectTo({url:"/package/pages/h5/index/index?needlogin=1&url=".concat(s)}):wx.redirectTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent(r))})})).catch((function(t){console.error(t),wx.showToast({icon:"none",title:t})}))}else wx.showToast({title:"验证码不正确",icon:"none",mask:!0})}});
},{isPage:true,isComponent:true,currentFile:'view/login/check-code/index.js'});require("view/login/check-code/index.js");$gwx3_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_43 || [];
function gz$gwx3_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'登录'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_43=true;
var x=['./view/login/login.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_43_1()
var oZL=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,oZL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/login/login.wxml'] = [$gwx3_XC_43, './view/login/login.wxml'];else __wxAppCode__['view/login/login.wxml'] = $gwx3_XC_43( './view/login/login.wxml' );
	;__wxRoute = "view/login/login";__wxRouteBegin = true;__wxAppCurrentFile__="view/login/login.js";define("view/login/login.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/objectSpread2"),t=require("../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../@babel/runtime/helpers/asyncToGenerator"),a=s(require("../../requests/request.js")),r=s(require("../../utils/debounce.js")),o=s(require("../../utils/aes.js")),i=s(require("../../utils/util.js")),c=s(require("../../service/user"));function s(e){return e&&e.__esModule?e:{default:e}}function u(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";return"che168"===e?"https://topicm.che168.com/TopicApp/2021/miniRedirect.html":"https://quickapp-h5.autohome.com.cn/assets/miniRedirect.html"}function d(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"",a=u(e),r="_sessionFromMini",i=o.default.AES.encrypt(t,o.default.enc.Utf8.parse(r),{iv:o.default.enc.Utf8.parse("0000000000000000"),mode:o.default.mode.CBC,padding:o.default.pad.Pkcs7}).toString(),c=encodeURIComponent(i.trim().replace(/[\r\n]/g,""));return n?"".concat(a,"?_r=").concat(Math.random().toFixed(8),"&type=wxMiniprogram&sessionLogin=").concat(c,"&returnUrl=").concat(n):"".concat(a,"?_r=").concat(Math.random().toFixed(8),"&type=wxMiniprogram&delta=1&sessionLogin=").concat(c)}function l(e){try{var t=getCurrentPages();if(t.length<2)return;var n=t[t.length-2];(n.data.needLoginBackReload||e)&&(n.loginBackReload(),e&&n.setData({reloadAction:!0}))}catch(e){}}Page({data:{isChecked:!1,phoneNumber:"",codeGeting:!1,codeCountNumber:60,codeInputFocus:!1,backReload:!1,openFrom:"",needSession:"",locationUrl:"",nativeUrl:"",statArgv:""},onLoad:function(e){getApp().ah_stat().Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_mine_login_phone_pv"),this.data.openFrom=e.openFrom||"",this.data.locationUrl=e.locationUrl||"",this.data.nativeUrl=e.nativeUrl?decodeURIComponent(e.nativeUrl):"",this.data.statArgv=e.statArgv||"",this.data.needSession=e.needSession||"",this.data.backReload=e.backReload||!1;var t=e.agreementChecked?parseInt(e.agreementChecked):0;this.setData({isChecked:t>0})},cinPhoneNumber:function(e){this.data.phoneNumber=e.detail.value},getCodeClick:(0,r.default)(function(){var e=n(t().mark((function e(n){var r,o,c,s,u,d,l,p=this;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=n.currentTarget.dataset.name,o=this.data,c=o.codeGeting,s=o.phoneNumber,u=o.codeCountNumber,!("again"===r&&u>0)){e.next=5;break}return console.log("再一次，正在获取了"),e.abrupt("return");case 5:if("init"!==r||!c){e.next=8;break}return console.log("第一次，正在获取了"),e.abrupt("return");case 8:if(d=i.default.regExpPhone(s),!(s.length<11||d)){e.next=12;break}return wx.showToast({mask:!0,icon:"none",title:d||"手机号码不正确"}),e.abrupt("return");case 12:return e.prev=12,e.next=15,a.default.getCode({data:{mobile:i.default.encode64(s),validType:getApp().globalData.registerClientType,clienttype:getApp().globalData.registerClientType}});case 15:if(!(l=e.sent).returncode){e.next=18;break}throw l;case 18:this.setData({codeGeting:!0,codeCountNumber:60,codeInputFocus:!0},(function(){p.countDownFunc()})),e.next=25;break;case 21:e.prev=21,e.t0=e.catch(12),console.error(e.t0),wx.showToast({icon:"none",title:"获取失败，请重新获取"});case 25:case"end":return e.stop()}}),e,this,[[12,21]])})));return function(t){return e.apply(this,arguments)}}(),300),countDownFunc:function(){var e=this,t=this.data.codeCountNumber;this.__countTimer&&clearTimeout(this.__countTimer),t&&(this.__countTimer=setTimeout((function(){e.setData({codeCountNumber:t-1},(function(){e.countDownFunc()}))}),1e3))},loginClick:(0,r.default)((function(e){var t=this,n=e.detail.value,a=n.phone,r=n.code;this.data.isChecked?this.loginFunc(a,r):wx.showModal({title:"温馨提示",content:"阅读并同意《用户协议》及《隐私政策》可以继续登录",success:function(e){e.confirm&&t.setData({isChecked:!0},(function(){t.loginFunc(a,r)}))}})}),300),loginFunc:function(e,a){var r=this;return n(t().mark((function n(){var o,i,s,u,p,h,g,f,m;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return o=r.data,i=o.openFrom,s=o.backReload,u=o.needSession,p=o.locationUrl,h=o.nativeUrl,t.next=3,c.default.appCodeLogin(e,a);case 3:if(g=t.sent){t.next=6;break}return t.abrupt("return");case 6:if(r.loginSuccessStat(g.userid),!h){t.next=10;break}return wx.redirectTo({url:h}),t.abrupt("return");case 10:if(l(s),u){t.next=14;break}return wx.navigateBack(),t.abrupt("return");case 14:if(!i||"che168"!==i){t.next=19;break}return f=d(i,data.sessionLogin),p&&(f=d(i,data.sessionLogin,p)),wx.redirectTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent(f))}),t.abrupt("return");case 19:if(!p){t.next=22;break}return wx.redirectTo({url:"/package/pages/h5/index/index?needlogin=1&url=".concat(p)}),t.abrupt("return");case 22:m=d(i,g.session),wx.redirectTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent(m))});case 24:case"end":return t.stop()}}),n)})))()},loginSuccessStat:function(t){var n=this.data,a=n.statArgv,r=n.locationUrl,o=getCurrentPages(),i={userid:t};o.length>1&&!r&&(i.page=o[o.length-2].route),a&&(i=e(e({},JSON.parse(a)),i)),getApp().AH_STAT.Event.stat("evt","click","auto_login_success_click",i)},checkReadClick:(0,r.default)((function(){this.setData({isChecked:!this.data.isChecked})})),navigatorToClick:(0,r.default)((function(e){var t=e.currentTarget.dataset.url;wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(t)})}),300)});
},{isPage:true,isComponent:true,currentFile:'view/login/login.js'});require("view/login/login.js");$gwx3_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_44 || [];
function gz$gwx3_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([[7],[3,'navigationHidden']])
Z([3,'品牌'])
Z([3,'viewScroll'])
Z([3,'page-wrap'])
Z([[2,'!=='],[[7],[3,'pageType']],[1,'condtion']])
Z([[6],[[7],[3,'intoView']],[3,'into']])
Z([a,[3,'top:'],[[7],[3,'navigationBarHeight']],[3,'px']])
Z([[7],[3,'selectBrand']])
Z([[10],[[7],[3,'toast']]])
Z([3,'react-toast'])
Z([[9],[[8],'networkAwait',[[7],[3,'networkAwait']]],[[8],'networkFailed',[[7],[3,'networkFailed']]]])
Z([3,'page-loading'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_44=true;
var x=['./view/select/brand.wxml','/tmpl/toast/react.wxml','/tmpl/loading/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_44_1()
var o2L=e_[x[0]].i
var f3L=_mz(z,'app-navigation',['back',0,'home',1,'navigationHidden',1,'title',2],[],e,s,gg)
_(r,f3L)
var c4L=_mz(z,'scroll-view',['scrollY',-1,'bindscroll',4,'class',1,'hidden',2,'scrollIntoView',3,'style',4],[],e,s,gg)
var h5L=_v()
_(c4L,h5L)
if(_oz(z,9,e,s,gg)){h5L.wxVkey=1
}
h5L.wxXCkey=1
_(r,c4L)
_ai(o2L,x[1],e_,x[0],6,2)
var o6L=_v()
_(r,o6L)
var c7L=_oz(z,11,e,s,gg)
var o8L=_gd(x[0],c7L,e_,d_)
if(o8L){
var l9L=_1z(z,10,e,s,gg) || {}
var cur_globalf=gg.f
o6L.wxXCkey=3
o8L(l9L,l9L,o6L,gg)
gg.f=cur_globalf
}
else _w(c7L,x[0],7,14)
_ai(o2L,x[2],e_,x[0],8,2)
var a0L=_v()
_(r,a0L)
var tAM=_oz(z,13,e,s,gg)
var eBM=_gd(x[0],tAM,e_,d_)
if(eBM){
var bCM=_1z(z,12,e,s,gg) || {}
var cur_globalf=gg.f
a0L.wxXCkey=3
eBM(bCM,bCM,a0L,gg)
gg.f=cur_globalf
}
else _w(tAM,x[0],9,14)
o2L.pop()
o2L.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/select/brand.wxml'] = [$gwx3_XC_44, './view/select/brand.wxml'];else __wxAppCode__['view/select/brand.wxml'] = $gwx3_XC_44( './view/select/brand.wxml' );
	;__wxRoute = "view/select/brand";__wxRouteBegin = true;__wxAppCurrentFile__="view/select/brand.js";define("view/select/brand.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../requests/request"),e=require("../../utils/club/web-client.js"),a=require("../../utils/util"),i=require("../../tmpl/toast/react"),s=[],n={show:!1,into:"",tips:"",list:[]},r={id:35,name:"阿斯顿·马丁"};["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"].forEach((function(t){var e={};e.into=t,e.list=[];for(var a=Math.floor(2+4*Math.random()),i=0;i<a;i++)e.list.push(r);s.push(e)})),n.list.push({into:"jump__star",name:"✰",tips:"✰"},{into:"jump__hot-brand",name:"热",tips:"热"}),s.forEach((function(t){n.list.push({into:"jump__list-brand_".concat(t.into),name:t.into,tips:t.into})}));var o=function(i){var s,n;i.query.ad&&(i.setData({source:i.query.ad}),i.event("qq_ad_show",{source:i.query.ad})),"bbs"==(n=i).data.type?e.pGet("v1/api/bbs/GetBrand_Searies_YYClub",{},(function(t){var e=[],a={};for(var i in console.log("11111",t.result),n.data.bbslist=t.result,t.result.forEach((function(t){a[t.firstletter]||(a[t.firstletter]=[]),a[t.firstletter].push({id:t.brandid,logo:t.brandimg,name:t.brandname})})),a)e.push({firstletter:i,branditems:a[i]});var s=e.map((function(t){return{into:"jump__list-brand_"+t.firstletter,name:t.firstletter,tips:t.firstletter}}));n.setData({brandItems:e,"intoView.list":s})})):Promise.all([t.getAllBrandList({data:{}})]).then((function(t){var e=t[0].result,i=e.map((function(t){return{into:"jump__list-brand_"+t.firstletter,name:t.firstletter,tips:t.firstletter}}));n.setData({brandItems:e,"intoView.list":i}),s?setTimeout((function(){wx.stopPullDownRefresh(),wx.hideToast()}),500):a.hideToastDelay()})).catch((function(t){a.error(t)})),function(e){t.getNewSeriesItems().then((function(t){if(0==t.returncode){var a=t.result.slice(0,8);e.setData({dataListNewCar:a}),setTimeout((function(){e.setData({networkAwait:!1,networkFailed:!1})}),500)}})).catch((function(t){a.error(t),e.setData({networkAwait:!1,networkFailed:!0})}))}(i)};Page({data:{networkAwait:!0,networkFailed:!1,pageType:"condtion",selected:{text:"全部条件",list:[],price:{value:null,text:null}},source:"",specCount:0,hotBrandItems:[],labelItems:[],brandItems:[],intoView:n,dataListPvRank:[],dataListNewCar:[],seriesItems:[],seriesCount:0,navigationBarHeight:getApp().globalData.navigationBarHeight,showAll:!1,selectBrand:!1},onShow:function(){this.setData({navigationHidden:!1,navigationBarHeight:getApp().globalData.navigationBarHeight})},onLoad:function(t){getApp().ah_stat().Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_tools_select_brand_pv",t),this.data.type=t.type,this.setData({showAll:t.showAll||!1,selectBrand:1==t.selectBrand}),this.query=t,o(this)},reloadData:function(){this.data.networkFailed&&(this.setData({networkAwait:!0,networkFailed:!1}),o(this))},viewScroll:function(t){try{!this.data.intoView.show&&t.detail.scrollTop>200?this.setData({"intoView.show":!0}):this.data.intoView.show&&t.detail.scrollTop<200&&this.setData({"intoView.show":!1})}catch(t){}},intoViewStart:function(t){var e=this;1===t.touches.length&&wx.createSelectorQuery?wx.createSelectorQuery().select(".quickjump").boundingClientRect((function(a){var i=a.height,s=e.data.intoView.list.length,n=i/s,r=Math.floor((t.touches[0].pageY-a.top)/n);r=(r=r<0?0:r)<s?r:s-1;var o=e.data.intoView.list[r],l=o.into,c=o.tips;e.setData({"intoView.into":l,"intoView.tips":c})})).exec():this.setData({"intoView.into":t.target.dataset.into,"intoView.tips":t.target.dataset.tips})},intoViewEnd:function(){var t=this;setTimeout((function(){t.setData({"intoView.tips":""})}),300)},tapBrandItem:function(t){var e=t.currentTarget.dataset,a=e.id,i=e.item;try{if(this.query&&this.query.selectBrand){wx.setStorage({key:"selBrand",data:i});var s=getCurrentPages();return s[s.length-2].setData({selBrand:i}),void wx.navigateBack({delta:1})}}catch(t){}if("bbs"==this.data.type)return this.data.bbslist.forEach((function(t){t.brandid==a&&(t=Object.assign(i,t),wx.setStorageSync("bbsBrand",t))})),void wx.navigateTo({url:"/view/select/series?type=bbs"});this.data.type?wx.navigateTo({url:"/view/select/series?id=".concat(a,"&type=").concat(this.data.type)}):wx.navigateTo({url:"/view/select/series?id=".concat(a,"&type=brand")}),console.log("品牌 id 为 ".concat(a))},tapBrandAll:function(){wx.setStorage({key:"selBrand",data:{}});var t=getCurrentPages();t[t.length-2].setData({selBrand:{}}),wx.navigateBack({delta:1})},tapBrandMask:function(){this.setData({series:[]})},tapSeries:function(t){var e=t.currentTarget.dataset.series;wx.navigateTo({url:"/view/select/series?seriesid=".concat(e,"&type=brand")})},bindBackCondtion:function(t){this.setData({pageType:"condtion"})},bindSeries:function(t){var e=t.currentTarget.dataset.series;wx.navigateTo({url:"/car-package/pages/series/index?seriesid="+e}),a.log(t.target.dataset,t.currentTarget.dataset)},showToast:i});
},{isPage:true,isComponent:true,currentFile:'view/select/brand.js'});require("view/select/brand.js");$gwx3_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_45 || [];
function gz$gwx3_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([[7],[3,'navigationHidden']])
Z([3,'选择车系'])
Z([[2,'!='],[[7],[3,'type']],[1,'bbs']])
Z([[2,'=='],[[7],[3,'type']],[1,'bbs']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_45=true;
var x=['./view/select/series.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_45_1()
var fGM=_mz(z,'app-navigation',['back',0,'home',1,'navigationHidden',1,'title',2],[],e,s,gg)
_(r,fGM)
var xEM=_v()
_(r,xEM)
if(_oz(z,4,e,s,gg)){xEM.wxVkey=1
}
var oFM=_v()
_(r,oFM)
if(_oz(z,5,e,s,gg)){oFM.wxVkey=1
}
xEM.wxXCkey=1
oFM.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/select/series.wxml'] = [$gwx3_XC_45, './view/select/series.wxml'];else __wxAppCode__['view/select/series.wxml'] = $gwx3_XC_45( './view/select/series.wxml' );
	;__wxRoute = "view/select/series";__wxRouteBegin = true;__wxAppCurrentFile__="view/select/series.js";define("view/select/series.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../requests/request"),e=require("../../utils/util.js"),a=require("../../tmpl/toast/react");Page({data:{series:[]},onShow:function(){this.setData({navigationHidden:!1,navigationBarHeight:getApp().globalData.navigationBarHeight})},onLoad:function(t){getApp().ah_stat().Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_tools_select_series_pv",t),this.setData({type:t.type}),"bbs"==t.type?this.getBBSSeriesList():(this.GetBrandList(t.id),wx.setNavigationBarTitle({title:"选择车系"}))},getBBSSeriesList:function(){var t;try{t=wx.getStorageSync("bbsBrand")}catch(t){}wx.setNavigationBarTitle({title:t.name}),this.setData({series:t})},tapBBSSeries:function(t){var e=t.currentTarget.dataset,a=e.id,i=e.name;wx.navigateTo({url:"/view/bbs/list?type=bbs&bbs=c&bbsid=".concat(a,"&bbsname=").concat(i)})},tapSeries:function(t){var e=t.currentTarget.dataset,a=e.id,i=e.name;wx.navigateTo({url:"/view/select/spec?id=".concat(a,"&name=").concat(i,"&type=").concat(this.data.type)})},GetBrandList:function(a){var i="",s={data:{brandid:a}},n=this;t.getSeriesItemsByBrand(s).then((function(t){if(0==t.returncode){var e=t.result;i=e.name||"汽车之家",wx.setNavigationBarTitle({title:i}),n.data.series=e.fctitems.map((function(t){return{id:t.id,name:t.name,list:t.seriesitems.map((function(t){return{id:t.id,name:t.name,image:t.logo,price:"暂无"==t.price?"暂无报价":t.price.replace(/万/gi,""),number:0}}))}})),n.setData({name:i,logo:e.logo,series:n.data.series})}})).catch((function(t){e.error(t),n.showToast({title:"加载失败"})}))},showToast:a});
},{isPage:true,isComponent:true,currentFile:'view/select/series.js'});require("view/select/series.js");$gwx3_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_46 || [];
function gz$gwx3_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([[7],[3,'navigationHidden']])
Z([3,'选择车型'])
Z([[2,'!'],[[7],[3,'showEmpty']]])
Z([[6],[[7],[3,'list1']],[3,'specgroup']])
Z([3,'name'])
Z([3,'sindex'])
Z([3,'sitem'])
Z([[6],[[7],[3,'item']],[3,'specitems']])
Z(z[7])
Z([[2,'=='],[[6],[[7],[3,'sitem']],[3,'isshow']],[1,1]])
Z([[6],[[7],[3,'list2']],[3,'specgroup']])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[7])
Z(z[11])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_46=true;
var x=['./view/select/spec.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_46_1()
var oJM=_mz(z,'app-navigation',['back',0,'home',1,'navigationHidden',1,'title',2],[],e,s,gg)
_(r,oJM)
var hIM=_v()
_(r,hIM)
if(_oz(z,4,e,s,gg)){hIM.wxVkey=1
var cKM=_v()
_(hIM,cKM)
var oLM=function(aNM,lMM,tOM,gg){
var bQM=_v()
_(tOM,bQM)
var oRM=function(oTM,xSM,fUM,gg){
var hWM=_v()
_(fUM,hWM)
if(_oz(z,11,oTM,xSM,gg)){hWM.wxVkey=1
}
hWM.wxXCkey=1
return fUM
}
bQM.wxXCkey=2
_2z(z,9,oRM,aNM,lMM,gg,bQM,'sitem','sindex','sindex')
return tOM
}
cKM.wxXCkey=2
_2z(z,5,oLM,e,s,gg,cKM,'item','index','name')
var oXM=_v()
_(hIM,oXM)
var cYM=function(l1M,oZM,a2M,gg){
var e4M=_v()
_(a2M,e4M)
var b5M=function(x7M,o6M,o8M,gg){
var c0M=_v()
_(o8M,c0M)
if(_oz(z,18,x7M,o6M,gg)){c0M.wxVkey=1
}
c0M.wxXCkey=1
return o8M
}
e4M.wxXCkey=2
_2z(z,16,b5M,l1M,oZM,gg,e4M,'sitem','sindex','sindex')
return a2M
}
oXM.wxXCkey=2
_2z(z,12,cYM,e,s,gg,oXM,'item','index','name')
}
else{hIM.wxVkey=2
}
hIM.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_46";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/select/spec.wxml'] = [$gwx3_XC_46, './view/select/spec.wxml'];else __wxAppCode__['view/select/spec.wxml'] = $gwx3_XC_46( './view/select/spec.wxml' );
	;__wxRoute = "view/select/spec";__wxRouteBegin = true;__wxAppCurrentFile__="view/select/spec.js";define("view/select/spec.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../requests/request"),e=require("../../utils/util.js"),s=require("../../tmpl/toast/react"),a=require("../../service/location.js");Page({data:{series:[],list1:"",list2:""},onShow:function(){this.setData({navigationHidden:!1,navigationBarHeight:getApp().globalData.navigationBarHeight})},onLoad:function(t){getApp().ah_stat().Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_tools_select_spec_pv",{seriesid:t.id}),this.data.seriesName=t.name,t.type&&this.setData({type:t.type}),this.data.seriesid=t.id,this.GetBrandList(t.id)},tapSpec:function(t){var e=t.currentTarget.dataset.item;e.seriesid=this.data.seriesid,e.seriesname=this.data.seriesName,e.specid=e.id,e.specname=e.name,e.name="".concat(this.data.seriesName," ").concat(e.name),wx.setStorage({key:"selspec",data:e});var s=getCurrentPages();s[s.length-4].setData({selSpec:e}),wx.navigateBack({delta:3})},GetBrandList:function(s){var i=this;a.getArea().then((function(e){return t.specDetailBySeriesid({data:{seriesid:s,cityId:e.cityid}})})).then((function(t){if(t.result=t.result.map((function(t){var e=t;if(e.specgroup=e.specgroup.map((function(t){var e=t;return e.specitems=e.specitems.filter((function(t){return t.isshow})),e})).filter((function(t){return t.specitems.length>0})),e.specgroup.length)return e})),t.result=t.result.filter((function(t){return t})),"zaishou"===i.data.type)try{t.result=t.result.filter((function(t){return"停售"!=t.statename}))}catch(t){console.warn(t)}i.setData({list1:t.result&&t.result[0]?t.result[0]:"",list2:t.result&&t.result[1]?t.result[1]:""},(function(){i.setData({showEmpty:!i.data.list1&&!i.data.list2})}))})).catch((function(t){e.error(t),wx.hideToast(),i.showToast({title:"加载失败"})}))},showToast:s});
},{isPage:true,isComponent:true,currentFile:'view/select/spec.js'});require("view/select/spec.js");$gwx3_XC_47=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_47 || [];
function gz$gwx3_XC_47_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_47_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_47_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_47_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'选择车型'])
Z([[2,'||'],[[2,'==='],[[7],[3,'pagefrom']],[1,'images']],[[2,'==='],[[7],[3,'pagefrom']],[1,'picSpec']]])
Z([[2,'==='],[[7],[3,'pagefrom']],[1,'koubeiSpec']])
Z([3,'item'])
Z([[7],[3,'items']])
Z([3,'name'])
Z(z[4])
Z([[6],[[7],[3,'item']],[3,'name']])
Z([3,'series-lists'])
Z(z[4])
Z([3,'spec'])
Z([[2,'?:'],[[2,'=='],[[7],[3,'pagefrom']],[1,'koubeiSpec']],[[6],[[7],[3,'item']],[3,'speclist']],[[6],[[7],[3,'item']],[3,'specitems']]])
Z([3,'index'])
Z([3,'selectSpec'])
Z([3,'series-lists__list'])
Z([[6],[[7],[3,'spec']],[3,'koubeicount']])
Z([[2,'||'],[[6],[[7],[3,'spec']],[3,'id']],[[6],[[7],[3,'spec']],[3,'specid']]])
Z([[2,'||'],[[6],[[7],[3,'spec']],[3,'name']],[[6],[[7],[3,'spec']],[3,'specname']]])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'spec']],[3,'id']],[[7],[3,'specid']]],[[2,'=='],[[6],[[7],[3,'spec']],[3,'specid']],[[7],[3,'specid']]]])
Z([[2,'=='],[[7],[3,'pagefrom']],[1,'koubeiSpec']])
Z([[2,'=='],[[6],[[7],[3,'items']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_47_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_47_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_47=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_47=true;
var x=['./view/selectSpec/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_47_1()
var lEN=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,lEN)
var oBN=_v()
_(r,oBN)
if(_oz(z,3,e,s,gg)){oBN.wxVkey=1
}
var cCN=_v()
_(r,cCN)
if(_oz(z,4,e,s,gg)){cCN.wxVkey=1
}
var aFN=_v()
_(r,aFN)
var tGN=function(bIN,eHN,oJN,gg){
var oLN=_v()
_(oJN,oLN)
if(_oz(z,8,bIN,eHN,gg)){oLN.wxVkey=1
}
var fMN=_v()
_(oJN,fMN)
if(_oz(z,9,bIN,eHN,gg)){fMN.wxVkey=1
}
var cNN=_n('view')
_rz(z,cNN,'class',10,bIN,eHN,gg)
var hON=_v()
_(cNN,hON)
if(_oz(z,11,bIN,eHN,gg)){hON.wxVkey=1
}
var oPN=_v()
_(cNN,oPN)
var cQN=function(lSN,oRN,aTN,gg){
var eVN=_mz(z,'view',['bindtap',15,'class',1,'data-koubeicount',2,'data-specid',3,'data-specname',4,'data-status',5],[],lSN,oRN,gg)
var bWN=_v()
_(eVN,bWN)
if(_oz(z,21,lSN,oRN,gg)){bWN.wxVkey=1
}
bWN.wxXCkey=1
_(aTN,eVN)
return aTN
}
oPN.wxXCkey=2
_2z(z,13,cQN,bIN,eHN,gg,oPN,'spec','index','index')
hON.wxXCkey=1
_(oJN,cNN)
oLN.wxXCkey=1
fMN.wxXCkey=1
return oJN
}
aFN.wxXCkey=2
_2z(z,6,tGN,e,s,gg,aFN,'item','index','name')
var oDN=_v()
_(r,oDN)
if(_oz(z,22,e,s,gg)){oDN.wxVkey=1
}
oBN.wxXCkey=1
cCN.wxXCkey=1
oDN.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_47";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_47();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/selectSpec/index.wxml'] = [$gwx3_XC_47, './view/selectSpec/index.wxml'];else __wxAppCode__['view/selectSpec/index.wxml'] = $gwx3_XC_47( './view/selectSpec/index.wxml' );
	;__wxRoute = "view/selectSpec/index";__wxRouteBegin = true;__wxAppCurrentFile__="view/selectSpec/index.js";define("view/selectSpec/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t,a=require("../../@babel/runtime/helpers/regeneratorRuntime"),s=require("../../@babel/runtime/helpers/objectSpread2"),i=require("../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../@babel/runtime/helpers/toConsumableArray"),n=(e=require("../../requests/request.js"))&&e.__esModule?e:{default:e};function c(e,t){"begin"==e?getApp().ah_stat().pvBegin(t):"end"==e&&getApp().ah_stat().pvEnd(t)}Page({data:{},onLoad:function(e){var t=this,a=e.cityid,s=e.seriesid,i=e.specid,c=e.pagefrom,o=e.yearid;getApp().AH_STAT.Event.stat("evt","pv","auto_mini_tools_select_spec_pv",e),this.data.pagefrom=c||"";var p=this;if(i=i||0,o=o||0,p.setData({specid:i,pagefrom:c}),"picSpec"!=c)if("koubeiSpec"!=c){var u={data:{cityId:a,seriesid:s}};n.default.specDetailBySeriesid(u).then((function(e){var a=e.result,s=[];a.map((function(e){(t.data.pagefrom&&"images"===t.data.pagefrom||"停售"!=e.statename)&&e.specgroup.map((function(e){s[e.name]?s[e.name].specitems=s[e.name].specitems.concat(e.specitems):s[e.name]=e}))}));var i=[];for(var n in s){var c=s[n];i=[].concat(r(i),[c])}p.setData({items:i})})).catch((function(e){console.warn(e)}))}else this.getSeiesKoubeiSpec(e);else this.getSpecPicture(e)},onShow:function(e){"book"==this.data.pagefrom&&c("begin","selection_brand_series_videobook_changecar_pv")},onHide:function(e){"book"==this.data.pagefrom&&c("end","selection_brand_series_videobook_changecar_pv")},onUnload:function(e){"book"==this.data.pagefrom&&c("end","selection_brand_series_videobook_changecar_pv")},getSpecPicture:(t=i(a().mark((function e(t){var i,r,c,o,p,u;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i={data:{seriesid:t.seriesid,classid:t.classid||0}},r=n.default.getSpecPictureCount,1==t.classid||12==t.classid?i.data=s(s({},i.data),{},{colorid:t.colorid||0}):3!=t.classid&&10!=t.classid||(i.data=s(s({},i.data),{},{innercolorid:t.colorid||0}),r=n.default.getInnerSpecPictureCount),e.prev=3,e.next=6,r(i);case 6:0==(c=e.sent).returncode&&(o=c.result,p=[],o.specitems.map((function(e){e.piccount>0&&p.push(e)})),u=[{name:"",specitems:p}],this.setData({items:u})),e.next=13;break;case 10:e.prev=10,e.t0=e.catch(3),console.log(e.t0);case 13:case"end":return e.stop()}}),e,this,[[3,10]])}))),function(e){return t.apply(this,arguments)}),getSeiesKoubeiSpec:function(e){var t=this;return i(a().mark((function s(){var i,r,c;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return a.prev=0,i={pm:3,seriesid:e.seriesid,grade:0,pageindex:1,pagesize:20,order:0,cityid:e.cityid},a.next=4,n.default.getSeriesKoubeiInfo({data:i});case 4:if(!(r=a.sent).returncode&&r.result){a.next=7;break}throw r;case 7:(c=r.result).specgroup.map((function(e){e.speclist.map((function(e){e.originalPrice="".concat((e.minOriginalPrice/1e4).toFixed(2),"万")}))})),console.log("车系口碑选择车型",c.specgroup),t.setData({seriesname:c.seriesname,items:c.specgroup,yearid:parseInt(e.yearid)}),a.next=16;break;case 13:a.prev=13,a.t0=a.catch(0),console.log("车系口碑选择车型",a.t0);case 16:case"end":return a.stop()}}),s,null,[[0,13]])})))()},selectSpec:function(e){console.log(e);var t=e.currentTarget.dataset,a=t.specid,s=t.specname,i=t.status,r=t.koubeicount,n=t.yearid,c=t.groupname;if(0!=r){if("koubeiSpec"==this.data.pagefrom&&getApp().ah_stat().Event.stat("evt","click","auto_mini_series_koubei_specchange_succ_click",{specid:a}),!i){var o=getCurrentPages();o[o.length-2].setData({selspec:{specid:a,specname:s}})}if(n){var p=getCurrentPages();p[p.length-2].setData({selspec:{yearid:n,groupname:c}})}wx.navigateBack()}}});
},{isPage:true,isComponent:true,currentFile:'view/selectSpec/index.js'});require("view/selectSpec/index.js");$gwx3_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_48 || [];
function gz$gwx3_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'参数配置'])
Z([a,[3,'cnt  '],[[2,'?:'],[[7],[3,'isIphoneX']],[1,'iphoneXcnt'],[1,'']]])
Z([[9],[[9],[[8],'dataList',[[7],[3,'switchData']]],[[8],'classPrefix',[1,'switch-sort']]],[[8],'bindtap',[1,'tapCategory']]])
Z([3,'list-switch'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'pageLoading']]],[[2,'==='],[[6],[[7],[3,'onlist']],[3,'length']],[1,0]]])
Z([3,'暂无数据'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'pageLoading']]],[[2,'==='],[[6],[[7],[3,'haltlist']],[3,'length']],[1,0]]])
Z(z[7])
Z([[10],[[7],[3,'toast']]])
Z([3,'react-toast'])
Z([[9],[[8],'networkAwait',[[7],[3,'networkAwait']]],[[8],'networkFailed',[[7],[3,'networkFailed']]]])
Z([3,'page-loading'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_48=true;
var x=['./view/series/config.wxml','/tmpl/list-view.wxml','/tmpl/toast/react.wxml','/tmpl/loading/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_48_1()
var xYN=e_[x[0]].i
_ai(xYN,x[1],e_,x[0],2,2)
var oZN=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,oZN)
var f1N=_n('view')
_rz(z,f1N,'class',3,e,s,gg)
var o4N=_v()
_(f1N,o4N)
var c5N=_oz(z,5,e,s,gg)
var o6N=_gd(x[0],c5N,e_,d_)
if(o6N){
var l7N=_1z(z,4,e,s,gg) || {}
var cur_globalf=gg.f
o4N.wxXCkey=3
o6N(l7N,l7N,o4N,gg)
gg.f=cur_globalf
}
else _w(c5N,x[0],4,75)
var c2N=_v()
_(f1N,c2N)
if(_oz(z,6,e,s,gg)){c2N.wxVkey=1
var a8N=_n('app-nodata')
_rz(z,a8N,'text',7,e,s,gg)
_(c2N,a8N)
}
var h3N=_v()
_(f1N,h3N)
if(_oz(z,8,e,s,gg)){h3N.wxVkey=1
var t9N=_n('app-nodata')
_rz(z,t9N,'text',9,e,s,gg)
_(h3N,t9N)
}
c2N.wxXCkey=1
c2N.wxXCkey=3
h3N.wxXCkey=1
h3N.wxXCkey=3
_(r,f1N)
_ai(xYN,x[2],e_,x[0],6,2)
var e0N=_v()
_(r,e0N)
var bAO=_oz(z,11,e,s,gg)
var oBO=_gd(x[0],bAO,e_,d_)
if(oBO){
var xCO=_1z(z,10,e,s,gg) || {}
var cur_globalf=gg.f
e0N.wxXCkey=3
oBO(xCO,xCO,e0N,gg)
gg.f=cur_globalf
}
else _w(bAO,x[0],7,14)
_ai(xYN,x[3],e_,x[0],8,2)
var oDO=_v()
_(r,oDO)
var fEO=_oz(z,13,e,s,gg)
var cFO=_gd(x[0],fEO,e_,d_)
if(cFO){
var hGO=_1z(z,12,e,s,gg) || {}
var cur_globalf=gg.f
oDO.wxXCkey=3
cFO(hGO,hGO,oDO,gg)
gg.f=cur_globalf
}
else _w(fEO,x[0],9,14)
var oHO=_n('app-privacy-setting')
_rz(z,oHO,'id',14,e,s,gg)
_(r,oHO)
xYN.pop()
xYN.pop()
xYN.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2],x[3]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/series/config.wxml'] = [$gwx3_XC_48, './view/series/config.wxml'];else __wxAppCode__['view/series/config.wxml'] = $gwx3_XC_48( './view/series/config.wxml' );
	;__wxRoute = "view/series/config";__wxRouteBegin = true;__wxAppCurrentFile__="view/series/config.js";define("view/series/config.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../requests/request"),e=require("../../utils/util.js"),a=require("../../service/location.js"),i=0;Page({data:{switchData:[{value:1,text:"在售",checked:!0},{value:2,text:"停售",checked:!1}],cityid:"110100",pageLoading:!0,onlist:[],haltlist:[],selSpec:[],isIphoneX:getApp().globalData.isIphoneX,navigationBarHeight:getApp().globalData.navigationBarHeight,logo:""},onLoad:function(t){var e=this;getApp().AH_STAT.Event.stat("evt","pv","auto_mini_series_config_select_pv",t);wx.showToast({title:"加载中...",icon:"loading",duration:1e4}),5536==t.seriesid&&(i=1),this.setData({seriesId:t.seriesid,name:t.name||""});t.seriesid;a.getArea().then((function(t){e.setData({cityid:t.cityid}),wx.hideToast(),e.getSpec()})).catch((function(){wx.hideToast(),e.getSpec()})),this.getSeriesInfo()},getSeriesInfo:function(){var e=this;if(this.data.seriesId){var a={data:{seriesid:this.data.seriesId}};t.getSeriesInfoById(a).then((function(t){console.log(t),0==t.returncode&&e.setData({logo:t.result.logo})}))}},getSpec:function(){var a=this,s=this;t.getSpecDetailBySeriesIdForYear({data:{seriesid:this.data.seriesId,cityId:this.data.cityid,year:"",issell:i}}).then((function(t){var e=t.result.stateitems,i=0,n=!1,c=[],o=[],r=[];(e||[]).forEach((function(t){"在售"==t.statename?(n=!0,c=(c=t.specgroup.filter((function(t){return"参数配置未公布"!==t.name}))).map((function(t){return t.specitems=t.specitems.map((function(t){return i<5&&(t.isChecked=!0,i+=1,r.push({id:t.id,state:t.state})),t})),t}))):"停售"==t.statename&&(o=t.specgroup.filter((function(t){var e=t.specitems.filter((function(t){return 1===t.isshow}));return!("参数配置未公布"===t.name&&0===e.length)})),n||(o=o.map((function(t){return t.specitems=t.specitems.map((function(t){return i<5&&(t.isChecked=!0,i+=1,r.push({id:t.id,state:t.state})),t})),t})))),a.setData({onlist:c,haltlist:o,selSpec:r,pageLoading:!1})})),n||(s.tapCategory({currentTarget:{dataset:{itemindex:1}}}),a.setData({pageLoading:!1}))})).catch((function(t){e.error(t),wx.showToast({icon:"none",title:"加载失败"})}))},tapCategory:function(t){var e=t.currentTarget.dataset,a=e.itemindex;e.value;this.data.switchData.forEach((function(t,e){t.checked=e==a})),this.setData({switchData:this.data.switchData})},contrastTap:function(t){var e=t.currentTarget.dataset,a=e.type,i=e.checked,s=e.index,n=e.id,c=e.specindex,o=e.state;!i&&this.data.selSpec.length>=5?wx.showToast({icon:"none",title:"最多同时查看5个车型"}):("on"==a?(this.data.onlist[s].specitems.forEach((function(t,e){e==c&&(t.isChecked=!i)})),this.setData({onlist:this.data.onlist})):(this.data.haltlist[s].specitems.forEach((function(t,e){e==c&&(t.isChecked=!i)})),this.setData({haltlist:this.data.haltlist})),this.disposeSel({id:n,state:o},i))},disposeSel:function(t,e){var a=this.data.selSpec,i=-1;a.map((function(e,a){e.id==t.id&&(i=a)})),-1==i?a.push(t):a.splice(i,1),this.setData({selSpec:a})},viewconfig:function(){if(0!=this.data.selSpec.length)if(1!=this.data.selSpec.length){var t=JSON.stringify(this.data.selSpec);wx.navigateTo({url:"/car-package/pages/series-config/index?cityid=".concat(this.data.cityid,"&seriesid=").concat(this.data.seriesId,"&specid=").concat(t)})}else{var e=this.data.selSpec[0],a=e.id,i=e.state;wx.navigateTo({url:"/car-package/pages/spec-config/index?seriesid=".concat(this.data.seriesId,"&specid=").concat(a,"&state=").concat(i)})}},onShow:function(){var t=0,e=getApp().globalData.navigationBarHeight;try{t=getApp().globalData.windowWidth/750*90+e}catch(t){}this.setData({cntTopVal:t,navigationHidden:!1,navigationBarHeight:e});try{getApp().ah_stat().pvBegin("view/series/config")}catch(t){}},onHide:function(){try{getApp().ah_stat().pvEnd("view/series/config",{seriesid:this.data.seriesId})}catch(t){}},onUnload:function(){try{getApp().ah_stat().pvEnd("view/series/config",{seriesid:this.data.seriesId})}catch(t){console.log(t)}},onShareTimeline:function(){var t=this.options;return{imageUrl:this.data.logo,title:"汽车之家-精准的车辆配置信息，都在这里",query:e.setQueryParam(t).replace("?","")}},onShareAppMessage:function(){var t=0;try{t=getApp().globalData.windowWidth/750*90}catch(t){}return this.setData({cntTopVal:t,navigationHidden:!0,navigationBarHeight:0}),getApp().globalShareAction({title:"汽车之家",imageUrl:"".concat(this.data.logo),path:"/view/series/config?seriesid=".concat(this.data.seriesId,"&name=").concat(this.data.name)})}});
},{isPage:true,isComponent:true,currentFile:'view/series/config.js'});require("view/series/config.js");$gwx3_XC_49=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_49 || [];
function gz$gwx3_XC_49_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_49_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_49_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_49_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_49_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_49_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_49=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_49=true;
var x=['./view/series/configdetail.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_49_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_49";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_49();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/series/configdetail.wxml'] = [$gwx3_XC_49, './view/series/configdetail.wxml'];else __wxAppCode__['view/series/configdetail.wxml'] = $gwx3_XC_49( './view/series/configdetail.wxml' );
	;__wxRoute = "view/series/configdetail";__wxRouteBegin = true;__wxAppCurrentFile__="view/series/configdetail.js";define("view/series/configdetail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,a=(e=require("../../utils/util.js"))&&e.__esModule?e:{default:e};Page({onLoad:function(e){wx.redirectTo({url:"/car-package/pages/series-config/index".concat(a.default.setQueryParam(e))})}});
},{isPage:true,isComponent:true,currentFile:'view/series/configdetail.js'});require("view/series/configdetail.js");$gwx3_XC_50=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_50 || [];
function gz$gwx3_XC_50_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_50_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_50_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_50_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_50_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_50_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_50=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_50=true;
var x=['./view/series/imageview.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_50_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_50";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_50();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/series/imageview.wxml'] = [$gwx3_XC_50, './view/series/imageview.wxml'];else __wxAppCode__['view/series/imageview.wxml'] = $gwx3_XC_50( './view/series/imageview.wxml' );
	;__wxRoute = "view/series/imageview";__wxRouteBegin = true;__wxAppCurrentFile__="view/series/imageview.js";define("view/series/imageview.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,a=(e=require("../../utils/util.js"))&&e.__esModule?e:{default:e};Page({onLoad:function(e){getApp().globalCurrentPageStatus()?getApp().globalCutOutShareAction(this,"/car-package/pages/pic/detail/index"):wx.redirectTo({url:"/car-package/pages/pic/detail/index".concat(a.default.setQueryParam(e))})}});
},{isPage:true,isComponent:true,currentFile:'view/series/imageview.js'});require("view/series/imageview.js");$gwx3_XC_51=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_51 || [];
function gz$gwx3_XC_51_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_51_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_51_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_51_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_51_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_51_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_51=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_51=true;
var x=['./view/series/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_51_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_51";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_51();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/series/index.wxml'] = [$gwx3_XC_51, './view/series/index.wxml'];else __wxAppCode__['view/series/index.wxml'] = $gwx3_XC_51( './view/series/index.wxml' );
	;__wxRoute = "view/series/index";__wxRouteBegin = true;__wxAppCurrentFile__="view/series/index.js";define("view/series/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,a=(e=require("../../utils/util.js"))&&e.__esModule?e:{default:e};Page({onLoad:function(e){getApp().globalCurrentPageStatus()?getApp().globalCutOutShareAction(this,"/car-package/pages/series/index"):wx.redirectTo({url:"/car-package/pages/series/index".concat(a.default.setQueryParam(e))})}});
},{isPage:true,isComponent:true,currentFile:'view/series/index.js'});require("view/series/index.js");$gwx3_XC_52=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_52 || [];
function gz$gwx3_XC_52_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_52_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_52_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_52_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_52_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_52_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_52=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_52=true;
var x=['./view/series/inquiry/protection-statement.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_52_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_52";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_52();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/series/inquiry/protection-statement.wxml'] = [$gwx3_XC_52, './view/series/inquiry/protection-statement.wxml'];else __wxAppCode__['view/series/inquiry/protection-statement.wxml'] = $gwx3_XC_52( './view/series/inquiry/protection-statement.wxml' );
	;__wxRoute = "view/series/inquiry/protection-statement";__wxRouteBegin = true;__wxAppCurrentFile__="view/series/inquiry/protection-statement.js";define("view/series/inquiry/protection-statement.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Page({onLoad:function(t){getApp().ah_stat().Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_tools_protection_statement_pv")},bindCallPhone:function(t){if(getApp().globalIsPc())wx.showToast({icon:"none",title:"请在移动端使用该功能"});else{var e=t.currentTarget.dataset.value;wx.makePhoneCall({phoneNumber:e})}}});
},{isPage:true,isComponent:true,currentFile:'view/series/inquiry/protection-statement.js'});require("view/series/inquiry/protection-statement.js");$gwx3_XC_53=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_53 || [];
function gz$gwx3_XC_53_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_53_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_53_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_53_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_53_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_53_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_53=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_53=true;
var x=['./view/series/param/param.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_53_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_53";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_53();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/series/param/param.wxml'] = [$gwx3_XC_53, './view/series/param/param.wxml'];else __wxAppCode__['view/series/param/param.wxml'] = $gwx3_XC_53( './view/series/param/param.wxml' );
	;__wxRoute = "view/series/param/param";__wxRouteBegin = true;__wxAppCurrentFile__="view/series/param/param.js";define("view/series/param/param.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../utils/util.js");Page({onLoad:function(a){wx.redirectTo({url:"/car-package/pages/spec-config/index".concat(e.setQueryParam(a))})}});
},{isPage:true,isComponent:true,currentFile:'view/series/param/param.js'});require("view/series/param/param.js");$gwx3_XC_54=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_54 || [];
function gz$gwx3_XC_54_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_54_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_54_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_54_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'#000000'])
Z([3,'#ffffff'])
Z(z[0])
Z([3,'white'])
Z([[7],[3,'title']])
Z([3,'0'])
Z([[7],[3,'seriesid']])
Z([[7],[3,'seriesname']])
Z([3,'video-cnt'])
Z([[6],[[7],[3,'video']],[3,'list']])
Z([3,'id'])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'typeShow']]],[[2,'!'],[[7],[3,'bufferShow']]]],[[2,'==='],[[7],[3,'index']],[[7],[3,'selectIndex']]]])
Z([[2,'&&'],[[6],[[6],[[7],[3,'video']],[3,'list']],[3,'length']],[[2,'>'],[[6],[[6],[[7],[3,'video']],[3,'list']],[3,'length']],[1,3]]])
Z([3,'xs_iOS_9999999999_XCXCXSPCJLBCCJJ_0000_z2zi2RLl1194'])
Z(z[7])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'video']],[3,'list']]],[[7],[3,'hasNone']]])
Z([3,'privacySetting'])
Z([3,'appInquiry'])
Z([1,false])
Z([3,'6000'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_54_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_54_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_54=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_54=true;
var x=['./view/series/video.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_54_1()
var oPO=_mz(z,'app-navigation',['back',0,'background',1,'color',1,'home',2,'iconTheme',3,'title',4],[],e,s,gg)
_(r,oPO)
var xQO=_mz(z,'switchtap',['menucurrent',6,'seriesid',1,'seriesname',2],[],e,s,gg)
_(r,xQO)
var oRO=_n('view')
_rz(z,oRO,'class',9,e,s,gg)
var cTO=_v()
_(oRO,cTO)
var hUO=function(cWO,oVO,oXO,gg){
var aZO=_v()
_(oXO,aZO)
if(_oz(z,12,cWO,oVO,gg)){aZO.wxVkey=1
}
aZO.wxXCkey=1
return oXO
}
cTO.wxXCkey=2
_2z(z,10,hUO,e,s,gg,cTO,'item','index','id')
var fSO=_v()
_(oRO,fSO)
if(_oz(z,13,e,s,gg)){fSO.wxVkey=1
}
var t1O=_mz(z,'final-price',['linkId',14,'seriesid',1],[],e,s,gg)
_(oRO,t1O)
fSO.wxXCkey=1
_(r,oRO)
var bOO=_v()
_(r,bOO)
if(_oz(z,16,e,s,gg)){bOO.wxVkey=1
}
var e2O=_n('app-guide-addrule')
_(r,e2O)
var b3O=_n('app-privacy-setting')
_rz(z,b3O,'id',17,e,s,gg)
_(r,b3O)
var o4O=_mz(z,'app-inquiry',['scrollPage',-1,'id',18,'safeArea',1,'zIndex',2],[],e,s,gg)
_(r,o4O)
bOO.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_54";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_54();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/series/video.wxml'] = [$gwx3_XC_54, './view/series/video.wxml'];else __wxAppCode__['view/series/video.wxml'] = $gwx3_XC_54( './view/series/video.wxml' );
	;__wxRoute = "view/series/video";__wxRouteBegin = true;__wxAppCurrentFile__="view/series/video.js";define("view/series/video.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t,i,a=require("../../@babel/runtime/helpers/defineProperty"),n=require("../../@babel/runtime/helpers/objectSpread2"),s=require("../../requests/request"),o=require("../../utils/util.js"),r=0;Page({data:{video:{list:[]},videoPageIndex:1,videoTypeId:0,playIndex:0,itemsTop:[],topNum:0,videoSrc:{},hasNone:!1,loadingPageEnd:!1,playingIndex:-1,tabShow:!0,title:"车系视频",logo:""},onLoad:function(e){getApp().ah_stat().Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_series_video_list_pv",e),this.setData({title:e.seriesname||"汽车之家",seriesid:e.seriesid,seriesname:e.seriesname}),this.GetVideoList(!0),this.getSeriesInfo()},onShow:function(){this.setData({navigationHidden:!1,navigationBarHeight:getApp().globalData.navigationBarHeight});try{var e={seriesid:this.data.id,seriesname:this.data.seriesname};e=JSON.stringify(e),getApp().ah_stat().pvBegin("autowx_selection_brand_series_video_pv",e)}catch(e){console.log(e)}},onHide:function(){try{var e={seriesid:this.data.seriesid,seriesname:this.data.seriesname};getApp().ah_stat().pvEnd("autowx_selection_brand_series_video_pv",e)}catch(e){console.log(e)}},onUnload:function(){try{var e={seriesid:this.data.seriesid,seriesname:this.data.seriesname};getApp().ah_stat().pvEnd("autowx_selection_brand_series_video_pv",e)}catch(e){console.log(e)}},onShareAppMessage:function(){return this.setData({navigationHidden:!0,navigationBarHeight:0}),getApp().globalShareAction({title:"汽车之家",path:"/view/series/video?seriesid=".concat(this.data.seriesid,"&seriesname=").concat(this.data.seriesname)})},onShareTimeline:function(){var e=this.options;return{imageUrl:this.data.logo,title:"汽车之家-视频记录精彩车生活",query:o.setQueryParam(e).replace("?","")}},getSeriesInfo:function(){var e=this,t={data:{seriesid:this.data.seriesid}};s.getSeriesInfoById(t).then((function(t){console.log(t),0==t.returncode&&e.setData({logo:t.result.logo})}))},GetVideoList:function(e){var t=this,i={data:{seriesid:this.data.seriesid,pageindex:this.data.videoPageIndex,pagesize:20,pageId:this.data.pageId,isIncludeYK:!1}};s.getVidesBySeriesId(i).then((function(a){var r=[];if(!a.result.has_more)return t.setData({loadingPageEnd:!0}),void(1==i.data.pageindex&&t.setData({"video.list":!1,hasNone:!0}));if(a.result.items&&(a.result.items=a.result.items.map((function(e){return r.push(e.videoId),n(n({},e),{},{duration:o.secondToDate(e.duration),poster:e.image_4_3})}))),a.result.items&&a.result.items.length>0&&(t.data.pageId=a.result.items[a.result.items.length-1].pageId),r.length){var d={data:{mid:r.join(",")}};s.getVideoSrc(d).then((function(i){var n=t.data.videoSrc,s=a.result.items;i.mediainfos.map((function(e,t){n[e.mid]=e.copies[e.copies.length-1].playurl,s.forEach((function(t){t.videoId==e.mid&&(t.copies=e.copies.map((function(e){return e.playurl})))}))}));var o=t.data.video.list.concat(s);a.result.totalcount;1==t.data.videoPageIndex&&(o=a.result.items),t.setData({"video.list":o,videoSrc:n,lowerbusy:!1}),setTimeout((function(){t.getAllVideoItem()}),200),wx.stopPullDownRefresh(),e&&t.tapPlayer(t.data.playIndex)}))}})).catch((function(e){o.error(e),wx.showToast({title:"加载失败"})}))},getAllVideoItem:function(){var e=this;wx.createSelectorQuery().selectAll(".video__item").boundingClientRect((function(t){var i=[];t.forEach((function(e,t){i.push({top:e.top+r,index:t})})),e.data.itemsTop=i})).exec()},tapPlayerClick:function(e){var t=e.currentTarget.dataset.index;this.tapPlayer(t,!0)},tapPlayer:function(e,t){var i=this;clearTimeout(i.bofang),(i.data.playingIndex!=e||t)&&(i.data.playingIndex=e,new Promise((function(e,t){try{var i=wx.getStorageSync("checkWifi");i&&1!==i?t("notwifi"):wx.getNetworkType({success:function(i){var a=i.networkType;"wifi"!==a&&"none"!==a?e():t()},fail:function(){t()}})}catch(e){t()}})).then((function(){wx.showModal({title:"提示",content:"您正在使用非wifi网络，播放将会产生流量费用",success:function(t){t.confirm?(wx.setStorage({key:"checkWifi",data:2}),i.playing(e)):wx.setStorage({key:"checkWifi",data:1})}})})).catch((function(t){if(void 0!==t&&"notwifi"==t){var n=i.data.video.list[e],s=n.copies,o=n.videoId,r=(i.data.videoSrc,"videoSrc."+o);try{i.setData(a({},r,s[0]))}catch(t){console.warn(t)}}i.bofang=setTimeout((function(){i.playing(e)}),100)})))},playing:function(t){var i=this;this.setData({selectIndex:t,bufferShow:!0}),clearTimeout(e),e=setTimeout((function(){i.setData({bufferShow:!1})}),300)},bindended:function(e){var t=this;this.data.video.list.length>this.data.playIndex+1&&(wx.createSelectorQuery().selectAll(".video__item").boundingClientRect((function(e){var i=0;e.forEach((function(e,a){a==t.data.playIndex&&wx.pageScrollTo({scrollTop:i||e.height,duration:0}),i+=e.height}))})).exec(),this.data.playIndex+=1,this.tapPlayer(this.data.playIndex))},onReachBottom:function(){this.data.lowerbusy?console.log("加载正忙…"):(this.setData({lowerbusy:!0}),this.setData({videoPageIndex:this.data.videoPageIndex+1}),this.GetVideoList())},onPageScroll:function(e){var a=this;this.data.tabShow&&(r=e.scrollTop,(i=this.data.itemsTop.filter((function(e,t){return e.top>=r}))).length>0&&this.data.playIndex!=i[0].index&&(clearTimeout(t),t=setTimeout((function(){a.tapPlayer(i[0].index),a.data.playIndex=i[0].index}),200)))},fullscreenchange:function(e){var t=this;wx.getSystemInfo({success:function(i){i.system.indexOf("iOS")>-1&&("vertical"==e.detail.direction?t.setData({tabShow:!0}):"horizontal"==e.detail.direction&&t.setData({tabShow:!1}))}})}});
},{isPage:true,isComponent:true,currentFile:'view/series/video.js'});require("view/series/video.js");$gwx3_XC_55=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_55 || [];
function gz$gwx3_XC_55_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_55_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_55_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_55_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_55_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_55_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_55=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_55=true;
var x=['./view/spec/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_55_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_55";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_55();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/spec/index.wxml'] = [$gwx3_XC_55, './view/spec/index.wxml'];else __wxAppCode__['view/spec/index.wxml'] = $gwx3_XC_55( './view/spec/index.wxml' );
	;__wxRoute = "view/spec/index";__wxRouteBegin = true;__wxAppCurrentFile__="view/spec/index.js";define("view/spec/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,a=(e=require("../../utils/util.js"))&&e.__esModule?e:{default:e};Page({onLoad:function(e){getApp().globalCurrentPageStatus()?getApp().globalCutOutShareAction(this,"/car-package/pages/spec/index"):wx.redirectTo({url:"/car-package/pages/spec/index".concat(a.default.setQueryParam(e))})}});
},{isPage:true,isComponent:true,currentFile:'view/spec/index.js'});require("view/spec/index.js");$gwx3_XC_56=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_56 || [];
function gz$gwx3_XC_56_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_56_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_56_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_56_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_56_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_56_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_56=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_56=true;
var x=['./view/transferpage/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_56_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_56";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_56();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/transferpage/index.wxml'] = [$gwx3_XC_56, './view/transferpage/index.wxml'];else __wxAppCode__['view/transferpage/index.wxml'] = $gwx3_XC_56( './view/transferpage/index.wxml' );
	;__wxRoute = "view/transferpage/index";__wxRouteBegin = true;__wxAppCurrentFile__="view/transferpage/index.js";define("view/transferpage/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../requests/request.js"),i=require("../../utils/util.js");Page({data:{},onLoad:function(e){if(getApp().ah_stat().Page.init(),(e=i.handleParameters(e)).auto_open_from&&"outside_replace"===e.auto_open_from&&e.id)this.decodeURICFunc(e.id);else{var a={data:{id:e.id}};r.getWeiXinUrlByQRCodeId(a).then((function(e){if(0==e.returncode){var a=e.result;a.url=function(e,a){switch(e){case"view/article/show":return a.indexOf("type=4")>=0?"detailpackage/pages/chejiahao-article/index":"detailpackage/pages/original-article/index";case"view/home/video/show":return a.indexOf("cjhtype=4")>=0?"detailpackage/pages/chejiahao-video/index":"detailpackage/pages/original-video/index";case"view/club/detail/detail":return"detailpackage/pages/post-detail/index";case"view/koubei/detail/detail":return"detailpackage/pages/koubei-detail/index";case"detailpackage/pages/xiaoshipin/index":case"detailpackage/pages/littlevideo/index":return"detailpackage/pages/little-video/index";case"view/index/brand/list":return"car-package/pages/brand/index";case"view/series/index":return"car-package/pages/series/index";case"view/spec/index":return"car-package/pages/spec/index";case"view/series/image":return"car-package/pages/pic/list/index";case"view/home/album/index":return"detailpackage/pages/original-pics/index";default:return e}}(a.url,a.param),a.url=a.url.replace(/^\/(.*)$/,"$1");var r="/".concat(a.url,"?").concat(a.param);if("pages/qr-login/index"===a.url)return void wx.reLaunch({url:r});try{getApp().globalChangeScene(i.decryptLink(r))}catch(e){}wx.reLaunch({url:"/pages/home/index?sendname=code&sharepath=".concat(encodeURIComponent(r))})}else wx.reLaunch({url:"/pages/home/index"})})).catch((function(){wx.reLaunch({url:"/pages/home/index"})}))}},decodeURICFunc:function(t){return a(e().mark((function a(){var n;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,r.decryptMiniPath({data:{url:t}});case 3:if(!(n=e.sent).returncode){e.next=6;break}throw n;case 6:try{getApp().globalChangeScene(i.decryptLink(n.result))}catch(e){}wx.reLaunch({url:n.result}),e.next=14;break;case 10:e.prev=10,e.t0=e.catch(0),console.error(e.t0),wx.reLaunch({url:"/pages/home/index"});case 14:case"end":return e.stop()}}),a,null,[[0,10]])})))()}});
},{isPage:true,isComponent:true,currentFile:'view/transferpage/index.js'});require("view/transferpage/index.js");$gwx3_XC_57=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_57 || [];
function gz$gwx3_XC_57_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_57_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_57_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_57_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_57_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_57_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_57=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_57=true;
var x=['./view/wxpay/h5/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_57_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_57";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_57();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/wxpay/h5/index.wxml'] = [$gwx3_XC_57, './view/wxpay/h5/index.wxml'];else __wxAppCode__['view/wxpay/h5/index.wxml'] = $gwx3_XC_57( './view/wxpay/h5/index.wxml' );
	;__wxRoute = "view/wxpay/h5/index";__wxRouteBegin = true;__wxAppCurrentFile__="view/wxpay/h5/index.js";define("view/wxpay/h5/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var t=o(require("../../../utils/cache/cacheutil.js")),e=o(require("../../../utils/util.js")),a=o(require("../../../requests/request.js")),n=o(require("../../../utils/aes.js")),r=o(require("../../../utils/log.js"));function o(t){return t&&t.__esModule?t:{default:t}}var i=getApp();function c(e){i.globalData.unionid=e,t.default.put(t.default.UNIONID,e,-1)}function u(e){i.globalData.openid=e,t.default.put(t.default.OPENID,e,-1)}Page({data:{returnUrl:"",webUrl:"",shareData:""},onLoad:function(o){try{o.pvEvent&&getApp().AH_STAT.Event.stat("evt","pv",o.pvEvent),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_h5_pv",{webUrl:o.returnUrl})}catch(t){}var s=this,p=o.test,d=o.returnUrl;p=p||!1,d=decodeURIComponent(d);try{if(d.indexOf("?")>-1){var l=e.default.decryptLink(d);if("https://quickapp-h5.autohome.com.cn/assets/miniRedirect.html"===l.linkUrl){var h=e.default.decryptLink(decodeURIComponent(l.returnUrl));["https://pay.autohome.com.cn/cashier-wap/setCookie.htm","https://testpay.autohome.com.cn/cashier-wap/setCookie.htm"].includes(h.linkUrl)&&(console.error("错误的打开场景，打开此原生页时 returnUrl 不应该带这么多次中转"),d=decodeURIComponent(h.returnUrl),r.default.info(JSON.stringify({name:"错误的打开场景",options:o})))}}}catch(t){console.error(t)}this.data.returnUrl=d,new Promise((function(e,n){var r=wx.getStorageSync(t.default.OPENID);r&&r.data?(u(r.data),e(r.data)):wx.login({success:function(t){var n={data:{app:"main",jscode:t.code}};a.default.getWxSessionKey(n).then((function(t){c(t.result.unionid),u(t.result.openid),e(t.result.openid)})).catch((function(t){c(0),u(0),e("")}))},fail:function(t){c(0),u(0),e("")}})})).then((function(t){i.ah_stat().Page.init(o);var e=p?function(t){var e=getApp().globalData.openid;return"".concat("https://testpay.autohome.com.cn/cashier-wap/setCookie.htm","?type=wxMiniprogram&appId=").concat("wx84dd50b996d3d862","&openId=").concat(e,"&returnUrl=").concat(encodeURIComponent(t))}(d):function(t){var e=getApp().globalData.openid;return"".concat("https://pay.autohome.com.cn/cashier-wap/setCookie.htm","?type=wxMiniprogram&appId=").concat("wx84dd50b996d3d862","&openId=").concat(e,"&returnUrl=").concat(encodeURIComponent(t))}(d);r.default.info(e);var a=function(t){var e=wx.getStorageSync("cachekey.userinfo");if(e&&e.data){var a=e.data.session,r=n.default.AES.encrypt(a,n.default.enc.Utf8.parse("_sessionFromMini"),{iv:n.default.enc.Utf8.parse("0000000000000000"),mode:n.default.mode.CBC,padding:n.default.pad.Pkcs7}).toString(),o=encodeURIComponent(r.trim().replace(/[\r\n]/g,""));return"https://quickapp-h5.autohome.com.cn/assets/miniRedirect.html?_r=".concat(Math.random().toFixed(8),"&type=wxMiniprogram&sessionLogin=").concat(o,"&returnUrl=").concat(encodeURIComponent(t))}return"https://quickapp-h5.autohome.com.cn/assets/miniRedirect.html?_r=".concat(Math.random().toFixed(8),"&type=wxMiniprogram&returnUrl=").concat(encodeURIComponent(t))}(e);s.setData({webUrl:a})})).catch((function(t){console.error(t),wx.reLaunch({url:"/pages/home/index"})}))},getMessageData:function(t){var e=this;try{t.detail.data&&t.detail.data.map((function(t){"makeShareInfo"===t.agreement&&(e.data.shareData=t.data)}))}catch(t){}},onShareAppMessage:function(t){var e=this.data,a=e.returnUrl,n=e.shareData,r="汽车之家",o=a;return this.options.shareReturnUrl&&(o=this.data.returnUrl),n&&(n.title&&(r=n.title),n.imageUrl&&(r=n.imageUrl),n.path&&(o=encodeURIComponent(n.path))),getApp().globalShareAction({title:r,imageUrl:"",path:"/view/wxpay/h5/index?returnUrl=".concat(encodeURIComponent(o))})}});
},{isPage:true,isComponent:true,currentFile:'view/wxpay/h5/index.js'});require("view/wxpay/h5/index.js");$gwx3_XC_58=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_58 || [];
function gz$gwx3_XC_58_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_58_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_58_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_58_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'returnScheme']]])
Z([1,true])
Z(z[1])
Z([3,''])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'outTradeNo']],[[7],[3,'returnScheme']]],[[2,'!'],[[7],[3,'isPaySuccess']]]])
Z(z[1])
Z([3,'backClick'])
Z(z[6])
Z([1,false])
Z([3,'wxpay'])
Z(z[8])
Z(z[3])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'outTradeNo']],[[7],[3,'returnScheme']]],[[7],[3,'isPaySuccess']]])
Z(z[1])
Z(z[8])
Z(z[9])
Z(z[8])
Z([[7],[3,'returnScheme']])
Z(z[3])
Z([[7],[3,'pageNetworkFailed']])
Z([3,'reloadClick'])
Z([[2,'&&'],[[7],[3,'outTradeNo']],[[2,'!'],[[7],[3,'isPaySuccess']]]])
Z(z[17])
Z([[2,'&&'],[[7],[3,'outTradeNo']],[[7],[3,'isPaySuccess']]])
Z([3,'page-success'])
Z([3,'pay-info'])
Z([[7],[3,'orderName']])
Z([[7],[3,'orderTime']])
Z(z[17])
Z([[7],[3,'payFailedPopupShow']])
Z([3,'center'])
Z([[7],[3,'pageShowPopup']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_58_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_58_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_58=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_58=true;
var x=['./view/wxpay/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_58_1()
var h9O=_v()
_(r,h9O)
if(_oz(z,0,e,s,gg)){h9O.wxVkey=1
var eFP=_mz(z,'app-navigation',['back',1,'home',1,'title',2],[],e,s,gg)
_(h9O,eFP)
}
var o0O=_v()
_(r,o0O)
if(_oz(z,4,e,s,gg)){o0O.wxVkey=1
var bGP=_mz(z,'app-navigation',['back',5,'bind:back',1,'bind:home',2,'canBack',3,'from',4,'home',5,'title',6],[],e,s,gg)
_(o0O,bGP)
}
var cAP=_v()
_(r,cAP)
if(_oz(z,12,e,s,gg)){cAP.wxVkey=1
var oHP=_mz(z,'app-navigation',['back',13,'canBack',1,'from',2,'home',3,'scheme',4,'title',5],[],e,s,gg)
_(cAP,oHP)
}
var oBP=_v()
_(r,oBP)
if(_oz(z,19,e,s,gg)){oBP.wxVkey=1
var xIP=_n('app-network-failed')
_rz(z,xIP,'bind:reload',20,e,s,gg)
_(oBP,xIP)
}
var lCP=_v()
_(r,lCP)
if(_oz(z,21,e,s,gg)){lCP.wxVkey=1
var oJP=_v()
_(lCP,oJP)
if(_oz(z,22,e,s,gg)){oJP.wxVkey=1
}
oJP.wxXCkey=1
}
var aDP=_v()
_(r,aDP)
if(_oz(z,23,e,s,gg)){aDP.wxVkey=1
var fKP=_n('view')
_rz(z,fKP,'class',24,e,s,gg)
var hMP=_n('view')
_rz(z,hMP,'class',25,e,s,gg)
var oNP=_v()
_(hMP,oNP)
if(_oz(z,26,e,s,gg)){oNP.wxVkey=1
}
var cOP=_v()
_(hMP,cOP)
if(_oz(z,27,e,s,gg)){cOP.wxVkey=1
}
oNP.wxXCkey=1
cOP.wxXCkey=1
_(fKP,hMP)
var cLP=_v()
_(fKP,cLP)
if(_oz(z,28,e,s,gg)){cLP.wxVkey=1
}
cLP.wxXCkey=1
_(aDP,fKP)
}
var tEP=_v()
_(r,tEP)
if(_oz(z,29,e,s,gg)){tEP.wxVkey=1
}
var oPP=_mz(z,'pop-up',['position',30,'show',1],[],e,s,gg)
_(r,oPP)
h9O.wxXCkey=1
h9O.wxXCkey=3
o0O.wxXCkey=1
o0O.wxXCkey=3
cAP.wxXCkey=1
cAP.wxXCkey=3
oBP.wxXCkey=1
oBP.wxXCkey=3
lCP.wxXCkey=1
aDP.wxXCkey=1
tEP.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_58";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_58();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/wxpay/index.wxml'] = [$gwx3_XC_58, './view/wxpay/index.wxml'];else __wxAppCode__['view/wxpay/index.wxml'] = $gwx3_XC_58( './view/wxpay/index.wxml' );
	;__wxRoute = "view/wxpay/index";__wxRouteBegin = true;__wxAppCurrentFile__="view/wxpay/index.js";define("view/wxpay/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../@babel/runtime/helpers/asyncToGenerator");require("../../@babel/runtime/helpers/Arrayincludes");var a=u(require("../../config")),r=u(require("../../requests/request.js")),n=u(require("../../utils/debounce.js")),o=u(require("../../utils/dayjs.js")),i=u(require("../../utils/log.js")),s=u(require("../../service/getWxOpenId.js"));function u(e){return e&&e.__esModule?e:{default:e}}function c(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";return e?0===e.indexOf("autohome://")?e:0===e.indexOf("http://")||0===e.indexOf("https://")?"autohome://insidebrowserwk?url=".concat(encodeURIComponent(e)):"":e}Page({data:{_errorToastTimer:0,_target:"pay",_token:"",_cover_scheme:"",totalAmount:"",orderName:"",orderTime:"",outTradeNo:"",payJson:null,isPaySuccess:!1,returnUrl:"",payFailedReturnUrl:"",returnScheme:"",payFailedReturnScheme:"",payFailedPopupShow:!1,pageNetworkFailed:!1,pageShowPopup:!1},onLoad:function(e){try{i.default.info(JSON.stringify({page:"wxpay--options",options:e}))}catch(e){}getApp().AH_STAT.Event.stat("evt","pv","auto_mini_pay_pv",e),this.data._target=e.target||"pay",this.data._token=e.miniprogram_token||"",this.data._cover_scheme=e.cover_scheme?decodeURIComponent(e.cover_scheme):"",e.target&&!["pay","testpay"].includes(e.target)||this.getPayInfoByNative(),e.target&&["apppay","apptestpay"].includes(e.target)&&this.getPayInfoByAutoHome(),"fuelcharging"===e.target&&(this.setData({outTradeNo:e.ordernum,totalAmount:e.totalAmount}),this.initFuelCharging(e.ordernum,e.totalAmount))},onUnload:function(){this.data._errorToastTimer&&(clearTimeout(this.data._errorToastTimer),this.data._errorToastTimer=0)},reloadClick:function(){var e=this;this.setData({pageNetworkFailed:!1},(function(){e.onLoad(e.options)}))},backClick:(0,n.default)((function(){this.setData({pageShowPopup:!0})}),300),cancelPopupClick:(0,n.default)((function(){this.setData({pageShowPopup:!1})}),300),launchAppError:function(e){console.error(e)},launchAppTap:(0,n.default)((function(){wx.reLaunch({url:"/pages/home/index"})})),tapPay:(0,n.default)((function(){var e=this,t=this.data,a=t.outTradeNo,r=t.payJson;if(r){var n=this.data._target,o=this.data._token;try{wx.requestPayment({signType:r.signType,timeStamp:r.timeStamp,nonceStr:r.nonceStr,package:r.package,paySign:r.paySign,success:function(t){try{i.default.info(JSON.stringify({page:"wxpay--success",orderNo:a,resultMsg:t.errMsg,path:e.data.returnUrl}))}catch(e){}getApp().ah_stat().Event.stat("evt","click","auto_pay_cancel_click",{orderNo:a,query:"target=".concat(n,"&miniprogram_token=").concat(o),apiType:"success",instCode:"WXPAY"}),e.data._target&&"fuelcharging"==e.data._target?wx.navigateTo({url:"/tool-package/pages/fuelcharging/paysuccess/index?ordernum=".concat(e.data.outTradeNo)}):e.data._target&&["apppay","apptestpay"].includes(e.data._target)?e.setData({isPaySuccess:!0}):e.data.returnUrl&&wx.redirectTo({url:"/view/wxpay/h5/index?returnUrl=".concat(encodeURIComponent(e.data.returnUrl))})},fail:function(t){try{i.default.info(JSON.stringify({page:"wxpay--error",query:"target=".concat(n,"&miniprogram_token=").concat(o),resultMsg:res.errMsg,path:e.data.payFailedReturnUrl}))}catch(e){}if(getApp().ah_stat().Event.stat("evt","click","auto_pay_cancel_click",{orderNo:a,resultMsg:t.errMsg,apiType:"error",instCode:"WXPAY"}),!e.data._target||"fuelcharging"!=e.data._target)return e.data._target&&["apppay","apptestpay"].includes(e.data._target)?(e.showErrorToast(),void e.setData({isPaySuccess:!1})):void(e.data.payFailedReturnUrl&&wx.redirectTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent(e.data.payFailedReturnUrl))}))}})}catch(e){getApp().ah_stat().Event.stat("evt","click","auto_pay_cancel_click",{orderNo:a,resultMsg:"加载失败",apiType:"fail"})}}}),300),showErrorToast:function(){var e=this;this.setData({payFailedPopupShow:!0}),this.data._errorToastTimer=setTimeout((function(){clearTimeout(e.data._errorToastTimer),e.data._errorToastTimer=0,e.setData({payFailedPopupShow:!1})}),2e3)},initFuelCharging:function(a){var n=this;return t(e().mark((function t(){var o,i;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,s.default)();case 2:o=e.sent,i={openId:o,orderNo:a,orderroute:1039},r.default.stationGetPayParam(i).then((function(e){if(0==e.returncode&&e.result.encodedorder){var t=JSON.parse(e.result.encodedorder);n.setData({payJson:t})}}));case 5:case"end":return e.stop()}}),t)})))()},getPayInfoByNative:function(){var a=this;return t(e().mark((function t(){var n,o,s,u;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a.data._token){e.next=3;break}return console.warn("token不存在"),e.abrupt("return");case 3:if(n=!1,o=null,s=a.data._target,u=a.data._token,e.prev=6,"pay"!==s){e.next=11;break}return e.next=10,r.default.getCPSOrderInfo({data:{miniprogram_token:u}});case 10:o=e.sent;case 11:if("testpay"!==s){e.next=15;break}return e.next=14,r.default.getCPSOrderInfoTest({data:{miniprogram_token:u}});case 14:o=e.sent;case 15:if(n=!0,a.data.payJson=o.payJson,a.data.returnUrl=o.returnUrl,a.data.payFailedReturnUrl=o.payFailedReturnUrl,a.setData({outTradeNo:o.outTradeNo,totalAmount:o.totalAmount}),!o.payJson)try{i.default.error("target=".concat(s,"&miniprogram_token=").concat(u))}catch(e){}e.next=27;break;case 23:e.prev=23,e.t0=e.catch(6),console.error(e.t0),a.setData({pageNetworkFailed:!0});case 27:e.prev=27,wx.hideLoading();try{i.default.info(JSON.stringify({page:"wxpay--proPayInfo",miniprogram_token:u,status:n,result:o}))}catch(e){}return e.finish(27);case 31:case"end":return e.stop()}}),t,null,[[6,23,27,31]])})))()},getPayInfoByAutoHome:function(){var n=this;return t(e().mark((function t(){var u,p,d,l,g,f,m,y;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return u=a.default.statAppId,e.next=3,(0,s.default)();case 3:if(p=e.sent,d=n.data._target,l=n.data._token,g=!1,f=null,!u||!p)try{i.default.error("miniProgram_appId=".concat(u,"&miniProgram_openId=").concat(p))}catch(e){}if(e.prev=8,"apptestpay"!==d){e.next=17;break}return e.next=12,r.default.getAppOrderInfoTest({data:{token:l,miniProgram_appId:u,miniProgram_openId:p}});case 12:if(!(m=e.sent).returncode&&m.result){e.next=15;break}throw m;case 15:g=!0,f=m.result;case 17:if("apppay"!==d){e.next=25;break}return e.next=20,r.default.getAppOrderInfo({data:{token:l,miniProgram_appId:u,miniProgram_openId:p}});case 20:if(!(y=e.sent).returncode&&y.result){e.next=23;break}throw y;case 23:g=!0,f=y.result;case 25:if(g&&f&&(n.data.payJson=f.payJson,n.data.returnUrl=c(f.returnUrl),n.data._cover_scheme&&(n.data.returnUrl=n.data._cover_scheme),n.data.payFailedReturnUrl=c(f.payFailedReturnUrl),n.setData({orderName:f.body,outTradeNo:f.outTradeNo,orderTime:(0,o.default)(1e3*f.payJson.timeStamp).format("YYYY-MM-DD HH:mm:ss"),totalAmount:f.totalAmount,returnScheme:n.data.returnUrl,payFailedReturnScheme:n.data.payFailedReturnUrl})),!f.payJson)try{i.default.error("target=".concat(d,"&miniprogram_token=").concat(l))}catch(e){}e.next=33;break;case 29:e.prev=29,e.t0=e.catch(8),console.error(e.t0),n.setData({pageNetworkFailed:!0});case 33:e.prev=33,wx.hideLoading();try{i.default.info(JSON.stringify({page:"wxpay--proPayInfo",miniprogram_token:l,status:g,result:f}))}catch(e){}return e.finish(33);case 37:case"end":return e.stop()}}),t,null,[[8,29,33,37]])})))()}});
},{isPage:true,isComponent:true,currentFile:'view/wxpay/index.js'});require("view/wxpay/index.js");