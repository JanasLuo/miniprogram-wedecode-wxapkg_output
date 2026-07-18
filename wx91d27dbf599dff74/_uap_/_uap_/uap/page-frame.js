var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('uap/eidFace',{"navigationBarBackgroundColor":"#FFFFFF","navigationBarTextStyle":"black","navigationStyle":"custom","usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('uap/miniProgram/face',{"navigationBarBackgroundColor":"#FFFFFF","navigationBarTextStyle":"black","navigationStyle":"custom","usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('uap/mp_ecard_sdk/index/index',{"navigationBarTitleText":"腾讯云E证通授权","usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('uap/mp_ecard_sdk/protocol/eid/index',{"navigationBarTitleText":"eID数字身份小程序服务协议","usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('uap/mp_ecard_sdk/protocol/privacy/index',{"navigationBarTitleText":"腾讯隐私政策","usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('uap/mp_ecard_sdk/protocol/service/index',{"navigationBarTitleText":"腾讯云E证通服务协议","usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('uap/mp_ecard_sdk/protocol/userAccredit/index',{"navigationBarTitleText":"用户授权协议","usingComponents":{}});var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx59=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59 || [];
__WXML_GLOBAL__.ops_set.$gwx59=z;
__WXML_GLOBAL__.ops_init.$gwx59=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx59();;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
var isIOS=navigator.userAgent.match("iPhone");
var deviceWidth = window.screen.width || 375;
var deviceDPR = window.devicePixelRatio || 2;
var checkDeviceWidth = window.__checkDeviceWidth__ || function() {
var newDeviceWidth = window.screen.width || 375
var newDeviceDPR = window.devicePixelRatio || 2
var newDeviceHeight = window.screen.height || 375
if (window.screen.orientation && /^landscape/.test(window.screen.orientation.type || '')) newDeviceWidth = newDeviceHeight
if (newDeviceWidth !== deviceWidth || newDeviceDPR !== deviceDPR) {
deviceWidth = newDeviceWidth
deviceDPR = newDeviceDPR
}
}
checkDeviceWidth()
var eps = 1e-4;
var transformRPX = window.__transformRpx__ || function(number, newDeviceWidth) {
if ( number === 0 ) return 0;
number = number / BASE_DEVICE_WIDTH * ( newDeviceWidth || deviceWidth );
number = Math.floor(number + eps);
if (number === 0) {
if (deviceDPR === 1 || !isIOS) {
return 1;
} else {
return 0.5;
}
}
return number;
}
window.__rpxRecalculatingFuncs__ = window.__rpxRecalculatingFuncs__ || [];
var __COMMON_STYLESHEETS__ = __COMMON_STYLESHEETS__||{}

var setCssToHead = function(file, _xcInvalid, info) {
var Ca = {};
var css_id;
var info = info || {};
var _C = __COMMON_STYLESHEETS__
function makeup(file, opt) {
var _n = typeof(file) === "string";
if ( _n && Ca.hasOwnProperty(file)) return "";
if ( _n ) Ca[file] = 1;
var ex = _n ? _C[file] : file;
var res="";
for (var i = ex.length - 1; i >= 0; i--) {
var content = ex[i];
if (typeof(content) === "object")
{
var op = content[0];
if ( op == 0 )
res = transformRPX(content[1], opt.deviceWidth) + (window.__convertRpxToVw__ ? "vw" : "px") + res;
else if ( op == 1)
res = opt.suffix + res;
else if ( op == 2 )
res = makeup(content[1], opt) + res;
}
else
res = content + res
}
return res;
}
var styleSheetManager = window.__styleSheetManager2__
var rewritor = function(suffix, opt, style){
opt = opt || {};
suffix = suffix || "";
opt.suffix = suffix;
if ( opt.allowIllegalSelector != undefined && _xcInvalid != undefined )
{
if ( opt.allowIllegalSelector )
console.warn( "For developer:" + _xcInvalid );
else
{
console.error( _xcInvalid );
}
}
Ca={};
css = makeup(file, opt);
if (styleSheetManager) {
var key = (info.path || Math.random()) + ':' + suffix
if (!style) {
styleSheetManager.addItem(key, info.path);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, true);
});
}
styleSheetManager.setCss(key, css);
return;
}
if ( !style )
{
var head = document.head || document.getElementsByTagName('head')[0];
style = document.createElement('style');
style.type = 'text/css';
style.setAttribute( "wxss:path", info.path );
head.appendChild(style);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, style);
});
}
if (style.styleSheet) {
style.styleSheet.cssText = css;
} else {
if ( style.childNodes.length == 0 )
style.appendChild(document.createTextNode(css));
else
style.childNodes[0].nodeValue = css;
}
}
return rewritor;
}
setCssToHead(["[is\x3d\x22pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-item\x22]{display:block}\n[is\x3d\x22pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-view\x22]{display:block;width:100%}\n",])();setCssToHead([],undefined,{path:"./uap/app.wxss"})();;;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/uap/');$gwx59_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_0 || [];
function gz$gwx59_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'face-container'])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_0=true;
var x=['./uap/eidFace.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_0_1()
var oB=_n('view')
_rz(z,oB,'class',0,e,s,gg)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['uap/eidFace.wxml'] = [$gwx59_XC_0, './uap/eidFace.wxml'];else __wxAppCode__['uap/eidFace.wxml'] = $gwx59_XC_0( './uap/eidFace.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['uap/eidFace.wxss'] = setCssToHead([],undefined,{path:"./uap/eidFace.wxss"});
}$gwx59_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_1 || [];
function gz$gwx59_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'face-container'])
Z([3,'text-container'])
Z([3,'attestation'])
Z([3,'https://storage.360buyimg.com/static-common/family_mp/icon-smile.png'])
Z([3,'face-info'])
Z([3,'face-text1'])
Z([3,'为核实您的身份'])
Z([3,'face-text2'])
Z([3,'请您完成刷脸认证'])
Z([3,'face-btn'])
Z([3,'goToAuth'])
Z([3,'button'])
Z([3,'点击立即验证'])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_1=true;
var x=['./uap/miniProgram/face.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_1_1()
var oD=_n('view')
_rz(z,oD,'class',0,e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',1,e,s,gg)
var cF=_n('view')
_rz(z,cF,'class',2,e,s,gg)
var hG=_n('image')
_rz(z,hG,'src',3,e,s,gg)
_(cF,hG)
_(fE,cF)
var oH=_n('view')
_rz(z,oH,'class',4,e,s,gg)
var cI=_n('view')
_rz(z,cI,'class',5,e,s,gg)
var oJ=_oz(z,6,e,s,gg)
_(cI,oJ)
_(oH,cI)
var lK=_n('view')
_rz(z,lK,'class',7,e,s,gg)
var aL=_oz(z,8,e,s,gg)
_(lK,aL)
_(oH,lK)
_(fE,oH)
var tM=_n('view')
_rz(z,tM,'class',9,e,s,gg)
var eN=_mz(z,'view',['bindtap',10,'class',1],[],e,s,gg)
var bO=_oz(z,12,e,s,gg)
_(eN,bO)
_(tM,eN)
_(fE,tM)
_(oD,fE)
_(r,oD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['uap/miniProgram/face.wxml'] = [$gwx59_XC_1, './uap/miniProgram/face.wxml'];else __wxAppCode__['uap/miniProgram/face.wxml'] = $gwx59_XC_1( './uap/miniProgram/face.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['uap/miniProgram/face.wxss'] = setCssToHead([".",[1],"face-container{width:100%;height:100vh;background:#fff url(https://storage.360buyimg.com/static-common/family_mp/flower-bg.jpg) no-repeat;background-size:100% ",[0,600],";display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center}\n.",[1],"face-container .",[1],"attestation{width:",[0,152],";height:",[0,152],";margin:0 auto}\n.",[1],"face-container .",[1],"attestation wx-image{width:100%;height:100%}\n.",[1],"face-container .",[1],"face-info{margin-top:",[0,60],"}\n.",[1],"face-container .",[1],"face-text1{font-family:PingFang SC-Regular;font-size:",[0,30],";color:#c2694e;text-align:center}\n.",[1],"face-container .",[1],"face-text2{font-family:PingFang SC-Semibold;font-size:",[0,34],";color:#c2694e;text-align:center;font-weight:bolder}\n.",[1],"face-container .",[1],"face-btn{margin-top:",[0,50],"}\n.",[1],"face-container .",[1],"button,.",[1],"face-container .",[1],"face-btn{display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center}\n.",[1],"face-container .",[1],"button{border:",[0,2]," solid #e32a18;border-radius:",[0,50],";color:#e32a18;width:",[0,358],";height:",[0,90],";font-size:",[0,34],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./uap/miniProgram/face.wxss:1:401)",{path:"./uap/miniProgram/face.wxss"});
}$gwx59_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_2 || [];
function gz$gwx59_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showAuth']])
Z([3,'auth'])
Z([3,'auth-logo'])
Z([3,'../img/logo.png'])
Z([3,'title'])
Z([3,'\n    您正在授权\n    '])
Z([3,'merchant-name'])
Z([a,[[2,'+'],[1,' '],[[7],[3,'appName']]]])
Z([3,'sub-title'])
Z([3,'通过腾讯云E证通核验并获取您的身份信息'])
Z([3,'agreement'])
Z([3,'changeAgree'])
Z([[7],[3,'isAgree']])
Z(z[10])
Z(z[11])
Z([3,'display:inline'])
Z([3,'已阅读并同意'])
Z([3,'/uap/mp_ecard_sdk/protocol/service/index'])
Z([3,'《腾讯云E证通服务使用协议》'])
Z([3,'和\n      '])
Z([3,'/uap/mp_ecard_sdk/protocol/eid/index'])
Z([3,'《eID数字身份小程序服务协议》'])
Z([3,'button-area'])
Z([3,'navigateToEid'])
Z([[2,'||'],[[2,'!'],[[7],[3,'isAgree']]],[[7],[3,'isNavigating']]])
Z([3,'\n      确认授权\n    '])
Z([[7],[3,'showWebView']])
Z([3,'handleWebViewError'])
Z([3,'handleWebViewLoad'])
Z([[7],[3,'redirectUri']])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_2=true;
var x=['./uap/mp_ecard_sdk/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_2_1()
var xQ=_v()
_(r,xQ)
if(_oz(z,0,e,s,gg)){xQ.wxVkey=1
var fS=_n('view')
_rz(z,fS,'class',1,e,s,gg)
var cT=_n('view')
_rz(z,cT,'class',2,e,s,gg)
var hU=_n('image')
_rz(z,hU,'src',3,e,s,gg)
_(cT,hU)
_(fS,cT)
var oV=_n('view')
_rz(z,oV,'class',4,e,s,gg)
var cW=_oz(z,5,e,s,gg)
_(oV,cW)
var oX=_n('view')
_rz(z,oX,'class',6,e,s,gg)
var lY=_oz(z,7,e,s,gg)
_(oX,lY)
_(oV,oX)
_(fS,oV)
var aZ=_n('view')
_rz(z,aZ,'class',8,e,s,gg)
var t1=_oz(z,9,e,s,gg)
_(aZ,t1)
_(fS,aZ)
var e2=_n('view')
_rz(z,e2,'class',10,e,s,gg)
var b3=_n('checkbox-group')
_rz(z,b3,'bindchange',11,e,s,gg)
var o4=_mz(z,'checkbox',['checked',12,'value',1],[],e,s,gg)
_(b3,o4)
_(e2,b3)
var x5=_n('view')
var o6=_n('view')
var f7=_mz(z,'view',['bindtap',14,'style',1],[],e,s,gg)
var c8=_oz(z,16,e,s,gg)
_(f7,c8)
_(o6,f7)
var h9=_n('navigator')
_rz(z,h9,'url',17,e,s,gg)
var o0=_oz(z,18,e,s,gg)
_(h9,o0)
_(o6,h9)
var cAB=_oz(z,19,e,s,gg)
_(o6,cAB)
_(x5,o6)
var oBB=_n('view')
var lCB=_n('navigator')
_rz(z,lCB,'url',20,e,s,gg)
var aDB=_oz(z,21,e,s,gg)
_(lCB,aDB)
_(oBB,lCB)
_(x5,oBB)
_(e2,x5)
_(fS,e2)
var tEB=_n('view')
_rz(z,tEB,'class',22,e,s,gg)
var eFB=_mz(z,'button',['bindtap',23,'disabled',1],[],e,s,gg)
var bGB=_oz(z,25,e,s,gg)
_(eFB,bGB)
_(tEB,eFB)
_(fS,tEB)
_(xQ,fS)
}
var oR=_v()
_(r,oR)
if(_oz(z,26,e,s,gg)){oR.wxVkey=1
var oHB=_n('view')
var xIB=_mz(z,'web-view',['binderror',27,'bindload',1,'src',2],[],e,s,gg)
_(oHB,xIB)
_(oR,oHB)
}
xQ.wxXCkey=1
oR.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['uap/mp_ecard_sdk/index/index.wxml'] = [$gwx59_XC_2, './uap/mp_ecard_sdk/index/index.wxml'];else __wxAppCode__['uap/mp_ecard_sdk/index/index.wxml'] = $gwx59_XC_2( './uap/mp_ecard_sdk/index/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['uap/mp_ecard_sdk/index/index.wxss'] = setCssToHead([],undefined,{path:"./uap/mp_ecard_sdk/index/index.wxss"});
}$gwx59_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_3 || [];
function gz$gwx59_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'protocol'])
Z([3,'main'])
Z([3,'h1'])
Z([3,'eID数字身份小程序服务协议'])
Z([3,'strong'])
Z([3,'display:inline'])
Z([3,'\n                eID\n            '])
Z([3,'\n            数字身份小程序是公安部第三研究所提供的为用户签发的采用国产密码算法生成的中国公民数字身份标记，并就用户身份信息和人脸信息通过腾讯的人脸识别验证身份信息功能向权威机构核验与权威数据的相符性。\n        '])
Z([3,'\n            我们特别提示您，\n            '])
Z(z[4])
Z(z[5])
Z([3,'\n                您在页面点击“已阅读并同意《eID数字身份申请协议》”的行为视为您已经充分阅读并理解、同意本协议的内容并作出相关授权。\n            '])
Z(z[4])
Z([3,'一、eID数字身份说明'])
Z([3,'\n            eID数字身份是以公民身份号码为根，由公安部第三研究所（以下称“三所”）承建的“公安部公民网络身份识别系统”采用国产密码算法为中国公民生成的数字身份标记。eID数字身份具有以下特点：\n        '])
Z([3,'\n            1.1 eID数字身份以公民身份号码为根生成；\n        '])
Z([3,'\n            1.2 eID数字身份采用国产密码算法产生，从eID数字身份无法逆推出公民身份号码原文；\n        '])
Z([3,'\n            1.3 eID服务体系对于同一用户，在不同的互联网应用中产生的eID数字身份并不相同，即碎片化处理，防止被大数据技术追踪；\n        '])
Z([3,'\n            1.4 eID数字身份由“公安部公民网络身份识别系统”统一管理，碎片化处理后的eID数字身份可以有条件进行同一化处理。\n        '])
Z(z[4])
Z([3,'二、eID数字身份的签发'])
Z([3,'\n            2.1 三所通过eID数字身份小程序在向您签发eID数字身份之前，三所需要对您提供的姓名、身份号码、人脸信息通过腾讯提供的人脸识别验证身份功能与权威机构中的信息进行相符性比对，以确认您提供信息的真实性。\n        '])
Z([3,'\n            2.2 在通过相符性比对后，三所为您签发eID数字身份。您的eID数字身份与您申请时提供的身份信息及人脸信息唯一关联。\n        '])
Z(z[4])
Z([3,'三、eID数字身份小程序的使用'])
Z([3,'\n            在接入了腾讯云E证通的应用场景中，向您提供服务的应用会请您使用腾讯云E证通证明您的身份，腾讯云E证通会跳转到eID数字身份小程序，小程序会拉起腾讯的人脸识别验证功能，提取您的现场人脸视频并通过向权威机构的相应数据进行相符性比对，并将比对结果反馈给eID数字身份小程序。比对通过后，小程序会签发您的eID数字身份，并通过腾讯云E证通转发给向您提供服务的应用，由其决定是否继续向您提供服务。\n        '])
Z(z[4])
Z([3,'四、个人信息收集、使用、处理'])
Z([3,'\n            4.1	为了使用eID数字身份小程序，\n            '])
Z(z[4])
Z(z[5])
Z([3,'\n                您授权并同意三所收集、使用您的姓名、身份号码信息、人脸视频，并通过腾讯人脸识别验证身份功能与权威机构的相应数据进行相符性比对，比对通过之后，由三所为您签发eID数字身份并存储您的姓名、身份证号码、人脸照片信息。\n            '])
Z([3,'\n            4.2	您授权并同意三所基于您的姓名、身份号码生成您的eID数字身份，并将您的eID数字身份向为您提供服务的应用方提供以完成实名登记、实名认证要求。\n        '])
Z([3,'\n            4.3	在您通过eID数字身份向为您提供服务的应用证明您的身份时，您授权并同意三所将相符性比对结果转发给向您提供服务的应用方，由其判断是否通过您的实名实人认证。\n        '])
Z([3,'\n            4.4	某些应用方基于国家监管要求或法律要求，在向您提供服务时需要采集并保存您的姓名、身份号码、人脸图像身份信息证明您的身份，在得到您的同意后，三所会将您的身份信息向这些应用方提供。\n        '])
Z([3,'\n            4.5	三所在后台存储收集到的个人信息，包括您的姓名、身份号码、人脸图像，对这些信息采取包括但不限于加密处理的技术安全措施进行妥善保管。三所未经您的授权或许可不会向第三方提供您的个人信息。\n        '])
Z([3,'\n            4.6	如您希望访问、撤回授权、修改、删除您的个人信息，因eID数字身份小程序未单独为用户提供服务，您可以通过“关于腾讯云E证通-意见反馈”联系我们，并提供必要的身份证明。\n        '])
Z(z[4])
Z([3,'五、提示'])
Z(z[4])
Z([3,' \n            5.1	请您提供真实、准确的姓名、身份号码，否则，无法为您生成eID数字身份；\n        '])
Z(z[4])
Z([3,'\n            5.2	请您提供本人的姓名、身份号码、人脸图像，并申请本人的eID数字身份。冒用他人身份者将承担身份冒用带来的一切后果与责任。\n        '])
Z([3,'\n            5.3	冒用他人身份给第三方或三所造成的任何损失，应当依法进行赔偿。\n        '])
Z(z[4])
Z([3,'六、免责'])
Z(z[4])
Z([3,'\n            您理解并同意，三所仅通过腾讯提供的人脸识别验证身份功能对用户提供的身份信息是否与权威机构的相应数据相符而提供技术服务以及签发eID数字身份，三所不承诺权威机构所提供的相符性验证结果的准确性，对可能导致的不利后果三所不承担责任。\n        '])
Z(z[4])
Z([3,'七、其它'])
Z(z[4])
Z([3,'\n            若您与三所发生任何纠纷或争议，您同意将纠纷或争议提交本协议签订地（即中国上海市徐汇区）有管辖权的人民法院管辖。本协议的成立、生效、履行、解释及纠纷解决，适用中华人民共和国大陆地区法律。\n        '])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_3=true;
var x=['./uap/mp_ecard_sdk/protocol/eid/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_3_1()
var fKB=_n('view')
_rz(z,fKB,'class',0,e,s,gg)
var cLB=_n('view')
_rz(z,cLB,'class',1,e,s,gg)
var hMB=_n('view')
_rz(z,hMB,'class',2,e,s,gg)
var oNB=_n('text')
var cOB=_oz(z,3,e,s,gg)
_(oNB,cOB)
_(hMB,oNB)
_(cLB,hMB)
var oPB=_n('view')
var lQB=_mz(z,'view',['class',4,'style',1],[],e,s,gg)
var aRB=_oz(z,6,e,s,gg)
_(lQB,aRB)
_(oPB,lQB)
var tSB=_oz(z,7,e,s,gg)
_(oPB,tSB)
_(cLB,oPB)
var eTB=_n('view')
var bUB=_oz(z,8,e,s,gg)
_(eTB,bUB)
var oVB=_mz(z,'view',['class',9,'style',1],[],e,s,gg)
var xWB=_oz(z,11,e,s,gg)
_(oVB,xWB)
_(eTB,oVB)
_(cLB,eTB)
var oXB=_n('view')
_rz(z,oXB,'class',12,e,s,gg)
var fYB=_oz(z,13,e,s,gg)
_(oXB,fYB)
_(cLB,oXB)
var cZB=_n('view')
var h1B=_oz(z,14,e,s,gg)
_(cZB,h1B)
_(cLB,cZB)
var o2B=_n('view')
var c3B=_oz(z,15,e,s,gg)
_(o2B,c3B)
_(cLB,o2B)
var o4B=_n('view')
var l5B=_oz(z,16,e,s,gg)
_(o4B,l5B)
_(cLB,o4B)
var a6B=_n('view')
var t7B=_oz(z,17,e,s,gg)
_(a6B,t7B)
_(cLB,a6B)
var e8B=_n('view')
var b9B=_oz(z,18,e,s,gg)
_(e8B,b9B)
_(cLB,e8B)
var o0B=_n('view')
_rz(z,o0B,'class',19,e,s,gg)
var xAC=_oz(z,20,e,s,gg)
_(o0B,xAC)
_(cLB,o0B)
var oBC=_n('view')
var fCC=_oz(z,21,e,s,gg)
_(oBC,fCC)
_(cLB,oBC)
var cDC=_n('view')
var hEC=_oz(z,22,e,s,gg)
_(cDC,hEC)
_(cLB,cDC)
var oFC=_n('view')
_rz(z,oFC,'class',23,e,s,gg)
var cGC=_oz(z,24,e,s,gg)
_(oFC,cGC)
_(cLB,oFC)
var oHC=_n('view')
var lIC=_oz(z,25,e,s,gg)
_(oHC,lIC)
_(cLB,oHC)
var aJC=_n('view')
_rz(z,aJC,'class',26,e,s,gg)
var tKC=_oz(z,27,e,s,gg)
_(aJC,tKC)
_(cLB,aJC)
var eLC=_n('view')
var bMC=_oz(z,28,e,s,gg)
_(eLC,bMC)
var oNC=_mz(z,'view',['class',29,'style',1],[],e,s,gg)
var xOC=_oz(z,31,e,s,gg)
_(oNC,xOC)
_(eLC,oNC)
_(cLB,eLC)
var oPC=_n('view')
var fQC=_oz(z,32,e,s,gg)
_(oPC,fQC)
_(cLB,oPC)
var cRC=_n('view')
var hSC=_oz(z,33,e,s,gg)
_(cRC,hSC)
_(cLB,cRC)
var oTC=_n('view')
var cUC=_oz(z,34,e,s,gg)
_(oTC,cUC)
_(cLB,oTC)
var oVC=_n('view')
var lWC=_oz(z,35,e,s,gg)
_(oVC,lWC)
_(cLB,oVC)
var aXC=_n('view')
var tYC=_oz(z,36,e,s,gg)
_(aXC,tYC)
_(cLB,aXC)
var eZC=_n('view')
_rz(z,eZC,'class',37,e,s,gg)
var b1C=_oz(z,38,e,s,gg)
_(eZC,b1C)
_(cLB,eZC)
var o2C=_n('view')
_rz(z,o2C,'class',39,e,s,gg)
var x3C=_oz(z,40,e,s,gg)
_(o2C,x3C)
_(cLB,o2C)
var o4C=_n('view')
_rz(z,o4C,'class',41,e,s,gg)
var f5C=_oz(z,42,e,s,gg)
_(o4C,f5C)
_(cLB,o4C)
var c6C=_n('view')
var h7C=_oz(z,43,e,s,gg)
_(c6C,h7C)
_(cLB,c6C)
var o8C=_n('view')
_rz(z,o8C,'class',44,e,s,gg)
var c9C=_oz(z,45,e,s,gg)
_(o8C,c9C)
_(cLB,o8C)
var o0C=_n('view')
_rz(z,o0C,'class',46,e,s,gg)
var lAD=_oz(z,47,e,s,gg)
_(o0C,lAD)
_(cLB,o0C)
var aBD=_n('view')
_rz(z,aBD,'class',48,e,s,gg)
var tCD=_oz(z,49,e,s,gg)
_(aBD,tCD)
_(cLB,aBD)
var eDD=_n('view')
_rz(z,eDD,'class',50,e,s,gg)
var bED=_oz(z,51,e,s,gg)
_(eDD,bED)
_(cLB,eDD)
_(fKB,cLB)
_(r,fKB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['uap/mp_ecard_sdk/protocol/eid/index.wxml'] = [$gwx59_XC_3, './uap/mp_ecard_sdk/protocol/eid/index.wxml'];else __wxAppCode__['uap/mp_ecard_sdk/protocol/eid/index.wxml'] = $gwx59_XC_3( './uap/mp_ecard_sdk/protocol/eid/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['uap/mp_ecard_sdk/protocol/eid/index.wxss'] = setCssToHead([],undefined,{path:"./uap/mp_ecard_sdk/protocol/eid/index.wxss"});
}$gwx59_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_4 || [];
function gz$gwx59_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'protocol'])
Z([3,'main'])
Z([3,'h1'])
Z([3,'腾讯隐私政策'])
Z([3,'引言'])
Z([3,'\n            腾讯视用户信息安全与隐私保护为自己的“生命线”。我们秉承“一切以用户价值为依归”的理念，致力于提升信息处理透明度，增强您对信息管理的便捷性，保障您的信息及通信安全。\n        '])
Z([3,'腾讯严格遵守法律法规，遵循以下隐私保护原则，为您提供更加安全、可靠的服务：'])
Z([3,'1、安全可靠：我们竭尽全力通过合理有效的信息安全技术及管理流程，防止您的信息泄露、损毁、丢失。'])
Z([3,'2、自主选择：我们为您提供便利的信息管理选项，以便您做出合适的选择，管理您的个人信息。'])
Z([3,'3、保护通信秘密：我们严格遵照法律法规，保护您的通信秘密，为您提供安全的通信服务。'])
Z([3,'4、合理必要：为了向您和其他用户提供更好的服务，我们仅收集必要的信息。'])
Z([3,'5、清晰透明：我们努力使用简明易懂的表述，向您介绍隐私政策，以便您清晰地了解我们的信息处理方式。'])
Z([3,'6、将隐私保护融入产品设计：我们在产品或服务开发的各个环节，综合法律、产品、设计等多方因素，融入隐私保护的理念。'])
Z([3,'本《隐私政策》主要向您说明：'])
Z([3,'我们收集哪些信息；'])
Z([3,'我们收集信息的用途；'])
Z([3,'您所享有的权利。'])
Z([3,'希望您仔细阅读《隐私政策》（以下简称“本政策”），详细了解我们对信息的收集、使用方式，以便您更好地了解我们的服务并作出适当的选择。'])
Z([3,'若您使用腾讯服务，即表示您认同我们在本政策中所述内容。除另有约定外，本政策所用术语与《腾讯服务协议》中的术语具有相同的涵义。'])
Z([3,'如您有问题，请联系我们。'])
Z([3,'strong'])
Z([3,'一、我们收集的信息'])
Z([3,'我们根据合法、正当、必要的原则，仅收集实现产品功能所必要的信息。'])
Z([3,'1.1 您在使用我们服务时主动提供的信息'])
Z([3,'1.1.1 您在注册帐户时填写的信息。'])
Z([3,'例如，您在注册QQ、微信帐户时所填写的昵称、手机号码。'])
Z([3,'1.1.2 您在使用服务时上传的信息。'])
Z([3,'例如，您在使用QQ、微信时，上传的头像、分享的照片。'])
Z([3,'1.1.3 您通过我们的客服或参加我们举办的活动时所提交的信息。'])
Z([3,'例如，您参与我们线上活动时填写的调查问卷中可能包含您的姓名、电话、家庭地址等信息。'])
Z([3,'\n            我们的部分服务可能需要您提供特定的个人敏感信息来实现特定功能。若您选择不提供该类信息，则可能无法正常使用服务中的特定功能，但不影响您使用服务中的其他功能。若您主动提供您的个人敏感信息，即表示您同意我们按本政策所述目的和方式来处理您的个人敏感信息。\n        '])
Z([3,'1.2我们在您使用服务时获取的信息'])
Z([3,'1.2.1 日志信息。当您使用我们的服务时，我们可能会自动收集相关信息并存储为服务日志信息。'])
Z([3,'(1) 设备信息。例如，设备型号、操作系统版本、唯一设备标识符、电池、信号强度等信息。'])
Z([3,'(2) 软件信息。例如，软件的版本号、浏览器类型。为确保操作环境的安全或提供服务所需，我们会收集有关您使用的移动应用和其他软件的信息。'])
Z([3,'(3) IP地址。'])
Z([3,'(4) 服务日志信息。例如，您在使用我们服务时搜索、查看的信息、服务故障信息、引荐网址等信息。'])
Z([3,'(5) 通讯日志信息。例如，您在使用我们服务时曾经通讯的账户、通讯时间和时长。'])
Z([3,'1.2.2 位置信息。当您使用与位置有关的服务时，我们可能会记录您设备所在的位置信息，以便为您提供相关服务。'])
Z([3,'(1) 在您使用服务时，我们可能会通过IP地址、GPS、WiFi或基站等途径获取您的地理位置信息；'])
Z([3,'\n            (2) 您或其他用户在使用服务时提供的信息中可能包含您所在地理位置信息，例如您提供的帐号信息中可能包含的您所在地区信息，您或其他人共享的照片包含的地理标记信息；\n        '])
Z([3,'\n            1.2.3 其他相关信息。为了帮助您更好地使用我们的产品或服务，我们会收集相关信息。例如，我们收集的好友列表、群列表信息、声纹特征值信息。为确保您使用我们服务时能与您认识的人进行联系，如您选择开启导入通讯录功能，我们可能对您联系人的姓名和电话号码进行加密，并仅收集加密后的信息。\n        '])
Z([3,'1.3 其他用户分享的信息中含有您的信息'])
Z([3,'例如，其他用户发布的照片或分享的视频中可能包含您的信息。'])
Z([3,'1.4 从第三方合作伙伴获取的信息'])
Z([3,'\n            我们可能会获得您在使用第三方合作伙伴服务时所产生或分享的信息。例如，您使用微信或QQ帐户登录第三方合作伙伴服务时，我们会获得您登录第三方合作伙伴服务的名称、登录时间，方便您进行授权管理。请您仔细阅读第三方合作伙伴服务的用户协议或隐私政策。\n        '])
Z(z[20])
Z([3,'二、我们如何使用收集的信息'])
Z([3,'我们严格遵守法律法规的规定及与用户的约定，将收集的信息用于以下用途。若我们超出以下用途使用您的信息，我们将再次向您进行说明，并征得您的同意。'])
Z([3,'2.1 向您提供服务。'])
Z([3,'2.2 满足您的个性化需求。例如，语言设定、位置设定、个性化的帮助服务。'])
Z([3,'2.3 产品开发和服务优化。例如，当我们的系统发生故障时，我们会记录和分析系统故障时产生的信息，优化我们的服务。'])
Z([3,'\n            2.4 安全保障。例如，我们会将您的信息用于身份验证、安全防范、反诈骗监测、存档备份、客户的安全服务等用途。例如，您下载或安装的安全软件会对恶意程序或病毒进行检测，或为您识别诈骗信息。\n        '])
Z([3,'2.5 向您推荐您可能感兴趣的广告、资讯等。'])
Z([3,'2.6 评估、改善我们的广告投放和其他促销及推广活动的效果。'])
Z([3,'2.7 管理软件。例如，进行软件认证、软件升级等。'])
Z([3,'2.8 邀请您参与有关我们服务的调查。'])
Z([3,'\n            为了让您有更好的体验、改善我们的服务或经您同意的其他用途，在符合相关法律法规的前提下，我们可能将通过某些服务所收集的信息用于我们的其他服务。例如，将您在使用我们某项服务时的信息，用于另一项服务中向您展示个性化的内容或广告、用于用户研究分析与统计等服务。\n        '])
Z([3,'\n            为了确保服务的安全，帮助我们更好地了解我们应用程序的运行情况，我们可能记录相关信息，例如，您使用应用程序的频率、故障信息、总体使用情况、性能数据以及应用程序的来源。我们不会将我们存储在分析软件中的信息与您在应用程序中提供的个人身份信息相结合。\n        '])
Z(z[20])
Z([3,'三、我们如何使用Cookie及相关技术'])
Z([3,'\n            我们或我们的第三方合作伙伴，可能通过放置安全的Cookie及相关技术收集您的信息，目的是为您提供更个性化的用户体验和服务。我们会严格要求第三方合作伙伴遵守本政策的相关规定。\n        '])
Z([3,'\n            您也可以通过浏览器设置管理Cookie。但请注意，如果停用Cookie，您可能无法享受最佳的服务体验，某些服务也可能无法正常使用。若您希望了解更多Cookie的安全性等信息，可参见《Cookie政策说明》。\n        '])
Z(z[20])
Z([3,'四、您分享的信息'])
Z([3,'\n            您可以通过我们的服务与您的好友、家人及其他用户分享您的相关信息。例如，您在微信朋友圈中公开分享的文字和照片。请注意，这其中可能包含您的个人身份信息、个人财产信息等敏感信息。请您谨慎考虑披露您的相关个人敏感信息。\n        '])
Z([3,'\n            您可通过我们服务中的隐私设置来控制您分享信息的范围，也可通过服务中的设置或我们提供的指引删除您公开分享的信息。但请您注意，这些信息仍可能由其他用户或不受我们控制的非关联第三方独立地保存。\n        '])
Z(z[20])
Z([3,'五、您如何管理自己的信息'])
Z([3,'\n            5.1 您可以在使用我们服务的过程中，访问、修改和删除您提供的注册信息和其他个人信息，也可按照通知指引与我们联系。您访问、修改和删除个人信息的范围和方式将取决于您使用的具体服务。例如，若您在使用地理位置相关服务时，希望停止分享您的地理位置信息，您可通过手机定位关闭功能、软硬件服务商及通讯服务提供商的关闭方式停止分享，建议您仔细阅读相关指引。\n        '])
Z([3,'\n            5.2 我们将按照本政策所述，仅为实现我们产品或服务的功能，收集、使用您的信息。如您发现我们违反法律、行政法规的规定或者双方的约定收集、使用您的个人信息，您可以要求我们删除。如您发现我们收集、存储的您的个人信息有错误的，您也可以要求我们更正。请通过本政策列明的联系方式与我们联系。\n        '])
Z([3,'5.3 在您访问、修改和删除相关信息时，我们可能会要求您进行身份验证，以保障帐号的安全。'])
Z([3,'5.4 请您理解，由于技术所限、法律或监管要求，我们可能无法满足您的所有要求，我们会在合理的期限内答复您的请求。'])
Z(z[20])
Z([3,'六、我们分享的信息'])
Z([3,'我们遵照法律法规的规定，对信息的分享进行严格的限制，例如：'])
Z([3,'6.1 经您事先同意，我们可能与第三方分享您的个人信息；'])
Z([3,'\n            6.2 仅为实现外部处理的目的，我们可能会与第三方合作伙伴（第三方服务供应商、承包商、代理、广告合作伙伴、应用开发者等，例如，代表我们发出电子邮件或推送通知的通讯服务提供商、为我们提供位置服务的地图服务供应商）（他们可能并非位于您所在的法域）分享您的个人信息，让他们按照我们的说明、隐私政策以及其他相关的保密和安全措施来为我们处理上述信息，并用于以下用途：\n        '])
Z([3,'6.2.1 向您提供我们的服务；'])
Z([3,'6.2.2 实现“我们如何使用收集的信息”部分所述目的；'])
Z([3,'6.2.3 履行我们在《腾讯服务协议》或本政策中的义务和行使我们的权利；'])
Z([3,'6.2.4 理解、维护和改善我们的服务。'])
Z([3,'如我们与上述第三方分享您的信息，我们将会采用加密、匿名化处理等手段保障您的信息安全。'])
Z([3,'\n            6.3 随着我们业务的持续发展，当发生合并、收购、资产转让等交易导致向第三方分享您的个人信息时，我们将通过推送通知、公告等形式告知您相关情形，按照法律法规及不低于本政策所要求的标准继续保护或要求新的管理者继续保护您的个人信息。\n        '])
Z([3,'\n            6.4 我们会将所收集到的信息用于大数据分析。例如，我们将收集到的信息用于分析形成不包含任何个人信息的城市热力图或行业洞察报告。我们可能对外公开并与我们的合作伙伴分享经统计加工后不含身份识别内容的信息，用于了解用户如何使用我们服务或让公众了解我们服务的总体使用趋势。\n        '])
Z([3,'6.4 我们可能基于以下目的披露您的个人信息：'])
Z([3,'6.5.1 遵守适用的法律法规等有关规定；'])
Z([3,'6.5.2 遵守法院判决、裁定或其他法律程序的规定；'])
Z([3,'6.5.3 遵守相关政府机关或其他法定授权组织的要求；'])
Z([3,'6.5.4 我们有理由确信需要遵守法律法规等有关规定；'])
Z([3,'6.5.5 为执行相关服务协议或本政策、维护社会公共利益，为保护我们的客户、我们或我们的关联公司、其他用户或雇员的人身财产安全或其他合法权益合理且必要的用途。'])
Z(z[20])
Z([3,'七、我们可能向您发送的信息'])
Z([3,'7.1 信息推送'])
Z([3,'您在使用我们的服务时，我们可能向您发送电子邮件、短信、资讯或推送通知。您可以按照我们的相关提示，在设备上选择取消订阅。'])
Z([3,'7.2 与服务有关的公告'])
Z([3,'我们可能在必要时（例如，因系统维护而暂停某一项服务时）向您发出与服务有关的公告。您可能无法取消这些与服务有关、性质不属于广告的公告。'])
Z(z[20])
Z([3,'八、存储信息的地点和期限'])
Z([3,'8.1 存储信息的地点'])
Z([3,'我们遵守法律法规的规定，将境内收集的用户个人信息存储于境内。'])
Z([3,'8.2 存储信息的期限'])
Z([3,'一般而言，我们仅为实现目的所必需的最短时间保留您的个人信息。但在下列情况下，我们有可能因需符合法律要求，更改个人信息的存储时间：'])
Z([3,'8.2.1 为遵守适用的法律法规等有关规定；'])
Z([3,'8.2.2 为遵守法院判决、裁定或其他法律程序的规定；'])
Z([3,'8.2.3 为遵守相关政府机关或法定授权组织的要求；'])
Z([3,'8.2.4 我们有理由确信需要遵守法律法规等有关规定；'])
Z([3,'8.2.5 为执行相关服务协议或本政策、维护社会公共利益，为保护我们的客户、我们或我们的关联公司、其他用户或雇员的人身财产安全或其他合法权益所合理必需的用途。'])
Z([3,'当我们的产品或服务发生停止运营的情形时，我们将采取例如，推送通知、公告等形式通知您，并在合理的期限内删除或匿名化处理您的个人信息。'])
Z(z[20])
Z([3,'九、信息安全'])
Z([3,'我们为您的信息提供相应的安全保障，以防止信息的丢失、不当使用、未经授权访问或披露。'])
Z([3,'9.1 我们严格遵守法律法规保护用户的通信秘密。'])
Z([3,'9.2 我们将在合理的安全水平内使用各种安全保护措施以保障信息的安全。例如，我们使用加密技术（例如，TLS、SSL）、匿名化处理等手段来保护您的个人信息。'])
Z([3,'9.3 我们建立专门的管理制度、流程和组织确保信息安全。例如，我们严格限制访问信息的人员范围，要求他们遵守保密义务，并进行审查。'])
Z([3,'9.4 若发生个人信息泄露等安全事件，我们会启动应急预案，阻止安全事件扩大，并以推送通知、公告等形式告知您。'])
Z(z[20])
Z([3,'十、广告'])
Z([3,'我们可能使用您的相关信息，在相关网站、应用及其他渠道向您提供与您更加相关的广告。您可以在关于广告页面中了解更多。'])
Z(z[20])
Z([3,'十一、未成年人保护'])
Z([3,'\n            我们非常重视对未成年人个人信息的保护。根据相关法律法规的规定，若您是18周岁以下的未成年人，在使用腾讯的服务前，应事先取得您的家长或法定监护人的同意。若您是未成年人的监护人，当您对您所监护的未成年人的个人信息有相关疑问时，请通过第十三部分中的联系方式与我们联系。\n        '])
Z(z[20])
Z([3,'十二、适用范围'])
Z([3,'\n            我们的所有服务均适用本政策。但某些服务有其特定的隐私指引/声明，该特定隐私指引/声明更具体地说明我们在该服务中如何处理您的信息。如本政策与特定服务的隐私指引/声明有不一致之处，请以该特定隐私指引/声明为准。\n        '])
Z([3,'请您注意，本政策不适用由其他公司或个人提供的服务。例如，您通过使用微信帐号登录其他公司或个人提供的服务。'])
Z([3,'您使用该等第三方服务须受其隐私政策（而非本政策）约束，您需要仔细阅读其政策内容。'])
Z(z[20])
Z([3,'十三、联系我们'])
Z([3,'\n            如您对本政策或其他相关事宜有疑问，请通过 https://kf.qq.com/ 与我们联系。您也可根据我们提供的指引，填写相关资料，将您的问题发送至Dataprivacy@tencent.com或寄到如下地址：\n        '])
Z([3,'地址：中国广东省深圳市南山区科技园科技中一路腾讯大厦 法务部 数据及隐私保护中心（收）'])
Z([3,'邮编：518057'])
Z([3,'我们将尽快审核所涉问题，并在验证您的用户身份后的三十天内予以回复。'])
Z(z[20])
Z([3,'十四、变更'])
Z([3,'\n            我们可能适时修订本政策内容。如该等变更会导致您在本政策项下权利的实质减损，我们将在变更生效前，通过在页面显著位置提示、向您发送电子邮件等方式通知您。在该种情况下，若您继续使用我们的服务，即表示同意受经修订的政策约束。\n        '])
Z(z[20])
Z([3,'更新日期: 2018年6月13日'])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_4=true;
var x=['./uap/mp_ecard_sdk/protocol/privacy/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_4_1()
var xGD=_n('view')
_rz(z,xGD,'class',0,e,s,gg)
var oHD=_n('view')
_rz(z,oHD,'class',1,e,s,gg)
var fID=_n('view')
_rz(z,fID,'class',2,e,s,gg)
var cJD=_n('text')
var hKD=_oz(z,3,e,s,gg)
_(cJD,hKD)
_(fID,cJD)
_(oHD,fID)
var oLD=_n('text')
var cMD=_oz(z,4,e,s,gg)
_(oLD,cMD)
_(oHD,oLD)
var oND=_n('view')
var lOD=_oz(z,5,e,s,gg)
_(oND,lOD)
_(oHD,oND)
var aPD=_n('view')
var tQD=_oz(z,6,e,s,gg)
_(aPD,tQD)
_(oHD,aPD)
var eRD=_n('view')
var bSD=_oz(z,7,e,s,gg)
_(eRD,bSD)
_(oHD,eRD)
var oTD=_n('view')
var xUD=_oz(z,8,e,s,gg)
_(oTD,xUD)
_(oHD,oTD)
var oVD=_n('view')
var fWD=_oz(z,9,e,s,gg)
_(oVD,fWD)
_(oHD,oVD)
var cXD=_n('view')
var hYD=_oz(z,10,e,s,gg)
_(cXD,hYD)
_(oHD,cXD)
var oZD=_n('view')
var c1D=_oz(z,11,e,s,gg)
_(oZD,c1D)
_(oHD,oZD)
var o2D=_n('view')
var l3D=_oz(z,12,e,s,gg)
_(o2D,l3D)
_(oHD,o2D)
var a4D=_n('view')
var t5D=_oz(z,13,e,s,gg)
_(a4D,t5D)
_(oHD,a4D)
var e6D=_n('view')
var b7D=_oz(z,14,e,s,gg)
_(e6D,b7D)
_(oHD,e6D)
var o8D=_n('view')
var x9D=_oz(z,15,e,s,gg)
_(o8D,x9D)
_(oHD,o8D)
var o0D=_n('view')
var fAE=_oz(z,16,e,s,gg)
_(o0D,fAE)
_(oHD,o0D)
var cBE=_n('view')
var hCE=_oz(z,17,e,s,gg)
_(cBE,hCE)
_(oHD,cBE)
var oDE=_n('view')
var cEE=_oz(z,18,e,s,gg)
_(oDE,cEE)
_(oHD,oDE)
var oFE=_n('view')
var lGE=_oz(z,19,e,s,gg)
_(oFE,lGE)
_(oHD,oFE)
var aHE=_n('view')
_rz(z,aHE,'class',20,e,s,gg)
var tIE=_oz(z,21,e,s,gg)
_(aHE,tIE)
_(oHD,aHE)
var eJE=_n('view')
var bKE=_oz(z,22,e,s,gg)
_(eJE,bKE)
_(oHD,eJE)
var oLE=_n('view')
var xME=_oz(z,23,e,s,gg)
_(oLE,xME)
_(oHD,oLE)
var oNE=_n('view')
var fOE=_oz(z,24,e,s,gg)
_(oNE,fOE)
_(oHD,oNE)
var cPE=_n('view')
var hQE=_oz(z,25,e,s,gg)
_(cPE,hQE)
_(oHD,cPE)
var oRE=_n('view')
var cSE=_oz(z,26,e,s,gg)
_(oRE,cSE)
_(oHD,oRE)
var oTE=_n('view')
var lUE=_oz(z,27,e,s,gg)
_(oTE,lUE)
_(oHD,oTE)
var aVE=_n('view')
var tWE=_oz(z,28,e,s,gg)
_(aVE,tWE)
_(oHD,aVE)
var eXE=_n('view')
var bYE=_oz(z,29,e,s,gg)
_(eXE,bYE)
_(oHD,eXE)
var oZE=_n('view')
var x1E=_oz(z,30,e,s,gg)
_(oZE,x1E)
_(oHD,oZE)
var o2E=_n('view')
var f3E=_oz(z,31,e,s,gg)
_(o2E,f3E)
_(oHD,o2E)
var c4E=_n('view')
var h5E=_oz(z,32,e,s,gg)
_(c4E,h5E)
_(oHD,c4E)
var o6E=_n('view')
var c7E=_oz(z,33,e,s,gg)
_(o6E,c7E)
_(oHD,o6E)
var o8E=_n('view')
var l9E=_oz(z,34,e,s,gg)
_(o8E,l9E)
_(oHD,o8E)
var a0E=_n('view')
var tAF=_oz(z,35,e,s,gg)
_(a0E,tAF)
_(oHD,a0E)
var eBF=_n('view')
var bCF=_oz(z,36,e,s,gg)
_(eBF,bCF)
_(oHD,eBF)
var oDF=_n('view')
var xEF=_oz(z,37,e,s,gg)
_(oDF,xEF)
_(oHD,oDF)
var oFF=_n('view')
var fGF=_oz(z,38,e,s,gg)
_(oFF,fGF)
_(oHD,oFF)
var cHF=_n('view')
var hIF=_oz(z,39,e,s,gg)
_(cHF,hIF)
_(oHD,cHF)
var oJF=_n('view')
var cKF=_oz(z,40,e,s,gg)
_(oJF,cKF)
_(oHD,oJF)
var oLF=_n('view')
var lMF=_oz(z,41,e,s,gg)
_(oLF,lMF)
_(oHD,oLF)
var aNF=_n('view')
var tOF=_oz(z,42,e,s,gg)
_(aNF,tOF)
_(oHD,aNF)
var ePF=_n('view')
var bQF=_oz(z,43,e,s,gg)
_(ePF,bQF)
_(oHD,ePF)
var oRF=_n('view')
var xSF=_oz(z,44,e,s,gg)
_(oRF,xSF)
_(oHD,oRF)
var oTF=_n('view')
var fUF=_oz(z,45,e,s,gg)
_(oTF,fUF)
_(oHD,oTF)
var cVF=_n('view')
_rz(z,cVF,'class',46,e,s,gg)
var hWF=_oz(z,47,e,s,gg)
_(cVF,hWF)
_(oHD,cVF)
var oXF=_n('view')
var cYF=_oz(z,48,e,s,gg)
_(oXF,cYF)
_(oHD,oXF)
var oZF=_n('view')
var l1F=_oz(z,49,e,s,gg)
_(oZF,l1F)
_(oHD,oZF)
var a2F=_n('view')
var t3F=_oz(z,50,e,s,gg)
_(a2F,t3F)
_(oHD,a2F)
var e4F=_n('view')
var b5F=_oz(z,51,e,s,gg)
_(e4F,b5F)
_(oHD,e4F)
var o6F=_n('view')
var x7F=_oz(z,52,e,s,gg)
_(o6F,x7F)
_(oHD,o6F)
var o8F=_n('view')
var f9F=_oz(z,53,e,s,gg)
_(o8F,f9F)
_(oHD,o8F)
var c0F=_n('view')
var hAG=_oz(z,54,e,s,gg)
_(c0F,hAG)
_(oHD,c0F)
var oBG=_n('view')
var cCG=_oz(z,55,e,s,gg)
_(oBG,cCG)
_(oHD,oBG)
var oDG=_n('view')
var lEG=_oz(z,56,e,s,gg)
_(oDG,lEG)
_(oHD,oDG)
var aFG=_n('view')
var tGG=_oz(z,57,e,s,gg)
_(aFG,tGG)
_(oHD,aFG)
var eHG=_n('view')
var bIG=_oz(z,58,e,s,gg)
_(eHG,bIG)
_(oHD,eHG)
var oJG=_n('view')
_rz(z,oJG,'class',59,e,s,gg)
var xKG=_oz(z,60,e,s,gg)
_(oJG,xKG)
_(oHD,oJG)
var oLG=_n('view')
var fMG=_oz(z,61,e,s,gg)
_(oLG,fMG)
_(oHD,oLG)
var cNG=_n('view')
var hOG=_oz(z,62,e,s,gg)
_(cNG,hOG)
_(oHD,cNG)
var oPG=_n('view')
_rz(z,oPG,'class',63,e,s,gg)
var cQG=_oz(z,64,e,s,gg)
_(oPG,cQG)
_(oHD,oPG)
var oRG=_n('view')
var lSG=_oz(z,65,e,s,gg)
_(oRG,lSG)
_(oHD,oRG)
var aTG=_n('view')
var tUG=_oz(z,66,e,s,gg)
_(aTG,tUG)
_(oHD,aTG)
var eVG=_n('view')
_rz(z,eVG,'class',67,e,s,gg)
var bWG=_oz(z,68,e,s,gg)
_(eVG,bWG)
_(oHD,eVG)
var oXG=_n('view')
var xYG=_oz(z,69,e,s,gg)
_(oXG,xYG)
_(oHD,oXG)
var oZG=_n('view')
var f1G=_oz(z,70,e,s,gg)
_(oZG,f1G)
_(oHD,oZG)
var c2G=_n('view')
var h3G=_oz(z,71,e,s,gg)
_(c2G,h3G)
_(oHD,c2G)
var o4G=_n('view')
var c5G=_oz(z,72,e,s,gg)
_(o4G,c5G)
_(oHD,o4G)
var o6G=_n('view')
_rz(z,o6G,'class',73,e,s,gg)
var l7G=_oz(z,74,e,s,gg)
_(o6G,l7G)
_(oHD,o6G)
var a8G=_n('view')
var t9G=_oz(z,75,e,s,gg)
_(a8G,t9G)
_(oHD,a8G)
var e0G=_n('view')
var bAH=_oz(z,76,e,s,gg)
_(e0G,bAH)
_(oHD,e0G)
var oBH=_n('view')
var xCH=_oz(z,77,e,s,gg)
_(oBH,xCH)
_(oHD,oBH)
var oDH=_n('view')
var fEH=_oz(z,78,e,s,gg)
_(oDH,fEH)
_(oHD,oDH)
var cFH=_n('view')
var hGH=_oz(z,79,e,s,gg)
_(cFH,hGH)
_(oHD,cFH)
var oHH=_n('view')
var cIH=_oz(z,80,e,s,gg)
_(oHH,cIH)
_(oHD,oHH)
var oJH=_n('view')
var lKH=_oz(z,81,e,s,gg)
_(oJH,lKH)
_(oHD,oJH)
var aLH=_n('view')
var tMH=_oz(z,82,e,s,gg)
_(aLH,tMH)
_(oHD,aLH)
var eNH=_n('view')
var bOH=_oz(z,83,e,s,gg)
_(eNH,bOH)
_(oHD,eNH)
var oPH=_n('view')
var xQH=_oz(z,84,e,s,gg)
_(oPH,xQH)
_(oHD,oPH)
var oRH=_n('view')
var fSH=_oz(z,85,e,s,gg)
_(oRH,fSH)
_(oHD,oRH)
var cTH=_n('view')
var hUH=_oz(z,86,e,s,gg)
_(cTH,hUH)
_(oHD,cTH)
var oVH=_n('view')
var cWH=_oz(z,87,e,s,gg)
_(oVH,cWH)
_(oHD,oVH)
var oXH=_n('view')
var lYH=_oz(z,88,e,s,gg)
_(oXH,lYH)
_(oHD,oXH)
var aZH=_n('view')
var t1H=_oz(z,89,e,s,gg)
_(aZH,t1H)
_(oHD,aZH)
var e2H=_n('view')
var b3H=_oz(z,90,e,s,gg)
_(e2H,b3H)
_(oHD,e2H)
var o4H=_n('view')
_rz(z,o4H,'class',91,e,s,gg)
var x5H=_oz(z,92,e,s,gg)
_(o4H,x5H)
_(oHD,o4H)
var o6H=_n('view')
var f7H=_oz(z,93,e,s,gg)
_(o6H,f7H)
_(oHD,o6H)
var c8H=_n('view')
var h9H=_oz(z,94,e,s,gg)
_(c8H,h9H)
_(oHD,c8H)
var o0H=_n('view')
var cAI=_oz(z,95,e,s,gg)
_(o0H,cAI)
_(oHD,o0H)
var oBI=_n('view')
var lCI=_oz(z,96,e,s,gg)
_(oBI,lCI)
_(oHD,oBI)
var aDI=_n('view')
_rz(z,aDI,'class',97,e,s,gg)
var tEI=_oz(z,98,e,s,gg)
_(aDI,tEI)
_(oHD,aDI)
var eFI=_n('view')
var bGI=_oz(z,99,e,s,gg)
_(eFI,bGI)
_(oHD,eFI)
var oHI=_n('view')
var xII=_oz(z,100,e,s,gg)
_(oHI,xII)
_(oHD,oHI)
var oJI=_n('view')
var fKI=_oz(z,101,e,s,gg)
_(oJI,fKI)
_(oHD,oJI)
var cLI=_n('view')
var hMI=_oz(z,102,e,s,gg)
_(cLI,hMI)
_(oHD,cLI)
var oNI=_n('view')
var cOI=_oz(z,103,e,s,gg)
_(oNI,cOI)
_(oHD,oNI)
var oPI=_n('view')
var lQI=_oz(z,104,e,s,gg)
_(oPI,lQI)
_(oHD,oPI)
var aRI=_n('view')
var tSI=_oz(z,105,e,s,gg)
_(aRI,tSI)
_(oHD,aRI)
var eTI=_n('view')
var bUI=_oz(z,106,e,s,gg)
_(eTI,bUI)
_(oHD,eTI)
var oVI=_n('view')
var xWI=_oz(z,107,e,s,gg)
_(oVI,xWI)
_(oHD,oVI)
var oXI=_n('view')
var fYI=_oz(z,108,e,s,gg)
_(oXI,fYI)
_(oHD,oXI)
var cZI=_n('view')
_rz(z,cZI,'class',109,e,s,gg)
var h1I=_oz(z,110,e,s,gg)
_(cZI,h1I)
_(oHD,cZI)
var o2I=_n('view')
var c3I=_oz(z,111,e,s,gg)
_(o2I,c3I)
_(oHD,o2I)
var o4I=_n('view')
var l5I=_oz(z,112,e,s,gg)
_(o4I,l5I)
_(oHD,o4I)
var a6I=_n('view')
var t7I=_oz(z,113,e,s,gg)
_(a6I,t7I)
_(oHD,a6I)
var e8I=_n('view')
var b9I=_oz(z,114,e,s,gg)
_(e8I,b9I)
_(oHD,e8I)
var o0I=_n('view')
var xAJ=_oz(z,115,e,s,gg)
_(o0I,xAJ)
_(oHD,o0I)
var oBJ=_n('view')
_rz(z,oBJ,'class',116,e,s,gg)
var fCJ=_oz(z,117,e,s,gg)
_(oBJ,fCJ)
_(oHD,oBJ)
var cDJ=_n('view')
var hEJ=_oz(z,118,e,s,gg)
_(cDJ,hEJ)
_(oHD,cDJ)
var oFJ=_n('view')
_rz(z,oFJ,'class',119,e,s,gg)
var cGJ=_oz(z,120,e,s,gg)
_(oFJ,cGJ)
_(oHD,oFJ)
var oHJ=_n('view')
var lIJ=_oz(z,121,e,s,gg)
_(oHJ,lIJ)
_(oHD,oHJ)
var aJJ=_n('view')
_rz(z,aJJ,'class',122,e,s,gg)
var tKJ=_oz(z,123,e,s,gg)
_(aJJ,tKJ)
_(oHD,aJJ)
var eLJ=_n('view')
var bMJ=_oz(z,124,e,s,gg)
_(eLJ,bMJ)
_(oHD,eLJ)
var oNJ=_n('view')
var xOJ=_oz(z,125,e,s,gg)
_(oNJ,xOJ)
_(oHD,oNJ)
var oPJ=_n('view')
var fQJ=_oz(z,126,e,s,gg)
_(oPJ,fQJ)
_(oHD,oPJ)
var cRJ=_n('view')
_rz(z,cRJ,'class',127,e,s,gg)
var hSJ=_oz(z,128,e,s,gg)
_(cRJ,hSJ)
_(oHD,cRJ)
var oTJ=_n('view')
var cUJ=_oz(z,129,e,s,gg)
_(oTJ,cUJ)
_(oHD,oTJ)
var oVJ=_n('view')
var lWJ=_oz(z,130,e,s,gg)
_(oVJ,lWJ)
_(oHD,oVJ)
var aXJ=_n('view')
var tYJ=_oz(z,131,e,s,gg)
_(aXJ,tYJ)
_(oHD,aXJ)
var eZJ=_n('view')
var b1J=_oz(z,132,e,s,gg)
_(eZJ,b1J)
_(oHD,eZJ)
var o2J=_n('view')
_rz(z,o2J,'class',133,e,s,gg)
var x3J=_oz(z,134,e,s,gg)
_(o2J,x3J)
_(oHD,o2J)
var o4J=_n('view')
var f5J=_oz(z,135,e,s,gg)
_(o4J,f5J)
_(oHD,o4J)
var c6J=_n('view')
_rz(z,c6J,'class',136,e,s,gg)
var h7J=_oz(z,137,e,s,gg)
_(c6J,h7J)
_(oHD,c6J)
_(xGD,oHD)
_(r,xGD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['uap/mp_ecard_sdk/protocol/privacy/index.wxml'] = [$gwx59_XC_4, './uap/mp_ecard_sdk/protocol/privacy/index.wxml'];else __wxAppCode__['uap/mp_ecard_sdk/protocol/privacy/index.wxml'] = $gwx59_XC_4( './uap/mp_ecard_sdk/protocol/privacy/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['uap/mp_ecard_sdk/protocol/privacy/index.wxss'] = setCssToHead([],undefined,{path:"./uap/mp_ecard_sdk/protocol/privacy/index.wxss"});
}$gwx59_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_5 || [];
function gz$gwx59_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'protocol'])
Z([3,'main'])
Z([3,'h1'])
Z([3,'腾讯E证通服务协议'])
Z([3,'\n            欢迎您使用腾讯云E证通服务！\n        '])
Z([3,'\n            为使用腾讯E证通服务，您应当阅读并遵守《腾讯E证通服务协议》（以下简称“本协议”）。本协议由您与深圳市腾讯计算机系统有限公司（以下简称“腾讯”或“我们”）签订，对您注册、使用腾讯E证通服务（以下亦可简称“本服务”）过程中的各方权利义务等具体内容进行约定\n        '])
Z([3,'strong underline'])
Z([3,'\n            我们在此特别提醒您认真阅读、充分理解本协议各条款，特别是您同意及授权的条款、争议解决和法律适用等条款。为提醒您注意，我们已对这些条款予以加粗以特别提醒您加以注意，请您仔细阅读并自主决定接受或不接受。您使用腾讯E证通服务的行为（包括在我们合作的第三方产品及业务中使用腾讯E证通服务）即视为您已阅读、知悉、理解和完全同意本协议的约定。\n        '])
Z(z[6])
Z([3,'\n            我们特别提示您，您在前述页面点击“已阅读并同意《腾讯E证通服务协议》”以及点击按钮“申请并同意授权”的行为视为您已经充分阅读并理解、同意本协议的内容并作出相关授权。\n        '])
Z([3,'\n            如果您是未成年人，请在法定监护人的陪同下阅读本协议及上述其他协议，并特别注意涉及未成年人使用本服务的相关条款。\n        '])
Z([3,'\n            如果您在阅读本协议过程中有任何问题，请您联系我们，我们将对相关内容进行解释和说明，以使您能够充分理解并自主判断和决定是否接受本协议内容。\n        '])
Z([3,'strong'])
Z([3,'一、服务内容'])
Z([3,'\n            腾讯E证通服务是深圳市腾讯计算机系统有限公司(以下简称“我们”或“腾讯”)通过与公安部第三研究所（以下简称“三所”）及其eID网络身份服务机构（以下简称“eID服务机构”）基于eID数字身份技术的合作、向您提供的eID数字身份服务\n            '])
Z(z[12])
Z([3,'display:inline'])
Z([3,'\n                ，具体服务流程为：\n            '])
Z(z[12])
Z([3,'\n            您通过向您提供服务的应用输入姓名和身份号码并拉起腾讯E证通小程序，在您点击同意本协议和《eID数字身份小程序服务协议》后，您将在eID数字身份小程序内通过腾讯提供的人脸识别完成身份验证，您的身份信息与权威机构的相应数据进行相符性比对后，三所会签发您的eID数字身份，您的eID数字身份与您申请时提供的身份信息及人脸信息唯一关联。eID数字身份信息由本服务返回给为您提供服务的应用。\n        '])
Z(z[12])
Z([3,'二、双方权利义务'])
Z([3,'\n            2.1腾讯有权根据您的申请情况，决定是否为您提供腾讯E证通服务。\n        '])
Z([3,'\n            2.2腾讯有权在腾讯以及腾讯合作方的具体产品业务中推广、应用腾讯E证通服务。\n        '])
Z(z[12])
Z([3,'\n            2.3您保证您所提供的个人信息的真实性、合法性、完整性、准确性和有效性。否则，您可能无法使用腾讯E证通服务，或您所使用的腾讯E证通服务范围可能会受到限制。\n        '])
Z([3,'\n            2.4您应以您本人的真实身份信息使用腾讯E证通服务，您保证由您本人注册、开通腾讯E证通服务，您保证由您本人进行操作，并不向其他任何人披露、泄露或借出前述信息和设备，亦不使用其他任何人的该等信息和设备。\n            '])
Z(z[12])
Z(z[16])
Z([3,'\n                您应妥善保管您的手机设备、账号、密码以及动态验证码等资料，并对该账号项下所从事的行为承担相应的法律责任。\n            '])
Z(z[12])
Z([3,'\n            2.5您应当对您的账户、终端设备以及您的联系方式进行有效管理，对通过该账户及终端设备所从事的行为承担相应法律责任，并对您的联系方式（例如，手机号码）接收或确认信息所产生的法律后果承担法律责任。您在此知悉，对于第三方无论以何种形式使用您的信息，包括但不限于冒用、借用，您将对由此产生的法律后果依法承担相应法律责任。\n        '])
Z(z[12])
Z([3,'\n            2.6使用腾讯E证通服务过程中，如果您的个人信息有更新，您应及时进行更新。否则，因此产生的法律责任由您承担。\n        '])
Z(z[12])
Z([3,'\n            2.7如果您的账户、终端设备因信息泄露、遗失或被非授权使用所致的损失由您自行承担。\n        '])
Z(z[12])
Z([3,'\n            2.8您不得利用本服务实施任何违反国家法律、法规、规章及规范性文件的行为，不得侵犯其他任何第三人的合法权益，尤其不得利用本服务实施欺诈等违法行为。如您存在不遵守本协议或腾讯相关业务规定、恶意操作或利用腾讯E证通服务从事违反国家法律法规活动或损害其他第三方合法权益的，腾讯有权单方终止对您提供腾讯E证通服务，并要求您赔偿腾讯因此造成的损失。\n        '])
Z(z[12])
Z([3,'\n            2.9您所申请的eID数字身份仅供您个人使用，您不得将您的eID数字身份提供给他方使用，您应对您的eID数字身份所从事的行为承担法律责任。\n        '])
Z([3,'\n            2.10为了向您提供更优的服务，腾讯有权对腾讯E证通服务系统进行升级、改造。\n        '])
Z([3,'\n            2.11如果您需要注销腾讯E证通服务，您可以在腾讯E证通小程序中的\n            '])
Z(z[12])
Z(z[16])
Z([3,'\n                “关于腾讯E证通-意见反馈”\n            '])
Z([3,'\n            中提交申请。您注销腾讯E证通服务后，如果您需要使用腾讯E证通服务，您需要重新注册。\n        '])
Z(z[12])
Z([3,'\n            2.12您在使用本服务过程中，如果还涉及到使用其他服务的，您应当同时遵守其他服务的规定或规则。比如您在使用eID数字身份小程序时，您应遵守三所的相关服务规则。\n        '])
Z(z[12])
Z([3,'\n            2.13如果您与为您提供服务的应用方之间因具体交易以及腾讯E证通的适用等事宜发生的争议或纠纷，由您与您应用方进行协商处理，我们不介入您与应用方的具体交易合作，我们不对前述事项承担法律责任。但我们在此承诺，为了保护您的合法权益，我们将向您提供必要协助。\n        '])
Z(z[12])
Z([3,'三、用户个人信息保护'])
Z(z[12])
Z([3,'\n            3.1 为了向您提供腾讯E证通服务，您授权并同意，我们从为您提供服务的应用获取您输入的姓名和身份号码信息，结合在三所运营的eID数字身份小程序内通过我们提供的人脸识别服务，采集您的人脸视频，并将您的姓名、身份号码、人脸图像与权威机构的相应数据进行相符性比对，以便通过身份核验。同时，我们会从eID数字身份小程序获取您的数字身份信息，并将您的人脸图片、比对结果和eID数字身份信息返回给您的应用方，由其判断是否通过您的实名实人认证。如果您不同意的，请您不要继续使用本服务。\n        '])
Z(z[12])
Z([3,'\n            3.2 基于国家监管要求或法律要求，应用方在向您提供服务时需要采集并保存您的姓名、身份号码、人脸图像（简称“身份信息”）证明您的身份，您授权并同意，因为您的应用方可能无法及时从本服务拉取您的身份信息，我们会将您的人脸图片和比对结果暂时存储三天以便您的应用方拉取您的身份信息。三天内如果您的应用方拉取了，我们会立即删除；三天后如果您的应用方未拉取，我们也会删除您的相应数据。我们承诺仅在该处理目的内暂时存储您的数据，未经您的授权或许可，我们不会向第三方提供您的个人信息。\n        '])
Z([3,'\n            3.3保护用户个人信息是腾讯的一项基本原则，腾讯将根据本协议以及\n            '])
Z([3,'protocol_sprotocol'])
Z(z[16])
Z([3,'/uap/mp_ecard_sdk/protocol/privacy/index'])
Z([3,'\n                《隐私政策》\n            '])
Z([3,'\n            （http://www.qq.com/privacy.htm）等内容，采取合理的措施依法保护用户的个人信息。除法律法规规定的情形外，未经用户授权同意腾讯不会向第三方公开、透露用户个人信息。腾讯对相关信息采用专业加密存储与传输方式，保障用户个人信息的安全。\n        '])
Z([3,'\n            3.4 腾讯将运用各种安全技术和程序建立完善的管理制度来保护您的个人信息，以免遭受未经授权的访问、使用或披露。\n        '])
Z([3,'\n            3.5如您希望访问、撤回授权、修改、删除您的个人信息，您可以通过“关于腾讯E证通-意见反馈”联系我们，并提供必要的身份证明。\n        '])
Z(z[12])
Z([3,'\n            3.6请您提供真实、准确的、且是您本人的姓名、身份号码、人脸图像，并申请本人的eID数字身份，否则，我们可能无法为您提供本服务。冒用他人身份者将承担身份冒用带来的一切后果与责任，包括但不限于因冒用他人身份给第三方或我们造成的任何损失，您应当依法进行赔偿。\n        '])
Z(z[12])
Z([3,'四、不可抗力及免责声明'])
Z(z[12])
Z([3,'\n            4.1您理解并同意，在使用本服务的过程中，可能会遇到不可抗力等风险因素，使本服务发生中断。不可抗力是指不能预见、不能克服并不能避免且对一方或双方造成重大影响的客观事件，包括自然灾害如洪水、地震、瘟疫流行和风暴等以及社会事件如战争、动乱、政府行为以及政策法律等规定变化等。出现上述情况时，我们将努力在第一时间与相关单位配合，尽量降低各方损失。\n        '])
Z(z[12])
Z([3,'\n            4.2在法律允许的范围内，腾讯对以下情形导致的本服务中断或受阻不承担责任：\n        '])
Z(z[12])
Z([3,'\n            4.2.1受到计算机病毒、木马或其他恶意程序、黑客攻击的破坏；\n        '])
Z(z[12])
Z([3,'\n            4.2.2网络故障、网络异常；\n        '])
Z(z[12])
Z([3,'\n            4.2.3用户操作不当；\n        '])
Z(z[12])
Z([3,'\n            4.2.4用户通过非经我们授权的方式使用本服务；\n        '])
Z(z[12])
Z([3,'\n            4.2.5其他腾讯无法控制或合理预见的情形。\n        '])
Z(z[12])
Z([3,'\n            4.3 您理解并同意，我们将秉承尽责、严谨的态度为您提供本服务，同时您也已清楚知晓受制于技术、权威核验渠道等诸多因素，我们无法向您做出人脸识别核验结果绝对准确无误的承诺。您同意非腾讯原因或因不可抗力、约定的免责情形导致人脸识别核验结果错误的，腾讯不承担赔偿责任。\n        '])
Z(z[12])
Z([3,'\n            4.4 您知悉并同意，腾讯E证通小程序与eID数字身份小程序是互为独立的小程序，分别由腾讯和三所独立运营，对于三所为您签发的eID数字身份，腾讯不做相应的承诺和担保。\n        '])
Z(z[12])
Z([3,'五、其他'])
Z(z[6])
Z([3,'\n            5.1 本协议的成立、生效、履行、解释及纠纷解决，适用中华人民共和国大陆地区法律（不包括冲突法规则）。\n        '])
Z(z[6])
Z([3,'\n            5.2 若您和腾讯之间发生任何纠纷或争议，首先应友好协商解决；若协商不成的，您和腾讯同意将纠纷或争议提交本协议签订地有管辖权的人民法院，通过诉讼加以解决。\n        '])
Z(z[6])
Z([3,'\n            5.3本协议签订地为中华人民共和国广东省深圳市南山区。\n        '])
Z(z[6])
Z([3,'\n            5.4本协议所有条款的标题仅为阅读方便，本身并无实际涵义，不能作为本协议涵义解释的依据。\n        '])
Z(z[6])
Z([3,'\n            5.5本协议条款无论因何种原因部分无效或不可执行，其余条款仍有效，对双方具有约束力。（正文完）\n        '])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_5=true;
var x=['./uap/mp_ecard_sdk/protocol/service/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_5_1()
var c9J=_n('view')
_rz(z,c9J,'class',0,e,s,gg)
var o0J=_n('view')
_rz(z,o0J,'class',1,e,s,gg)
var lAK=_n('view')
_rz(z,lAK,'class',2,e,s,gg)
var aBK=_n('text')
var tCK=_oz(z,3,e,s,gg)
_(aBK,tCK)
_(lAK,aBK)
_(o0J,lAK)
var eDK=_n('view')
var bEK=_oz(z,4,e,s,gg)
_(eDK,bEK)
_(o0J,eDK)
var oFK=_n('view')
var xGK=_oz(z,5,e,s,gg)
_(oFK,xGK)
_(o0J,oFK)
var oHK=_n('view')
_rz(z,oHK,'class',6,e,s,gg)
var fIK=_oz(z,7,e,s,gg)
_(oHK,fIK)
_(o0J,oHK)
var cJK=_n('view')
_rz(z,cJK,'class',8,e,s,gg)
var hKK=_oz(z,9,e,s,gg)
_(cJK,hKK)
_(o0J,cJK)
var oLK=_n('view')
var cMK=_oz(z,10,e,s,gg)
_(oLK,cMK)
_(o0J,oLK)
var oNK=_n('view')
var lOK=_oz(z,11,e,s,gg)
_(oNK,lOK)
_(o0J,oNK)
var aPK=_n('view')
_rz(z,aPK,'class',12,e,s,gg)
var tQK=_oz(z,13,e,s,gg)
_(aPK,tQK)
_(o0J,aPK)
var eRK=_n('view')
var bSK=_oz(z,14,e,s,gg)
_(eRK,bSK)
var oTK=_mz(z,'view',['class',15,'style',1],[],e,s,gg)
var xUK=_oz(z,17,e,s,gg)
_(oTK,xUK)
_(eRK,oTK)
_(o0J,eRK)
var oVK=_n('view')
_rz(z,oVK,'class',18,e,s,gg)
var fWK=_oz(z,19,e,s,gg)
_(oVK,fWK)
_(o0J,oVK)
var cXK=_n('view')
_rz(z,cXK,'class',20,e,s,gg)
var hYK=_oz(z,21,e,s,gg)
_(cXK,hYK)
_(o0J,cXK)
var oZK=_n('view')
var c1K=_oz(z,22,e,s,gg)
_(oZK,c1K)
_(o0J,oZK)
var o2K=_n('view')
var l3K=_oz(z,23,e,s,gg)
_(o2K,l3K)
_(o0J,o2K)
var a4K=_n('view')
_rz(z,a4K,'class',24,e,s,gg)
var t5K=_oz(z,25,e,s,gg)
_(a4K,t5K)
_(o0J,a4K)
var e6K=_n('view')
var b7K=_oz(z,26,e,s,gg)
_(e6K,b7K)
var o8K=_mz(z,'view',['class',27,'style',1],[],e,s,gg)
var x9K=_oz(z,29,e,s,gg)
_(o8K,x9K)
_(e6K,o8K)
_(o0J,e6K)
var o0K=_n('view')
_rz(z,o0K,'class',30,e,s,gg)
var fAL=_oz(z,31,e,s,gg)
_(o0K,fAL)
_(o0J,o0K)
var cBL=_n('view')
_rz(z,cBL,'class',32,e,s,gg)
var hCL=_oz(z,33,e,s,gg)
_(cBL,hCL)
_(o0J,cBL)
var oDL=_n('view')
_rz(z,oDL,'class',34,e,s,gg)
var cEL=_oz(z,35,e,s,gg)
_(oDL,cEL)
_(o0J,oDL)
var oFL=_n('view')
_rz(z,oFL,'class',36,e,s,gg)
var lGL=_oz(z,37,e,s,gg)
_(oFL,lGL)
_(o0J,oFL)
var aHL=_n('view')
_rz(z,aHL,'class',38,e,s,gg)
var tIL=_oz(z,39,e,s,gg)
_(aHL,tIL)
_(o0J,aHL)
var eJL=_n('view')
var bKL=_oz(z,40,e,s,gg)
_(eJL,bKL)
_(o0J,eJL)
var oLL=_n('view')
var xML=_oz(z,41,e,s,gg)
_(oLL,xML)
var oNL=_mz(z,'view',['class',42,'style',1],[],e,s,gg)
var fOL=_oz(z,44,e,s,gg)
_(oNL,fOL)
_(oLL,oNL)
var cPL=_oz(z,45,e,s,gg)
_(oLL,cPL)
_(o0J,oLL)
var hQL=_n('view')
_rz(z,hQL,'class',46,e,s,gg)
var oRL=_oz(z,47,e,s,gg)
_(hQL,oRL)
_(o0J,hQL)
var cSL=_n('view')
_rz(z,cSL,'class',48,e,s,gg)
var oTL=_oz(z,49,e,s,gg)
_(cSL,oTL)
_(o0J,cSL)
var lUL=_n('view')
_rz(z,lUL,'class',50,e,s,gg)
var aVL=_oz(z,51,e,s,gg)
_(lUL,aVL)
_(o0J,lUL)
var tWL=_n('view')
_rz(z,tWL,'class',52,e,s,gg)
var eXL=_oz(z,53,e,s,gg)
_(tWL,eXL)
_(o0J,tWL)
var bYL=_n('view')
_rz(z,bYL,'class',54,e,s,gg)
var oZL=_oz(z,55,e,s,gg)
_(bYL,oZL)
_(o0J,bYL)
var x1L=_n('view')
var o2L=_oz(z,56,e,s,gg)
_(x1L,o2L)
var f3L=_mz(z,'navigator',['class',57,'style',1,'url',2],[],e,s,gg)
var c4L=_oz(z,60,e,s,gg)
_(f3L,c4L)
_(x1L,f3L)
var h5L=_oz(z,61,e,s,gg)
_(x1L,h5L)
_(o0J,x1L)
var o6L=_n('view')
var c7L=_oz(z,62,e,s,gg)
_(o6L,c7L)
_(o0J,o6L)
var o8L=_n('view')
var l9L=_oz(z,63,e,s,gg)
_(o8L,l9L)
_(o0J,o8L)
var a0L=_n('view')
_rz(z,a0L,'class',64,e,s,gg)
var tAM=_oz(z,65,e,s,gg)
_(a0L,tAM)
_(o0J,a0L)
var eBM=_n('view')
_rz(z,eBM,'class',66,e,s,gg)
var bCM=_oz(z,67,e,s,gg)
_(eBM,bCM)
_(o0J,eBM)
var oDM=_n('view')
_rz(z,oDM,'class',68,e,s,gg)
var xEM=_oz(z,69,e,s,gg)
_(oDM,xEM)
_(o0J,oDM)
var oFM=_n('view')
_rz(z,oFM,'class',70,e,s,gg)
var fGM=_oz(z,71,e,s,gg)
_(oFM,fGM)
_(o0J,oFM)
var cHM=_n('view')
_rz(z,cHM,'class',72,e,s,gg)
var hIM=_oz(z,73,e,s,gg)
_(cHM,hIM)
_(o0J,cHM)
var oJM=_n('view')
_rz(z,oJM,'class',74,e,s,gg)
var cKM=_oz(z,75,e,s,gg)
_(oJM,cKM)
_(o0J,oJM)
var oLM=_n('view')
_rz(z,oLM,'class',76,e,s,gg)
var lMM=_oz(z,77,e,s,gg)
_(oLM,lMM)
_(o0J,oLM)
var aNM=_n('view')
_rz(z,aNM,'class',78,e,s,gg)
var tOM=_oz(z,79,e,s,gg)
_(aNM,tOM)
_(o0J,aNM)
var ePM=_n('view')
_rz(z,ePM,'class',80,e,s,gg)
var bQM=_oz(z,81,e,s,gg)
_(ePM,bQM)
_(o0J,ePM)
var oRM=_n('view')
_rz(z,oRM,'class',82,e,s,gg)
var xSM=_oz(z,83,e,s,gg)
_(oRM,xSM)
_(o0J,oRM)
var oTM=_n('view')
_rz(z,oTM,'class',84,e,s,gg)
var fUM=_oz(z,85,e,s,gg)
_(oTM,fUM)
_(o0J,oTM)
var cVM=_n('view')
_rz(z,cVM,'class',86,e,s,gg)
var hWM=_oz(z,87,e,s,gg)
_(cVM,hWM)
_(o0J,cVM)
var oXM=_n('view')
_rz(z,oXM,'class',88,e,s,gg)
var cYM=_oz(z,89,e,s,gg)
_(oXM,cYM)
_(o0J,oXM)
var oZM=_n('view')
_rz(z,oZM,'class',90,e,s,gg)
var l1M=_oz(z,91,e,s,gg)
_(oZM,l1M)
_(o0J,oZM)
var a2M=_n('view')
_rz(z,a2M,'class',92,e,s,gg)
var t3M=_oz(z,93,e,s,gg)
_(a2M,t3M)
_(o0J,a2M)
var e4M=_n('view')
_rz(z,e4M,'class',94,e,s,gg)
var b5M=_oz(z,95,e,s,gg)
_(e4M,b5M)
_(o0J,e4M)
var o6M=_n('view')
_rz(z,o6M,'class',96,e,s,gg)
var x7M=_oz(z,97,e,s,gg)
_(o6M,x7M)
_(o0J,o6M)
_(c9J,o0J)
_(r,c9J)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['uap/mp_ecard_sdk/protocol/service/index.wxml'] = [$gwx59_XC_5, './uap/mp_ecard_sdk/protocol/service/index.wxml'];else __wxAppCode__['uap/mp_ecard_sdk/protocol/service/index.wxml'] = $gwx59_XC_5( './uap/mp_ecard_sdk/protocol/service/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['uap/mp_ecard_sdk/protocol/service/index.wxss'] = setCssToHead([],undefined,{path:"./uap/mp_ecard_sdk/protocol/service/index.wxss"});
}$gwx59_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_6 || [];
function gz$gwx59_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'protocol'])
Z([3,'main'])
Z([3,'h1'])
Z([3,'用户授权协议'])
Z([3,'\n            《用户授权协议》（以下简称“本协议”）由您与深圳市腾讯计算机系统有限公司（以下简称“腾讯”或“我们”）签订，为了充分保护您的合法权益，我们在此与您就您注册、使用腾讯云E证通服务（以下亦可简称“本服务”）过程中有关采集、使用等处理您个人信息授权的相关事项进行约定。本协议作为《腾讯云E证通服务协议》（以下简称“主协议”）不可分割的有效组成部分，与主协议具有同等法律效力。\n        '])
Z([3,'strong underline'])
Z([3,'\n            我们特别提示您，您在前述页面点击“已阅读并同意《用户授权协议》”以及点击按钮“申请并同意授权”的行为视为您已经充分阅读并理解、同意本协议的内容并作出相关授权。\n        '])
Z(z[5])
Z([3,'\n            一、为了在您注册、使用腾讯云E证通服务时识别您的身份，您同意并授权腾讯可以获取您绑定的微信手机号，同时，您同意并授权腾讯可通过其合作的依法运营数据库的主体比对您的手机号码，您同意并授权腾讯可以采集、存储并处理您的姓名、公民身份证号码、人脸照片、手机号码等可以识别您身份的个人信息（具体以在页面上填写、提供的为准）。\n        '])
Z([3,'\n            二、为了能够获得腾讯云E证通编码，您同意并授权腾讯可以将您的个人信息传输至eID服务机构并由eID服务机构将提供给三所承建的“公安部公民网络身份识别系统”；您同意并授权三所使用eID数字身份技术为您在腾讯云E证通服务中生成保护个人身份信息的eID数字身份提供给eID服务机构并由eID服务机构提供给腾讯；您同意并授权腾讯可依法采集、存储并处理您的eID数字身份并生成腾讯云E证通编码。\n        '])
Z([3,'\n            三、在您注册完成腾讯云E证通服务后，您可采用多种方式使用腾讯云E证通服务，包括但不限于您个人管理、使用您的腾讯云E证通服务编码，以及您在此授权腾讯可在其运营的其他产品和业务中使用您的腾讯云E证通编码，以及您在此授权腾讯亦可向腾讯合作方提供您的腾讯云E证通编码，以方便您使用相应产品或业务，节约流程及时间。\n        '])
Z([3,'strong'])
Z([3,'四、我们在此特别说明，腾讯合作方或腾讯运营其他产品和业务的团队所获得的腾讯云E证通编码不可识别您的个人信息。'])
Z(z[11])
Z([3,'\n            五、我们在此特别提示您，如果您在使用合作方或腾讯其他产品或业务时，除了授权腾讯向前述主体提供您的腾讯云E证通编码之外，还需要前述主体向腾讯云E证通服务运营团队采集或委托腾讯云E证通服务运营团队处理您的个人信息，须另行获得您相应授权。\n        '])
Z([3,'六、我们收集您的个人信息仅在您注册、使用腾讯云E证通服务范围内使用，未经您的同意，我们不会用于其他用途。'])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_6=true;
var x=['./uap/mp_ecard_sdk/protocol/userAccredit/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_6_1()
var f9M=_n('view')
_rz(z,f9M,'class',0,e,s,gg)
var c0M=_n('view')
_rz(z,c0M,'class',1,e,s,gg)
var hAN=_n('view')
_rz(z,hAN,'class',2,e,s,gg)
var oBN=_n('text')
var cCN=_oz(z,3,e,s,gg)
_(oBN,cCN)
_(hAN,oBN)
_(c0M,hAN)
var oDN=_n('view')
var lEN=_oz(z,4,e,s,gg)
_(oDN,lEN)
_(c0M,oDN)
var aFN=_n('view')
_rz(z,aFN,'class',5,e,s,gg)
var tGN=_oz(z,6,e,s,gg)
_(aFN,tGN)
_(c0M,aFN)
var eHN=_n('view')
_rz(z,eHN,'class',7,e,s,gg)
var bIN=_oz(z,8,e,s,gg)
_(eHN,bIN)
_(c0M,eHN)
var oJN=_n('view')
var xKN=_oz(z,9,e,s,gg)
_(oJN,xKN)
_(c0M,oJN)
var oLN=_n('view')
var fMN=_oz(z,10,e,s,gg)
_(oLN,fMN)
_(c0M,oLN)
var cNN=_n('view')
_rz(z,cNN,'class',11,e,s,gg)
var hON=_oz(z,12,e,s,gg)
_(cNN,hON)
_(c0M,cNN)
var oPN=_n('view')
_rz(z,oPN,'class',13,e,s,gg)
var cQN=_oz(z,14,e,s,gg)
_(oPN,cQN)
_(c0M,oPN)
var oRN=_n('view')
var lSN=_oz(z,15,e,s,gg)
_(oRN,lSN)
_(c0M,oRN)
_(f9M,c0M)
_(r,f9M)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['uap/mp_ecard_sdk/protocol/userAccredit/index.wxml'] = [$gwx59_XC_6, './uap/mp_ecard_sdk/protocol/userAccredit/index.wxml'];else __wxAppCode__['uap/mp_ecard_sdk/protocol/userAccredit/index.wxml'] = $gwx59_XC_6( './uap/mp_ecard_sdk/protocol/userAccredit/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['uap/mp_ecard_sdk/protocol/userAccredit/index.wxss'] = setCssToHead([],undefined,{path:"./uap/mp_ecard_sdk/protocol/userAccredit/index.wxss"});
}