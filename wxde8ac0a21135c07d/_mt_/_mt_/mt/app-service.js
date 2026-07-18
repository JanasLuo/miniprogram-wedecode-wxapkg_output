var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('mt/components/beauty-product-shelf/index',{"component":true,"usingComponents":{},"renderer":"skyline"});__wxCodeSpace__.addComponentStaticConfig('mt/components/collection/collection',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('mt/components/component-city-pick/city',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('mt/components/feedback/index',{"component":true,"usingComponents":{"component-img":"../../../index/components/component-img/index"}});__wxCodeSpace__.addComponentStaticConfig('mt/components/food/biz-coupon-card/biz-coupon-card',{"component":true,"usingComponents":{"promotion-tag":"../poi-goods-shelf/promotion-tag/index"}});__wxCodeSpace__.addComponentStaticConfig('mt/components/food/book-seats/book-seats',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('mt/components/food/common-confirm/common-confirm',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('mt/components/food/coupon-item/coupon-item',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('mt/components/food/deal-guide/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('mt/components/food/deal-item/deal-item',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('mt/components/food/food-nps/index',{"component":true,"usingComponents":{"nps":"/food/components/food-nps/index"},"componentPlaceholder":{"nps":"view"}});__wxCodeSpace__.addComponentStaticConfig('mt/components/food/food-pack/food-pack',{"component":true,"usingComponents":{"book-seats":"../book-seats/book-seats","take-out":"../take-out/take-out","pay-bill":"../pay-bill/pay-bill","coupon-item":"../coupon-item/coupon-item","deal-item":"../deal-item/deal-item","merchant-coupon":"../merchant-coupon/merchant-coupon","deal-guide":"../deal-guide/index","poi-goods-shelf":"../poi-goods-shelf/index","poi-popup":"../poi-popup/index"}});__wxCodeSpace__.addComponentStaticConfig('mt/components/food/join-share-dialog/join-share-dialog',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('mt/components/food/merchant-coupon/merchant-coupon',{"component":true,"usingComponents":{"biz-coupon-card":"../biz-coupon-card/biz-coupon-card"}});__wxCodeSpace__.addComponentStaticConfig('mt/components/food/pay-bill/pay-bill',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('mt/components/food/poi-bottom-tabs/poi-bottom-tabs',{"component":true,"usingComponents":{"mt-collection":"../../collection/collection"}});__wxCodeSpace__.addComponentStaticConfig('mt/components/food/poi-charge-header/poi-charge-header',{"component":true,"usingComponents":{"component-img":"/index/components/component-img/index"}});__wxCodeSpace__.addComponentStaticConfig('mt/components/food/poi-goods-shelf/count-down/count-down',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('mt/components/food/poi-goods-shelf/coupon-item/index',{"component":true,"usingComponents":{"promotion-tag":"../promotion-tag/index","count-down":"../count-down/count-down"}});__wxCodeSpace__.addComponentStaticConfig('mt/components/food/poi-goods-shelf/index',{"component":true,"usingComponents":{"coupon-item":"./coupon-item/index","meal-item":"./meal-item/index"}});__wxCodeSpace__.addComponentStaticConfig('mt/components/food/poi-goods-shelf/meal-item/index',{"component":true,"usingComponents":{"promotion-tag":"../promotion-tag/index","count-down":"../count-down/count-down"}});__wxCodeSpace__.addComponentStaticConfig('mt/components/food/poi-goods-shelf/promotion-tag/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('mt/components/food/poi-popup/index',{"component":true,"usingComponents":{"scan-code":"./scan-code/index","multi-popup":"./multi-popup/index","single-popup":"./single-popup/index"}});__wxCodeSpace__.addComponentStaticConfig('mt/components/food/poi-popup/multi-popup/coupon-item/index',{"component":true,"usingComponents":{"count-down":"../../../poi-goods-shelf/count-down/count-down"}});__wxCodeSpace__.addComponentStaticConfig('mt/components/food/poi-popup/multi-popup/index',{"component":true,"usingComponents":{"count-down":"../../poi-goods-shelf/count-down/count-down","coupon-item":"./coupon-item/index"}});__wxCodeSpace__.addComponentStaticConfig('mt/components/food/poi-popup/scan-code/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('mt/components/food/poi-popup/single-popup/index',{"component":true,"usingComponents":{"count-down":"../../poi-goods-shelf/count-down/count-down"}});__wxCodeSpace__.addComponentStaticConfig('mt/components/food/prompt-login-module/index',{"component":true,"usingComponents":{},"renderer":"skyline"});__wxCodeSpace__.addComponentStaticConfig('mt/components/food/recommended-dish/recommended-dish',{"component":true,"usingComponents":{"component-img":"../../../../index/components/component-img/index"}});__wxCodeSpace__.addComponentStaticConfig('mt/components/food/safety-file-entry/safety-file-entry',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('mt/components/food/shop-member-card/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('mt/components/food/take-out/take-out',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('mt/components/grouping-list/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('mt/components/membership-card/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('mt/components/mt-ktv-booking-shelf/components/midas-simple/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('mt/components/mt-ktv-booking-shelf/index',{"component":true,"usingComponents":{"midas-simple":"./components/midas-simple/index"}});__wxCodeSpace__.addComponentStaticConfig('mt/components/new-ktv-book/index',{"component":true,"usingComponents":{"ktv-rich-text":"./rich-text/index","lx-module":"./lx-module/index"}});__wxCodeSpace__.addComponentStaticConfig('mt/components/new-ktv-book/lx-module/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('mt/components/new-ktv-book/rich-text/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('mt/components/new-user-feed/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('mt/components/product-bottom-bar/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('mt/components/product-shelf/index',{"component":true,"usingComponents":{"productShelf":"../../../dz-async/components/gnc/entry/index","placeholder":"../../../index/components/component-placeholder/index","group-list":"../grouping-list/index","wedding-product-shelf":"../../../dz-async/wedding-product-shelf/index"},"componentPlaceholder":{"wedding-product-shelf":"placeholder","productShelf":"placeholder"}});__wxCodeSpace__.addComponentStaticConfig('mt/components/shop-backroom-reserve/components/common-modal/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('mt/components/shop-backroom-reserve/components/lx-module/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('mt/components/shop-backroom-reserve/shop-backroom-reserve',{"component":true,"usingComponents":{"modal":"./components/common-modal/index","lx-module":"./components/lx-module/index"}});__wxCodeSpace__.addComponentStaticConfig('mt/components/shop-prepaid/shop-prepaid',{"component":true,"usingComponents":{},"renderer":"skyline"});__wxCodeSpace__.addComponentStaticConfig('mt/components/voucher/voucher',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('mt/pages/city/city',{"navigationBarTitleText":"选择城市","enablePullDownRefresh":false,"disableScroll":false,"usingComponents":{"mt-weapp-cityPick":"../../components/component-city-pick/city"}});__wxCodeSpace__.addComponentStaticConfig('mt/pages/collections/collections',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('mt/pages/comment/comment',{"usingComponents":{"nav-bar":"../../../components/nav-bar-sky/nav-bar-sky"},"renderer":"skyline","componentFramework":"glass-easel","navigationStyle":"custom","disableScroll":true});__wxCodeSpace__.addComponentStaticConfig('mt/pages/deal/deal',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('mt/pages/detail/index',{"navigationStyle":"custom","navigationBarTextStyle":"white","usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('mt/pages/food/poi',{"usingComponents":{"feedback":"../../../mt/components/feedback/index","formcover":"../../../index/components/formcover/formcover","component-img":"../../../index/components/component-img/index","midas-middle-process":"../../../components/midas-middle-process/index","food-pack":"../../components/food/food-pack/food-pack","mt-share":"../../../dz-async/components/component-share/index","placeholder":"../../../index/components/component-placeholder/index","recommended-dish":"../../components/food/recommended-dish/recommended-dish","poi-charge-header":"../../components/food/poi-charge-header/poi-charge-header","food-safety-entry":"../../components/food/safety-file-entry/safety-file-entry","poi-bottom-tabs":"../../components/food/poi-bottom-tabs/poi-bottom-tabs","join-share-dialog":"../../components/food/join-share-dialog/join-share-dialog","common-confirm":"../../components/food/common-confirm/common-confirm","food-components-nps":"../../components/food/food-nps/index","member-card":"../../components/food/shop-member-card/index","prompt-login-module":"../../components/food/prompt-login-module/index","poi-merchants-component":"../../../dz-async/components/poi-merchants-component/index"},"componentPlaceholder":{"mt-share":"placeholder","poi-merchants-component":"placeholder"}});__wxCodeSpace__.addComponentStaticConfig('mt/pages/mycomment/my-comment',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('mt/pages/new-user/index',{"navigationStyle":"custom","usingComponents":{"feed":"../../components/new-user-feed/index"},"navigationBarTextStyle":"white"});__wxCodeSpace__.addComponentStaticConfig('mt/pages/order/merchant-vouchers',{"navigationBarTitleText":"商家抵用券","usingComponents":{"voucher":"../../components/voucher/voucher"}});__wxCodeSpace__.addComponentStaticConfig('mt/pages/order/vouchers',{"navigationBarTitleText":"抵用券","usingComponents":{"voucher":"../../components/voucher/voucher"}});__wxCodeSpace__.addComponentStaticConfig('mt/pages/poi/album',{"usingComponents":{"mt-back":"../../../index/components/mt-back/back"}});__wxCodeSpace__.addComponentStaticConfig('mt/pages/poi/poi-list',{"navigationBarTitleText":"商家列表页","usingComponents":{"mt-back":"../../../index/components/mt-back/back"}});__wxCodeSpace__.addComponentStaticConfig('mt/pages/poi/poi',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('mt/pages/privacy/privacy',{"navigationStyle":"custom","renderer":"skyline","componentFramework":"glass-easel","usingComponents":{"nav-bar":"../../../components/nav-bar-sky/nav-bar-sky"},"rendererOptions":{"skyline":{"disableABTest":false,"sdkVersionBegin":"3.3.5","sdkVersionEnd":"15.255.255"}},"disableScroll":true});__wxCodeSpace__.addComponentStaticConfig('mt/pages/setting/setting',{"naviationStyle":"custom","renderer":"skyline","componentFramework":"glass-easel","usingComponents":{"logout-button":"../../../account/account-ext/components/logout-button/index","nav-bar":"../../../components/nav-bar-sky/nav-bar-sky"},"componentPlaceholder":{"logout-button":"view"},"disableScroll":true,"navigationStyle":"custom"});__wxCodeSpace__.setStyleScope('mt/components/beauty-product-shelf/index','pE');__wxCodeSpace__.setStyleScope('mt/components/food/prompt-login-module/index','qE');__wxCodeSpace__.setStyleScope('mt/components/shop-prepaid/shop-prepaid','rE');__wxCodeSpace__.setStyleScope('mt/pages/comment/comment',undefined);__wxCodeSpace__.setStyleScope('mt/pages/privacy/privacy',undefined);__wxCodeSpace__.setStyleScope('mt/pages/setting/setting',undefined);__wxCodeSpace__.addTemplateDependencies("mt/components/feedback/index",["mt/tpls/icon/icon"]);/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16 || [];
function gz$gwx16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_1)return __WXML_GLOBAL__.ops_cached.$gwx16_1
__WXML_GLOBAL__.ops_cached.$gwx16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'score-tpl'])
Z([[7],[3,'scoreArr']])
Z(z[1])
Z([3,'index'])
Z([[2,'==='],[[7],[3,'item']],[1,1]])
Z([3,'score-star-icon'])
Z([3,'https://p1.meituan.net/wxapp/d2424cf1c17dfe0194206f5670247b681138.png'])
Z([[2,'==='],[[7],[3,'item']],[1,2]])
Z(z[5])
Z([3,'https://p0.meituan.net/wxapp/f719afccda6d34ae9b716b1020a0c3341138.png'])
Z([[2,'==='],[[7],[3,'item']],[1,0]])
Z(z[5])
Z([3,'https://p0.meituan.net/wxapp/0c285c4ec3d18919ee1141e4f123fd7c1026.png'])
Z([3,'location-icon'])
Z([3,'icon'])
Z([3,'https://p0.meituan.net/wxapp/412d290f253b2caeb7710f325e5251a9906.png'])
Z([3,'yingye-icon'])
Z([3,'icon yingye-icon'])
Z([3,'https://p0.meituan.net/wxapp/10761a516da799a3e7f3d65eff2b55491701.png'])
Z([3,'baozhang-icon'])
Z(z[14])
Z([3,'https://p1.meituan.net/wxapp/061e4dbdee71a284d328c0401e55f89a1237.png'])
Z([3,'user-icon'])
Z(z[14])
Z([3,'https://p0.meituan.net/wxapp/f9bae21d31907684c78e5c6cfc0348471207.png'])
Z([3,'ic-phone-icon'])
Z(z[14])
Z([3,'https://p1.meituan.net/wxapp/f2dbd486058886a3a06a7f8f1be808eb1897.png'])
Z([3,'gray-phone-icon'])
Z(z[14])
Z([3,'https://p1.meituan.net/wxapp/63cc06db327647d4b937a20a1ed19f4a1061.png'])
Z([3,'down-arrow'])
Z([3,'icon arrow-icon'])
Z([3,'https://p1.meituan.net/wxapp/98740ed755eeba10f7427e8004bbdf33595.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_1);return __WXML_GLOBAL__.ops_cached.$gwx16_1
}
__WXML_GLOBAL__.ops_set.$gwx16=z;
__WXML_GLOBAL__.ops_init.$gwx16=true;
var nv_require=function(){var nnm={"p_./mt/components/grouping-list/index.wxs":np_0,"p_./mt/components/mt-ktv-booking-shelf/index.wxs":np_1,"p_./mt/components/new-ktv-book/index.wxs":np_2,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./mt/components/grouping-list/index.wxml']={};
f_['./mt/components/grouping-list/index.wxml']['utils'] =f_['./mt/components/grouping-list/index.wxs'] || nv_require("p_./mt/components/grouping-list/index.wxs");
f_['./mt/components/grouping-list/index.wxml']['utils']();

f_['./mt/components/grouping-list/index.wxs'] = nv_require("p_./mt/components/grouping-list/index.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_getUrl = (function (nv_id,nv_shopId,nv_lyyuserid){var nv_url = '/gc/pages/deal/dealdetail/dealdetail?dealid\x3d' + nv_id + '\x26shopid\x3d' + nv_shopId + '\x26nsrc\x3d8';if (nv_lyyuserid){nv_url += '\x26lyyuserid\x3d' + nv_lyyuserid};return(nv_url)});nv_module.nv_exports.nv_getUrl = nv_getUrl;return nv_module.nv_exports;}

f_['./mt/components/mt-ktv-booking-shelf/index.wxml']={};
f_['./mt/components/mt-ktv-booking-shelf/index.wxml']['utils'] =f_['./mt/components/mt-ktv-booking-shelf/index.wxs'] || nv_require("p_./mt/components/mt-ktv-booking-shelf/index.wxs");
f_['./mt/components/mt-ktv-booking-shelf/index.wxml']['utils']();

f_['./mt/components/mt-ktv-booking-shelf/index.wxs'] = nv_require("p_./mt/components/mt-ktv-booking-shelf/index.wxs");
function np_1(){var nv_module={nv_exports:{}};var nv_addZero = (function (nv_num){if (nv_num < 10){return('0' + nv_num)};return(nv_num)});var nv_parseMtRichTextRoomComment = (function (nv_mtRichTextRoomComment){return(nv_JSON.nv_parse(nv_mtRichTextRoomComment) || [])});var nv_isNextDay = (function (nv_selectedDate,nv_periodPoint,nv_index){var nv_timeStamp = nv_periodPoint[((nt_0=(nv_index),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))].nv_timeStamp;var nv_bookingDate = nv_addZero(nv_getDate(nv_timeStamp).nv_getDate());var nv_commonFlag = (nv_selectedDate !== '' && nv_bookingDate !== nv_selectedDate);if (nv_index === 0){return(nv_commonFlag)};var nv_preTimeStamp = nv_periodPoint[((nt_1=(nv_index - 1),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))].nv_timeStamp;var nv_preBookingDate = nv_addZero(nv_getDate(nv_preTimeStamp).nv_getDate());return(nv_preBookingDate !== nv_bookingDate && nv_commonFlag)});nv_module.nv_exports.nv_parseMtRichTextRoomComment = nv_parseMtRichTextRoomComment;nv_module.nv_exports.nv_isNextDay = nv_isNextDay;return nv_module.nv_exports;}

f_['./mt/components/new-ktv-book/index.wxml']={};
f_['./mt/components/new-ktv-book/index.wxml']['utils'] =f_['./mt/components/new-ktv-book/index.wxs'] || nv_require("p_./mt/components/new-ktv-book/index.wxs");
f_['./mt/components/new-ktv-book/index.wxml']['utils']();

f_['./mt/components/new-ktv-book/index.wxs'] = nv_require("p_./mt/components/new-ktv-book/index.wxs");
function np_2(){var nv_module={nv_exports:{}};var nv_addZero = (function (nv_num){if (nv_num < 10){return("0" + nv_num)};return(nv_num)});var nv_parseMtRichTextRoomComment = (function (nv_mtRichTextRoomComment){return(nv_JSON.nv_parse(nv_mtRichTextRoomComment) || [])});var nv_isNextDay = (function (nv_selectedDate,nv_periodPoint,nv_index){var nv_timeStamp = nv_periodPoint[((nt_0=(nv_index),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))].nv_timeStamp;var nv_bookingDate = nv_addZero(nv_getDate(nv_timeStamp).nv_getDate());var nv_commonFlag = nv_selectedDate !== "" && nv_bookingDate !== nv_selectedDate;if (nv_index === 0){return(nv_commonFlag)};var nv_preTimeStamp = nv_periodPoint[((nt_1=(nv_index - 1),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))].nv_timeStamp;var nv_preBookingDate = nv_addZero(nv_getDate(nv_preTimeStamp).nv_getDate());return(nv_preBookingDate !== nv_bookingDate && nv_commonFlag)});var nv_stringify = (function (nv_obj){return(nv_JSON.nv_stringify(nv_obj))});nv_module.nv_exports.nv_parseMtRichTextRoomComment = nv_parseMtRichTextRoomComment;nv_module.nv_exports.nv_isNextDay = nv_isNextDay;nv_module.nv_exports.nv_stringify = nv_stringify;return nv_module.nv_exports;}

var x=['./mt/tpls/icon/icon.wxml'];d_[x[0]]={}
d_[x[0]]["score-tpl"]=function(e,s,r,gg){
var z=gz$gwx16_1()
var b=x[0]+':score-tpl'
r.wxVkey=b
gg.f=$gdc(f_["./mt/tpls/icon/icon.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
if(_oz(z,4,cF,fE,gg)){cI.wxVkey=1
var aL=_mz(z,'image',['class',5,'src',1],[],cF,fE,gg)
_(cI,aL)
}
var oJ=_v()
_(hG,oJ)
if(_oz(z,7,cF,fE,gg)){oJ.wxVkey=1
var tM=_mz(z,'image',['class',8,'src',1],[],cF,fE,gg)
_(oJ,tM)
}
var lK=_v()
_(hG,lK)
if(_oz(z,10,cF,fE,gg)){lK.wxVkey=1
var eN=_mz(z,'image',['class',11,'src',1],[],cF,fE,gg)
_(lK,eN)
}
cI.wxXCkey=1
cI.wxXCkey=3
oJ.wxXCkey=1
oJ.wxXCkey=3
lK.wxXCkey=1
lK.wxXCkey=3
return hG
}
xC.wxXCkey=4
_2z(z,2,oD,e,s,gg,xC,'item','index','index')
}
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["location-icon"]=function(e,s,r,gg){
var z=gz$gwx16_1()
var b=x[0]+':location-icon'
r.wxVkey=b
gg.f=$gdc(f_["./mt/tpls/icon/icon.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'image',['class',14,'src',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["yingye-icon"]=function(e,s,r,gg){
var z=gz$gwx16_1()
var b=x[0]+':yingye-icon'
r.wxVkey=b
gg.f=$gdc(f_["./mt/tpls/icon/icon.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'image',['class',17,'src',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["baozhang-icon"]=function(e,s,r,gg){
var z=gz$gwx16_1()
var b=x[0]+':baozhang-icon'
r.wxVkey=b
gg.f=$gdc(f_["./mt/tpls/icon/icon.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'image',['class',20,'src',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["user-icon"]=function(e,s,r,gg){
var z=gz$gwx16_1()
var b=x[0]+':user-icon'
r.wxVkey=b
gg.f=$gdc(f_["./mt/tpls/icon/icon.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'image',['class',23,'src',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["ic-phone-icon"]=function(e,s,r,gg){
var z=gz$gwx16_1()
var b=x[0]+':ic-phone-icon'
r.wxVkey=b
gg.f=$gdc(f_["./mt/tpls/icon/icon.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'image',['class',26,'src',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["gray-phone-icon"]=function(e,s,r,gg){
var z=gz$gwx16_1()
var b=x[0]+':gray-phone-icon'
r.wxVkey=b
gg.f=$gdc(f_["./mt/tpls/icon/icon.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'image',['class',29,'src',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["down-arrow"]=function(e,s,r,gg){
var z=gz$gwx16_1()
var b=x[0]+':down-arrow'
r.wxVkey=b
gg.f=$gdc(f_["./mt/tpls/icon/icon.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'image',['class',32,'src',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx16_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/tpls/icon/icon.wxml'] = [$gwx16, './mt/tpls/icon/icon.wxml'];else __wxAppCode__['mt/tpls/icon/icon.wxml'] = $gwx16( './mt/tpls/icon/icon.wxml' );
	__wxCodeSpace__.batchAddCompiledScripts(function(R,D,Q,gdc){R["mt/components/grouping-list/index"]=D("mt/components/grouping-list/index",(require,exports,module)=>{function n(nv_require,nv_exports,nv_module){var nv_getUrl = (function (nv_id,nv_shopId,nv_lyyuserid){var nv_url = '/gc/pages/deal/dealdetail/dealdetail?dealid\x3d' + nv_id + '\x26shopid\x3d' + nv_shopId + '\x26nsrc\x3d8';if (nv_lyyuserid){nv_url += '\x26lyyuserid\x3d' + nv_lyyuserid};return(nv_url)});nv_module.nv_exports.nv_getUrl = nv_getUrl}const t={nv_exports:{}};n((function(n){n.startsWith("p_")&&(n="/"+n.slice(2)),n.endsWith(".wxs")&&(n=n.slice(0,n.length-4));const t=gdc(require(n),"nv_",2);return function(){return t}}),t.nv_exports,t),Object.assign(module,gdc(t,void 0,2));});R["mt/components/mt-ktv-booking-shelf/index"]=D("mt/components/mt-ktv-booking-shelf/index",(require,exports,module)=>{function n(nv_require,nv_exports,nv_module){var nv_addZero = (function (nv_num){if (nv_num < 10){return('0' + nv_num)};return(nv_num)});var nv_parseMtRichTextRoomComment = (function (nv_mtRichTextRoomComment){return(nv_JSON.nv_parse(nv_mtRichTextRoomComment) || [])});var nv_isNextDay = (function (nv_selectedDate,nv_periodPoint,nv_index){var nv_timeStamp = nv_periodPoint[((nt_0=(nv_index),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))].nv_timeStamp;var nv_bookingDate = nv_addZero(nv_getDate(nv_timeStamp).nv_getDate());var nv_commonFlag = (nv_selectedDate !== '' && nv_bookingDate !== nv_selectedDate);if (nv_index === 0){return(nv_commonFlag)};var nv_preTimeStamp = nv_periodPoint[((nt_1=(nv_index - 1),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))].nv_timeStamp;var nv_preBookingDate = nv_addZero(nv_getDate(nv_preTimeStamp).nv_getDate());return(nv_preBookingDate !== nv_bookingDate && nv_commonFlag)});nv_module.nv_exports.nv_parseMtRichTextRoomComment = nv_parseMtRichTextRoomComment;nv_module.nv_exports.nv_isNextDay = nv_isNextDay}const t={nv_exports:{}};n((function(n){n.startsWith("p_")&&(n="/"+n.slice(2)),n.endsWith(".wxs")&&(n=n.slice(0,n.length-4));const t=gdc(require(n),"nv_",2);return function(){return t}}),t.nv_exports,t),Object.assign(module,gdc(t,void 0,2));});R["mt/components/new-ktv-book/index"]=D("mt/components/new-ktv-book/index",(require,exports,module)=>{function n(nv_require,nv_exports,nv_module){var nv_addZero = (function (nv_num){if (nv_num < 10){return("0" + nv_num)};return(nv_num)});var nv_parseMtRichTextRoomComment = (function (nv_mtRichTextRoomComment){return(nv_JSON.nv_parse(nv_mtRichTextRoomComment) || [])});var nv_isNextDay = (function (nv_selectedDate,nv_periodPoint,nv_index){var nv_timeStamp = nv_periodPoint[((nt_0=(nv_index),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))].nv_timeStamp;var nv_bookingDate = nv_addZero(nv_getDate(nv_timeStamp).nv_getDate());var nv_commonFlag = nv_selectedDate !== "" && nv_bookingDate !== nv_selectedDate;if (nv_index === 0){return(nv_commonFlag)};var nv_preTimeStamp = nv_periodPoint[((nt_1=(nv_index - 1),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))].nv_timeStamp;var nv_preBookingDate = nv_addZero(nv_getDate(nv_preTimeStamp).nv_getDate());return(nv_preBookingDate !== nv_bookingDate && nv_commonFlag)});var nv_stringify = (function (nv_obj){return(nv_JSON.nv_stringify(nv_obj))});nv_module.nv_exports.nv_parseMtRichTextRoomComment = nv_parseMtRichTextRoomComment;nv_module.nv_exports.nv_isNextDay = nv_isNextDay;nv_module.nv_exports.nv_stringify = nv_stringify}const t={nv_exports:{}};n((function(n){n.startsWith("p_")&&(n="/"+n.slice(2)),n.endsWith(".wxs")&&(n=n.slice(0,n.length-4));const t=gdc(require(n),"nv_",2);return function(){return t}}),t.nv_exports,t),Object.assign(module,gdc(t,void 0,2));})});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("mt/components/beauty-product-shelf/config.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.host=void 0;var o=Symbol(),t=Symbol(),e=Symbol(),p=t;exports.host=p===o||p===e?"http://mapi.51ping.com":"https://mapi.dianping.com";
},{isPage:false,isComponent:false,currentFile:'mt/components/beauty-product-shelf/config.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("mt/components/component-city-pick/city.api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getTotalCity=exports.getSearchRes=exports.getForeignSearchApi=void 0;var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0});exports.getTotalCity=function(){return new Promise((function(e,i){var r={prod:!0,ci:1,uuid:getApp().globalData.uuid,historyCityIds:"",apiVersion:4},a=getApp().globalData.cityInfo?getApp().globalData.cityInfo.lat:"",o=getApp().globalData.cityInfo?getApp().globalData.cityInfo.lng:"";a&&o&&(r.lat=a,r.lng=o),t.request({url:"https://apimobile.meituan.com/group/v1/city/mergeCityList",data:r,success:function(t){if(1===t.data.code)return e(t.data.data);i("getCityList---\x3eError")},fail:function(){i("getCityList---\x3eError")}})}))},exports.getSearchRes=function(e){return new Promise((function(i,r){t.request({url:"https://apimobile.meituan.com/group/v1/area/search/"+e,success:function(e){return i(e)},fail:function(){r("getCitySearchResult---\x3efail")}})}))},exports.getForeignSearchApi=function(i){return new Promise((function(r,a){var o={ci:105,uuid:getApp().globalData.uuid,channel:"meituan",utm_medium:"iphone",sourceType:"oversea"};t.request({url:"https://portal-portm.meituan.com/weapp/meituan/proxy/iohhotel/searchapi/v3/AreaSuggest",data:e(e({},i),o),method:"GET",success:function(e){var t=e.data;return r(t)},fail:function(e){a(e)}})}))};
},{isPage:false,isComponent:false,currentFile:'mt/components/component-city-pick/city.api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("mt/components/component-city-pick/filter.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes"),require("../../../@babel/runtime/helpers/Arrayincludes"),require("../../../@babel/runtime/helpers/Arrayincludes"),Object.defineProperty(exports,"__esModule",{value:!0}),exports.splitKeyordHighLight=exports.handleSuggestList=exports.getTabList=exports.getDefHotCity=exports.gatCityIdList=exports.cityToGroup=void 0,require("../../../@babel/runtime/helpers/Arrayincludes");var t=exports.gatCityIdList=[118,402,401,710,707,704,705,706,708,709,711,712,713,714,715,717,719,721,855,1191,1238],e=(exports.cityToGroup=function(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[],r=t.reduce((function(t,e){var r=e.pinyin[0].toUpperCase();return t[r]=t[r]||[],t[r].push(e),t}),{}),i=[],n="ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");return n.forEach((function(t){var n=r[t]||[];n.length&&(e.push({name:t,id:t}),i.push({group:t,values:n}))})),{cityKeys:e,cityGroup:i}},exports.getDefHotCity=function(t){return t.filter((function(t){return"S"===t.rank||"A"===t.rank})).slice(0,9)},exports.getTabList=function(e){var r=e.tabList,i=e.cityList,n={};return i.forEach((function(t){var e=t.id,r=t.name,i=t.pinyin,s=t.rawOffset,o=t.stdOffset,c=t.dstOffset;n[e]={name:r,pinyin:i,rawOffset:s,stdOffset:o,dstOffset:c}})),r=r.filter((function(e){return e.recommendList&&e.recommendList.length>0&&(e.recommendList[0].cityList=e.recommendList[0].cityList.filter((function(e){return e=Object.assign(e,n[e.id]),!t.includes(e.id)}))),e.countryList=e.countryList.filter((function(e){return e.name=n[e.countryId].name,e.cityList=e.cityidList.filter((function(e){return!t.includes(e)})).map((function(t){return Object.assign({id:t},n[t])})),e.cityList.length>12&&(e.sliceCityList=e.cityList.slice(0,11),e.sliceCityList.push({id:"getMore",name:"更多",countryId:e.countryId,countryName:e.name}),e.needMore=!0),!t.includes(e.countryId)})),"港澳台"!==e.groupName}))},exports.splitKeyordHighLight=function(t,e){var r=e.replace(t,"/".concat(t,"/")).split("/");return r.forEach((function(e,i){r[i]=e===t?{style:"color: #FF5050",value:e}:{style:"",value:e}})),r});exports.handleSuggestList=function(t,r){if(Array.isArray(t))return t.map((function(t){return{keywordList:e(r,t.name),keyword:t.name,wordEn:t.nameEn,score:t.scoreInfo,position:t.parentName,extraInfo:t.tag,iconUrl:t.iconUrl,associateList:t.hotwordOrAreaList,cityId:t.cityId,cityName:t.cityName,mainType:t.mainType,type:t.type,isForeign:t.isForeign,isrec:t.isrec,rawOffset:t.rawOffset,dstOffset:t.dstOffset}}))};
},{isPage:false,isComponent:false,currentFile:'mt/components/component-city-pick/filter.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("mt/components/food/shop-member-card/report.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("../../../../@babel/runtime/helpers/objectSpread2"),e=getApp(),o={ERROR:"error",INFO:"info",WARN:"warn",DEBUG:"debug"},t={SCRIPT:"jsError",AJAX:"ajaxError",RESOURCE:"resourceError"},a=((module.__info||{}).meta||{}).env||"production",n=new e.owl.OWL({project:"com.sankuai.meishimp.mtwxapp",devMode:"production"!==a}),s=function(r,e,o){var t=n.newMetric();t.setMetric(r,e),t.setTags(o||{}),t.report()};module.exports={errorReport:function(e,a,s){if(a){var c=a instanceof Error?a:new Error(JSON.stringify(a)),i=s||{},R=i.category,u=i.level,p=i.tags,E=void 0===p?{}:p;c.content=c.stack||c.message,c.sec_category=e,c.category=R||t.SCRIPT,c.level=u||o.ERROR,c.tags=r(r({},E),{},{stack:c.stack,message:c.message}),n.error.pushError(c,!0)}},metricReport:s,owlPvMetricReport:function(e,o){var t=getCurrentPages()||{},a=t[t.length-2]||{},n=a.route||a.__route__||"Unknown";s(e,1,r({referer:n},o))},OWL_ERROR_LEVEL:o,OWL_ERROR_CATEGORY:t};
},{isPage:false,isComponent:false,currentFile:'mt/components/food/shop-member-card/report.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("mt/components/food/shop-member-card/service.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.request=exports.$_get=void 0;var e=require("../../../../@babel/runtime/helpers/objectSpread2"),r=require("./report.js"),t=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),n={code:404,msg:"网络错误，请稍后重试"},o=getApp(),i=exports.$_get=function(e,r,t){if(!r)return e;if(!e)return t;var n,o=JSON.stringify(r).match(/[^.,\s\[\]\'\"]+/g);if(!o)return t;for(var i=e,u=0,a=o.length;u<a;u++){if(null==(n=i[o[u]]))return t;i=n}return n},u=function(u){Object.assign(u,{type:u.type||"form"}),u.header=e(e({},u.header),{},{unionId:i(o,"globalData.unionId","")});var a=e({useSign:!0,useSignAndSiua:!0},u);return t.request(a).then((function(e){var t=(e||{}).statusCode,o=i(e,"data.code");return 406!==o&&403!==t||(0,r.errorReport)("food-request-crawler","".concat(t,"|").concat(o),{tags:{url:u.url}}),200===t?e.data:n})).catch((function(e){throw(0,r.errorReport)("common-request-fail",e,{tags:{url:u.url},level:r.OWL_ERROR_LEVEL.INFO}),e}))};exports.request=function(e,r,t){return r?(console.log("====login====="),new Promise((function(r,n){o.login((function(){var t=e.data||{},n=o.globalData||{},i=n.token,a=void 0===i?"":i,s=n.openId,d=void 0===s?"":s,c=n.userId,l=void 0===c?"":c;t.token=a,t.openid=d,t.userid=l,e.data=t,u(e).then((function(e){r(e)}))}),(function(){}),{sessionEvent:{naviBack:function(){t&&n()}}})}))):u(e)};
},{isPage:false,isComponent:false,currentFile:'mt/components/food/shop-member-card/service.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("mt/components/mt-ktv-booking-shelf/components/midas-simple/event.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var o={};function r(r,c){r&&c&&(o[r]=o[r]||[]).push(c)}function c(r,c){if(r)if(void 0!==c)for(var f=o[r]=o[r]||[],n=100;n--;){var t=f.indexOf(c);if(-1===t)break;f.splice(t,1)}else o[r]=[]}function f(r,c,f){(o[r]=o[r]||[]).forEach((function(o){o.call(f,c)}))}exports.on=r,exports.off=c,exports.emit=f,exports.onScroll=function(o){r("scroll",o)},exports.offScroll=function(o){c("scroll",o)},exports.triggerScroll=function(o){f("scroll",o)};
},{isPage:false,isComponent:false,currentFile:'mt/components/mt-ktv-booking-shelf/components/midas-simple/event.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("mt/components/mt-ktv-booking-shelf/components/midas-simple/outlet.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("./event.js"),e=require("./utils.js"),l=require("./owl.js");exports.triggerScroll=r.triggerScroll,exports.clearImpression=function(r){e.clearImpression(r)},exports.clearAllImpression=function(){e.clearAllImpression()},exports.setOwlErrorCallback=l.setOwlErrorCallback;
},{isPage:false,isComponent:false,currentFile:'mt/components/mt-ktv-booking-shelf/components/midas-simple/outlet.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("mt/components/mt-ktv-booking-shelf/components/midas-simple/owl.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r;exports.OWL_TYPE_DIANPING="dianping",exports.OWL_TYPE_MEITUAN="meituan",exports.setOwl=function(o,t){t===exports.OWL_TYPE_DIANPING&&(r={addError:function(r,t){o&&o.error&&o.error&&o.error.addError(r,t,!0)}})},exports.setOwlErrorCallback=function(o){"function"==typeof o&&(r={addError:function(r,t){o(r,t)}})},exports.errorLog=function(o,t){if(r)try{var e="midas error:"+(o?o+",":"")+(t&&t.errMsg||"");r&&r.addError(e,t,!0)}catch(r){}},exports.tryRun=function(r){try{return r()}catch(r){exports.errorLog("tryRun",r)}return!1};
},{isPage:false,isComponent:false,currentFile:'mt/components/mt-ktv-booking-shelf/components/midas-simple/owl.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("mt/components/mt-ktv-booking-shelf/components/midas-simple/utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var n=[];exports.addCleanImpressionFn=function(r){n.push(r)},exports.clearImpression=function(r){n.forEach((function(n){n&&n(r)}))},exports.clearAllImpression=function(){n.forEach((function(n){n&&n(null,!0)}))},exports.removeCleanImpressionFn=function(r){for(var e=n.length;e>-1;e--)n[e]===r&&n.splice(e,1)},exports.createMidasFactory=function(n){return function(){return n+(new Date).valueOf().toString(16)+""+parseInt(1e10*Math.random()).toString(16)}};
},{isPage:false,isComponent:false,currentFile:'mt/components/mt-ktv-booking-shelf/components/midas-simple/utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("mt/components/new-ktv-book/config.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.PATH=exports.MTCof=exports.HOST=exports.DPCof=void 0;exports.MTCof={platform:2,clientType:202},exports.DPCof={platform:1,clientType:102},exports.HOST="https://mapi.dianping.com",exports.PATH={DATE_FILTER:"/api/dzviewscene/productshelf/dzbookshelf",TIME_FILTER:"/api/dzviewscene/other/dzpopup"};
},{isPage:false,isComponent:false,currentFile:'mt/components/new-ktv-book/config.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("mt/components/new-ktv-book/http.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getFetch=function(t,n){return new Promise((function(r,o){e.request({url:t,data:n,method:"get",header:{"content-type":"application/x-www-form-urlencoded"},success:function(e){return function(e){return e&&e.data}(e)?r(e.data):o(e.data)},fail:function(e){o(e)}})}))};var e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0});
},{isPage:false,isComponent:false,currentFile:'mt/components/new-ktv-book/http.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("mt/components/shop-backroom-reserve/vendors/finger.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){return Math.sqrt(t.x*t.x+t.y*t.y)}function i(i,s){var h=function(i,s){var h=t(i)*t(s);if(0===h)return 0;var n=function(t,i){return t.x*i.x+t.y*i.y}(i,s)/h;return n>1&&(n=1),Math.acos(n)}(i,s);return function(t,i){return t.x*i.y-i.x*t.y}(i,s)>0&&(h*=-1),180*h/Math.PI}var s=function(t){this.preV={x:null,y:null},this.pinchStartLen=null,this.scale=1,this.isDoubleTap=!1,this.rotate=t.rotate||function(){},this.touchStart=t.touchStart||function(){},this.multipointStart=t.multipointStart||function(){},this.multipointEnd=t.multipointEnd||function(){},this.pinch=t.pinch||function(){},this.swipe=t.swipe||function(){},this.tap=t.tap||function(){},this.doubleTap=t.doubleTap||function(){},this.longTap=t.longTap||function(){},this.singleTap=t.singleTap||function(){},this.pressMove=t.pressMove||function(){},this.touchMove=t.touchMove||function(){},this.touchEnd=t.touchEnd||function(){},this.touchCancel=t.touchCancel||function(){},this.delta=null,this.last=null,this.now=null,this.tapTimeout=null,this.touchTimeout=null,this.longTapTimeout=null,this.swipeTimeout=null,this.x1=this.x2=this.y1=this.y2=null,this.preTapPosition={x:null,y:null}};s.prototype={start:function(i){if(i.touches){this.now=Date.now(),this.x1=i.touches[0].pageX,this.y1=i.touches[0].pageY,this.delta=this.now-(this.last||this.now),this.touchStart(i),null!==this.preTapPosition.x&&(this.isDoubleTap=this.delta>0&&this.delta<=250&&Math.abs(this.preTapPosition.x-this.x1)<30&&Math.abs(this.preTapPosition.y-this.y1)<30),this.preTapPosition.x=this.x1,this.preTapPosition.y=this.y1,this.last=this.now;var s=this.preV;if(i.touches.length>1){this._cancelLongTap();var h={x:i.touches[1].pageX-this.x1,y:i.touches[1].pageY-this.y1};s.x=h.x,s.y=h.y,this.pinchStartLen=t(s),this.multipointStart(i)}this.longTapTimeout=setTimeout(function(){this.longTap(i)}.bind(this),750)}},move:function(s){if(s.touches){var h=this.preV,n=s.touches.length,e=s.touches[0].pageX,o=s.touches[0].pageY;if(this.isDoubleTap=!1,n>1){var u={x:s.touches[1].pageX-e,y:s.touches[1].pageY-o};null!==h.x&&(this.pinchStartLen>0&&(s.scale=t(u)/this.pinchStartLen,this.pinch(s)),s.angle=i(u,h),this.rotate(s)),h.x=u.x,h.y=u.y}else null!==this.x2?(s.deltaX=e-this.x2,s.deltaY=o-this.y2):(s.deltaX=0,s.deltaY=0),this.pressMove(s);this.touchMove(s),this._cancelLongTap(),this.x2=e,this.y2=o,s.touches.length>1&&this._cancelLongTap()}},end:function(t){this._cancelLongTap();var i=this;t.touches.length<2&&this.multipointEnd(t),this.touchEnd(t),this.x2&&Math.abs(this.x1-this.x2)>30||this.y2&&Math.abs(this.preV.y-this.y2)>30?(t.direction=this._swipeDirection(this.x1,this.x2,this.y1,this.y2),this.swipeTimeout=setTimeout((function(){i.swipe(t)}),0)):this.tapTimeout=setTimeout((function(){i.tap(t),i.isDoubleTap?(i.doubleTap(t),clearTimeout(i.touchTimeout),i.isDoubleTap=!1):i.touchTimeout=setTimeout((function(){i.singleTap(t)}),250)}),0),this.preV.x=0,this.preV.y=0,this.scale=1,this.pinchStartLen=null,this.x1=this.x2=this.y1=this.y2=null},cancel:function(t){clearTimeout(this.touchTimeout),clearTimeout(this.tapTimeout),clearTimeout(this.longTapTimeout),clearTimeout(this.swipeTimeout),this.preV.x=0,this.preV.y=0,this.scale=1,this.pinchStartLen=null,this.x1=this.x2=this.y1=this.y2=null,this.touchCancel(t)},_cancelLongTap:function(){clearTimeout(this.longTapTimeout)},_swipeDirection:function(t,i,s,h){return Math.abs(t-i)>=Math.abs(s-h)?t-i>0?"Left":"Right":s-h>0?"Up":"Down"}},module.exports=s;
},{isPage:false,isComponent:false,currentFile:'mt/components/shop-backroom-reserve/vendors/finger.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("mt/mtpt-async-entry.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports={};
},{isPage:false,isComponent:false,currentFile:'mt/mtpt-async-entry.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("mt/pages/order/order.api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp(),e=require("../../../config.js"),a=require("../../../utils/util.js"),o=e.couponApi,r=e.foodOrderVoucherApi;module.exports={getYuleCoupon:function(e){var r=e.dealId,i=e.price,n=e.quantity,u=e.cityid,d=e.offlinechannel,c=e.type,l=void 0===c?0:c;return a.request(o,{query:{promoproduct:JSON.stringify({productid:r,productcode:1,price:i,quantity:n}),token:t.globalData.token,cityid:u,start:0,limit:25,type:l,platform:7005e4,offlinechannel:d}}).then((function(t){var e=t.data&&t.data.data&&t.data.data.list.length>0?t.data.data.list:null;return e&&e.forEach&&e.forEach((function(t){t.canUse=!0})),e}))},getvouchers:function(e){var o=e.dealId,i=e.price,n=e.quantity,u=t.globalData.token,d=t.globalData.userId;return a.request(r,{method:"POST",query:{uuid:t.globalData.uuid,userid:d,token:u,method:"getvouchers",app_platform:"mt"},type:"form",data:{json:JSON.stringify([{method:"getvouchers",params:{dealid:o,userid:d,price:i*n,platform:"128",osname:"mt_wx",token:u}}])}}).then((function(t){var e=t.data&&t.data[0]?t.data[0].data:null;return e&&e.forEach&&e.forEach((function(t){t.amount=t.value,t.id=t.code,t.cipher=t.code,t.bottomRightText=t.endTimeDesc,t.limitText=t.description,t.titleText=t.title})),e}))}};
},{isPage:false,isComponent:false,currentFile:'mt/pages/order/order.api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("mt/pages/poi/poi-share.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getShareImgData=void 0;var e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),t=require("../../../utils/util.js"),o="https://p0.meituan.net/codeman/a561feca08e38fcbcf3e88d6c69d47e559018.jpg@110w_110h_1e_1c_100Q";exports.getShareImgData=function(a,c,n){var i,r;return c&&0!==Object.keys(c).length&&(i=c.hasActivity,r=c.wxQrCode),new Promise((function(c){var p={type:"rect",x:0,y:0,width:490,height:690,color:"#fff"},s={type:"image",url:a.headIcon.split("@")[0],x:30,y:68,width:430,height:430,radius:24,bcolor:"#D9D9D9"},l={type:"text",text:"吃 喝 玩 乐  尽 在 美 团",size:21,x:141,y:44,color:"#848484"},d={type:"text",text:a.name.length>16?a.name.slice(0,14)+"...":a.name,size:21,x:30,y:550,color:"#333333",font:"normal bold 10px arial,sans-serif"},x={type:"text",size:18,text:a.score+"分",x:150,y:585,color:"#FA952F"},u=["https://p0.meituan.net/wxapp/0c285c4ec3d18919ee1141e4f123fd7c1026.png","https://p1.meituan.net/wxapp/d2424cf1c17dfe0194206f5670247b681138.png","https://p0.meituan.net/wxapp/f719afccda6d34ae9b716b1020a0c3341138.png"].map((function(t){return new Promise((function(o){e.downloadFile({url:t,success:function(e){e.tempFilePath?o(e.tempFilePath):(console.log("图片下载失败, tempFilePath",t,e),o(t))},fail:function(e){console.log("图片加载失败",e),o(t)}})}))}));Promise.all(u).then((function(e){console.log("tempUrls",e);var u=[];a.scoreArr.map((function(t,o){u.push({type:"image",url:e[t],width:18,height:18,x:30+22*o,y:568})}));var h={type:"text",text:a.avgPrice?"￥".concat(a.avgPrice,"/人"):"",size:16,x:200,y:585,color:"#999999"},m={type:"text",text:a.address.length>16?a.address.slice(0,14)+"...":a.address,size:19,x:30,y:616,color:"#333333"},f={type:"text",text:a.phone,size:19,x:30,y:649,color:"#333333"},g={type:"text",text:1===i?"长按识别二维码":"长按识别小程序码",size:15,x:340,y:650,color:"#999999"},y={type:"image",url:o,x:350,y:520,height:110,width:110};return n?(y.nextStep=!0,y.x=336,y.url=n.url||"",g.text="长按识别二维码",void c([p,s,l,d,x].concat(u,[h,m,f,y,g]))):1===i?(y.url=r?"https://meishi.meituan.com/i/qrcode/qr?content=".concat(encodeURIComponent(r),"&width=110&mr=0"):o,y.x=336,void c([p,s,l,d,x].concat(u,[h,m,f,y,g]))):void t.request({url:"".concat("https://web.meituan.com/web/wx/QRCode?","scene=").concat(a.id,"&page=mt/pages/poi/poi")}).then((function(e){y.url=0==e.data.code&&e.data.data?t.formatImageUrl(e.data.data,"200w_200h","","https"):o,c([p,s,l,d,x].concat(u,[h,m,f,y,g]))})).catch((function(){c([p,s,l,d,x].concat(u,[h,m,f,y,g]))}))})).catch((function(e){console.log("err",e)}))}))};
},{isPage:false,isComponent:false,currentFile:'mt/pages/poi/poi-share.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("mt/utils/commonPoi.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/typeof"),t=require("../../@babel/runtime/helpers/objectSpread2"),a=require("../../@babel/runtime/helpers/slicedToArray"),r=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),o=require("../../npm/@dp/adu_track/index.js"),i=require("../../utils/util.js"),n=require("../../config.js"),s=require("../../utils/lx.js"),c=require("../../utils/performance.js").metrics,d=require("../../utils/raptor-click-keys.js").foodPoiAddressClick,u=require("../../utils/pt-report.js").recordAction,l=getApp(),p="",g={address:"b_c85efyiq",phone:"b_nieuly7v",voucher:"b_xjycxzkf",group:"b_zpwckh51",collect:"b_isze6tb2",nearRecommend:"b_group_9y1q0lyt_mc"},f="b_group_b_at2288e5_mv",m="b_group_9y1q0lyt_mv",h=null;function v(){if(r.canIUse("createSelectorQuery")){var e=this,t=[];r.createSelectorQuery().selectAll(".deal-item").boundingClientRect().exec((function(a){a[0]&&(console.log(a[0],"setNearRecommendDot"),t=a[0].map((function(t){var a=t.dataset,r=a.id,o=a.index,i=a.type;return t.bottom+=e.scrollTop,t.top+=e.scrollTop,t.dataset.vallab=JSON.stringify({poi_id:e.extraData.poiId,share_scene:p,type:i,id:r,index:o}),t})),h||(h=new i.ViewGA({visibleHeight:l.globalData.sysInfo.windowHeight,percent:.7,lx:s,bid:m})),h.addDots(t),h.init())}))}}function I(e,t){var a=this;r.setStorage({key:e,data:t,success:function(){a.setData({isCallAppInPoi:!1})}})}module.exports={getAllPoiInfo:function(){var e=arguments.length>0&&void 0!==arguments[0]&&arguments[0];return i.request({url:n.allPoiInfo,method:"GET",mtsi:!0,data:{poiId:this.extraData.poiId,poiIdEncrypt:this.extraData.poiIdEncrypt||"",isDaoZong:e}})},getPoiStatus:function(){return i.request({url:n.poiStatus,method:"GET",data:{poiId:this.extraData.poiId,poiIdEncrypt:this.extraData.poiIdEncrypt||""}})},getDacheInfo:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"MTMP_MEISHI_POI_DETAIL_PAGE",a=this,r=e.id,o=e.name,s=e.lat,c=e.lng;l.getCityInfo({useIpGeo:!0}).then((function(e){return i.request({url:n.dacheInfoApi,query:{poiId:r,businessPage:t,cityId:e.id,poiName:o,poiLat:s,poiLng:c},mtsi:!0}).then((function(e){if(e&&e.data&&0===e.data.code&&e.data.entranceInfoV2){var t=e.data.entranceInfoV2;a.setData({dacheUrl:t.skipUrl})}}))}))},getPoiBasicInfo:function(e){var t=e.data;return t.headIcon&&(t.headIcon=i.fixImageUrl(t.headIcon)),t.squareimgurl&&(t.squareimgurl=i.fixImageUrl(t.squareimgurl)),t.scoreArr=i.getScoreArr(t.score||0),t.featureMenus=t.featureMenus&&t.featureMenus.split(",").slice(0,20),t},getNear:function(e,t){var a=this,r="".concat(n.nearsApi).concat(this.extraData.poiId);i.request({url:r,mtsi:!0,data:{uuid:l.globalData.uuid,ci:e.id,version_name:"",mypos:"".concat(t.lat,",").concat(t.lng)},success:function(e){console.log("附近推荐",e.data),e&&e.data&&e.data.data&&(e.data.data.forEach((function(e){e.imageUrl=i.formatImgURI(e.imageUrl,{w:200,h:200,e:1,c:1}),e.url=e.url.indexOf("?")>-1?"".concat(e.url,"&lch=").concat("","agroup_bWXApp_cPOI_dRecoNearby"):"".concat(e.url,"?lch=").concat("","agroup_bWXApp_cPOI_dRecoNearby")})),a.setData({nears:e.data.data},(function(){setTimeout((function(){v.call(a)}),1500)})))}})},onPageShow:function(e,t){var a=this;p=1036===l.globalData.scene?"T":"F";var r=l.globalData.foodShareCode||-999;e=e||{},l.getOpenId((function(o){var n={poi_id:a.extraData.poiId,custom:{open_id:o,source:a.data.utm_source,sharecode:r,code_id:e.code_id||-999,share_id:e.share_id||-999,share_source:e.share_source||-999}};t&&(n.custom.alliance=t),l.lxPvReport(i.getCid(),n).then((function(){s.moduleView(f,{poi_id:a.extraData.poiId,share_scene:p})}))}))},adTrack:function(e){var t=this,a=e.id,r=e.ad_source,i={env:"product",ishttp:!1};"union"==r&&l.getOpenId().then((function(n){o.init(e,{mtadshop_id:a,openid:n},i),t.ad_source=r}))},setMidasParam:function(e){var r=this,o=this.data.midasParams;return Promise.all([l.getOpenId(),l.getUUID(),l.getCityInfo({useIpGeo:!0})]).then((function(i){var n=a(i,3),s=n[0],c=n[1],d=n[2];r.setData({midasParams:t(t({},o),{},{slotId:60021,appVersion:l.version,userId:l.globalData.userId||0,customModuleTitle:"小伙伴还喜欢",openId:s,cuid:c,cityId:d.id||0,lng:d.lng||0,lat:d.lat||0,shopLng:e.lng||0,shopLat:e.lat||0,shopId:e.id,showType:e.firstCate&&e.firstCate[0]||0,ext:{userToken:l.globalData.token}}),couponBagOptions:{shopId:e.id}})}))},openLocation:function(e){var t=e.currentTarget.dataset,a=t.lng,o=t.lat,i=t.title,n=t.address;u(d,{type:"navigate"}),r.openLocation({latitude:o,longitude:a,scale:28,address:n,name:i,type:"mt",from:"food"})},moduleClick:function(e){var t=g[e.currentTarget&&e.currentTarget.dataset&&e.currentTarget.dataset.type||"none"]||"";t&&s.moduleClick(t,{poi_id:this.extraData.poiId})},lxShareReport:function(t,a,r,o,i,n){var c=this;l.getOpenId((function(d){var u={open_id:d,poi_id:c.data.poi.id};"分享"!==r&&"收藏"!==r&&(u.source=c.data.utm_source),r&&(u.button_name=r),i&&(u.sharecode=o||-999),n&&"object"===e(n)&&Object.assign(u,n),s[t](a,u)}))},handleClick:function(e){var t=e.currentTarget.dataset,a=t.id,o=t.index,n=t.type,c=t.url;switch(t.genre){case"nearRecommend":s.moduleClick(g.nearRecommend,{poi_id:this.extraData.poiId,share_scene:p,type:n,id:a,index:o})}this.data.isCallAppInPoi?I.call(this,"_backAppInPoiDate_",i.formatDate(new Date)):c&&r.navigateTo({url:"".concat(c)})},launchAppError:function(e){console.log("-------------唤起失败回调-------------",e);var t=e.currentTarget.dataset.url;t&&r.navigateTo({url:"".concat(t)})},judgeCallAppInPoi:function(){var e=i.formatDate(new Date),t=r.getStorageSync("_backAppInPoiDate_"),a=l.globalData,o=a.scene,n=a.abTestParam;return 1036===o&&!n&&(!t||t!==e)},debounce:function(e,t,a){var r,o;return t=void 0===t?500:t,a=void 0===a||a,function(){var i=this,n=arguments;if(r&&clearTimeout(r),a){var s=!r;r=setTimeout((function(){r=null}),t),s&&(o=e.apply(i,n))}else r=setTimeout((function(){e.apply(i,n)}),t);return o}},lxReport:function(t,a,r){var o=this;if(r&&r.open_id)l.getOpenId((function(i){var n={open_id:i,poi_id:o.data.poi.id};r&&"object"===e(r)&&Object.assign(n,r),s[t](a,n)}));else{var i={poi_id:this.data.poi.id};r&&"object"===e(r)&&Object.assign(i,r),s[t](a,i)}},validatePoiid:function(e){if(!e||!/^[0-9]*$/.test(e)){var t=l&&l.owl,a=getCurrentPages(),r=a[a.length-1],o=a[a.length-2],i={scene:l.globalData&&l.globalData.scene,curPath:r.route,curOptions:JSON.stringify(r.options)};o&&(i.prePath=o.route,i.preOptions=JSON.stringify(o.options)),t&&t.error&&t.error.addError("上报不合法POIID:".concat(e),{msg:JSON.stringify(i),level:"error"},!0)}},createPerformanceObserver:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:function(){};if(r.getPerformance){var t=r.getPerformance();this.performanceObserver=t.createObserver(e),this.performanceObserver.observe({entryTypes:["navigation"]})}},destroyPerformanceObserver:function(){this.performanceObserver&&this.performanceObserver.disconnect()},reportMetrics:function(e){var t=this[e],a=t.startTime,r=t.endTime,o=t.hasReport,i=t.pageName,n=t.key;a&&r&&!o&&(c.addPoint({pageName:i,key:n,step:"1",duration:r-a}),this[e].hasReport=!0)},formatUrl:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return Object.keys(e).map((function(t){return"".concat(t,"=").concat(e[t])})).join("&")}};
},{isPage:false,isComponent:false,currentFile:'mt/utils/commonPoi.js'});__wxCodeSpace__.batchAddCompiledTemplate(function(G,R,D,Q,gdc,X,Y,Z,RG={}){var P=RG.P||function(a){return typeof a==='function'?a:()=>{}};return {'mt/components/beauty-product-shelf/index':(()=>{var H={};var S;var I=(P)=>{if(!S)S=Object.assign({},H);return S[P]};H[""]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={},K=U===true,b,g=(C,T)=>{C||K||Z(U.mainTitle,"title")?T(Y(X(D.mainTitle).title)):T()},f=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"title")},g)},i=(C,j,k,l,m,n,T,E)=>{var p=(C)=>{},q=(C,T)=>{C||K||!!(Z(l,"text")||Z(Z(l,"text"),"text"))||undefined?T(Y(X(j).text&&X(X(j).text).text)):T()},o=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"tag-icon");if(C)O(N,"mode","scaleToFill");if(C||K||Z(l,"icon"))O(N,"src",X(j).icon)},p);E("text",{},(N,C)=>{},q)};E("view",{},(N,C)=>{if(C)L(N,"tag-item")},o)},h=(C,T,E,B,F)=>{F(X(D.mainTitle).tags,"index",U?Z(U.mainTitle,"tags"):undefined,[0,"mainTitle","tags"],i)},e=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"flex-item")},f);E("view",{},(N,C)=>{if(C)L(N,"tags-list")},h)},k,o=(C,p,q,r,s,t,T,E)=>{var u=(C,T)=>{C||K||!!(Z(r,"title")||Z(Z(r,"title"),"text"))||undefined?T(Y(X(p).title&&X(X(p).title).text)):T()};E("view",{},(N,C)=>{var $A=D.activeTab===X(p).filterBtnId;if(C||K||!!(U.activeTab||Z(r,"filterBtnId")||($A?undefined:undefined))||undefined)L(N,"filters-item "+Y($A?"active":""));if(C)O(N,"ontap","changeTab");if(C||K||r)R.d(N,"tab",p);if(C||K||!!Z(r,"filterBtnId")||undefined)R.i(N,"nav_"+Y(X(p).filterBtnId))},u)},n=(C,T,E,B,F)=>{F(D.filters,"{{item.filterBtnId}}",U?U.filters:undefined,[0,"filters"],o)},m=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"product-filters")},n)},l=(C,T,E)=>{if(k===1){E("scroll-view",{},(N,C)=>{if(C)R.y(N,"width: 100%");if(C)O(N,"scroll-x","true");if(C)O(N,"scroll-with-animation",true)},m)}},p,r=(C)=>{},q=(C,T,E)=>{if(p===1){E("view",{},(N,C)=>{if(C)L(N,"tab-line")},r)}},s,w=(C,x,y,z,A0,B0,T,E)=>{var C0=(C,T)=>{C||K||!!(Z(z,"title")||Z(Z(z,"title"),"text"))||undefined?T(Y(X(x).title&&X(X(x).title).text)):T()};E("view",{},(N,C)=>{var $A=D.activeSubTab===X(x).filterBtnId;if(C||K||!!(U.activeSubTab||Z(z,"filterBtnId")||($A?undefined:undefined))||undefined)L(N,"filters-sub-item "+Y($A?"active":""));if(C)O(N,"ontap","changeSubTab");if(C||K||z)R.d(N,"tab",x);if(C||K||!!Z(z,"filterBtnId")||undefined)R.i(N,"nav_"+Y(X(x).filterBtnId))},C0)},v=(C,T,E,B,F)=>{F(D.subFilters,"{{item.filterBtnId}}",U?U.subFilters:undefined,[0,"subFilters"],w)},u=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"product-sub-filters")},v)},t=(C,T,E)=>{if(s===1){E("scroll-view",{},(N,C)=>{if(C)R.y(N,"width: 100%");if(C)O(N,"scroll-x","true");if(C)O(N,"scroll-with-animation",true)},u)}},j=(C,T,E,B)=>{k=D.filters&&X(D.filters).length?1:0;B(k,l);p=D.filters&&X(D.filters).length?1:0;B(p,q);s=D.subFilters&&X(D.subFilters).length?1:0;B(s,t)},y=(C,z,A0,B0,C0,D0,T,E,B)=>{var E0,H0=(C)=>{},I0=(C,T)=>{C||K||Z(B0,"title")?T(Y(X(z).title)):T()},K0,M0=(C,T)=>{C||K||!!Z(B0,"salePrice")||undefined?T(Y("￥"+Y(X(z).salePrice))):T()},L0=(C,T,E)=>{if(K0===1){E("view",{},(N,C)=>{if(C)L(N,"sale-price")},M0)}},N0,Q0=(C,T)=>{C||K||Z(B0,"marketPrice")?T(Y(X(z).marketPrice)):T()},P0=(C,T,E)=>{C?T("￥"):T();E("text",{},(N,C)=>{},Q0)},O0=(C,T,E)=>{if(N0===1){E("view",{},(N,C)=>{if(C)L(N,"market-price")},P0)}},R0,T0=(C,T)=>{var $A=0;C||K||Z(Z(Z(B0,"promo"),$A),"name")?T(Y(X(X(X(z).promo)[$A]).name)):T()},S0=(C,T,E)=>{if(R0===1){E("view",{},(N,C)=>{if(C)L(N,"sale-promo")},T0)}},J0=(C,T,E,B)=>{K0=X(z).salePrice?1:0;B(K0,L0);N0=X(z).marketPrice?1:0;B(N0,O0);R0=X(z).promo&&X(X(z).promo).length>0&&X(X(z).salePrice).length+X(X(z).marketPrice).length<9?1:0;B(R0,S0)},V0,X0=(C,T)=>{C||K||Z(B0,"sale")?T(Y(X(z).sale)):T()},W0=(C,T,E)=>{if(V0===1){E("view",{},(N,C)=>{if(C)L(N,"sale")},X0)}},Y0,a0=(C,T)=>{C||K||!!(Z(B0,"btn")||Z(Z(B0,"btn"),"name"))||undefined?T(Y(X(z).btn&&X(X(z).btn).name)):T()},Z0=(C,T,E)=>{if(Y0===1){E("view",{},(N,C)=>{if(C)L(N,"button")},a0)}},U0=(C,T,E,B)=>{V0=X(z).sale?1:0;B(V0,W0);Y0=X(z).btn&&X(X(z).btn).name?1:0;B(Y0,Z0)},G0=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"item-pic");if(C)O(N,"mode","scaleToFill");if(C||K||!!(Z(B0,"pic")||Z(Z(B0,"pic"),"pic")||Z(Z(Z(B0,"pic"),"pic"),"picUrl"))||undefined)O(N,"src",X(z).pic&&X(X(z).pic).pic&&X(X(X(z).pic).pic).picUrl)},H0);E("view",{},(N,C)=>{if(C)L(N,"item-title")},I0);E("view",{},(N,C)=>{if(C)L(N,"item-price")},J0);E("view",{},(N,C)=>{if(C)L(N,"item-bottom")},U0)},F0=(C,T,E)=>{if(E0===1){E("view",{},(N,C)=>{if(C)L(N,"shelf-list-item");if(C)O(N,"bindtap","goDetail");if(C||K||B0)R.d(N,"tab",z)},G0)}};E0=A0<D.showNum?1:0;B(E0,F0)},x=(C,T,E,B,F)=>{F(D.productList,"{{item.productId}}",U?U.productList:undefined,[0,"productList"],y)},z,C0=(C,T)=>{C||K||Z(U.moreInfo,"text")?T(Y(X(D.moreInfo).text)):T()},B0=(C,T,E)=>{E("text",{},(N,C)=>{},C0)},A0=(C,T,E)=>{if(z===1){E("view",{},(N,C)=>{if(C)L(N,"product-shelf-bottom");if(C)O(N,"bindtap","goJump")},B0)}},d=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"product-shelf-title")},e);E("view",{},(N,C)=>{if(C)L(N,"product-shelf-filters")},j);E("view",{},(N,C)=>{if(C)L(N,"product-shelf-list")},x);z=D.moreInfo&&X(D.moreInfo).text?1:0;B(z,A0)},c=(C,T,E)=>{if(b===1){E("view",{},(N,C)=>{if(C)L(N,"product-shelf-container")},d)}},a=(C,T,E,B)=>{b=D.productList&&X(D.productList).length>0?1:0;B(b,c)};;return {C:a,B:A}};return Object.assign(function(R){return H[R]},{_:H})})(),}});;__wxRoute = "mt/components/beauty-product-shelf/index";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/beauty-product-shelf/index.js";define("mt/components/beauty-product-shelf/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("./config.js"),e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),a=getApp(),i=require("../../../utils/lx.js"),r="/api/dzviewscene/productshelf/dzproductshelf";Component({properties:{poiid:{type:Number,optionalTypes:[Number,String],observer:"getProductShelf"},sceneCode:{type:String,observer:"lXData"}},data:{mainTitle:{},filters:[],subFilters:[],filterProducts:[],productList:[],activeTab:0,activeSubTab:0,showNum:0,moreInfo:{},lxBid:{},Observer:null,lxRecord:{}},detached:function(){this.data.Observer&&this.data.Observer.disconnect()},methods:{getProductShelf:function(d){if(d){var o=this,s=a.globalData.token||"",l={shopuuid:"",shopid:d,cityid:a.globalData&&a.globalData.cityInfo&&a.globalData.cityInfo.id||10,platform:202,lng:a.globalData&&a.globalData.cityInfo&&a.globalData.cityInfo.lng||"",lat:a.globalData&&a.globalData.cityInfo&&a.globalData.cityInfo.lat||"",sceneCode:o.data.sceneCode};e.request({url:t.host+r,data:l,header:{swimlane:"zhaoqiyang-aywjy",Cookie:"token=".concat(s)},success:function(t){if(200===t.statusCode&&200===t.data.code&&t.data.msg&&t.data.msg.shelfComponent){var e=t.data.msg.shelfComponent;o.setData({mainTitle:e&&e.mainTitle,filters:e&&e.filter&&e.filter.filterBtns,filterProducts:e&&e.filterIdAndProductAreas}),o.setData({subFilters:o.data.filters&&o.data.filters.length>0&&o.data.filters[0].children||[],activeTab:o.data.filters&&o.data.filters.length>0&&o.data.filters[0].filterBtnId||0,activeSubTab:o.data.filters&&o.data.filters.length>0&&o.data.filters[0].children&&o.data.filters[0].children.length>0&&o.data.filters[0].children[0].filterBtnId||0}),o.getProductInfo(),console.log(o.data),o.data.filterProducts&&o.data.filterProducts.length>0&&o.data.filterProducts.forEach((function(t){(t.filterBtnId===o.data.activeTab||t.filterBtnId===o.data.activeSubTab)&&t.productAreas&&t.productAreas[0].itemArea&&t.productAreas[0].itemArea.productItems&&t.productAreas[0].itemArea.productItems.length>0&&i.moduleView(o.data.lxBid.moduleMVBid)})),o.data.filters&&o.data.filters.length>0&&i.moduleView(o.data.lxBid.tabMVBid)}},fail:function(t){e.showToast({title:t,icon:"none"})}})}},getProductInfo:function(){var t=this;this.data.filterProducts&&this.data.filterProducts.length>0&&(this.data.filterProducts.forEach((function(e){var a=t.data.activeSubTab||t.data.activeTab;e.filterBtnId===a&&t.setData({productList:e.productAreas&&e.productAreas.length>0&&e.productAreas[0]&&e.productAreas[0].itemArea&&e.productAreas[0].itemArea.productItems,showNum:e.productAreas&&e.productAreas.length>0&&e.productAreas[0]&&e.productAreas[0].itemArea&&e.productAreas[0].itemArea.defaultShowNum,moreInfo:e.productAreas&&e.productAreas.length>0&&e.productAreas[0]&&e.productAreas[0].more})})),this.data.lxRecord={},this.intersectionObserver(),this.data.moreInfo&&this.data.moreInfo.text&&i.moduleView(this.data.lxBid.moreMVBid))},changeTab:function(t){var e=t.currentTarget.dataset.tab;this.setData({activeTab:e.filterBtnId,subFilters:e.children,activeSubTab:e.children&&e.children.length>0&&e.children[0].filterBtnId}),i.moduleClick(this.data.lxBid.tabMCBid),this.getProductInfo()},changeSubTab:function(t){var e=t.currentTarget.dataset.tab;this.setData({activeSubTab:e.filterBtnId}),this.getProductInfo()},goDetail:function(t){var a=t.currentTarget.dataset.tab;i.moduleClick(this.data.lxBid.goodMCBid),e.navigateTo({url:a.jumpUrl})},goJump:function(){i.moduleClick(this.data.lxBid.moreMCBid),e.navigateTo({url:this.data.moreInfo.jumpUrl})},lXData:function(t){var e={moduleMVBid:"b_gc_xrjjnnne_mv",tabMVBid:"b_gc_oxj4g96s_mv",tabMCBid:"b_gc_oxj4g96s_mc",goodMVBid:"b_gc_1rq8uhsn_mv",goodMCBid:"b_gc_1rq8uhsn_mc",moreMVBid:"b_gc_bksxb4l0_mv",moreMCBid:"b_gc_bksxb4l0_mc"};"beauty_poi_wx_cosmetic_delivery_shelf"===t&&(e={moduleMVBid:"b_gc_g98y6h9m_mv",tabMVBid:"b_gc_8y5mbd3f_mv",tabMCBid:"b_gc_8y5mbd3f_mc",goodMVBid:"b_gc_gk85hx4j_mv",goodMCBid:"b_gc_gk85hx4j_mc",moreMVBid:"b_gc_gow7iywc_mv",moreMCBid:"b_gc_gow7iywc_mc"}),this.setData({lxBid:e})},intersectionObserver:function(){var t=this,e=this.data.observe;e||(e=this.createIntersectionObserver({thresholds:[0,.2,.3,.9,1],observeAll:!0}).relativeToViewport(),this.data.observer=e),e.observe(".shelf-list-item",(function(e){e.intersectionRatio>=0&&!t.data.lxRecord[e.dataset.tab.itemId]&&(i.moduleView(t.data.lxBid.goodMVBid),t.data.lxRecord[e.dataset.tab.itemId]=!0)}))}},ready:function(){}});
},{isPage:false,isComponent:true,currentFile:'mt/components/beauty-product-shelf/index.js'});require("mt/components/beauty-product-shelf/index.js");$gwx16_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_0 || [];
function gz$gwx16_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleCollect'])
Z([a,[3,'collect-icon '],[[2,'?:'],[[7],[3,'bigIcon']],[1,'collect-icon-big'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'isSideBarCollect']],[1,'side-bar-collect-icon'],[[2,'?:'],[[7],[3,'isBottomTabs']],[1,'bottom-collect-icon'],[1,'']]]])
Z([[2,'?:'],[[7],[3,'isCollected']],[[7],[3,'activeCollectIcon']],[[7],[3,'defaultCollectIcon']]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_0=true;
var x=['./mt/components/collection/collection.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_0_1()
var xC=_n('form')
_rz(z,xC,'bindsubmit',0,e,s,gg)
var oD=_mz(z,'image',['class',1,'src',1],[],e,s,gg)
_(xC,oD)
_(r,xC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/components/collection/collection.wxml'] = [$gwx16_XC_0, './mt/components/collection/collection.wxml'];else __wxAppCode__['mt/components/collection/collection.wxml'] = $gwx16_XC_0( './mt/components/collection/collection.wxml' );
	;__wxRoute = "mt/components/collection/collection";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/collection/collection.js";define("mt/components/collection/collection.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),e=require("../../../utils/pt-report.js"),o=e.recordAction,a=e.reduceAction,i=require("../../../utils/raptor-click-keys.js"),n=i.dzPoiCollectClick,l=i.foodPoiCollectClick,s=require("../../../utils/util.js"),c=getApp(),r="https://apimobile.meituan.com/group/v1/user/";Component({properties:{oId:{type:String},type:{type:Number},uniqueType:{type:Number},pageSource:{type:String,value:""},bigIcon:{type:Boolean,value:!1},defaultCollectIcon:{type:String,value:"https://p0.meituan.net/codeman/90dd84637df5fca6ef4afe9c357bd2f02969.png"},activeCollectIcon:{type:String,value:"https://p1.meituan.net/travelcube/5ec8b11be29a83a56f426a52693d26d31958.png"},isSideBarCollect:{type:Boolean,value:!1},isBottomTabs:{type:Boolean,value:!1}},externalClasses:["collection-icon-class"],attached:function(){this.triggerEvent("topBarCollentMV")},ready:function(){console.log("000000000",this.properties.oId),this.getCollectStatus(this.properties.oId)},data:{isCollected:!1},methods:{handleCollect:function(){var e=this,i="dzpoi"===this.properties.pageSource?n:l;o(i,{type:"func"});var p=[],u=[];p.push(this.properties.oId),u.push("".concat(this.properties.oId,"_").concat(this.properties.uniqueType)),this.getToken().then((function(o){if(o)if(e.data.isCollected){var n="".concat(r).concat(c.globalData.userId,"/delCollections");c.getCityInfo().then((function(o){s.request({url:n,data:{token:c.globalData.token,ci:o.id,type:e.properties.type,ids:p,deleteIds:u},method:"POST",type:"form",success:function(o){o&&o.data&&1==o.data.code&&(t.showToast({image:"../../imgs/pop_star.png",title:"取消收藏成功"}),e.setData({isCollected:!1}))}})}))}else{var l="".concat(r).concat(c.globalData.userId,"/addCollections");c.getCityInfo().then((function(o){s.request({url:l,data:{token:c.globalData.token,ci:o.id,type:e.properties.uniqueType,ids:p},type:"form",method:"POST",success:function(o){o&&o.data&&1==o.data.code&&(t.showToast({image:"../../imgs/pop_star_hot.png",title:"收藏成功"}),e.setData({isCollected:!0}))}})}))}else c.login((function(){e.getCollectStatus(e.properties.oId)}));a(i,{type:"func",val:1}),e.triggerEvent("handleCollect",{isCollected:!e.data.isCollected})}))},getCollectStatus:function(t){var e=this,o=[];o.push(t),this.getToken().then((function(a){if(a){var i="".concat(r).concat(c.globalData.userId,"/checkCollections");s.request({url:i,query:{token:c.globalData.token,type:e.properties.uniqueType,ids:o},method:"GET",success:function(o){if(o&&o.data&&1==o.data.code){var a=!1;o.data.data instanceof Array&&(a=o.data.data.filter((function(e){return e==t})).length>0),e.setData({isCollected:a})}}})}else e.setData({isCollected:!1})}))},getToken:function(){var t=c.globalData.token;return new Promise((function(e){t?e(t):c.getAuthInfo().then((function(){e(c.globalData.token)}))}))}}});
},{isPage:false,isComponent:true,currentFile:'mt/components/collection/collection.js'});require("mt/components/collection/collection.js");$gwx16_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_1 || [];
function gz$gwx16_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'city-page'])
Z([[7],[3,'needForeign']])
Z([[2,'||'],[[2,'!'],[[7],[3,'needForeign']]],[[2,'&&'],[[7],[3,'needForeign']],[[2,'!'],[[7],[3,'tabIsForeign']]]]])
Z([3,'city-scroll'])
Z([3,'true'])
Z([3,'400'])
Z([[7],[3,'toView']])
Z([[7],[3,'scrollTop']])
Z(z[4])
Z([[7],[3,'isShowSearch']])
Z([3,'search-icon'])
Z([3,'http://p1.meituan.net/wxapp/13db22c82f8cdcf7b18c8b8ed691c8311643.png'])
Z([[2,'>'],[[6],[[7],[3,'searchList']],[3,'length']],[1,0]])
Z([[2,'=='],[[6],[[7],[3,'searchList']],[3,'length']],[1,0]])
Z([[7],[3,'isShowCurrent']])
Z([[2,'&&'],[[7],[3,'isShowRecent']],[[2,'||'],[[7],[3,'localCity']],[[2,'>'],[[6],[[7],[3,'recentList']],[3,'length']],[1,0]]]])
Z([[7],[3,'localCity']])
Z([3,'pickCity'])
Z([3,'city-item'])
Z([3,'b_group_etxb9a1w_mc'])
Z([[6],[[7],[3,'localCity']],[3,'id']])
Z([[2,'||'],[[6],[[7],[3,'localCity']],[3,'lat']],[1,'']])
Z([[2,'||'],[[6],[[7],[3,'localCity']],[3,'lng']],[1,'']])
Z([[6],[[7],[3,'localCity']],[3,'name']])
Z([[2,'!'],[[7],[3,'noLocalIcon']]])
Z([3,'local-icon'])
Z([3,'https://p1.meituan.net/travelcube/abfb8c96b6b65f1b15dc9e5975ea52c51115.png'])
Z([[7],[3,'isShowHot']])
Z([3,'city'])
Z([[7],[3,'hotCityList']])
Z([3,'id'])
Z(z[17])
Z(z[18])
Z([3,'b_group_1yqvsvhl_mc'])
Z([[6],[[7],[3,'city']],[3,'id']])
Z([[2,'||'],[[6],[[7],[3,'city']],[3,'lat']],[1,'']])
Z([[2,'||'],[[6],[[7],[3,'city']],[3,'lng']],[1,'']])
Z([[6],[[7],[3,'city']],[3,'name']])
Z([[6],[[7],[3,'city']],[3,'label']])
Z([[2,'&&'],[[7],[3,'needForeign']],[[7],[3,'tabIsForeign']]])
Z([3,'foreign-container'])
Z([[7],[3,'showForeignSearch']])
Z(z[10])
Z(z[11])
Z([[2,'>'],[[6],[[7],[3,'foreignSuggestList']],[3,'length']],[1,0]])
Z([3,'suggestItem'])
Z([[7],[3,'foreignSuggestList']])
Z([3,'keyword'])
Z([[6],[[7],[3,'foreignSuggestList']],[3,'length']])
Z([3,'onTapForeignSuggestItem'])
Z([3,'item'])
Z([[7],[3,'suggestItem']])
Z([3,'ht-icon'])
Z([3,'aspectFit'])
Z([[6],[[7],[3,'suggestItem']],[3,'iconUrl']])
Z([3,'content'])
Z([3,'keywordIndex'])
Z([3,'keywordItem'])
Z([[6],[[7],[3,'suggestItem']],[3,'keywordList']])
Z(z[57])
Z([[6],[[7],[3,'keywordItem']],[3,'value']])
Z([[2,'&&'],[[6],[[7],[3,'suggestItem']],[3,'score']],[[6],[[7],[3,'suggestItem']],[3,'position']]])
Z([[6],[[7],[3,'suggestItem']],[3,'associateList']])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'foreignSuggestList']],[3,'length']],[1,0]],[[2,'>'],[[6],[[7],[3,'inputForeignValue']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'foreignSuggestList']],[3,'length']],[1,0]],[[2,'!'],[[7],[3,'inputForeignValue']]]])
Z([3,'foreign-scroll-box'])
Z([3,'city-foreign-tab-scroll'])
Z(z[7])
Z(z[4])
Z([3,'tab'])
Z([[7],[3,'foreignTabList']])
Z(z[30])
Z([3,'foreignTapHandle'])
Z([a,[3,'foreign-tab '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'tab']],[3,'id']],[[7],[3,'nowTabId']]],[1,'foreign-tab-active'],[1,'']]])
Z([[6],[[7],[3,'tab']],[3,'id']])
Z([[6],[[7],[3,'tab']],[3,'tag']])
Z([3,'city-foreign-container-scroll'])
Z(z[7])
Z(z[4])
Z(z[69])
Z(z[70])
Z(z[30])
Z([[2,'==='],[[6],[[7],[3,'tab']],[3,'id']],[[7],[3,'nowTabId']]])
Z(z[72])
Z([3,'foreign-tab-container-one'])
Z(z[74])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'tab']],[3,'id']],[1,190462]],[[2,'==='],[[6],[[7],[3,'tab']],[3,'groupName']],[1,'推荐']]],[[7],[3,'isShowCurrent']]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'tab']],[3,'id']],[1,190462]],[[2,'==='],[[6],[[7],[3,'tab']],[3,'groupName']],[1,'推荐']]])
Z([3,'hotcity'])
Z([[6],[[6],[[6],[[7],[3,'tab']],[3,'recommendList']],[1,0]],[3,'cityList']])
Z(z[30])
Z([3,'pickForeignCity'])
Z([3,'foreign-hot-pic'])
Z([[6],[[7],[3,'hotcity']],[3,'dstOffset']])
Z([[6],[[7],[3,'hotcity']],[3,'id']])
Z([[6],[[7],[3,'hotcity']],[3,'name']])
Z([[6],[[7],[3,'hotcity']],[3,'rawOffset']])
Z([[6],[[7],[3,'hotcity']],[3,'stdOffset']])
Z([3,'foreign-hot-pic-image'])
Z([[6],[[7],[3,'hotcity']],[3,'pic']])
Z([3,'country'])
Z([[6],[[7],[3,'tab']],[3,'countryList']])
Z([3,'countryId'])
Z([3,'foreign-country'])
Z(z[28])
Z([[6],[[7],[3,'country']],[3,'cityList']])
Z(z[30])
Z([[2,'!'],[[6],[[7],[3,'country']],[3,'needMore']]])
Z(z[28])
Z([[6],[[7],[3,'country']],[3,'sliceCityList']])
Z(z[30])
Z([[6],[[7],[3,'country']],[3,'needMore']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_1=true;
var x=['./mt/components/component-city-pick/city.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_1_1()
var cF=_n('view')
_rz(z,cF,'class',0,e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,1,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(cF,oH)
if(_oz(z,2,e,s,gg)){oH.wxVkey=1
var oJ=_mz(z,'scroll-view',['class',3,'enableBackToTop',1,'lowerThreshold',2,'scrollIntoView',3,'scrollTop',4,'scrollY',5],[],e,s,gg)
var lK=_v()
_(oJ,lK)
if(_oz(z,9,e,s,gg)){lK.wxVkey=1
var eN=_mz(z,'image',['class',10,'src',1],[],e,s,gg)
_(lK,eN)
}
var aL=_v()
_(oJ,aL)
if(_oz(z,12,e,s,gg)){aL.wxVkey=1
}
var tM=_v()
_(oJ,tM)
if(_oz(z,13,e,s,gg)){tM.wxVkey=1
var bO=_n('view')
var oP=_v()
_(bO,oP)
if(_oz(z,14,e,s,gg)){oP.wxVkey=1
}
var xQ=_v()
_(bO,xQ)
if(_oz(z,15,e,s,gg)){xQ.wxVkey=1
var fS=_v()
_(xQ,fS)
if(_oz(z,16,e,s,gg)){fS.wxVkey=1
var cT=_mz(z,'view',['catchtap',17,'class',1,'data-bid',2,'data-id',3,'data-lat',4,'data-lng',5,'data-name',6],[],e,s,gg)
var hU=_v()
_(cT,hU)
if(_oz(z,24,e,s,gg)){hU.wxVkey=1
var oV=_mz(z,'image',['class',25,'src',1],[],e,s,gg)
_(hU,oV)
}
hU.wxXCkey=1
hU.wxXCkey=3
_(fS,cT)
}
fS.wxXCkey=1
fS.wxXCkey=3
}
var oR=_v()
_(bO,oR)
if(_oz(z,27,e,s,gg)){oR.wxVkey=1
var cW=_v()
_(oR,cW)
var oX=function(aZ,lY,t1,gg){
var b3=_mz(z,'view',['catchtap',31,'class',1,'data-bid',2,'data-id',3,'data-lat',4,'data-lng',5,'data-name',6],[],aZ,lY,gg)
var o4=_v()
_(b3,o4)
if(_oz(z,38,aZ,lY,gg)){o4.wxVkey=1
}
o4.wxXCkey=1
_(t1,b3)
return t1
}
cW.wxXCkey=2
_2z(z,29,oX,e,s,gg,cW,'city','index','id')
}
oP.wxXCkey=1
xQ.wxXCkey=1
xQ.wxXCkey=3
oR.wxXCkey=1
_(tM,bO)
}
lK.wxXCkey=1
lK.wxXCkey=3
aL.wxXCkey=1
tM.wxXCkey=1
tM.wxXCkey=3
_(oH,oJ)
}
var cI=_v()
_(cF,cI)
if(_oz(z,39,e,s,gg)){cI.wxVkey=1
var x5=_n('view')
_rz(z,x5,'class',40,e,s,gg)
var o6=_v()
_(x5,o6)
if(_oz(z,41,e,s,gg)){o6.wxVkey=1
var o0=_mz(z,'image',['class',42,'src',1],[],e,s,gg)
_(o6,o0)
}
var f7=_v()
_(x5,f7)
if(_oz(z,44,e,s,gg)){f7.wxVkey=1
var cAB=_v()
_(f7,cAB)
var oBB=function(aDB,lCB,tEB,gg){
var bGB=_v()
_(tEB,bGB)
if(_oz(z,48,aDB,lCB,gg)){bGB.wxVkey=1
var xIB=_mz(z,'view',['bind:tap',49,'class',1,'data-value',2],[],aDB,lCB,gg)
var oJB=_mz(z,'image',['class',52,'mode',1,'src',2],[],aDB,lCB,gg)
_(xIB,oJB)
var fKB=_n('view')
_rz(z,fKB,'class',55,aDB,lCB,gg)
var hMB=_v()
_(fKB,hMB)
var oNB=function(oPB,cOB,lQB,gg){
var tSB=_v()
_(lQB,tSB)
if(_oz(z,60,oPB,cOB,gg)){tSB.wxVkey=1
}
tSB.wxXCkey=1
return lQB
}
hMB.wxXCkey=2
_2z(z,58,oNB,aDB,lCB,gg,hMB,'keywordItem','keywordIndex','keywordItem')
var cLB=_v()
_(fKB,cLB)
if(_oz(z,61,aDB,lCB,gg)){cLB.wxVkey=1
}
cLB.wxXCkey=1
_(xIB,fKB)
_(bGB,xIB)
var oHB=_v()
_(bGB,oHB)
if(_oz(z,62,aDB,lCB,gg)){oHB.wxVkey=1
}
oHB.wxXCkey=1
}
bGB.wxXCkey=1
bGB.wxXCkey=3
return tEB
}
cAB.wxXCkey=4
_2z(z,46,oBB,e,s,gg,cAB,'suggestItem','index','keyword')
}
var c8=_v()
_(x5,c8)
if(_oz(z,63,e,s,gg)){c8.wxVkey=1
}
var h9=_v()
_(x5,h9)
if(_oz(z,64,e,s,gg)){h9.wxVkey=1
var eTB=_n('view')
_rz(z,eTB,'class',65,e,s,gg)
var bUB=_mz(z,'scroll-view',['class',66,'scrollTop',1,'scrollY',2],[],e,s,gg)
var oVB=_v()
_(bUB,oVB)
var xWB=function(fYB,oXB,cZB,gg){
var o2B=_mz(z,'view',['bindtap',72,'class',1,'data-id',2],[],fYB,oXB,gg)
var c3B=_v()
_(o2B,c3B)
if(_oz(z,75,fYB,oXB,gg)){c3B.wxVkey=1
}
c3B.wxXCkey=1
_(cZB,o2B)
return cZB
}
oVB.wxXCkey=2
_2z(z,70,xWB,e,s,gg,oVB,'tab','index','id')
_(eTB,bUB)
var o4B=_mz(z,'scroll-view',['class',76,'scrollTop',1,'scrollY',2],[],e,s,gg)
var l5B=_v()
_(o4B,l5B)
var a6B=function(e8B,t7B,b9B,gg){
var xAC=_v()
_(b9B,xAC)
if(_oz(z,82,e8B,t7B,gg)){xAC.wxVkey=1
var oBC=_mz(z,'view',['bindtap',83,'class',1,'data-id',2],[],e8B,t7B,gg)
var fCC=_v()
_(oBC,fCC)
if(_oz(z,86,e8B,t7B,gg)){fCC.wxVkey=1
}
var cDC=_v()
_(oBC,cDC)
if(_oz(z,87,e8B,t7B,gg)){cDC.wxVkey=1
}
var hEC=_v()
_(oBC,hEC)
var oFC=function(oHC,cGC,lIC,gg){
var tKC=_mz(z,'view',['catchtap',91,'class',1,'data-dstoffset',2,'data-id',3,'data-name',4,'data-rawoffset',5,'data-stdoffset',6],[],oHC,cGC,gg)
var eLC=_mz(z,'image',['class',98,'src',1],[],oHC,cGC,gg)
_(tKC,eLC)
_(lIC,tKC)
return lIC
}
hEC.wxXCkey=4
_2z(z,89,oFC,e8B,t7B,gg,hEC,'hotcity','index','id')
var bMC=_v()
_(oBC,bMC)
var oNC=function(oPC,xOC,fQC,gg){
var hSC=_n('view')
_rz(z,hSC,'class',103,oPC,xOC,gg)
var oTC=_v()
_(hSC,oTC)
var cUC=function(lWC,oVC,aXC,gg){
var eZC=_v()
_(aXC,eZC)
if(_oz(z,107,lWC,oVC,gg)){eZC.wxVkey=1
}
eZC.wxXCkey=1
return aXC
}
oTC.wxXCkey=2
_2z(z,105,cUC,oPC,xOC,gg,oTC,'city','index','id')
var b1C=_v()
_(hSC,b1C)
var o2C=function(o4C,x3C,f5C,gg){
var h7C=_v()
_(f5C,h7C)
if(_oz(z,111,o4C,x3C,gg)){h7C.wxVkey=1
}
h7C.wxXCkey=1
return f5C
}
b1C.wxXCkey=2
_2z(z,109,o2C,oPC,xOC,gg,b1C,'city','index','id')
_(fQC,hSC)
return fQC
}
bMC.wxXCkey=2
_2z(z,101,oNC,e8B,t7B,gg,bMC,'country','index','countryId')
fCC.wxXCkey=1
cDC.wxXCkey=1
_(xAC,oBC)
}
xAC.wxXCkey=1
xAC.wxXCkey=3
return b9B
}
l5B.wxXCkey=4
_2z(z,80,a6B,e,s,gg,l5B,'tab','index','id')
_(eTB,o4B)
_(h9,eTB)
}
o6.wxXCkey=1
o6.wxXCkey=3
f7.wxXCkey=1
f7.wxXCkey=3
c8.wxXCkey=1
h9.wxXCkey=1
h9.wxXCkey=3
_(cI,x5)
}
hG.wxXCkey=1
oH.wxXCkey=1
oH.wxXCkey=3
cI.wxXCkey=1
cI.wxXCkey=3
_(r,cF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/components/component-city-pick/city.wxml'] = [$gwx16_XC_1, './mt/components/component-city-pick/city.wxml'];else __wxAppCode__['mt/components/component-city-pick/city.wxml'] = $gwx16_XC_1( './mt/components/component-city-pick/city.wxml' );
	;__wxRoute = "mt/components/component-city-pick/city";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/component-city-pick/city.js";define("mt/components/component-city-pick/city.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../@babel/runtime/helpers/objectSpread2"),e=require("./city.api.js"),i=require("./filter.js"),n=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0});Component({properties:{initCb:null,startGetData:null,startInitView:null,config:{type:Object,observer:function(t,e){var i=this;null===e?(n.showLoading(),this.getDataDefault(t).then((function(t){i.initView(t),n.hideLoading()}))):this.getDataDefault(t).then((function(t){i.initView(t)}))}}},data:{isShowSearch:!1,isShowCurrent:!1,currentLabel:"当前",currentCity:null,isShowRecent:!1,recentStorage:"",recentList:[],isShowHot:!1,hotCityList:[],totalCityList:[],localCity:null,noLocalIcon:!1,toView:"",placeholder:"城市/拼音",searchBarData:{placeholder:"",focus:!0,inputValue:""},showCancel:!0,delInputHidden:!1,searchList:[],nowTabId:null,tabIsForeign:!1,needForeign:!1,foreignRecentStorage:"",foreignTabList:[],foreignRecentList:[],foreignSuggestList:[],inputForeignValue:"",delForeignInputHidden:!0,showForeignSearch:!1},attached:function(){},methods:{initView:function(t){var e=this;this.properties.startInitView&&this.properties.startInitView();var n=t.isShowSearch,r=void 0!==n&&n,a=t.isShowCurrent,o=void 0!==a&&a,s=t.currentCity,c=void 0===s?{}:s,d=t.isShowRecent,g=void 0!==d&&d,u=t.recentStorage,h=void 0===u?"mt-recent-City":u,f=t.isShowHot,l=void 0!==f&&f,y=t.hotCityList,v=void 0===y?[]:y,p=t.totalCityList,w=void 0===p?[]:p,S=t.localCity,m=void 0===S?{}:S,C=t.currentLabel,L=void 0===C?"当前":C,b=t.noLocalIcon,I=void 0!==b&&b,k=t.needForeign,F=void 0!==k&&k,T=t.tabIsForeign,D=void 0!==T&&T,_=t.foreignRecentStorage,R=void 0===_?"mt-foreign-recent-city":_,H=t.foreignTabList,P=void 0===H?[]:H,E=t.showForeignSearch,V=void 0!==E&&E,O=g&&h?this.getRecentList(t,h):[],q=g&&R?this.getRecentList(t,R):[],x=O.length>0?[{name:"最近",id:"recent"}]:[];v.length>0&&x.push({name:"热门",id:"hot"});var j=(0,i.cityToGroup)(w,x);console.log(P),this.setData({isShowSearch:r,isShowCurrent:o,currentCity:c,isShowRecent:g,recentStorage:h,recentList:O,localCity:m,isShowHot:l,hotCityList:v,totalCityList:j.cityGroup,cityKeys:j.cityKeys,currentLabel:L,noLocalIcon:I,nowTabId:P[0].id,needForeign:F,tabIsForeign:D,foreignRecentStorage:R,foreignTabList:P,foreignRecentList:q,showForeignSearch:V},(function(){e.properties.initCb&&e.properties.initCb(),e.triggerEvent("cityShow",{isShowSearch:r,currentCity:c,isShowRecent:g&&(m||O.length>0),isShowHot:l})}))},getDataDefault:function(t){this.properties.startGetData&&this.properties.startGetData();t.isShowSearch,t.isShowCurrent,t.currentCity,t.isShowRecent,t.recentStorage;var n=t.isShowHot,r=void 0!==n&&n,a=t.hotCityList,o=void 0===a?[]:a,s=t.totalCityList,c=void 0===s?[]:s,d=(t.localCity,t.needForeign,t.foreignRecentStorage,t.foreignTabList),g=void 0===d?[]:d;return new Promise((function(n,a){0===c.length||r&&0===o.length||0===g.length?(0,e.getTotalCity)().then((function(e){0==c.length&&(t.totalCityList=e.domestic.cityList),0==g.length&&(t.foreignTabList=(0,i.getTabList)(e.foreign)),r&&0==o.length&&(t.hotCityList=(0,i.getDefHotCity)(e.domestic.cityList)),n(t)})).catch((function(t){a(t)})):n(t)}))},pickCity:function(e){var i=e.currentTarget.dataset,n=i.id,r=i.name,a=i.bid;if(n&&r)return this.savePick(e.currentTarget.dataset),void this.triggerEvent("cityPick",t(t({},e.currentTarget.dataset),{},{isForeign:!1,bid:a,valLab:{item_id:n,item_name:r,front_city_id:this.data.currentCity.id,front_city_name:this.data.currentCity.name}}));console.log("城市id或name不存在")},pickForeignCity:function(t){var e=t.currentTarget.dataset,i=e.id,n=e.name,r=e.rawoffset,a=e.stdoffset,o=e.dstoffset,s=e.countryid,c=e.countryname,d=e.keyword,g=e.category;if("getMore"!==i||"更多"!==n)g&&this.triggerEvent("poiPick",{id:i,name:n,rawoffset:r,stdoffset:a,dstoffset:o,keyword:d,category:g,isForeign:!0}),i&&n&&(this.savePick({id:i,name:n,rawoffset:r,stdoffset:a,dstoffset:o,keyword:d,category:g}),this.triggerEvent("cityPick",{id:i,name:n,rawoffset:r,stdoffset:a,dstoffset:o,keyword:d,isForeign:!0}));else{var u=this.data.foreignTabList.map((function(t){return t.countryList.forEach((function(t){t.countryId===s&&t.name===c&&t.hasOwnProperty("needMore")&&(t.needMore=!1)})),t}));this.setData({foreignTabList:u})}},getRecentList:function(t,e){var i,r=t.localCity,a=t.currentCity;try{i=JSON.parse(n.getStorageSync(e))}catch(t){i=[]}return r&&(i=i.filter((function(t){return t.id!=r.id}))),i=i[0]&&i[0].id==a.id?i.slice(1,r?3:4):i.slice(0,r?2:3)},savePick:function(t){var e=this.data.tabIsForeign?this.data.foreignRecentStorage:this.data.recentStorage;if(this.data.isShowRecent&&e){var r;try{r=JSON.parse(n.getStorageSync(e))}catch(t){r=[]}r&&r.forEach((function(e,i){t.keyword||e.keyword?e.keyword===t.keyword&&r.splice(i,1):e.id===t.id&&r.splice(i,1)})),this.data.tabIsForeign&&i.gatCityIdList.includes(t.id)||r.unshift(t);try{n.setStorageSync(e,JSON.stringify(r.slice(0,4)))}catch(t){console.log("".concat(e," setStorage fail"))}}},pickCurrent:function(){var e=this.data.currentCity;e&&(this.savePick(e),this.triggerEvent("cityPick",t(t({},e),{},{bid:"b_group_0r6vnilj_mc",valLab:{item_id:e.id,item_name:e.name,front_city_id:e.id,front_city_name:e.name}})))},scrollToMe:function(t){var e=t.currentTarget.dataset.id;this.setData({toView:e})},cityUniq:function(t){var e=[],i=[];return t.forEach((function(t){-1===e.indexOf(t.cityId)&&(e.push(t.cityId),i.push(t))})),i},onKeyInput:function(t){var i=this,n=t.detail.value.trim();n&&n.length>0?(this.setData({showCancel:!0,delInputHidden:!1}),(0,e.getSearchRes)(encodeURIComponent(n)).then((function(t){i.setData({searchList:i.cityUniq(t.data.data)},(function(){t.data.data.length&&i.triggerEvent("searchResShow",{cityList:t.data.data,currentCity:i.data.currentCity})}))}))):this.setData({showCancel:!0,delInputHidden:!0,searchList:[]})},onSearhBarFocus:function(t){var e=t.detail.value.trim();this.setData({delInputHidden:!e}),this.triggerEvent("searchClick",{})},onDelInputTap:function(){this.setData({delInputHidden:!0,searchList:[],"searchBarData.inputValue":""})},searchItemClick:function(e){var i=e.currentTarget.dataset,n=i||{},r=n.id,a=n.name;i&&r&&a?(i.isForeign=!1,this.triggerEvent("cityPick",t(t({},i),{},{bid:"b_group_levm4mp1_mc",valLab:{item_id:r,item_name:a,front_city_id:this.data.currentCity.id,front_city_name:this.data.currentCity.name}})),this.savePick(i)):this.validCityToast()},validCityToast:function(){n.showToast({title:"抱歉，目前不支持该城市",icon:"none",duration:1500})},foreignTapHandle:function(t){this.setData({nowTabId:t.currentTarget.dataset.id})},foreighButtonHandle:function(t){this.setData({tabIsForeign:t.currentTarget.dataset.status})},onDelForeignInputTap:function(){this.setData({inputForeignValue:"",foreignSuggestList:[]})},onForeignKeyInput:function(t){var n=this,r=t.detail.value.trim();this.setData({inputForeignValue:r,delForeignInputHidden:!r}),(0,e.getForeignSearchApi)({keyword:r}).then((function(t){var e=(0,i.handleSuggestList)(t.data,r);n.setData({foreignSuggestList:e})})).catch((function(t){return console.log(t)}))},onForeignSearhBarFocus:function(t){var e=t.detail.value.trim();this.setData({delForeignInputHidden:!e})},onTapForeignSuggestItem:function(t){var e=t.currentTarget.dataset,i=e.value,n=e.subitem,r=void 0===n?{}:n,a={id:i.cityId,name:i.cityName,rawoffset:i.rawOffset,stdoffset:i.stdoffset,dstoffset:i.dstOffset,isForeign:i.isForeign,category:i.extraInfo,keyword:r.name||i.keyword};"城市"!==i.extraInfo||r.name||(a.keyword=""),"酒店"===i.extraInfo&&(a.keyword=a.keyword&&a.keyword.split("，")[0],this.triggerEvent("poiPick",a)),this.savePick(a),this.triggerEvent("cityPick",a)}}});
},{isPage:false,isComponent:true,currentFile:'mt/components/component-city-pick/city.js'});require("mt/components/component-city-pick/city.js");$gwx16_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_2 || [];
function gz$gwx16_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[7],[3,'commentsTotal']],[1,0]])
Z([3,'feedback-panel'])
Z([3,'fd-head'])
Z([3,'handleClick'])
Z([3,'fb-title callapp-btn'])
Z([a,[3,'/mt/pages/comment/comment?id\x3d'],[[7],[3,'poiid']],[3,'\x26total\x3d'],[[7],[3,'commentsTotal']],[3,'\x26showType\x3d'],[[7],[3,'showType']]])
Z([3,'none'])
Z([3,'gengduo'])
Z([3,'https://p0.meituan.net/wxapp/fabc6aa1cc1c4bc789ef09d32cf40ba3636.png'])
Z(z[3])
Z([3,'fd-head-score'])
Z([3,''])
Z([[2,'=='],[[7],[3,'currentType']],[1,1]])
Z([[8],'scoreArr',[[7],[3,'scoreArr']]])
Z([3,'score-tpl'])
Z(z[12])
Z([[7],[3,'tags']])
Z([[7],[3,'index']])
Z([[2,'<'],[[7],[3,'index']],[1,7]])
Z([3,'commentIndex'])
Z([[7],[3,'comments']])
Z([[7],[3,'commentIndex']])
Z(z[3])
Z([3,'feedback-item'])
Z(z[11])
Z([3,'fb-user-img'])
Z([[6],[[7],[3,'item']],[3,'avatarUrl']])
Z([3,'fb-user-avatar'])
Z([3,'96'])
Z([1,true])
Z(z[26])
Z(z[28])
Z(z[27])
Z(z[28])
Z(z[29])
Z([3,'https://p0.meituan.net/travelcube/92179d61ccef0509fe9df8d71b8db183251897.png@120w_120h_1e_1c'])
Z(z[28])
Z([3,'fb-user-feedback'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'platform']],[1,2]])
Z([3,'vip-icon'])
Z([3,'heightFix'])
Z([[6],[[7],[3,'item']],[3,'userGradeIconUrl']])
Z([3,'fb-score'])
Z([[6],[[7],[3,'item']],[3,'starArr']])
Z(z[17])
Z([[2,'==='],[[7],[3,'item']],[1,1]])
Z([3,'score-star-icon'])
Z([3,'https://p1.meituan.net/wxapp/d2424cf1c17dfe0194206f5670247b681138.png'])
Z([[2,'==='],[[7],[3,'item']],[1,2]])
Z(z[46])
Z([3,'https://p0.meituan.net/wxapp/f719afccda6d34ae9b716b1020a0c3341138.png'])
Z([[2,'==='],[[7],[3,'item']],[1,0]])
Z(z[46])
Z([3,'https://p0.meituan.net/wxapp/0c285c4ec3d18919ee1141e4f123fd7c1026.png'])
Z([[6],[[7],[3,'item']],[3,'isQuality']])
Z([3,'icon-quality'])
Z([3,'https://p1.meituan.net/travelcube/df3a3b9ef66efa5e5c959ce2db41b22f7736.png'])
Z([3,'fb-user-share-img'])
Z([3,'img'])
Z([[6],[[7],[3,'item']],[3,'pics']])
Z(z[17])
Z([[2,'<'],[[7],[3,'index']],[1,4]])
Z([3,'showFeedbackImg'])
Z([3,'fb-share-img'])
Z(z[21])
Z([[6],[[7],[3,'img']],[3,'url']])
Z([3,'135'])
Z(z[29])
Z(z[65])
Z(z[66])
Z([[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'pics']],[3,'length']],[1,4]])
Z([[2,'==='],[[6],[[7],[3,'comments']],[3,'length']],[1,0]])
Z(z[3])
Z(z[4])
Z([a,z[5][1],z[5][2],z[5][3],z[5][4],z[5][5],z[5][6]])
Z(z[6])
Z(z[7])
Z(z[8])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_2=true;
var x=['./mt/components/feedback/index.wxml','../../tpls/icon/icon.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_2_1()
var c9C=e_[x[0]].i
_ai(c9C,x[1],e_,x[0],1,1)
var o0C=_v()
_(r,o0C)
if(_oz(z,0,e,s,gg)){o0C.wxVkey=1
var lAD=_n('view')
_rz(z,lAD,'class',1,e,s,gg)
var aBD=_n('view')
_rz(z,aBD,'class',2,e,s,gg)
var eDD=_mz(z,'button',['bindtap',3,'class',1,'data-url',2,'hoverClass',3],[],e,s,gg)
var bED=_mz(z,'image',['class',7,'src',1],[],e,s,gg)
_(eDD,bED)
_(aBD,eDD)
var oFD=_mz(z,'view',['bindtap',9,'class',1,'data-url',2],[],e,s,gg)
var xGD=_v()
_(oFD,xGD)
if(_oz(z,12,e,s,gg)){xGD.wxVkey=1
var oHD=_v()
_(xGD,oHD)
var fID=_oz(z,14,e,s,gg)
var cJD=_gd(x[0],fID,e_,d_)
if(cJD){
var hKD=_1z(z,13,e,s,gg) || {}
var cur_globalf=gg.f
oHD.wxXCkey=3
cJD(hKD,hKD,oHD,gg)
gg.f=cur_globalf
}
else _w(fID,x[0],1,1096)
}
xGD.wxXCkey=1
_(aBD,oFD)
var tCD=_v()
_(aBD,tCD)
if(_oz(z,15,e,s,gg)){tCD.wxVkey=1
var oLD=_v()
_(tCD,oLD)
var cMD=function(lOD,oND,aPD,gg){
var eRD=_v()
_(aPD,eRD)
if(_oz(z,18,lOD,oND,gg)){eRD.wxVkey=1
}
eRD.wxXCkey=1
return aPD
}
oLD.wxXCkey=2
_2z(z,16,cMD,e,s,gg,oLD,'item','index','{{index}}')
}
tCD.wxXCkey=1
_(lAD,aBD)
var bSD=_n('view')
var xUD=_v()
_(bSD,xUD)
var oVD=function(cXD,fWD,hYD,gg){
var c1D=_mz(z,'view',['bindtap',22,'class',1,'data-url',2],[],cXD,fWD,gg)
var o2D=_n('view')
_rz(z,o2D,'class',25,cXD,fWD,gg)
var l3D=_v()
_(o2D,l3D)
if(_oz(z,26,cXD,fWD,gg)){l3D.wxVkey=1
var a4D=_mz(z,'component-img',['class',27,'height',1,'isConCurrent',2,'src',3,'width',4],[],cXD,fWD,gg)
_(l3D,a4D)
}
else{l3D.wxVkey=2
var t5D=_mz(z,'component-img',['class',32,'height',1,'isConCurrent',2,'src',3,'width',4],[],cXD,fWD,gg)
_(l3D,t5D)
}
l3D.wxXCkey=1
l3D.wxXCkey=3
l3D.wxXCkey=3
_(c1D,o2D)
var e6D=_n('view')
_rz(z,e6D,'class',37,cXD,fWD,gg)
var b7D=_v()
_(e6D,b7D)
if(_oz(z,38,cXD,fWD,gg)){b7D.wxVkey=1
var o8D=_mz(z,'image',['class',39,'mode',1,'src',2],[],cXD,fWD,gg)
_(b7D,o8D)
}
var x9D=_n('view')
_rz(z,x9D,'class',42,cXD,fWD,gg)
var fAE=_v()
_(x9D,fAE)
var cBE=function(oDE,hCE,cEE,gg){
var lGE=_v()
_(cEE,lGE)
if(_oz(z,45,oDE,hCE,gg)){lGE.wxVkey=1
var eJE=_mz(z,'image',['class',46,'src',1],[],oDE,hCE,gg)
_(lGE,eJE)
}
var aHE=_v()
_(cEE,aHE)
if(_oz(z,48,oDE,hCE,gg)){aHE.wxVkey=1
var bKE=_mz(z,'image',['class',49,'src',1],[],oDE,hCE,gg)
_(aHE,bKE)
}
var tIE=_v()
_(cEE,tIE)
if(_oz(z,51,oDE,hCE,gg)){tIE.wxVkey=1
var oLE=_mz(z,'image',['class',52,'src',1],[],oDE,hCE,gg)
_(tIE,oLE)
}
lGE.wxXCkey=1
lGE.wxXCkey=3
aHE.wxXCkey=1
aHE.wxXCkey=3
tIE.wxXCkey=1
tIE.wxXCkey=3
return cEE
}
fAE.wxXCkey=4
_2z(z,43,cBE,cXD,fWD,gg,fAE,'item','index','{{index}}')
var o0D=_v()
_(x9D,o0D)
if(_oz(z,54,cXD,fWD,gg)){o0D.wxVkey=1
var xME=_mz(z,'image',['class',55,'src',1],[],cXD,fWD,gg)
_(o0D,xME)
}
o0D.wxXCkey=1
o0D.wxXCkey=3
_(e6D,x9D)
var oNE=_n('view')
_rz(z,oNE,'class',57,cXD,fWD,gg)
var cPE=_v()
_(oNE,cPE)
var hQE=function(cSE,oRE,oTE,gg){
var aVE=_v()
_(oTE,aVE)
if(_oz(z,61,cSE,oRE,gg)){aVE.wxVkey=1
var tWE=_mz(z,'component-img',['bindtap',62,'class',1,'data-index',2,'data-url',3,'height',4,'isConCurrent',5,'src',6,'width',7],[],cSE,oRE,gg)
_(aVE,tWE)
}
aVE.wxXCkey=1
aVE.wxXCkey=3
return oTE
}
cPE.wxXCkey=4
_2z(z,59,hQE,cXD,fWD,gg,cPE,'img','index','{{index}}')
var fOE=_v()
_(oNE,fOE)
if(_oz(z,70,cXD,fWD,gg)){fOE.wxVkey=1
}
fOE.wxXCkey=1
_(e6D,oNE)
b7D.wxXCkey=1
b7D.wxXCkey=3
_(c1D,e6D)
_(hYD,c1D)
return hYD
}
xUD.wxXCkey=4
_2z(z,20,oVD,e,s,gg,xUD,'item','commentIndex','{{commentIndex}}')
var oTD=_v()
_(bSD,oTD)
if(_oz(z,71,e,s,gg)){oTD.wxVkey=1
}
oTD.wxXCkey=1
_(lAD,bSD)
var eXE=_mz(z,'button',['bindtap',72,'class',1,'data-url',2,'hoverClass',3],[],e,s,gg)
var bYE=_mz(z,'image',['class',76,'src',1],[],e,s,gg)
_(eXE,bYE)
_(lAD,eXE)
_(o0C,lAD)
}
o0C.wxXCkey=1
o0C.wxXCkey=3
c9C.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/components/feedback/index.wxml'] = [$gwx16_XC_2, './mt/components/feedback/index.wxml'];else __wxAppCode__['mt/components/feedback/index.wxml'] = $gwx16_XC_2( './mt/components/feedback/index.wxml' );
	;__wxRoute = "mt/components/feedback/index";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/feedback/index.js";define("mt/components/feedback/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=(0,require("../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../utils/util.js")),e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),a=getApp();Component({properties:{poiid:{type:String,value:""},poiIdEncrypt:{type:String,value:""}},data:{commentsTotal:0},attached:function(){},ready:function(){var t=this;this.getComment(1).then((function(){setTimeout((function(){t.setFeedbackDot()}),1500)})),this.getCommentScore(this.data.poiid),this.getTags(this.data.poiid)},methods:{setFeedbackDot:function(){var t=this;this.reciveBagObserver=this.createIntersectionObserver().relativeToViewport(),this.reciveBagObserver.observe(".feedback-panel",(function(e){e.intersectionRatio>0&&(console.log(e),a.lx.moduleView("b_group_b_s86wsy0j_mv",{poi_id:t.data.poiid||t.data.poiIdEncrypt,share_scene:1036===a.globalData.scene?"T":"F"}),t.reciveBagObserver.disconnect())}))},handleClick:function(t){var i=t.currentTarget.dataset.url;a.lx.moduleClick("b_s86wsy0j",{poi_id:this.data.poiid||this.data.poiIdEncrypt,share_scene:1036===a.globalData.scene?"T":"F"}),i&&e.navigateTo({url:"".concat(i)})},checkType:function(t){var e=parseInt(t.currentTarget.dataset.type);this.getComment(e)},showFeedbackImg:function(t){var a=t.currentTarget.dataset.index,i=t.currentTarget.dataset.url;e.previewImage({_mt:{sceneToken:"pt-6cc65e4bf0173693"},current:i,urls:this.data.comments[a].picUrls})},commentFlod:function(t){var e=+t.currentTarget.dataset.index,a=this.data.comments;console.log(a[e]),a[e].flod=!a[e].flod,this.setData({comments:a})},getCommentScore:function(e){var a=this;t.default.request({url:"https://web.meituan.com/web/poi/".concat(e,"/overallcomment?isFusion=true"),mtsi:!0,success:function(e){var i=e.data;a.setData({score:i.avgScore,scoreRank:i.scoreRank,positiveRating:i.positiveRating,scoreArr:t.default.getScoreArr(i.avgScore||0)})}})},getTags:function(e){var a=this;t.default.request({url:"https://web.meituan.com/web/poi/".concat(e,"/commenttags?isFusion=true"),mtsi:!0,success:function(t){var e=t.data;a.setData({tags:e})}})},getComment:function(e){var a=this,i="https://web.meituan.com/web/poi/".concat(this.data.poiid,"/comments"),o={offset:0,limit:3,id:this.data.poiid,idEncrypt:this.data.poiIdEncrypt,isFusion:!0};switch(e){case 1:o.sortType=2,o.type=1;break;case 2:o.sortType=1,o.type=3;break;case 3:o.hasPic=!0,o.type=3}return t.default.request({url:i,data:o,mtsi:!0,success:function(i){var o=i.data;o.comments&&o.comments.forEach((function(e){var a=e.star/10;e.starArr=t.default.getScoreArr(a),e.modifyTime=t.default.formatDate(new Date(e.modifyTime),"-"),e.picUrls=e.pics.map((function(t){return t.url})),e.flod=!0})),1===e?a.setData({comments:o.comments,currentType:e,commentsTotal:o.total}):a.setData({comments:o.comments,currentType:e})},fail:function(t){console.log(t)}})}}});
},{isPage:false,isComponent:true,currentFile:'mt/components/feedback/index.js'});require("mt/components/feedback/index.js");$gwx16_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_3 || [];
function gz$gwx16_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'couponData']])
Z([3,'moduletap'])
Z([a,[3,'biz-coupon '],[[7],[3,'containerClassName']]])
Z([3,'1'])
Z([3,'listIndex'])
Z([[6],[[7],[3,'couponData']],[3,'busiCouponInfoList']])
Z([a,[3,'coupon notch-container '],[[2,'?:'],[[2,'&&'],[[7],[3,'isPurchased']],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,0]]],[1,'used'],[1,'']]])
Z([3,'content'])
Z([[2,'||'],[[2,'||'],[[2,'!=='],[[6],[[7],[3,'couponData']],[3,'value']],[1,undefined]],[[2,'!=='],[[6],[[7],[3,'couponData']],[3,'value']],[1,'']]],[[2,'!=='],[[6],[[7],[3,'couponData']],[3,'value']],[1,null]]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'threshold']],[[2,'!'],[[2,'&&'],[[7],[3,'isPurchased']],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,0]]]]])
Z([[2,'&&'],[[7],[3,'isPurchased']],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,0]]])
Z([3,'used-img'])
Z([3,'scaleToFill'])
Z([3,'https://p0.meituan.net/scarlett/eeabdf8bbfdee9bb118cb93f073b38b05088.png'])
Z([3,'bottom'])
Z([3,'pack-info'])
Z(z[15])
Z([[6],[[7],[3,'couponData']],[3,'tips']])
Z([[2,'!'],[[7],[3,'isPurchased']]])
Z([3,'price-line'])
Z([3,'price-info-container'])
Z([[6],[[7],[3,'couponData']],[3,'price']])
Z([[6],[[7],[3,'couponData']],[3,'tag']])
Z([[2,'&&'],[[7],[3,'hasPromotionTag']],[[2,'!'],[[7],[3,'forceLogin']]]])
Z([3,'#FFF7F5'])
Z([[6],[[7],[3,'couponData']],[3,'promotionTag']])
Z([3,'right'])
Z([[2,'||'],[[2,'!'],[[7],[3,'isPurchased']]],[[2,'&&'],[[7],[3,'isPurchased']],[[6],[[7],[3,'couponData']],[3,'button']]]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isPurchased']]],[[6],[[7],[3,'couponData']],[3,'salesDesc']]])
Z([[2,'&&'],[[7],[3,'isPurchased']],[[7],[3,'expireTime']]])
Z([[7],[3,'isClosed']])
Z([3,'handleShowMore'])
Z([3,'show-more'])
Z([3,'show-more__icon'])
Z([3,'aspectFit'])
Z([3,'https://p0.meituan.net/scarlett/084b9179f63313425c78f7f3ec3bbe8f296.png'])
Z([3,'background-img'])
Z(z[12])
Z([[7],[3,'bottomBackground']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_3=true;
var x=['./mt/components/food/biz-coupon-card/biz-coupon-card.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_3_1()
var x1E=_v()
_(r,x1E)
if(_oz(z,0,e,s,gg)){x1E.wxVkey=1
var o2E=_mz(z,'view',['bindtap',1,'class',1,'data-button',2],[],e,s,gg)
var f3E=_v()
_(o2E,f3E)
var c4E=function(o6E,h5E,c7E,gg){
var l9E=_n('view')
_rz(z,l9E,'class',6,o6E,h5E,gg)
var tAF=_n('view')
_rz(z,tAF,'class',7,o6E,h5E,gg)
var eBF=_v()
_(tAF,eBF)
if(_oz(z,8,o6E,h5E,gg)){eBF.wxVkey=1
}
var bCF=_v()
_(tAF,bCF)
if(_oz(z,9,o6E,h5E,gg)){bCF.wxVkey=1
}
eBF.wxXCkey=1
bCF.wxXCkey=1
_(l9E,tAF)
var a0E=_v()
_(l9E,a0E)
if(_oz(z,10,o6E,h5E,gg)){a0E.wxVkey=1
var oDF=_mz(z,'image',['class',11,'mode',1,'src',2],[],o6E,h5E,gg)
_(a0E,oDF)
}
a0E.wxXCkey=1
a0E.wxXCkey=3
_(c7E,l9E)
return c7E
}
f3E.wxXCkey=4
_2z(z,5,c4E,e,s,gg,f3E,'item','listIndex','')
var xEF=_n('view')
_rz(z,xEF,'class',14,e,s,gg)
var fGF=_mz(z,'view',['class',15,'id',1],[],e,s,gg)
var cHF=_v()
_(fGF,cHF)
if(_oz(z,17,e,s,gg)){cHF.wxVkey=1
}
var hIF=_v()
_(fGF,hIF)
if(_oz(z,18,e,s,gg)){hIF.wxVkey=1
var oJF=_mz(z,'view',['class',19,'id',1],[],e,s,gg)
var cKF=_v()
_(oJF,cKF)
if(_oz(z,21,e,s,gg)){cKF.wxVkey=1
}
var oLF=_v()
_(oJF,oLF)
if(_oz(z,22,e,s,gg)){oLF.wxVkey=1
}
var lMF=_v()
_(oJF,lMF)
if(_oz(z,23,e,s,gg)){lMF.wxVkey=1
var aNF=_mz(z,'promotion-tag',['backgroundColor',24,'promotionTag',1],[],e,s,gg)
_(lMF,aNF)
}
cKF.wxXCkey=1
oLF.wxXCkey=1
lMF.wxXCkey=1
lMF.wxXCkey=3
_(hIF,oJF)
}
var tOF=_n('view')
_rz(z,tOF,'class',26,e,s,gg)
var ePF=_v()
_(tOF,ePF)
if(_oz(z,27,e,s,gg)){ePF.wxVkey=1
}
var bQF=_v()
_(tOF,bQF)
if(_oz(z,28,e,s,gg)){bQF.wxVkey=1
}
var oRF=_v()
_(tOF,oRF)
if(_oz(z,29,e,s,gg)){oRF.wxVkey=1
}
ePF.wxXCkey=1
bQF.wxXCkey=1
oRF.wxXCkey=1
_(fGF,tOF)
cHF.wxXCkey=1
hIF.wxXCkey=1
hIF.wxXCkey=3
_(xEF,fGF)
var oFF=_v()
_(xEF,oFF)
if(_oz(z,30,e,s,gg)){oFF.wxVkey=1
var xSF=_mz(z,'view',['catchtap',31,'class',1],[],e,s,gg)
var oTF=_mz(z,'image',['class',33,'mode',1,'src',2],[],e,s,gg)
_(xSF,oTF)
_(oFF,xSF)
}
var fUF=_mz(z,'image',['class',36,'mode',1,'src',2],[],e,s,gg)
_(xEF,fUF)
oFF.wxXCkey=1
oFF.wxXCkey=3
_(o2E,xEF)
_(x1E,o2E)
}
x1E.wxXCkey=1
x1E.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/components/food/biz-coupon-card/biz-coupon-card.wxml'] = [$gwx16_XC_3, './mt/components/food/biz-coupon-card/biz-coupon-card.wxml'];else __wxAppCode__['mt/components/food/biz-coupon-card/biz-coupon-card.wxml'] = $gwx16_XC_3( './mt/components/food/biz-coupon-card/biz-coupon-card.wxml' );
	;__wxRoute = "mt/components/food/biz-coupon-card/biz-coupon-card";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/food/biz-coupon-card/biz-coupon-card.js";define("mt/components/food/biz-coupon-card/biz-coupon-card.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../../@babel/runtime/helpers/defineProperty"),t=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),o=require("../../../../utils/lx.js"),i=require("../../../../utils/util.js"),n="closed",a="expanded",r="no-purchased",s=e(e(e({},n,"https://p0.meituan.net/scarlett/708b02faaefe063ab79eb1bcb3fc73453720.png"),a,"https://p1.meituan.net/scarlett/7689b7704026a93b929a8bc3962ac0f03185.png"),r,"https://p0.meituan.net/scarlett/b566bdf2dbbbe884e682a877d773d98e3215.png"),c=getApp()||{};Component({properties:{couponPack:{type:Object,default:null,observer:"onCouponPackChange"},poiId:{type:String,default:null},poiIdEncrypt:{type:String,default:null},isPurchased:{type:Boolean,observer:"onPurchasedChange"},isClosed:{type:Boolean,observer:"onClosedChange"},couponPackCount:{type:Number},forceLogin:{type:Boolean,value:!1},checkCode:{type:Number,value:0}},data:{couponData:null,addRuleTipsClass:!1},attached:function(){var e=this.data,t=e.poiId,i=e.poiIdEncrypt,n=e.couponPack,a=e.isClosed,r=e.isPurchased;r&&this.handleExpireTime(1e3*(n||{}).expiredTime);var s=(n||{}).productId;if(s&&t){var c={deal_id:s,poi_id:t,poi_id_encrypt:i};r?o.moduleView("b_meishi_gasb66mn_mv",c):(c.promotion_id=n.promotionId,c.promotion_type=n.promotionType||0,c.show_price=n.price,o.moduleView("b_group_vl07wojf_mv",c)),a&&o.moduleView("b_meishi_mxywotoe_mv",{poi_id:t})}},detached:function(){clearTimeout(this.timeDonwTimer)},methods:{joinZero:function(e){return e<10?"0"+e:e},startTimeDown:function(e){var t=this;!function e(o){var i=(new Date).getTime(),n=parseInt((o-i)/1e3);if(Number.isNaN(n)||n<0)t.setData({expireTime:"仅剩 00:00:00"});else{var a=t.joinZero(parseInt(n/3600)),r=t.joinZero(parseInt(n/60)%60),s=t.joinZero(n%60);t.setData({expireTime:"仅剩 ".concat(a,":").concat(r,":").concat(s)},(function(){t.timeDonwTimer=setTimeout((function(){return e(o)}),1e3)}))}}(e)},handleExpireTime:function(e){console.log("[food-bizCouponCard-handleExpireTime]",{expiredTime:e});var t=e-(new Date).getTime(),o=parseInt(t/864e5);if(!Number.isNaN(o))return o>7?this.setData({expireTime:"".concat(o,"天后过期")}):o>=2&&o<=7?this.setData({expireTime:"仅剩".concat(o,"天过期")}):1===o?this.setData({expireTime:"将在明天过期"}):this.startTimeDown(e)},showForceLoginToast:function(){t.showToast({title:"登录状态异常，请尝试重新登录或联系客服咨询解决",icon:"none"})},moduletap:function(e){var n=this;if(this.data.forceLogin){var a=i.getCurrentPagePath();[400,401,1600,101e3].includes(this.data.checkCode)?c.login((function(){a&&t.redirectTo({url:a})}),(function(){return n.showForceLoginToast()})):this.showForceLoginToast()}else{var r=(e.currentTarget&&e.currentTarget.dataset||{}).button,s=void 0===r?"1":r,p=this.data,u=p.poiId,d=p.poiIdEncrypt,h=p.couponPack,l=p.isPurchased,m=h||{},f=m.productId,g=m.jumpUrl;if("string"==typeof g){var b=function(){t.showToast({title:"系统异常，请重试"})};if(/^http/.test(g)){var _=encodeURIComponent(g);t.navigateTo({url:"/index/pages/h5/food/h5?weburl=".concat(_,"&f_token=1&f_pos=0&f_utm=1&f_ci=1"),fail:b})}else/\/food/.test(g)?t.navigateTo({url:g,fail:b}):b();var v={deal_id:f,poi_id:u,poi_id_encrypt:d,button_name:s},y="b_group_vl07wojf_mc";l?y="b_meishi_gasb66mn_mc":(v.promotion_id=h.promotionId,v.promotion_type=h.promotionType||0,v.show_price=h.price),o.setTag("group",{c_doyuzb5v:{bid:y,deal_id:f,poi_id:u,poi_id_encrypt:d}}),o.moduleClick(y,v,{category:l?"meishi":"group"}),this.diyReport("mt-coupon-package-jump",1,{status:l?"已购":"未购"})}}},checkTipsCompStyle:function(e){var t=this,o=e.available,i=void 0===o||o,n=(this.data||{}).isPurchased,a=this.createSelectorQuery();a.select("#rule-tips").boundingClientRect(),a.select("#pack-name").boundingClientRect(),a.exec((function(e){if(e[0]&&e[1]&&e[0].width>e[1].width){var o={addRuleTipsClass:!0};n&&!i&&(o["couponData.tips"]="部分时段可用"),t.setData(o)}}))},onCouponPackChange:function(e){var t=this;if(e&&(!this.currentData||this.currentData!==JSON.stringify(e))){this.currentData=JSON.stringify(e);var o=Object.assign({},e),i=e.name,n=e.busiCouponInfoList,a=e.tag;o.busiCouponInfoList=(n||[]).map((function(e){var t=e.threshold;return e.threshold=t?"满 ".concat(t," 可用"):"",e})),this.data.forceLogin?o.name="神秘超值券包":o.name=i?"".concat(i," 元超值券包"):"超值券包",a&&/\d+/g.test(a)&&(o.tag=a.replace(/([\u4e00-\u9fa5\w])(\d+)([\u4e00-\u9fa5\w])/g,(function(e,t,o,i){return"".concat(t," ").concat(o," ").concat(i)}))),o.tipList&&o.tipList.length&&(o.tips=o.tipList.join(" "));var r=this.hasPromotion(o.promotionTag);this.setData({couponData:o,hasPromotionTag:r},(function(){t.checkTipsCompStyle(o),t.changeStyle({})}))}},hasPromotion:function(e){return!(!e||!e.shortTag&&!e.priceTag)},handleShowMore:function(){this.triggerEvent("showMore");var e=this.data,t=e.poiId,i=e.poiIdEncrypt;o.moduleClick("b_meishi_mxywotoe_mc",{poi_id:t,poi_id_encrypt:i})},changeStyle:function(e){var t=e.isPurchased||this.data.isPurchased,o=e.isClosed||this.data.isClosed,i="";i=t?o?n:a:r,this.setData({containerClassName:i,bottomBackground:s[i]||s[r]})},onPurchasedChange:function(e){this.changeStyle({isPurchased:e})},onClosedChange:function(e){this.changeStyle({isClosed:e})},diyReport:function(e,t,o){try{var i=c.owl.newMetric();i.setMetric(e,t),i.setTags(o||{}),i.report()}catch(e){console.error("[poi-meishi-biz-coupon-card] 上报出错",{error:e})}}}});
},{isPage:false,isComponent:true,currentFile:'mt/components/food/biz-coupon-card/biz-coupon-card.js'});require("mt/components/food/biz-coupon-card/biz-coupon-card.js");$gwx16_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_4 || [];
function gz$gwx16_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'bookData']],[[6],[[7],[3,'bookData']],[3,'iconUrl']]],[[6],[[7],[3,'bookData']],[3,'title']]],[[6],[[7],[3,'bookData']],[3,'jumpUrl']]])
Z([3,'handlejump'])
Z([3,'reservation-line'])
Z([[6],[[7],[3,'bookData']],[3,'iconUrl']])
Z([3,'icon'])
Z([3,'widthFix'])
Z(z[3])
Z([[2,'&&'],[[6],[[7],[3,'bookData']],[3,'promoTag']],[[6],[[6],[[7],[3,'bookData']],[3,'promoTag']],[3,'content']]])
Z([[6],[[7],[3,'bookData']],[3,'tipText']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_4=true;
var x=['./mt/components/food/book-seats/book-seats.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_4_1()
var hWF=_v()
_(r,hWF)
if(_oz(z,0,e,s,gg)){hWF.wxVkey=1
var oXF=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var cYF=_v()
_(oXF,cYF)
if(_oz(z,3,e,s,gg)){cYF.wxVkey=1
var a2F=_mz(z,'image',['class',4,'mode',1,'src',2],[],e,s,gg)
_(cYF,a2F)
}
var oZF=_v()
_(oXF,oZF)
if(_oz(z,7,e,s,gg)){oZF.wxVkey=1
}
var l1F=_v()
_(oXF,l1F)
if(_oz(z,8,e,s,gg)){l1F.wxVkey=1
}
cYF.wxXCkey=1
cYF.wxXCkey=3
oZF.wxXCkey=1
l1F.wxXCkey=1
_(hWF,oXF)
}
hWF.wxXCkey=1
hWF.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/components/food/book-seats/book-seats.wxml'] = [$gwx16_XC_4, './mt/components/food/book-seats/book-seats.wxml'];else __wxAppCode__['mt/components/food/book-seats/book-seats.wxml'] = $gwx16_XC_4( './mt/components/food/book-seats/book-seats.wxml' );
	;__wxRoute = "mt/components/food/book-seats/book-seats";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/food/book-seats/book-seats.js";define("mt/components/food/book-seats/book-seats.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),t=require("../../../../utils/lx.js");Component({properties:{bookData:{type:Object,default:null},poiId:{type:null,default:0}},data:{},methods:{handlejump:function(){var o=this.data.bookData.jumpUrl,a=encodeURIComponent(o);e.navigateTo({url:"/index/pages/h5/h5?weburl=".concat(a,"&f_token=1&forceLogin=true")}),t.moduleClick("b_2anojfzt",{title:"预订",poi_id:this.data.poiId})}}});
},{isPage:false,isComponent:true,currentFile:'mt/components/food/book-seats/book-seats.js'});require("mt/components/food/book-seats/book-seats.js");$gwx16_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_5 || [];
function gz$gwx16_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'confirmShow']])
Z([[2,'!'],[[7],[3,'isLogin']]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_5=true;
var x=['./mt/components/food/common-confirm/common-confirm.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_5_1()
var e4F=_v()
_(r,e4F)
if(_oz(z,0,e,s,gg)){e4F.wxVkey=1
var b5F=_v()
_(e4F,b5F)
if(_oz(z,1,e,s,gg)){b5F.wxVkey=1
}
b5F.wxXCkey=1
}
e4F.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/components/food/common-confirm/common-confirm.wxml'] = [$gwx16_XC_5, './mt/components/food/common-confirm/common-confirm.wxml'];else __wxAppCode__['mt/components/food/common-confirm/common-confirm.wxml'] = $gwx16_XC_5( './mt/components/food/common-confirm/common-confirm.wxml' );
	;__wxRoute = "mt/components/food/common-confirm/common-confirm";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/food/common-confirm/common-confirm.js";define("mt/components/food/common-confirm/common-confirm.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{confirmShow:{type:Boolean,default:!1},confirmInfo:{type:Object,default:{title:"提示",cancelText:"取消",confirmText:"确认"}},isLogin:{type:Boolean,default:!1}},data:{},methods:{handleCancel:function(){this.triggerEvent("handleCancel")},handleConfirm:function(){this.triggerEvent("handleConfirm")},loginAndZan:function(n){this.triggerEvent("loginAndZan",n)}}});
},{isPage:false,isComponent:true,currentFile:'mt/components/food/common-confirm/common-confirm.js'});require("mt/components/food/common-confirm/common-confirm.js");$gwx16_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_6 || [];
function gz$gwx16_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'data']],[3,'id']])
Z([3,'moduletap'])
Z([3,'wrapper flex'])
Z([[6],[[7],[3,'data']],[3,'mallCoupon']])
Z([3,'ellipsis fix-w'])
Z([[6],[[7],[3,'data']],[3,'dealTags']])
Z([3,'index'])
Z([[7],[3,'item']])
Z([3,'flex price-line'])
Z([[6],[[7],[3,'data']],[3,'discount']])
Z([[6],[[7],[3,'data']],[3,'stockInfo']])
Z([[6],[[7],[3,'data']],[3,'promotionDesc']])
Z([3,'v-a-c ellipsis'])
Z([[2,'&&'],[[2,'==='],[[6],[[6],[[7],[3,'data']],[3,'button']],[3,'clickStatus']],[1,1]],[[2,'!'],[[7],[3,'countdownTimeStr']]]])
Z([[2,'&&'],[[2,'==='],[[6],[[6],[[7],[3,'data']],[3,'button']],[3,'clickStatus']],[1,2]],[[2,'!'],[[7],[3,'countdownTimeStr']]]])
Z([[2,'&&'],[[7],[3,'countdownTimeStr']],[[7],[3,'countdownTime']]])
Z([[2,'&&'],[[7],[3,'countdownTimeStr']],[[2,'!'],[[7],[3,'countdownTime']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_6=true;
var x=['./mt/components/food/coupon-item/coupon-item.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_6_1()
var x7F=_v()
_(r,x7F)
if(_oz(z,0,e,s,gg)){x7F.wxVkey=1
var o8F=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var f9F=_v()
_(o8F,f9F)
if(_oz(z,3,e,s,gg)){f9F.wxVkey=1
}
var c0F=_n('view')
_rz(z,c0F,'class',4,e,s,gg)
var hAG=_v()
_(c0F,hAG)
var oBG=function(oDG,cCG,lEG,gg){
var tGG=_v()
_(lEG,tGG)
if(_oz(z,7,oDG,cCG,gg)){tGG.wxVkey=1
}
tGG.wxXCkey=1
return lEG
}
hAG.wxXCkey=2
_2z(z,5,oBG,e,s,gg,hAG,'item','index','index')
var eHG=_n('view')
_rz(z,eHG,'class',8,e,s,gg)
var bIG=_v()
_(eHG,bIG)
if(_oz(z,9,e,s,gg)){bIG.wxVkey=1
}
var oJG=_v()
_(eHG,oJG)
if(_oz(z,10,e,s,gg)){oJG.wxVkey=1
}
var xKG=_v()
_(eHG,xKG)
if(_oz(z,11,e,s,gg)){xKG.wxVkey=1
}
bIG.wxXCkey=1
oJG.wxXCkey=1
xKG.wxXCkey=1
_(c0F,eHG)
_(o8F,c0F)
var oLG=_n('view')
_rz(z,oLG,'class',12,e,s,gg)
var fMG=_v()
_(oLG,fMG)
if(_oz(z,13,e,s,gg)){fMG.wxVkey=1
}
var cNG=_v()
_(oLG,cNG)
if(_oz(z,14,e,s,gg)){cNG.wxVkey=1
}
var hOG=_v()
_(oLG,hOG)
if(_oz(z,15,e,s,gg)){hOG.wxVkey=1
}
var oPG=_v()
_(oLG,oPG)
if(_oz(z,16,e,s,gg)){oPG.wxVkey=1
}
fMG.wxXCkey=1
cNG.wxXCkey=1
hOG.wxXCkey=1
oPG.wxXCkey=1
_(o8F,oLG)
f9F.wxXCkey=1
_(x7F,o8F)
}
x7F.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/components/food/coupon-item/coupon-item.wxml'] = [$gwx16_XC_6, './mt/components/food/coupon-item/coupon-item.wxml'];else __wxAppCode__['mt/components/food/coupon-item/coupon-item.wxml'] = $gwx16_XC_6( './mt/components/food/coupon-item/coupon-item.wxml' );
	;__wxRoute = "mt/components/food/coupon-item/coupon-item";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/food/coupon-item/coupon-item.js";define("mt/components/food/coupon-item/coupon-item.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),t=require("../../../../utils/lx.js");Component({properties:{data:{type:Object,default:null,observer:"onDealDataChange"},poiId:{type:String,default:null},index:{type:Number,default:-1},isPintuan:{type:Boolean,default:!0},isMv:{type:Boolean,default:!1,observer:"onMvChange"}},data:{countdownTime:-1,countdownTimeStr:""},methods:{onMvChange:function(){if(this.data.data&&this.data.isMv){var a=this.data.data.id;t.moduleView("b_1z258hki",{deal_id:a,index:this.data.index,poi_id:this.data.poiId})}},moduletap:function(){var i=this.data.data,d=i.mallCoupon,o=i.cardExtraJumpUrl;if(d&&o)return a.navigateTo({url:o}),void t.moduleClick("b_zx5vr7bx",{deal_id:r,index:this.data.index,poi_id:e});var e=this.data.poiId,n=this.data.data,r=n.id,c=n.campaignId,u=n.button,l=void 0===u?{}:u,s=n.isGroupRebateCamp;if(r&&2!=+l.clickStatus){var m="/food/pages/mt/deal/deal?dealId=".concat(r,"&prePoiId=").concat(e).concat(e?"&buyPoiId="+e:"");c&&(m+="&campaignId=".concat(c)),m+=s?"&t=2":"",a.navigateTo({url:m}),t.moduleClick("b_zx5vr7bx",{deal_id:r,index:this.data.index,poi_id:e})}},handlebtn:function(){var i=this.data.data,d=i.id,o=i.campaignId,e=i.isMemberDeal,n=i.mallCoupon,r=i.extraJumpUrl,c=i.button;if(2!=+(void 0===c?{}:c).clickStatus){if(n&&r)return a.navigateTo({url:r}),void t.moduleClick("b_9t5w8c01",{deal_id:d,index:this.data.index,poi_id:this.data.poiId});var u=this.data.poiId,l="";l=o||1===e?"/food/pages/mt/deal/deal?dealId=".concat(d,"&prePoiId=").concat(u,"&campaignId=").concat(o).concat(u?"&buyPoiId="+u:""):"/food2/pages/group-order-submit-max/index?dealid=".concat(d).concat(u?"&buyPoiId="+u:""),a.navigateTo({url:l}),t.moduleClick("b_9t5w8c01",{deal_id:d,index:this.data.index,poi_id:this.data.poiId})}},addZero:function(a){return a>=10?a:"0".concat(a)},formatCountdownTime:function(a){var t=Math.floor(a/60/60),i=Math.floor((a-60*t*60)/60);return"".concat(this.addZero(t),":").concat(this.addZero(i),":").concat(this.addZero(a-60*t*60-60*i))},onDealDataChange:function(){var a=this,t=this.data.data;if(t.countDownEndTime&&!(t.countDownEndTime<=0)){var i=Math.ceil((t.countDownEndTime-Date.now())/1e3);if(!(i<=0)){this.setData({countdownTime:i,countdownTimeStr:this.formatCountdownTime(i)});var d=setInterval((function(){var t=a.data.countdownTime;a.setData({countdownTimeStr:a.formatCountdownTime(t),countdownTime:t-1}),t<=0&&(clearInterval(d),a.setData({countdownTime:0,countdownTimeStr:"已结束"}))}),1e3)}}}}});
},{isPage:false,isComponent:true,currentFile:'mt/components/food/coupon-item/coupon-item.js'});require("mt/components/food/coupon-item/coupon-item.js");$gwx16_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_7 || [];
function gz$gwx16_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'showDealGuidanceModal']],[1,'true']],[[7],[3,'dealLayerInfo']]],[[7],[3,'show']]])
Z([3,'stopMove'])
Z([3,'deal-layer z1000'])
Z([3,'dealinfo df dfc df1'])
Z([3,'deal-iamge'])
Z([[6],[[7],[3,'dealLayerInfo']],[3,'squareImgUrl']])
Z([3,'deal-btn-wrap df dfm'])
Z([3,'btn-image'])
Z([3,'aspectFit'])
Z([3,'https://p0.meituan.net/travelcube/9547eee6409bc447d0c2e08ad58bb77613185.png@750w_80q'])
Z([[6],[[7],[3,'dealLayerInfo']],[3,'discountValue']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_7=true;
var x=['./mt/components/food/deal-guide/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_7_1()
var oRG=_v()
_(r,oRG)
if(_oz(z,0,e,s,gg)){oRG.wxVkey=1
var lSG=_mz(z,'view',['catchtouchmove',1,'class',1],[],e,s,gg)
var aTG=_n('view')
_rz(z,aTG,'class',3,e,s,gg)
var tUG=_mz(z,'image',['class',4,'src',1],[],e,s,gg)
_(aTG,tUG)
var eVG=_n('view')
_rz(z,eVG,'class',6,e,s,gg)
var oXG=_mz(z,'image',['class',7,'mode',1,'src',2],[],e,s,gg)
_(eVG,oXG)
var bWG=_v()
_(eVG,bWG)
if(_oz(z,10,e,s,gg)){bWG.wxVkey=1
}
bWG.wxXCkey=1
_(aTG,eVG)
_(lSG,aTG)
_(oRG,lSG)
}
oRG.wxXCkey=1
oRG.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/components/food/deal-guide/index.wxml'] = [$gwx16_XC_7, './mt/components/food/deal-guide/index.wxml'];else __wxAppCode__['mt/components/food/deal-guide/index.wxml'] = $gwx16_XC_7( './mt/components/food/deal-guide/index.wxml' );
	;__wxRoute = "mt/components/food/deal-guide/index";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/food/deal-guide/index.js";define("mt/components/food/deal-guide/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),o=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),i=null,t=require("../../../../utils/lx.js");Component({properties:{dealInfo:{type:Object,value:null,observer:"showRecommendDeal"},showDealGuidanceModal:{type:String,value:""}},data:{fontSize:76,show:!0,dealLayerInfo:null,isAndroid:!1},methods:{closeLayer:function(){var e=this;this.setData({show:!1},(function(){e.diyReport("food-poi-deal-guide-close",1),t.moduleClick("b_meishi_h4vsrc2x_mc",{},{category:"meishi"}),o.pageScrollTo({selector:".main >>> .white-wrapper"})}))},isAndroid:function(){if("boolean"==typeof i)return i;var e=((o.getSystemInfoSync()||{}).system||"").replace(/[^a-z|A-Z]/g,"").toLocaleLowerCase();return i="android"===e},showRecommendDeal:function(o){var i=this;if(o){var r=o||{},n=r.squareImgUrl,a=void 0===n?"":n,s=r.price,c="".concat((void 0===s?"":s)||"").length;this.setData({dealLayerInfo:e(e({},o),{},{squareImgUrl:a.replace("180w_135h","280w_168h")}),isAndroid:this.isAndroid(),fontSize:4===c?66:76},(function(){if(i.diyReport("food-poi-deal-guide-show",1),t.moduleView("b_meishi_h4vsrc2x_mv",{},{category:"meishi"}),c>=4){var e=i.createSelectorQuery();e.select(".sale-price").boundingClientRect(),e.exec((function(e){var o=(e[0]||{}).width;o>72&&i.setData({fontSize:i.getFontSize(o),fontSizeChange:!0})}))}}))}},getFontSize:function(e){return(76*(1-(e-72)/e*.8)).toFixed(2)},stopMove:function(){},diyReport:function(e,o,i){try{var t=getApp().owl.newMetric();t.setMetric(e,o),t.setTags(i||{}),t.report()}catch(e){console.error("[poi-meishi-diyReport] 上报出错",{error:e})}}}});
},{isPage:false,isComponent:true,currentFile:'mt/components/food/deal-guide/index.js'});require("mt/components/food/deal-guide/index.js");$gwx16_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_8 || [];
function gz$gwx16_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'dealData']],[[6],[[7],[3,'dealData']],[3,'id']]])
Z([3,'handlejump'])
Z([3,'d-wrapper normal flex'])
Z([3,'img-wrap'])
Z([3,'img'])
Z([[6],[[7],[3,'dealData']],[3,'squareImgUrl']])
Z([[6],[[7],[3,'dealData']],[3,'opTag']])
Z([[6],[[6],[[7],[3,'dealData']],[3,'opIconTag']],[3,'icon']])
Z([3,'img-cover-tag'])
Z(z[7])
Z([3,'flex right-col'])
Z([3,'c-left'])
Z([[6],[[7],[3,'dealData']],[3,'dealTags']])
Z([3,'index'])
Z([[7],[3,'item']])
Z([3,'price-line flex'])
Z([3,'price-line-box'])
Z([[2,'&&'],[[6],[[7],[3,'dealData']],[3,'discount']],[[7],[3,'showDiscount']]])
Z([[7],[3,'showOriginPrice']])
Z([[6],[[7],[3,'dealData']],[3,'stockInfo']])
Z([[6],[[7],[3,'dealData']],[3,'memberDesc']])
Z([[6],[[7],[3,'dealData']],[3,'promotionDesc']])
Z([3,'v-c'])
Z([[2,'!'],[[7],[3,'countdownTimeStr']]])
Z([[2,'&&'],[[7],[3,'countdownTimeStr']],[[7],[3,'countdownTime']]])
Z([[2,'&&'],[[7],[3,'countdownTimeStr']],[[2,'!'],[[7],[3,'countdownTime']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_8=true;
var x=['./mt/components/food/deal-item/deal-item.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_8_1()
var oZG=_v()
_(r,oZG)
if(_oz(z,0,e,s,gg)){oZG.wxVkey=1
var f1G=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var h3G=_n('view')
_rz(z,h3G,'class',3,e,s,gg)
var c5G=_mz(z,'image',['class',4,'src',1],[],e,s,gg)
_(h3G,c5G)
var o4G=_v()
_(h3G,o4G)
if(_oz(z,6,e,s,gg)){o4G.wxVkey=1
}
o4G.wxXCkey=1
_(f1G,h3G)
var c2G=_v()
_(f1G,c2G)
if(_oz(z,7,e,s,gg)){c2G.wxVkey=1
var o6G=_mz(z,'image',['class',8,'src',1],[],e,s,gg)
_(c2G,o6G)
}
var l7G=_n('view')
_rz(z,l7G,'class',10,e,s,gg)
var a8G=_n('view')
_rz(z,a8G,'class',11,e,s,gg)
var t9G=_v()
_(a8G,t9G)
var e0G=function(oBH,bAH,xCH,gg){
var fEH=_v()
_(xCH,fEH)
if(_oz(z,14,oBH,bAH,gg)){fEH.wxVkey=1
}
fEH.wxXCkey=1
return xCH
}
t9G.wxXCkey=2
_2z(z,12,e0G,e,s,gg,t9G,'item','index','index')
var cFH=_mz(z,'view',['class',15,'id',1],[],e,s,gg)
var hGH=_v()
_(cFH,hGH)
if(_oz(z,17,e,s,gg)){hGH.wxVkey=1
}
var oHH=_v()
_(cFH,oHH)
if(_oz(z,18,e,s,gg)){oHH.wxVkey=1
}
var cIH=_v()
_(cFH,cIH)
if(_oz(z,19,e,s,gg)){cIH.wxVkey=1
}
var oJH=_v()
_(cFH,oJH)
if(_oz(z,20,e,s,gg)){oJH.wxVkey=1
}
var lKH=_v()
_(cFH,lKH)
if(_oz(z,21,e,s,gg)){lKH.wxVkey=1
}
hGH.wxXCkey=1
oHH.wxXCkey=1
cIH.wxXCkey=1
oJH.wxXCkey=1
lKH.wxXCkey=1
_(a8G,cFH)
_(l7G,a8G)
var aLH=_n('view')
_rz(z,aLH,'class',22,e,s,gg)
var tMH=_v()
_(aLH,tMH)
if(_oz(z,23,e,s,gg)){tMH.wxVkey=1
}
var eNH=_v()
_(aLH,eNH)
if(_oz(z,24,e,s,gg)){eNH.wxVkey=1
}
var bOH=_v()
_(aLH,bOH)
if(_oz(z,25,e,s,gg)){bOH.wxVkey=1
}
tMH.wxXCkey=1
eNH.wxXCkey=1
bOH.wxXCkey=1
_(l7G,aLH)
_(f1G,l7G)
c2G.wxXCkey=1
c2G.wxXCkey=3
_(oZG,f1G)
}
oZG.wxXCkey=1
oZG.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/components/food/deal-item/deal-item.wxml'] = [$gwx16_XC_8, './mt/components/food/deal-item/deal-item.wxml'];else __wxAppCode__['mt/components/food/deal-item/deal-item.wxml'] = $gwx16_XC_8( './mt/components/food/deal-item/deal-item.wxml' );
	;__wxRoute = "mt/components/food/deal-item/deal-item";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/food/deal-item/deal-item.js";define("mt/components/food/deal-item/deal-item.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/slicedToArray"),e=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),i=require("../../../../utils/lx.js");Component({properties:{dealData:{type:Object,default:null,observer:"onDealDataChange"},poiId:{type:String,default:null},index:{type:Number,default:-1},isPintuan:{type:Boolean,default:!0},isMv:{type:Boolean,default:!1,observer:"onMvChange"},source:{type:String,value:""},ceDealId:{type:String,value:""}},data:{showDiscount:!0,showOriginPrice:!0,countdownTime:-1,countdownTimeStr:""},methods:{handlejump:function(){var t=this.data,e=t.poiId,a=t.dealData,n=a.isGroupRebateCamp;if(a.id){var o=a.campaignId;this._goDeal(e,a,o,n),i.moduleClick("b_1ubajham",{deal_id:a.id,index:this.data.index,poi_id:e})}},handleBtnJump:function(){var t=this.data,e=t.poiId,a=t.dealData;if(a.id){var n=a.campaignId,o=a.isGroupRebateCamp;this._goDeal(e,a,n,o),i.moduleClick("b_7vt8j4cd",{deal_id:a.id,index:this.data.index,poi_id:e})}},_goDeal:function(t,i,a,n){var o=getCurrentPages(),d=o[o.length-1].options.distributionType,r="/food/pages/mt/deal/deal?dealId=".concat(i.id,"&prePoiId=").concat(t).concat(t?"&buyPoiId="+t:"");a&&(r+="&campaignId=".concat(a)),n&&(r+="&t=2"),d&&(r+="&distributionType=".concat(d)),e.navigateTo({url:r})},onMvChange:function(){if(this.data.dealData&&this.data.isMv){this.setTagVisible();var t=this.data.dealData.id;i.moduleView("b_bhoqyjhq",{deal_id:t,index:this.data.index,poi_id:this.data.poiId})}},getTagWidth:function(t){var i=this;return new Promise((function(a){e.createSelectorQuery().in(i).select("#".concat(t)).fields({size:!0},(function(t){a((t||{width:0}).width)})).exec()}))},setTagVisible:function(){var e=this;Promise.all(["price-line-box","price-line-price","price-line-discount","price-line-stock","price-line-value","price-line-tag"].map((function(t){return e.getTagWidth(t)}))).then((function(i){var a=t(i,6),n=a[0],o=a[1],d=a[2],r=a[3],c=a[4],u=a[5],s=n-12;o+d+u+r>s?e.setData({showDiscount:!1,showOriginPrice:!1}):o+d+u+c+r>s&&e.setData({showOriginPrice:!1})})).catch((function(t){console.log(t)}))},addZero:function(t){return t>=10?t:"0".concat(t)},formatCountdownTime:function(t){var e=Math.floor(t/60/60),i=Math.floor((t-60*e*60)/60);return"".concat(this.addZero(e),":").concat(this.addZero(i),":").concat(this.addZero(t-60*e*60-60*i))},onDealDataChange:function(){var t=this,e=this.data.dealData;if(e.countDownEndTime&&!(e.countDownEndTime<=0)){var i=Math.ceil((e.countDownEndTime-Date.now())/1e3);if(!(i<=0)){this.setData({countdownTime:i,countdownTimeStr:this.formatCountdownTime(i)});var a=setInterval((function(){var e=t.data.countdownTime;t.setData({countdownTimeStr:t.formatCountdownTime(e),countdownTime:e-1}),e<=0&&(clearInterval(a),t.setData({countdownTime:0,countdownTimeStr:"已结束"}))}),1e3)}}}}});
},{isPage:false,isComponent:true,currentFile:'mt/components/food/deal-item/deal-item.js'});require("mt/components/food/deal-item/deal-item.js");$gwx16_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_9 || [];
function gz$gwx16_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'c_doyuzb5v'])
Z([3,'3'])
Z([[7],[3,'poiId']])
Z([[7],[3,'poiIdEncrypt']])
Z([3,'8'])
Z([3,'0'])
Z([3,'margin-top:20rpx'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_9=true;
var x=['./mt/components/food/food-nps/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_9_1()
var xQH=_mz(z,'nps',['cid',0,'page',1,'poiId',1,'poiIdEncrypt',2,'scene',3,'state',4,'styleSheet',5],[],e,s,gg)
_(r,xQH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/components/food/food-nps/index.wxml'] = [$gwx16_XC_9, './mt/components/food/food-nps/index.wxml'];else __wxAppCode__['mt/components/food/food-nps/index.wxml'] = $gwx16_XC_9( './mt/components/food/food-nps/index.wxml' );
	;__wxRoute = "mt/components/food/food-nps/index";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/food/food-nps/index.js";define("mt/components/food/food-nps/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";getApp();Component({properties:{poiId:{type:String,value:""},poiIdEncrypt:{type:String,value:""}}});
},{isPage:false,isComponent:true,currentFile:'mt/components/food/food-nps/index.js'});require("mt/components/food/food-nps/index.js");$gwx16_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_10 || [];
function gz$gwx16_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'food-comp-wrapper'])
Z([[6],[[7],[3,'serviceData']],[3,'bookBiz']])
Z([[7],[3,'poiId']])
Z([[7],[3,'poiIdEncrypt']])
Z([3,'white-wrapper'])
Z([a,[3,'overflow: '],[[2,'?:'],[[2,'||'],[[2,'||'],[[2,'&&'],[[7],[3,'payInfo']],[[6],[[7],[3,'payInfo']],[3,'buttonName']]],[[2,'&&'],[[2,'&&'],[[7],[3,'pintuanInfo']],[[6],[[7],[3,'pintuanInfo']],[3,'moduleInfo']]],[[6],[[6],[[7],[3,'pintuanInfo']],[3,'moduleInfo']],[3,'title']]]],[[2,'||'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'dealCouponInfo']],[3,'coupon']],[[6],[[6],[[7],[3,'dealCouponInfo']],[3,'coupon']],[3,'couponList']]],[[6],[[6],[[6],[[7],[3,'dealCouponInfo']],[3,'coupon']],[3,'couponList']],[3,'length']]],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'dealCouponInfo']],[3,'meal']],[[6],[[6],[[7],[3,'dealCouponInfo']],[3,'meal']],[3,'mealList']]],[[6],[[6],[[6],[[7],[3,'dealCouponInfo']],[3,'meal']],[3,'mealList']],[3,'length']]]]],[1,'auto'],[1,'visible']]])
Z([[2,'&&'],[[7],[3,'payInfo']],[[6],[[7],[3,'payInfo']],[3,'buttonName']]])
Z([[7],[3,'checkCode']])
Z([[7],[3,'forceLogin']])
Z([[7],[3,'payInfo']])
Z(z[2])
Z(z[3])
Z(z[6])
Z([[7],[3,'bizCouponInfo']])
Z(z[13])
Z(z[2])
Z(z[3])
Z([[7],[3,'newDealCouponInfo']])
Z([1,false])
Z([[7],[3,'shopOptions']])
Z(z[18])
Z([[7],[3,'popupInfo']])
Z(z[19])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'dealCouponInfo']],[[6],[[7],[3,'dealCouponInfo']],[3,'meal']]],[[6],[[6],[[7],[3,'dealCouponInfo']],[3,'meal']],[3,'mealList']]],[[6],[[6],[[6],[[7],[3,'dealCouponInfo']],[3,'meal']],[3,'mealList']],[1,0]]])
Z([[7],[3,'isShowDealGuidanceModal']])
Z(z[2])
Z(z[3])
Z([[6],[[7],[3,'serviceData']],[3,'waimaiBiz']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_10=true;
var x=['./mt/components/food/food-pack/food-pack.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_10_1()
var fSH=_n('view')
_rz(z,fSH,'class',0,e,s,gg)
var cTH=_mz(z,'book-seats',['bookData',1,'poiId',1,'poiIdEncrypt',2],[],e,s,gg)
_(fSH,cTH)
var hUH=_mz(z,'view',['class',4,'style',1],[],e,s,gg)
var oVH=_v()
_(hUH,oVH)
if(_oz(z,6,e,s,gg)){oVH.wxVkey=1
var lYH=_mz(z,'pay-bill',['checkCode',7,'forceLogin',1,'payInfo',2,'poiId',3,'poiIdEncrypt',4],[],e,s,gg)
_(oVH,lYH)
}
var cWH=_v()
_(hUH,cWH)
if(_oz(z,12,e,s,gg)){cWH.wxVkey=1
}
var oXH=_v()
_(hUH,oXH)
if(_oz(z,13,e,s,gg)){oXH.wxVkey=1
var aZH=_mz(z,'merchant-coupon',['bizCouponInfo',14,'poiId',1,'poiIdEncrypt',2],[],e,s,gg)
_(oXH,aZH)
}
var t1H=_mz(z,'poi-goods-shelf',['dealCouponInfo',17,'isDp',1,'shopOptions',2],[],e,s,gg)
_(hUH,t1H)
var e2H=_mz(z,'poi-popup',['isDp',20,'popupInfo',1,'shopOptions',2],[],e,s,gg)
_(hUH,e2H)
oVH.wxXCkey=1
oVH.wxXCkey=3
cWH.wxXCkey=1
oXH.wxXCkey=1
oXH.wxXCkey=3
_(fSH,hUH)
var b3H=_mz(z,'deal-guide',['dealInfo',23,'showDealGuidanceModal',1],[],e,s,gg)
_(fSH,b3H)
var o4H=_mz(z,'take-out',['poiId',25,'poiIdEncrypt',1,'takeoutData',2],[],e,s,gg)
_(fSH,o4H)
_(r,fSH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/components/food/food-pack/food-pack.wxml'] = [$gwx16_XC_10, './mt/components/food/food-pack/food-pack.wxml'];else __wxAppCode__['mt/components/food/food-pack/food-pack.wxml'] = $gwx16_XC_10( './mt/components/food/food-pack/food-pack.wxml' );
	;__wxRoute = "mt/components/food/food-pack/food-pack";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/food/food-pack/food-pack.js";define("mt/components/food/food-pack/food-pack.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../../@babel/runtime/helpers/interopRequireWildcard").default,a=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),o=require("../../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../../@babel/runtime/helpers/objectSpread2"),n=require("../../../../@babel/runtime/helpers/slicedToArray"),r=e(require("../../../../npm/@mtfe/mt-weapp-city/index.js")),d=t(require("../../../../utils/promise-6.1.0.js")),p="https://apimeishi.meituan.com",s=require("../../../../utils/lx.js"),u=require("../../../../utils/util.js"),c=getApp()||{};Component({properties:{poiId:{type:String,default:null,observer:"onPoiChange"},poiIdEncrypt:{type:String,default:null},isShowDealGuidanceModal:{type:String,value:""},source:{type:String,value:""},ceDealId:{type:String,value:""},ticketId:{type:String,value:""},bizId:{type:String,value:""}},data:{poiId:-1,serviceData:{},payInfo:{},pintuanInfo:{},dealCouponInfo:{},hasMoreCoupon:!1,hasMoreDeal:!1,couponFoldTitle:"",dealFoldTitle:"",shopOptions:{},newDealCouponInfo:{},popupInfo:{},forceLogin:!1,checkCode:0},methods:{_commonRequest:function(t,e){var a=r.getCityInfo(),o=r.getLocation(),p=c.getSysInfo();return s.get("utm"),t.data.userId=c.globalData.userId,t.data.uuid=c.globalData.uuid||"",t.data.utm_medium="WEIXINPROGRAM",t.data.token=c.globalData.token,t.data.version="11.0.400",d.default.all([a,o,p]).then((function(a){var o=n(a,3),i=o[0],r=o[1],d=(o[2].system||"").replace(/[^a-z|A-Z]/g,"").toLocaleLowerCase();return t.data.cityId=i.id,t.data.lat=r.latitude,t.data.lng=r.longitude,t.data.platform=d,"function"==typeof e&&(t=e(t)),t})).catch((function(){return s.get("utm"),t.data.cityId=1,t.data.lat="",t.data.lng="",t.data.platform="","function"==typeof e&&(t=e(t)),t})).then((function(t){return u.request(i(i({useSign:!0,useSignAndSiua:!0},t),{},{header:{unionId:c.globalData&&c.globalData.unionId||""}})).then((function(t){return 200===t.statusCode?t.data:{code:-1,msg:t.message,originResponse:t}}))})).catch((function(){return{}}))},onPoiChange:function(t){t&&(this.setData({poiId:t,shopOptions:{poiId:t,poiIdEncrypt:this.data.poiIdEncrypt,source:this.data.source}}),this.loadServiceData(t),this.loadPayInfo(t),this.loadBizCoupon(t),this.loadNewDealCouponInfo(t),this.loadPoiPopupInfo(t))},loadServiceData:function(t){var e=this,a=this;this._commonRequest({url:"".concat(p,"/meishi/weixinapp/v1/poi/dynamicBusiness/").concat(t),data:{poiid:t,poiidEncrypt:this.data.poiIdEncrypt}}).then((function(t){if(t&&200===t.code){var o=t.data;if(a.setData({serviceData:o}),o){var i,n=o.bookBiz,r=o.waimaiBiz;(i=n&&r?"预订_外卖":n?"预订":r?"外卖":"")&&s.moduleView("b_ad7t4t8n",{title:i,poi_id:e.data.poiId})}}else console.log(t)}))},loadPayInfo:function(t){var e=this,a=this;this._commonRequest({url:"".concat(p,"/meishi/weixinapp/v1/poi/payInfo/").concat(t),data:{poiid:t,poiidEncrypt:this.data.poiIdEncrypt,joint:"new_wx"},mtsi:!0}).then((function(t){if(t&&200===t.code&&t.data&&t.data.payInfo){var o=t.data.payInfo,i=t.data.forceLogin||!1,n=t.data.checkCode||0;a.setData({payInfo:o,forceLogin:i,checkCode:n}),o&&s.moduleView("b_9yzudqdu",{poi_id:e.data.poiId})}else console.log(t)}))},loadPintuanInfo:function(t){var e=this;this._commonRequest({url:"".concat(p,"/meishi/weixinapp/v1/poi/pintuanlist/").concat(t),data:{poiid:t,poiidEncrypt:this.data.poiIdEncrypt}}).then((function(t){if(t&&200===t.code&&t.data&&t.data.moduleInfo){var a=t.data;e.setData({pintuanInfo:a})}else console.log(t)}))},loadNewDealCouponInfo:function(t){var e=this;this._commonRequest({url:"https://apimeishi.meituan.com/meishi/poi/v1/shelf/".concat(t),data:{poiid:t,poiidEncrypt:this.data.poiIdEncrypt,enterchannel:"mtwx",source:this.data.source,ceDealId:this.data.ceDealId,userid:c.globalData.userId,joint:"new_wx"},mtsi:!0},(function(t){return t&&t.data&&(t.data.ci=t.data.cityId||0),t})).then((function(t){t&&200===t.code&&t.data?e.setData({newDealCouponInfo:t.data}):e.diyReport("new-food-poi-goods-shelf",1,{message:"新货架接口返回异常"})}))},loadPoiPopupInfo:function(t){var e=this;return o(a().mark((function o(){var i;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return a.next=2,new d.default((function(t){c.finger.then((function(e){e.finger.g((function(e){t(e||"")}))}))}));case 2:i=a.sent,e._commonRequest({url:"https://apimeishi.meituan.com/meishi/poi/v1/poi/popup/".concat(t),data:{poiid:t,poiidEncrypt:e.data.poiIdEncrypt,enterchannel:"mtwx",ticketId:e.data.ticketId,bizId:e.data.bizId,userid:c.globalData.userId,version_name:c.version,openid:c.globalData.openId,fingerprint:i},mtsi:!0},(function(t){return t&&t.data&&(t.data.ci=t.data.cityId||0),t})).then((function(t){t&&t.data&&e.setData({popupInfo:t.data})}));case 4:case"end":return a.stop()}}),o)})))()},loadBizCoupon:function(t){var e=this;this._commonRequest({url:"".concat(p,"/meishi/weixinapp/v1/poi/busiCoupon/").concat(t),data:{poiid:t,poiidEncrypt:this.data.poiIdEncrypt},mtsi:!0},(function(t){var e=t.data;return e&&!e.userId&&(t.data.userId=0),e&&!e.token&&(t.data.token=""),t.data.joint="new_wx",t})).then((function(a){if(a&&200===a.code&&a.data){var o=a.data||{};e.setData({bizCouponInfo:o});var i=o||{},n=i.purchasedSkuInfo,r=void 0===n?[]:n,d=i.productSkuInfo,p=void 0===d?[]:d,s=r&&r.length||p&&p.length;e.diyReport("poi-coupon-package-show",s?1:0,{message:s?"展示":"无数据"})}else{console.error("[poi-meishi-loadBizCoupon]",{res:a});try{e.diyReport("poi-coupon-package-show",0,{message:"异常"}),c.owl.error.addError("meishi.poi.loadBizCoupon.error",{tags:{poiId:t,res:a,bizCategory:"meishi"}},!0)}catch(t){console.error("[poi-meishi-loadBizCoupon] 上报出错",{error:t})}}}))},showmore:function(t){var e={};"deal"===t.target.dataset.type?(e.hasMoreDeal=!1,s.moduleClick("b_txj3ig5t",{poi_id:this.data.poiId,poi_id_encrypt:this.data.poiIdEncrypt})):(e.hasMoreCoupon=!1,s.moduleClick("b_9630utwj",{poi_id:this.data.poiId,poi_id_encrypt:this.data.poiIdEncrypt})),this.setData(e)},diyReport:function(t,e,a){try{var o=c.owl.newMetric();o.setMetric(t,e),o.setTags(a||{}),o.report()}catch(t){console.error("[poi-meishi-diyReport] 上报出错",{error:t})}}}});
},{isPage:false,isComponent:true,currentFile:'mt/components/food/food-pack/food-pack.js'});require("mt/components/food/food-pack/food-pack.js");$gwx16_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_11 || [];
function gz$gwx16_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'joinMaskShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_11=true;
var x=['./mt/components/food/join-share-dialog/join-share-dialog.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_11_1()
var o6H=_v()
_(r,o6H)
if(_oz(z,0,e,s,gg)){o6H.wxVkey=1
}
o6H.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/components/food/join-share-dialog/join-share-dialog.wxml'] = [$gwx16_XC_11, './mt/components/food/join-share-dialog/join-share-dialog.wxml'];else __wxAppCode__['mt/components/food/join-share-dialog/join-share-dialog.wxml'] = $gwx16_XC_11( './mt/components/food/join-share-dialog/join-share-dialog.wxml' );
	;__wxRoute = "mt/components/food/join-share-dialog/join-share-dialog";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/food/join-share-dialog/join-share-dialog.js";define("mt/components/food/join-share-dialog/join-share-dialog.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0});Component({properties:{joinMaskShow:{type:Boolean,default:!1}},data:{},methods:{handleJoin:function(){this.triggerEvent("handleJoin")},handleReject:function(){this.triggerEvent("handleReject")},goRule:function(){e.navigateTo({url:"/index/pages/h5/h5?weburl=".concat(encodeURIComponent("https://rules-center.meituan.com/m/detail/2"))})}}});
},{isPage:false,isComponent:true,currentFile:'mt/components/food/join-share-dialog/join-share-dialog.js'});require("mt/components/food/join-share-dialog/join-share-dialog.js");$gwx16_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_12 || [];
function gz$gwx16_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'packList']],[[2,'>'],[[6],[[7],[3,'packList']],[3,'length']],[1,0]]])
Z([3,'merchant-coupon'])
Z([3,'icon'])
Z([[7],[3,'couponPackIcon']])
Z([[7],[3,'packList']])
Z([3,'skuId'])
Z([3,'onShowMore'])
Z([[7],[3,'checkCode']])
Z([[7],[3,'item']])
Z([[7],[3,'couponPackCount']])
Z([[7],[3,'forceLogin']])
Z([[7],[3,'isClosed']])
Z([[7],[3,'isPurchased']])
Z([[7],[3,'poiId']])
Z([[7],[3,'poiIdEncrypt']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_12=true;
var x=['./mt/components/food/merchant-coupon/merchant-coupon.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_12_1()
var c8H=_v()
_(r,c8H)
if(_oz(z,0,e,s,gg)){c8H.wxVkey=1
var h9H=_n('view')
_rz(z,h9H,'class',1,e,s,gg)
var o0H=_mz(z,'image',['class',2,'src',1],[],e,s,gg)
_(h9H,o0H)
var cAI=_v()
_(h9H,cAI)
var oBI=function(aDI,lCI,tEI,gg){
var bGI=_mz(z,'biz-coupon-card',['bind:showMore',6,'checkCode',1,'couponPack',2,'couponPackCount',3,'forceLogin',4,'isClosed',5,'isPurchased',6,'poiId',7,'poiIdEncrypt',8],[],aDI,lCI,gg)
_(tEI,bGI)
return tEI
}
cAI.wxXCkey=4
_2z(z,4,oBI,e,s,gg,cAI,'item','index','skuId')
_(c8H,h9H)
}
c8H.wxXCkey=1
c8H.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/components/food/merchant-coupon/merchant-coupon.wxml'] = [$gwx16_XC_12, './mt/components/food/merchant-coupon/merchant-coupon.wxml'];else __wxAppCode__['mt/components/food/merchant-coupon/merchant-coupon.wxml'] = $gwx16_XC_12( './mt/components/food/merchant-coupon/merchant-coupon.wxml' );
	;__wxRoute = "mt/components/food/merchant-coupon/merchant-coupon";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/food/merchant-coupon/merchant-coupon.js";define("mt/components/food/merchant-coupon/merchant-coupon.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=function(t){return null==t};Component({properties:{bizCouponInfo:{type:Object,default:null},poiId:{type:String,default:null},poiIdEncrypt:{type:String,default:null}},data:{packList:[],forceLogin:!1,checkCode:0},attached:function(){var t=this.data.bizCouponInfo;if(t){var o,n=t.purchaseStatus,e=t.productSkuInfo,u=t.productSkuLogoUrl,r=t.purchasedSkuInfo,a=t.forceLogin,c=t.checkCode,i=1===n;o=i?r:e,Array.isArray(o)&&(o=this.filterCouponPack(o),this.setData({packList:o.length>0?[o[0]]:null,isClosed:i&&o.length>1,couponPackCount:o.length||0,couponPackList:o,isPurchased:i,couponPackIcon:u,forceLogin:a||!1,checkCode:c||0}))}},methods:{filterCouponPack:function(o){return o.filter((function(o){var n=(o||{}).busiCouponInfoList;return Array.isArray(n)&&n.length>0&&!n.some((function(o){return!o.threshold||""===o.value||t(o.value)||t(o.status)}))}))},onShowMore:function(){this.setData({packList:this.data.couponPackList,isClosed:!1})}}});
},{isPage:false,isComponent:true,currentFile:'mt/components/food/merchant-coupon/merchant-coupon.js'});require("mt/components/food/merchant-coupon/merchant-coupon.js");$gwx16_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_13 || [];
function gz$gwx16_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'payInfo']],[[2,'||'],[[6],[[7],[3,'payInfo']],[3,'originPayText']],[[6],[[6],[[7],[3,'payInfo']],[3,'discountPayTexts']],[3,'length']]]])
Z([3,'pay-wrap'])
Z([3,'icon'])
Z([3,'https://p0.meituan.net/codeman/f2779a2b54903b8fcbc7d7624f323645570.png'])
Z([3,'open'])
Z([3,'left-content'])
Z([[6],[[7],[3,'payInfo']],[3,'originPayText']])
Z([[6],[[7],[3,'payInfo']],[3,'discountPayTexts']])
Z([3,'index'])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'index']],[1,0]],[[2,'>'],[[7],[3,'disLen']],[1,1]]],[[7],[3,'folded']]])
Z([3,'https://p1.meituan.net/codeman/c767271cec4676733994b48484852cb8292.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_13=true;
var x=['./mt/components/food/pay-bill/pay-bill.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_13_1()
var xII=_v()
_(r,xII)
if(_oz(z,0,e,s,gg)){xII.wxVkey=1
var oJI=_n('view')
_rz(z,oJI,'class',1,e,s,gg)
var fKI=_mz(z,'image',['class',2,'src',1],[],e,s,gg)
_(oJI,fKI)
var cLI=_mz(z,'view',['bindtap',4,'class',1],[],e,s,gg)
var hMI=_v()
_(cLI,hMI)
if(_oz(z,6,e,s,gg)){hMI.wxVkey=1
}
var oNI=_v()
_(cLI,oNI)
var cOI=function(lQI,oPI,aRI,gg){
var eTI=_v()
_(aRI,eTI)
if(_oz(z,9,lQI,oPI,gg)){eTI.wxVkey=1
var bUI=_n('image')
_rz(z,bUI,'src',10,lQI,oPI,gg)
_(eTI,bUI)
}
eTI.wxXCkey=1
eTI.wxXCkey=3
return aRI
}
oNI.wxXCkey=4
_2z(z,7,cOI,e,s,gg,oNI,'item','index','index')
hMI.wxXCkey=1
_(oJI,cLI)
_(xII,oJI)
}
xII.wxXCkey=1
xII.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/components/food/pay-bill/pay-bill.wxml'] = [$gwx16_XC_13, './mt/components/food/pay-bill/pay-bill.wxml'];else __wxAppCode__['mt/components/food/pay-bill/pay-bill.wxml'] = $gwx16_XC_13( './mt/components/food/pay-bill/pay-bill.wxml' );
	;__wxRoute = "mt/components/food/pay-bill/pay-bill";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/food/pay-bill/pay-bill.js";define("mt/components/food/pay-bill/pay-bill.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),e=require("../../../../utils/lx.js"),i=require("../../../../utils/util.js"),o=getApp()||{};Component({properties:{payInfo:{type:Object,default:null,observer:"onPayInfoChange"},poiId:{type:String,default:null},poiIdEncrypt:{type:String,default:null},forceLogin:{type:Boolean,value:!1},checkCode:{type:Number,value:0}},data:{folded:!0,disLen:0},methods:{onPayInfoChange:function(t){if(t&&Array.isArray(t.discountPayTexts)){var i=t.discountPayTexts.length;this.setData({disLen:i}),e.moduleView("b_ewe9wia5",{poi_id:this.data.poiId,poi_id_encrypt:this.data.poiIdEncrypt})}},open:function(){var t=this.data,i=t.folded;t.disLen&&i&&(this.setData({folded:!1}),e.moduleClick("b_uulf8gln",{poi_id:this.data.poiId,poi_id_encrypt:this.data.poiIdEncrypt}))},showForceLoginToast:function(){t.showToast({title:"登录状态异常，请尝试重新登录或联系客服咨询解决",icon:"none"})},handlejump:function(){var n=this;if(this.data.forceLogin){var a=i.getCurrentPagePath();[400,401,1600,101e3].includes(this.data.checkCode)?o.login((function(){a&&t.redirectTo({url:a})}),(function(){return n.showForceLoginToast()})):this.showForceLoginToast()}else{var d=this.data,r=d.poiId,s=d.poiIdEncrypt;o.getCityInfo({useIpGeo:!0}).then((function(e){t.navigateTo({url:"/food/pages/maiton/order/order?poiId=".concat(r,"&poiIdEncrypt=").concat(s,"&cityId=").concat(e.id)})})),e.moduleClick("b_t7gt502f",{poi_id:r,poi_id_encrypt:this.data.poiIdEncrypt})}}}});
},{isPage:false,isComponent:true,currentFile:'mt/components/food/pay-bill/pay-bill.js'});require("mt/components/food/pay-bill/pay-bill.js");$gwx16_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_14 || [];
function gz$gwx16_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tabs-container'])
Z([[7],[3,'isOfflineMerchantsQrcode']])
Z([3,'onTabClick'])
Z([3,'tab-item-con'])
Z([3,'write'])
Z([3,'operator-image'])
Z([3,'https://p0.meituan.net/travelcube/da2d65225c1d5b98e3fd903480fb18961177.png'])
Z([3,'tab-item'])
Z([[2,'&&'],[[7],[3,'showShareTips']],[[2,'!'],[[7],[3,'isLogin']]]])
Z(z[2])
Z(z[3])
Z([3,'share'])
Z(z[5])
Z([3,'https://p0.meituan.net/travelcube/7625a3c4ef6a3e4b8099bc0670f9a94e708.png'])
Z([[7],[3,'showShareTips']])
Z([[7],[3,'activeCollectIcon']])
Z([3,'handleCollect'])
Z([[7],[3,'defaultCollectIcon']])
Z([[7],[3,'isBottomTabs']])
Z([[7],[3,'poiId']])
Z([[7],[3,'collectType']])
Z([[7],[3,'collectUniqueType']])
Z([[7],[3,'showZan']])
Z(z[7])
Z([[2,'!'],[[7],[3,'isLogin']]])
Z(z[2])
Z(z[3])
Z([3,'zan'])
Z(z[5])
Z([[2,'?:'],[[7],[3,'zanStatus']],[1,'https://p0.meituan.net/travelcube/2519344ecd2bd2ceba2999abe2121d152129.png'],[1,'https://p0.meituan.net/travelcube/b0ff8b3037c5bceb838c4e6eab8f06c03018.png']])
Z([[2,'&&'],[[7],[3,'isRebate']],[[2,'!'],[[7],[3,'showShareTips']]]])
Z([3,'rebate-icon'])
Z([[6],[[7],[3,'rebateInfo']],[3,'bubbleIcon']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_14=true;
var x=['./mt/components/food/poi-bottom-tabs/poi-bottom-tabs.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_14_1()
var xWI=_n('view')
_rz(z,xWI,'class',0,e,s,gg)
var oXI=_v()
_(xWI,oXI)
if(_oz(z,1,e,s,gg)){oXI.wxVkey=1
var h1I=_mz(z,'view',['bindtap',2,'class',1,'data-type',2],[],e,s,gg)
var o2I=_mz(z,'image',['class',5,'src',1],[],e,s,gg)
_(h1I,o2I)
_(oXI,h1I)
}
var c3I=_n('view')
_rz(z,c3I,'class',7,e,s,gg)
var o4I=_v()
_(c3I,o4I)
if(_oz(z,8,e,s,gg)){o4I.wxVkey=1
}
var a6I=_mz(z,'view',['bindtap',9,'class',1,'data-type',2],[],e,s,gg)
var t7I=_mz(z,'image',['class',12,'src',1],[],e,s,gg)
_(a6I,t7I)
_(c3I,a6I)
var l5I=_v()
_(c3I,l5I)
if(_oz(z,14,e,s,gg)){l5I.wxVkey=1
}
o4I.wxXCkey=1
l5I.wxXCkey=1
_(xWI,c3I)
var e8I=_mz(z,'mt-collection',['activeCollectIcon',15,'bind:handleCollect',1,'defaultCollectIcon',2,'isBottomTabs',3,'oId',4,'type',5,'uniqueType',6],[],e,s,gg)
_(xWI,e8I)
var fYI=_v()
_(xWI,fYI)
if(_oz(z,22,e,s,gg)){fYI.wxVkey=1
var b9I=_n('view')
_rz(z,b9I,'class',23,e,s,gg)
var o0I=_v()
_(b9I,o0I)
if(_oz(z,24,e,s,gg)){o0I.wxVkey=1
}
var xAJ=_mz(z,'view',['bindtap',25,'class',1,'data-type',2],[],e,s,gg)
var oBJ=_mz(z,'image',['class',28,'src',1],[],e,s,gg)
_(xAJ,oBJ)
_(b9I,xAJ)
o0I.wxXCkey=1
_(fYI,b9I)
}
var cZI=_v()
_(xWI,cZI)
if(_oz(z,30,e,s,gg)){cZI.wxVkey=1
var fCJ=_mz(z,'image',['class',31,'src',1],[],e,s,gg)
_(cZI,fCJ)
}
oXI.wxXCkey=1
oXI.wxXCkey=3
fYI.wxXCkey=1
fYI.wxXCkey=3
cZI.wxXCkey=1
cZI.wxXCkey=3
_(r,xWI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/components/food/poi-bottom-tabs/poi-bottom-tabs.wxml'] = [$gwx16_XC_14, './mt/components/food/poi-bottom-tabs/poi-bottom-tabs.wxml'];else __wxAppCode__['mt/components/food/poi-bottom-tabs/poi-bottom-tabs.wxml'] = $gwx16_XC_14( './mt/components/food/poi-bottom-tabs/poi-bottom-tabs.wxml' );
	;__wxRoute = "mt/components/food/poi-bottom-tabs/poi-bottom-tabs";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/food/poi-bottom-tabs/poi-bottom-tabs.js";define("mt/components/food/poi-bottom-tabs/poi-bottom-tabs.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../@babel/runtime/helpers/typeof"),a=require("../../../../@babel/runtime/helpers/objectSpread2"),i=e(require("../../../../npm/@analytics/wechat-sdk/lib/index.js")),r=require("../../../../utils/pt-report.js"),o=require("../../../../utils/raptor-click-keys.js"),n=require("../../../../utils/util.js"),s=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),l=getApp(),c=require("../../../utils/commonPoi.js");Component({properties:{poiId:{type:String,value:""},poiIdEncrypt:{type:String,value:""},hasPaid:{type:String,value:"",observer:"onHasPaidChange"},shareCode:{type:String,default:""},defaultCollectIcon:{type:String,value:"https://p0.meituan.net/travelcube/29a1a7293ca85d96afc15f59ff7bda621251.png"},activeCollectIcon:{type:String,value:"https://p0.meituan.net/travelcube/2276fd1eca991d989c8c2ee5e4d5533e862.png"},collectType:{type:String,value:"1"},collectUniqueType:{type:String,value:"10"},isBottomTabs:{type:Boolean,value:!0},isOfflineMerchantsQrcode:{type:Boolean,value:!1,observer:"onWriteDpShowOrHide"},rebateInfo:{type:Object,value:{},observer:"onRebateInfoChange"},showShareTips:{type:Boolean,default:!1},showZan:{type:Boolean,default:!1},isLogin:{type:Boolean,default:!1},zanStatus:{type:Boolean,default:!1},lxParams:{type:Object,default:{}}},data:{isRebate:!1,rebateInfo:null,bubbleLeft:"",iPhoneX:(0,n.isIphoneX)()},attached:function(){this.countBubbleLeft()},methods:{onTabClick:function(e){switch((e.currentTarget&&e.currentTarget.dataset).type){case"write":this.goToWriteDpMiniProgram();break;case"share":(0,r.recordAction)(o.foodPoiShareClick,{type:"func"}),this.getUserStautsAndShare();break;case"collect":this.handleCollect();break;case"zan":this.handleZan()}},goToWriteDpMiniProgram:function(){var e=this.properties,t=e.poiId,i=e.poiIdEncrypt,r=e.lxParams;(t||i)&&(this.lxReport("moduleClick","b_group_cwvvfmmk_mc","写评论",a({},r)),s.navigateToMiniProgram({appId:"wx734c1ad7b3562129",path:"packages/dp-wxapp-review/pages/index/index?referid=".concat(t,"&referidEncrypt=").concat(i,"&refertype=0&dotsource=569&env=mt&needBack=true"),envVersion:"release",extraData:{referType:"0",referId:t,referidEncrypt:i,env:"mt",source:"mt-wxapp"},success:function(){}}))},compHandleShare:function(e){var t=this.properties,i=t.hasPaid,r=t.shareCode,o=t.lxParams;switch(i){case"true":this.lxReport("moduleClick","b_ub1vkzm0","分享",a(a({shareCode:r||-999},o),{},{tab_name:this.data.showShareTips?"分享本店，商家有奖励":""}));break;case"false":this.lxReport("moduleClick","b_group_cx5pblzh_mc","分享",a(a({shareCode:r||-999},o),{},{tab_name:this.data.showShareTips?"分享本店，商家有奖励":""}))}e?this.triggerEvent(e):this.triggerEvent("compHandleShare")},handleCollect:function(e){e&&e.detail&&e.detail.isCollected&&this.triggerEvent("handleCollectClick");var t=this.properties,i=t.hasPaid,r=t.shareCode,o=t.lxParams;switch(i){case"true":this.lxReport("moduleClick","b_ub1vkzm0","收藏",a({shareCode:r||-999},o));break;case"false":this.lxReport("moduleClick","b_group_cx5pblzh_mc","收藏",a({shareCode:r||-999},o))}},lxReport:function(e,a,r,o){var n=this,s=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null;l.getOpenId().then((function(l){var c={open_id:l,poi_id:n.properties.poiId};return r&&(c.button_name=r),o&&"object"===t(o)&&Object.assign(c,o),s?i.default[e](a,c,s):i.default[e](a,c)}))},onWriteDpShowOrHide:function(e){e&&this.lxReport("moduleView","b_group_cwvvfmmk_mv","写评论",null,{cid:"c_doyuzb5v"})},onHasPaidChange:function(e){var t=this.properties,i=t.shareCode,r=t.lxParams;switch(e){case"true":this.lxReport("moduleView","b_cn40nn0x","分享",a(a({shareCode:i||-999},r),{},{tab_name:this.data.showShareTips?"分享本店，商家有奖励":""}),{cid:"c_doyuzb5v"}),this.lxReport("moduleView","b_cn40nn0x","收藏",a(a({shareCode:i||-999},r),{},{tab_name:this.data.showShareTips?"分享本店，商家有奖励":""}),{cid:"c_doyuzb5v"});break;case"false":this.lxReport("moduleView","b_group_cx5pblzh_mv","分享",a(a({shareCode:i||-999},r),{},{tab_name:this.data.showShareTips?"分享本店，商家有奖励":""}),{cid:"c_doyuzb5v"}),this.lxReport("moduleView","b_group_cx5pblzh_mv","收藏",a(a({shareCode:i||-999},r),{},{tab_name:this.data.showShareTips?"分享本店，商家有奖励":""}),{cid:"c_doyuzb5v"})}},onRebateInfoChange:function(e){if(e){var t=e.hasActivity;this.setData({isRebate:1===t,rebateInfo:e})}},countBubbleLeft:function(){var e;e=this.data.isOfflineMerchantsQrcode?"390":"218",this.setData({bubbleLeft:e})},wxMobileLoginClickShare:function(e){this.triggerEvent("loginAndShare",e)},wxMobileLoginClickZan:function(e){this.triggerEvent("loginAndZan",e)},getUserStautsAndShare:c.debounce((function(){this.data.showShareTips&&this.data.isLogin?this.compHandleShare("getUserStautsAndShare"):this.compHandleShare()})),handleZan:function(){var e=this.properties,t=e.hasPaid,i=e.shareCode,r=e.lxParams,o=e.zanStatus;this.lxReport("moduleClick","true"===t?"b_ub1vkzm0":"b_group_cx5pblzh_mc",o?"已点赞":"点赞",a({shareCode:i||-999},r)),this.triggerEvent("handleZan")}}});
},{isPage:false,isComponent:true,currentFile:'mt/components/food/poi-bottom-tabs/poi-bottom-tabs.js'});require("mt/components/food/poi-bottom-tabs/poi-bottom-tabs.js");$gwx16_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_15 || [];
function gz$gwx16_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'poiDetail']])
Z([3,'poi-charge-header-container'])
Z([[2,'||'],[[2,'==='],[[7],[3,'showType']],[1,2]],[[2,'==='],[[7],[3,'showType']],[1,3]]])
Z([3,'top-title'])
Z([3,'poi-info'])
Z([[2,'>'],[[7],[3,'starsData']],[1,0]])
Z([[2,'<='],[[7],[3,'starsData']],[1,5]])
Z([[2,'&&'],[[7],[3,'starsData']],[[6],[[7],[3,'poiDetail']],[3,'markNumbers']]])
Z([[2,'&&'],[[6],[[7],[3,'poiDetail']],[3,'avgPrice']],[[6],[[7],[3,'poiDetail']],[3,'markNumbers']]])
Z([[6],[[7],[3,'poiDetail']],[3,'avgPrice']])
Z([[6],[[7],[3,'poiDetail']],[3,'currentInfoTags']])
Z([3,'poi-image-info'])
Z([[2,'==='],[[7],[3,'showType']],[1,2]])
Z([3,'swiper-container'])
Z([3,'checkStatus'])
Z([3,'handleSwiperchange'])
Z([3,'swiper'])
Z([[7],[3,'bigImageUrls']])
Z([[7],[3,'index']])
Z([3,'previewImg'])
Z([3,'slide-image'])
Z(z[18])
Z([[7],[3,'item']])
Z([[7],[3,'activePicIndex']])
Z([[2,'==='],[[7],[3,'showType']],[1,3]])
Z([3,'handleScrollView'])
Z([3,'scrollToRight'])
Z([[2,'-'],[1,50]])
Z([3,'true'])
Z([3,'height: 240rpx;'])
Z([[7],[3,'imageList']])
Z(z[18])
Z(z[19])
Z([3,'small-img'])
Z(z[18])
Z([[6],[[7],[3,'item']],[3,'smallPicUrl']])
Z([3,'jumpToPoiAlbum'])
Z([3,'normal-image-info'])
Z([3,'poi-pic'])
Z([3,'widthFix'])
Z([[2,'?:'],[[2,'>'],[[6],[[7],[3,'imageList']],[3,'length']],[1,0]],[[6],[[6],[[7],[3,'imageList']],[1,0]],[3,'bigPicUrl']],[1,'']])
Z([[2,'>'],[[7],[3,'imgCount']],[1,0]])
Z([3,'album-logo'])
Z([3,'https://p0.meituan.net/wxapp/cc53038aa707edc2971eb8028612d1ce2435.png'])
Z(z[41])
Z([[2,'==='],[[7],[3,'showType']],[1,1]])
Z([3,'bottom-title'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'forceLogin']]],[[2,'||'],[[2,'>'],[[7],[3,'starsData']],[1,0]],[[6],[[7],[3,'poiDetail']],[3,'avgPrice']]]])
Z(z[4])
Z([[2,'>'],[[7],[3,'starsData']],[1,0]])
Z([[2,'&&'],[[2,'<='],[[7],[3,'starsData']],[1,5]],[[2,'>'],[[7],[3,'starsData']],[1,0]]])
Z(z[9])
Z(z[10])
Z([[7],[3,'forceLogin']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_15=true;
var x=['./mt/components/food/poi-charge-header/poi-charge-header.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_15_1()
var hEJ=_v()
_(r,hEJ)
if(_oz(z,0,e,s,gg)){hEJ.wxVkey=1
var oFJ=_n('view')
_rz(z,oFJ,'class',1,e,s,gg)
var cGJ=_v()
_(oFJ,cGJ)
if(_oz(z,2,e,s,gg)){cGJ.wxVkey=1
var lIJ=_n('view')
_rz(z,lIJ,'class',3,e,s,gg)
var tKJ=_n('view')
_rz(z,tKJ,'class',4,e,s,gg)
var eLJ=_v()
_(tKJ,eLJ)
if(_oz(z,5,e,s,gg)){eLJ.wxVkey=1
var oPJ=_v()
_(eLJ,oPJ)
if(_oz(z,6,e,s,gg)){oPJ.wxVkey=1
}
oPJ.wxXCkey=1
}
var bMJ=_v()
_(tKJ,bMJ)
if(_oz(z,7,e,s,gg)){bMJ.wxVkey=1
}
var oNJ=_v()
_(tKJ,oNJ)
if(_oz(z,8,e,s,gg)){oNJ.wxVkey=1
}
var xOJ=_v()
_(tKJ,xOJ)
if(_oz(z,9,e,s,gg)){xOJ.wxVkey=1
}
eLJ.wxXCkey=1
bMJ.wxXCkey=1
oNJ.wxXCkey=1
xOJ.wxXCkey=1
_(lIJ,tKJ)
var aJJ=_v()
_(lIJ,aJJ)
if(_oz(z,10,e,s,gg)){aJJ.wxVkey=1
}
aJJ.wxXCkey=1
_(cGJ,lIJ)
}
var fQJ=_n('view')
_rz(z,fQJ,'class',11,e,s,gg)
var cRJ=_v()
_(fQJ,cRJ)
if(_oz(z,12,e,s,gg)){cRJ.wxVkey=1
var hSJ=_n('view')
_rz(z,hSJ,'class',13,e,s,gg)
var cUJ=_mz(z,'swiper',['bindanimationfinish',14,'bindchange',1,'class',2],[],e,s,gg)
var oVJ=_v()
_(cUJ,oVJ)
var lWJ=function(tYJ,aXJ,eZJ,gg){
var o2J=_mz(z,'image',['bindtap',19,'class',1,'data-index',2,'src',3],[],tYJ,aXJ,gg)
_(eZJ,o2J)
return eZJ
}
oVJ.wxXCkey=4
_2z(z,17,lWJ,e,s,gg,oVJ,'item','index','{{index}}')
_(hSJ,cUJ)
var oTJ=_v()
_(hSJ,oTJ)
if(_oz(z,23,e,s,gg)){oTJ.wxVkey=1
}
oTJ.wxXCkey=1
_(cRJ,hSJ)
}
else if(_oz(z,24,e,s,gg)){cRJ.wxVkey=2
var x3J=_mz(z,'scroll-view',['bindscroll',25,'bindscrolltolower',1,'lowerThreshold',2,'scrollX',3,'style',4],[],e,s,gg)
var o4J=_v()
_(x3J,o4J)
var f5J=function(h7J,c6J,o8J,gg){
var o0J=_mz(z,'image',['bindtap',32,'class',1,'data-index',2,'src',3],[],h7J,c6J,gg)
_(o8J,o0J)
return o8J
}
o4J.wxXCkey=4
_2z(z,30,f5J,e,s,gg,o4J,'item','index','{{index}}')
_(cRJ,x3J)
}
else{cRJ.wxVkey=3
var lAK=_mz(z,'view',['bindtap',36,'class',1],[],e,s,gg)
var eDK=_mz(z,'image',['class',38,'mode',1,'src',2],[],e,s,gg)
_(lAK,eDK)
var aBK=_v()
_(lAK,aBK)
if(_oz(z,41,e,s,gg)){aBK.wxVkey=1
var bEK=_mz(z,'image',['class',42,'src',1],[],e,s,gg)
_(aBK,bEK)
}
var tCK=_v()
_(lAK,tCK)
if(_oz(z,44,e,s,gg)){tCK.wxVkey=1
}
aBK.wxXCkey=1
aBK.wxXCkey=3
tCK.wxXCkey=1
_(cRJ,lAK)
}
cRJ.wxXCkey=1
cRJ.wxXCkey=3
cRJ.wxXCkey=3
cRJ.wxXCkey=3
_(oFJ,fQJ)
var oHJ=_v()
_(oFJ,oHJ)
if(_oz(z,45,e,s,gg)){oHJ.wxVkey=1
var oFK=_n('view')
_rz(z,oFK,'class',46,e,s,gg)
var xGK=_v()
_(oFK,xGK)
if(_oz(z,47,e,s,gg)){xGK.wxVkey=1
var cJK=_n('view')
_rz(z,cJK,'class',48,e,s,gg)
var hKK=_v()
_(cJK,hKK)
if(_oz(z,49,e,s,gg)){hKK.wxVkey=1
var cMK=_v()
_(hKK,cMK)
if(_oz(z,50,e,s,gg)){cMK.wxVkey=1
}
cMK.wxXCkey=1
}
var oLK=_v()
_(cJK,oLK)
if(_oz(z,51,e,s,gg)){oLK.wxVkey=1
}
hKK.wxXCkey=1
oLK.wxXCkey=1
_(xGK,cJK)
}
var oHK=_v()
_(oFK,oHK)
if(_oz(z,52,e,s,gg)){oHK.wxVkey=1
}
var fIK=_v()
_(oFK,fIK)
if(_oz(z,53,e,s,gg)){fIK.wxVkey=1
}
xGK.wxXCkey=1
oHK.wxXCkey=1
fIK.wxXCkey=1
_(oHJ,oFK)
}
cGJ.wxXCkey=1
oHJ.wxXCkey=1
_(hEJ,oFJ)
}
else{hEJ.wxVkey=2
}
hEJ.wxXCkey=1
hEJ.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/components/food/poi-charge-header/poi-charge-header.wxml'] = [$gwx16_XC_15, './mt/components/food/poi-charge-header/poi-charge-header.wxml'];else __wxAppCode__['mt/components/food/poi-charge-header/poi-charge-header.wxml'] = $gwx16_XC_15( './mt/components/food/poi-charge-header/poi-charge-header.wxml' );
	;__wxRoute = "mt/components/food/poi-charge-header/poi-charge-header";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/food/poi-charge-header/poi-charge-header.js";define("mt/components/food/poi-charge-header/poi-charge-header.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../../@babel/runtime/helpers/interopRequireWildcard").default;require("../../../../@babel/runtime/helpers/Arrayincludes");var i=require("../../../../@babel/runtime/helpers/slicedToArray"),a=e(require("../../../../npm/@mtfe/mt-weapp-city/index.js")),o=t(require("../../../../utils/promise-6.1.0.js")),n=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),r=require("../../../../utils/lx.js"),s=require("../../../../utils/util.js"),d=getApp()||{},l="b_ndjwxxmv",c="b_r8k878r6";Component({properties:{poiId:{type:String,default:null,observer:"onPoiChange"},poiIdEncrypt:{type:String,default:null}},data:{message:"poi付费头图",poiDetail:null,showType:null,imageList:null,starsData:null,starsList:[1,2,3,4,5],activePicIndex:1,viewedInfo:{},systemOS:"android",forceLogin:!1,checkCode:0},lifetimes:{ready:function(){var t=this;d.getSysInfo().then((function(e){var i=(e.system||"").toLowerCase().indexOf("ios")>-1?"ios":"android";t.setData({systemOS:i})}))}},methods:{onPoiChange:function(t){t&&this.loadData(t)},loadData:function(t){var e=this,n={data:{}},s=a.getCityInfo(),l=a.getLocation(),c=d.getSysInfo();return r.get("utm"),n.data.userId=d.globalData.userId,n.data.uuid=d.globalData.uuid||"",n.data.utm_medium="WEIXINPROGRAM",n.data.token=d.globalData.token,n.data.version="9.6.0",n.data.joint="new_wx",n.data.poiIdEncrypt=this.data.poiIdEncrypt,o.default.all([s,l,c]).then((function(t){var e=i(t,3),a=e[0],o=e[1],r=(e[2].system||"").replace(/[^a-z|A-Z]/g,"").toLocaleLowerCase();return n.data.cityId=a.id,n.data.lat=o.latitude,n.data.lng=o.longitude,n.data.platform=r,n})).catch((function(){return r.get("utm"),n.data.cityId=1,n.data.lat="",n.data.lng="",n.data.platform="",n})).then((function(i){e.loadPoiDetail(i,t).then((function(t){if(t.data){var i=t.data,a=i.name,o=i.avgScore,n=i.markNumbers,r=i.avgPrice,s=i.shopTag,d=i.frontImages,l=i.imgCount,c=i.forceLogin,u=i.forceScore,h=i.checkCode,p=i.currentInfoTags,m=(d||{}).imageList||[],g=(d||{}).showMode||0;g=3===g&&m.length<4?1:g;var f=n<1e4?n:"".concat(10*(n/1e4).toFixed(1)/10,"万"),v=[];m.forEach((function(t){v.push(t.bigPicUrl)}));var w=e.data.viewedInfo||{};switch(g){case 1:e.handleLxReport("view",g);break;case 2:e.handleLxReport("view",g,1),w[1]=!0;break;case 3:e.handleLxReport("view",g,1),e.handleLxReport("view",g,2),e.handleLxReport("view",g,3),w[1]=!0,w[2]=!0,w[3]=!0}var b="";if(p){var I=p.infoTags;I&&I.length>0&&(b=I.join("，"))}e.setData({forceLogin:c||!1,checkCode:h||0,poiDetail:{name:a,markNumbers:f,avgPrice:r,shopTag:s||null,forceScore:u||"",currentInfoTags:p||null,infoTagsStr:b||""},starsData:o,showType:g,imageList:m,imgCount:l,bigImageUrls:v,viewedInfo:w})}}))}))},loadPoiDetail:function(t,e){var i=Object.assign({},t);return i.data=Object.assign({},t.data),i.url="".concat("https://apimeishi.meituan.com","/meishi/weixinapp/v1/poi/base/").concat(e),i.useSign=!0,i.useSignAndSiua=!0,s.request(i).then((function(t){return 200===t.statusCode?t.data:{code:-1,msg:t.message}}))},previewImg:function(t){var e=+t.currentTarget.dataset.index,i=this.data.bigImageUrls[e],a=this.data.bigImageUrls;n.previewImage({_mt:{sceneToken:"pt-6cc65e4bf0173693"},current:i,urls:a}),2===this.data.showType&&this.data.canJumpToAlbum&&this.setData({canJumpToAlbum:!1}),this.handleLxReport("click",this.data.showType,e+1)},handleJumpToPoiAlbum:function(){var t=this;this.isJumping||(this.isJumping=!0,n.navigateTo({url:"/mt/pages/poi/album?id=".concat(this.data.poiId,"&idEncrypt=").concat(this.data.poiIdEncrypt)}),setTimeout((function(){t.isJumping=!1,t.setData({canJumpToAlbum:!0})}),500))},handleScrollView:function(t){var e=t.detail,i=e.scrollLeft,a=e.scrollWidth,o=this.data,n=o.imageList,s=o.viewedInfo,d=3,l=(330*n.length+100+30)*i/a-260;if(l>0){var c=Math.ceil(l/330);c>0&&(d+=c)}if(d>n.length&&!s.viewShowMore){var u={poi_id:this.data.poiId,poi_id_encrypt:this.data.poiIdEncrypt};r.moduleView("b_meishi_olox8rsd_mv",u),s.viewShowMore=!0,this.setData({viewedInfo:s})}else d<=n.length&&!s[d]&&(this.handleLxReport("view",3,d),s[d]=!0,this.setData({viewedInfo:s}))},scrollToRight:function(t){t.detail&&"right"===t.detail.direction&&(r.moduleClick("b_meishi_olox8rsd_mc",{poi_id:this.data.poiId,poi_id_encrypt:this.data.poiIdEncrypt}),this.handleJumpToPoiAlbum())},handleSwiperchange:function(t){(this.data.bigImageUrls||[]).length;var e=t.detail.current+1;if(t.detail&&t.detail.current>=0){this.setData({activePicIndex:e});var i=this.data,a=i.showType,o=i.viewedInfo,n=void 0===o?{}:o;n[e]||(this.handleLxReport("view",a,e),n[e]=!0,this.setData({viewedInfo:n}))}},checkStatus:function(){(this.data.bigImageUrls||[]).length!==this.data.activePicIndex?this.setData({canJumpToAlbum:!1}):this.data.canJumpToAlbum?(this.setData({canJumpToAlbum:!1}),this.handleJumpToPoiAlbum()):this.setData({canJumpToAlbum:!0})},jumpToPoiAlbum:function(){(this.data.imgCount||0)>0&&(this.handleLxReport("click",this.data.showType),this.handleJumpToPoiAlbum())},handleClickShowMoreImg:function(){var t={poi_id:this.data.poiId,poi_id_encrypt:this.data.poiIdEncrypt};r.moduleClick("b_meishi_olox8rsd_mc",t),this.handleJumpToPoiAlbum()},handleLxReport:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"view",e=arguments.length>1?arguments[1]:void 0,i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:-1,a=0;switch(e){case 1:a=3;break;case 2:a=2;break;case 3:a=1}var o={poi_id:this.data.poiId,poi_id_encrypt:this.data.poiIdEncrypt,poi_rank:a};i>0&&(o.index=i),"click"===t?r.moduleClick(c,o):r.moduleView(l,o)},showForceLoginToast:function(){n.showToast({title:"登录状态异常，请尝试重新登录或联系客服咨询解决",icon:"none"})},jumpToLogin:function(){var t=this;if(this.data.forceLogin){var e=s.getCurrentPagePath();[400,401,1600,101e3].includes(this.data.checkCode)?d.login((function(){e&&n.redirectTo({url:e})}),(function(){return t.showForceLoginToast()})):this.showForceLoginToast()}}}});
},{isPage:false,isComponent:true,currentFile:'mt/components/food/poi-charge-header/poi-charge-header.js'});require("mt/components/food/poi-charge-header/poi-charge-header.js");$gwx16_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_16 || [];
function gz$gwx16_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'count-down-container'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isEnd']]],[[7],[3,'needDay']]])
Z([[2,'!'],[[7],[3,'isEnd']]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_16=true;
var x=['./mt/components/food/poi-goods-shelf/count-down/count-down.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_16_1()
var lOK=_n('view')
_rz(z,lOK,'class',0,e,s,gg)
var aPK=_v()
_(lOK,aPK)
if(_oz(z,1,e,s,gg)){aPK.wxVkey=1
}
var tQK=_v()
_(lOK,tQK)
if(_oz(z,2,e,s,gg)){tQK.wxVkey=1
}
aPK.wxXCkey=1
tQK.wxXCkey=1
_(r,lOK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/components/food/poi-goods-shelf/count-down/count-down.wxml'] = [$gwx16_XC_16, './mt/components/food/poi-goods-shelf/count-down/count-down.wxml'];else __wxAppCode__['mt/components/food/poi-goods-shelf/count-down/count-down.wxml'] = $gwx16_XC_16( './mt/components/food/poi-goods-shelf/count-down/count-down.wxml' );
	;__wxRoute = "mt/components/food/poi-goods-shelf/count-down/count-down";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/food/poi-goods-shelf/count-down/count-down.js";define("mt/components/food/poi-goods-shelf/count-down/count-down.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{countDownTime:{type:Number,value:0},textColor:{type:String,value:"transparent"},fontSize:{type:String,value:"24"},needDay:{type:Boolean,value:!1}},lifetimes:{attached:function(){var t=this;this.setData({lastTime:this.initTime(this.properties.countDownTime)},(function(){t.tick(),t.timeFormat(t.data.lastTime)}))},detached:function(){clearTimeout(this.data.timer)}},data:{timer:0,day:0,hour:"00",min:"00",sec:"00",lastTime:0,strPrefix:"仅剩",isEnd:!1},methods:{initTime:function(t){var e,i=0;try{i=new Date(Number(t)).getTime()}catch(t){throw new Error("invalid target properties",t)}return(e=i-(new Date).getTime())<0?0:e},addZero:function(t){return t>=10?"".concat(t):"0".concat(t)},timeFormat:function(t){var e=864e5,i=Math.floor(t/e),a=Math.floor((t-i*e)/36e5),n=Math.floor((t-i*e-36e5*a)/6e4),o=Math.floor((t-i*e-36e5*a-6e4*n)/1e3);this.setData({day:i,hour:this.addZero(a),min:this.addZero(n),sec:this.addZero(o)})},tick:function(){var t=this,e=this.data.lastTime;this.data.timer=setTimeout((function(){e<1e3?(clearTimeout(t.data.timer),t.setData({lastTime:0},(function(){t.timeFormat(e),t.onEnd&&t.onEnd()}))):(e-=1e3,t.setData({lastTime:e},(function(){t.timeFormat(e),t.tick()})))}),1e3)},onEnd:function(){this.setData({strPrefix:"已结束",isEnd:!0})}}});
},{isPage:false,isComponent:true,currentFile:'mt/components/food/poi-goods-shelf/count-down/count-down.js'});require("mt/components/food/poi-goods-shelf/count-down/count-down.js");$gwx16_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_17 || [];
function gz$gwx16_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'data']],[[6],[[7],[3,'data']],[3,'id']]])
Z([3,'moduleTap'])
Z([3,'coupon-item-container flex'])
Z([a,[3,'height: '],[[2,'?:'],[[2,'&&'],[[6],[[7],[3,'data']],[3,'couponLabel']],[[2,'>'],[[6],[[6],[[7],[3,'data']],[3,'couponLabel']],[3,'length']],[1,0]]],[1,'192rpx'],[1,'172rpx']]])
Z([[2,'&&'],[[6],[[7],[3,'data']],[3,'couponLabel']],[[2,'>'],[[6],[[6],[[7],[3,'data']],[3,'couponLabel']],[3,'length']],[1,0]]])
Z([3,'left-container'])
Z([3,'index'])
Z([[6],[[7],[3,'data']],[3,'dealTags']])
Z(z[6])
Z([[7],[3,'item']])
Z([[2,'&&'],[[2,'!=='],[[7],[3,'index']],[1,0]],[[6],[[7],[3,'item']],[3,'tagText']]])
Z([3,'priceInfo-container'])
Z([3,'price-info-container'])
Z([[2,'||'],[[6],[[7],[3,'data']],[3,'price']],[[6],[[7],[3,'data']],[3,'forcePrice']]])
Z([[2,'&&'],[[6],[[7],[3,'data']],[3,'price']],[[2,'!'],[[7],[3,'forceLogin']]]])
Z([[7],[3,'forceLogin']])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'data']],[3,'discount']],[[7],[3,'showDiscount']]],[[2,'!'],[[7],[3,'forceLogin']]]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'hasPromotionTag']],[[7],[3,'showPromotionTag']]],[[2,'!'],[[7],[3,'forceLogin']]]])
Z([3,'#FFF7F5'])
Z([[6],[[7],[3,'data']],[3,'promotionTag']])
Z([[2,'!=='],[[6],[[7],[3,'buttonTopTypeInfo']],[3,'type']],[1,'none']])
Z([3,'button-top-container'])
Z([[2,'==='],[[6],[[7],[3,'buttonTopTypeInfo']],[3,'type']],[1,'countDown']])
Z([[6],[[7],[3,'data']],[3,'countDownEndTime']])
Z([1,false])
Z([3,'#FF4B10'])
Z([[2,'!=='],[[6],[[7],[3,'buttonTopTypeInfo']],[3,'type']],[1,'countDown']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_17=true;
var x=['./mt/components/food/poi-goods-shelf/coupon-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_17_1()
var bSK=_v()
_(r,bSK)
if(_oz(z,0,e,s,gg)){bSK.wxVkey=1
var oTK=_mz(z,'view',['bindtap',1,'class',1,'style',2],[],e,s,gg)
var xUK=_v()
_(oTK,xUK)
if(_oz(z,4,e,s,gg)){xUK.wxVkey=1
}
var fWK=_n('view')
_rz(z,fWK,'class',5,e,s,gg)
var cXK=_v()
_(fWK,cXK)
var hYK=function(c1K,oZK,o2K,gg){
var a4K=_v()
_(o2K,a4K)
if(_oz(z,9,c1K,oZK,gg)){a4K.wxVkey=1
var t5K=_v()
_(a4K,t5K)
if(_oz(z,10,c1K,oZK,gg)){t5K.wxVkey=1
}
t5K.wxXCkey=1
}
a4K.wxXCkey=1
return o2K
}
cXK.wxXCkey=2
_2z(z,7,hYK,e,s,gg,cXK,'item','index','index')
var e6K=_mz(z,'view',['class',11,'id',1],[],e,s,gg)
var b7K=_v()
_(e6K,b7K)
if(_oz(z,13,e,s,gg)){b7K.wxVkey=1
}
var o8K=_v()
_(e6K,o8K)
if(_oz(z,14,e,s,gg)){o8K.wxVkey=1
}
var x9K=_v()
_(e6K,x9K)
if(_oz(z,15,e,s,gg)){x9K.wxVkey=1
}
var o0K=_v()
_(e6K,o0K)
if(_oz(z,16,e,s,gg)){o0K.wxVkey=1
}
var fAL=_v()
_(e6K,fAL)
if(_oz(z,17,e,s,gg)){fAL.wxVkey=1
var cBL=_mz(z,'promotion-tag',['backgroundColor',18,'promotionTag',1],[],e,s,gg)
_(fAL,cBL)
}
b7K.wxXCkey=1
o8K.wxXCkey=1
x9K.wxXCkey=1
o0K.wxXCkey=1
fAL.wxXCkey=1
fAL.wxXCkey=3
_(fWK,e6K)
_(oTK,fWK)
var oVK=_v()
_(oTK,oVK)
if(_oz(z,20,e,s,gg)){oVK.wxVkey=1
var hCL=_n('view')
_rz(z,hCL,'class',21,e,s,gg)
var oDL=_v()
_(hCL,oDL)
if(_oz(z,22,e,s,gg)){oDL.wxVkey=1
var oFL=_mz(z,'count-down',['countDownTime',23,'needDay',1,'textColor',2],[],e,s,gg)
_(oDL,oFL)
}
var cEL=_v()
_(hCL,cEL)
if(_oz(z,26,e,s,gg)){cEL.wxVkey=1
}
oDL.wxXCkey=1
oDL.wxXCkey=3
cEL.wxXCkey=1
_(oVK,hCL)
}
xUK.wxXCkey=1
oVK.wxXCkey=1
oVK.wxXCkey=3
_(bSK,oTK)
}
bSK.wxXCkey=1
bSK.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/components/food/poi-goods-shelf/coupon-item/index.wxml'] = [$gwx16_XC_17, './mt/components/food/poi-goods-shelf/coupon-item/index.wxml'];else __wxAppCode__['mt/components/food/poi-goods-shelf/coupon-item/index.wxml'] = $gwx16_XC_17( './mt/components/food/poi-goods-shelf/coupon-item/index.wxml' );
	;__wxRoute = "mt/components/food/poi-goods-shelf/coupon-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/food/poi-goods-shelf/coupon-item/index.js";define("mt/components/food/poi-goods-shelf/coupon-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/slicedToArray");require("../../../../../@babel/runtime/helpers/Arrayincludes");var o=require("../../../../../@babel/runtime/helpers/objectSpread2"),i=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),e=require("../../../../../utils/lx.js"),a=require("../../../../../utils/util.js"),n=getApp()||{};Component({properties:{data:{type:Object,value:null,observer:"onDealDataChange"},poiId:{type:String,value:null},poiIdEncrypt:{type:String,value:null},shopId:{type:String,value:null},shopIdEncrypt:{type:String,value:null},shopUuid:{type:String,value:null},shopUuidEncrypt:{type:String,value:null},index:{type:Number,value:-1},isMv:{type:Boolean,value:!1,observer:"onMvChange"},isDp:{type:Boolean,value:!0},forceLogin:{type:Boolean,value:!1},checkCode:{type:Number,value:0},source:{type:String,value:""}},data:{countdownTime:-1,countdownTimeStr:"",hasPromotionTag:!1,buttonTopTypeInfo:{},showPromotionTag:!0,showDiscount:!0},methods:{onMvChange:function(){if(this.setTagVisible(),this.data.data&&this.data.isMv){var t=this.getReportVal(),o=this.data.isDp?"b_dianping_nova_vktn89sc_mv":"b_group_2bhutapb_mv";e.moduleView(o,t,{cid:this.data.isDp?"c_1ilqz4n8":"c_doyuzb5v"})}},getReportVal:function(){var t=this.data.data,i=t.id,e=void 0===i?"":i,a=t.couponType,n=void 0===a?-99:a,c=t.promotionTag,r={deal_id:e,index:this.data.index,poi_id:this.data.poiId,poi_id_encrypt:this.data.poiIdEncrypt},d=o({custom:{coupon_type:n,promotion_title:c&&c.priceTag||"",promotion_type:c&&c.shortTag||""}},r),s=o({coupon_type:n,promotion_text:c&&c.priceTag||"",promotion_type:c&&c.shortTag||""},r);return this.data.isDp?d:s},moduleTap:function(){var t=this.data.data,o=t.cardExtraJumpUrl,a=t.couponType,n=this.getReportVal(),c=this.data.isDp?"b_dianping_nova_vktn89sc_mc":"b_group_2bhutapb_mc";if(5===a)return i.navigateTo({url:o||""}),void e.moduleClick(c,n,{cid:this.data.isDp?"c_1ilqz4n8":"c_doyuzb5v"});this._goToDeal(),e.moduleClick(c,n,{cid:this.data.isDp?"c_1ilqz4n8":"c_doyuzb5v"})},showForceLoginToast:function(){i.showToast({title:"登录状态异常，请尝试重新登录或联系客服咨询解决",icon:"none"})},handleBtn:function(){var t=this,o=this.data.data,c=o.id,r=o.mtId,d=o.extraJumpUrl,s=o.button,p=void 0===s?{}:s,u=o.showOrderSubmit,l=o.couponType,h=this.data,g=h.shopId,v=h.shopIdEncrypt,y=h.isDp,m=h.poiId,b=h.poiIdEncrypt,_=this.getReportVal(),T=this.data.isDp?"b_dianping_nova_j9vx7ba2_mc":"b_group_d0pvhyef_mc";if(2!=+p.clickStatus)if(!this.data.forceLogin||5!==l&&!u){if(5===l)return i.navigateTo({url:d||""}),void e.moduleClick(T,_,{cid:this.data.isDp?"c_1ilqz4n8":"c_doyuzb5v"});if(u){var f=y?r:c,I=y?"/packages/msdeal/pages/group-order-submit/index?dealID=".concat(f).concat(g?"&buyPoiId="+g:"").concat(v?"&buyPoiIdEncrypt="+v:""):"/food2/pages/group-order-submit-max/index?dealID=".concat(f).concat(m?"&buyPoiId="+m:"").concat(b?"&buyPoiIdEncrypt="+b:"");i.navigateTo({url:I})}else this._goToDeal();e.moduleClick(T,_,{cid:this.data.isDp?"c_1ilqz4n8":"c_doyuzb5v"})}else{var D=a.getCurrentPagePath();[400,401,1600,101e3].includes(this.data.checkCode)?n.login((function(){D&&i.redirectTo({url:D})}),(function(){return t.showForceLoginToast()})):this.showForceLoginToast()}else e.moduleClick(T,_,{cid:this.data.isDp?"c_1ilqz4n8":"c_doyuzb5v"})},_goToDeal:function(){var t=this.data,o=t.poiId,e=t.poiIdEncrypt,a=t.shopUuid,n=t.shopUuidEncrypt,c=t.shopId,r=t.shopIdEncrypt,d=t.isDp,s=t.source,p=this.data.data,u=p.id,l=p.promotionId,h="";d?(h="/packages/msdeal/pages/deal-detail/deal-detail?dealGroupId=".concat(u).concat(c?"&buyPoiId="+c:"").concat(r?"&buyPoiIdEncrypt="+r:""),h+=a?"&shopUuid=".concat(a):"&shopId=".concat(c),h+=n?"&shopUuidEncrypt=".concat(n):"&shopIdEncrypt=".concat(r),l&&(h+="&campaignId=".concat(l))):(h="/food/pages/mt/deal/deal?dealId=".concat(u,"&prePoiId=").concat(o,"&prePoiIdEncrypt=").concat(e||"").concat(o?"&buyPoiId="+o:"").concat(e?"&buyPoiIdEncrypt="+e:""),l&&(h+="&campaignId=".concat(l)),s&&(h+="&source=".concat(s))),i.navigateTo({url:h})},onDealDataChange:function(t){if(Object.keys(t).length){var o=t;if(o){var i=this.hasPromotion(o.promotionTag),e=this.getButtonTopInfo(o);this.setData({hasPromotionTag:i,buttonTopTypeInfo:e})}}},hasPromotion:function(t){return!(!t||!t.shortTag&&!t.priceTag)},getButtonTopInfo:function(t){var o=t.countDownEndTime,i=void 0===o?0:o,e=t.stockInfo,a=void 0===e?"":e,n=t.soldsDesc,c=void 0===n?"":n,r=t.buyTip,d=void 0===r?"":r,s=t.button,p=void 0===s?{}:s,u="none",l="";return p&&2===p.clickStatus?d&&d.length>0?(u="buyTip",l=d):c&&c.length>0&&(u="soldsDesc",l=c):i>0?u="countDown":a&&a.length>0?(u="stockInfo",l=a):c&&c.length>0&&(u="soldsDesc",l=c),{type:u,text:l}},getTagWidth:function(t){var o=this;return new Promise((function(e){i.createSelectorQuery().in(o).select("#".concat(t)).fields({size:!0},(function(t){e((t||{width:0}).width)})).exec()}))},setTagVisible:function(){var o=this;Promise.all(["price-info-container","price-info-icon","price-info-price","price-info-discount","price-info-promotion"].map((function(t){return o.getTagWidth(t)}))).then((function(i){var e=t(i,5),a=e[0],n=e[1],c=e[2],r=e[3],d=e[4],s=a-12;c+n+r>s?o.setData({showPromotionTag:!1,showDiscount:!1}):n+c+r+d>s&&o.setData({showPromotionTag:!1})})).catch((function(){}))}}});
},{isPage:false,isComponent:true,currentFile:'mt/components/food/poi-goods-shelf/coupon-item/index.js'});require("mt/components/food/poi-goods-shelf/coupon-item/index.js");$gwx16_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_18 || [];
function gz$gwx16_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[2,'&&'],[[7],[3,'couponList']],[[2,'>'],[[6],[[7],[3,'couponList']],[3,'length']],[1,0]]],[[2,'>'],[[7],[3,'mealListLength']],[1,0]]])
Z([[2,'&&'],[[7],[3,'couponList']],[[2,'>'],[[6],[[7],[3,'couponList']],[3,'length']],[1,0]]])
Z([3,'module-container'])
Z([a,[3,'margin-bottom: '],[[2,'?:'],[[7],[3,'isDp']],[1,'0rpx'],[1,'20rpx']],[3,'; margin-top: '],[[2,'?:'],[[7],[3,'isDp']],[1,'20rpx'],[1,'0rpx']]])
Z([[2,'?:'],[[7],[3,'isDp']],[1,'dp-image'],[1,'mt-image']])
Z([3,'https://p1.meituan.net/codeman/6b7c77b17bde41339cc04141199763621044.png'])
Z([[7],[3,'couponList']])
Z([3,'id'])
Z([[7],[3,'item']])
Z([[7],[3,'checkCode']])
Z(z[8])
Z([[7],[3,'forceLogin']])
Z([[7],[3,'index']])
Z([[2,'||'],[[2,'!'],[[7],[3,'hasMoreCoupon']]],[[2,'<'],[[7],[3,'index']],[[7],[3,'couponFoldThreshold']]]])
Z([[7],[3,'isDp']])
Z([[7],[3,'poiId']])
Z([[7],[3,'poiIdEncrypt']])
Z([[7],[3,'shopId']])
Z([[7],[3,'shopIdEncrypt']])
Z([[7],[3,'shopUuid']])
Z([[7],[3,'shopUuidEncrypt']])
Z([[7],[3,'source']])
Z([[7],[3,'hasMoreCoupon']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'couponList']],[[6],[[7],[3,'couponList']],[3,'length']]],[[2,'>'],[[7],[3,'mealListLength']],[1,0]]])
Z([[2,'>'],[[7],[3,'mealListLength']],[1,0]])
Z(z[2])
Z([a,[3,'margin-top: '],z[3][4]])
Z(z[4])
Z([3,'https://p1.meituan.net/travelcube/30108bccb1172a340a43380795dfdbbd631.png'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isDp']],[[7],[3,'mustEatMealList']]],[[2,'>'],[[6],[[7],[3,'mustEatMealList']],[3,'length']],[1,0]]])
Z([3,'must-eat-wrapper'])
Z([a,[3,'background-image: url(\x27'],[[2,'||'],[[6],[[7],[3,'mustEatFrame']],[3,'backgroundImage']],[1,'']],[3,'\x27)']])
Z([3,'must-eat-icon'])
Z([[2,'||'],[[6],[[7],[3,'mustEatFrame']],[3,'imgUrl']],[1,'']])
Z([[7],[3,'mustEatMealList']])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[8])
Z(z[11])
Z(z[12])
Z([1,true])
Z(z[14])
Z(z[41])
Z(z[15])
Z(z[16])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z([[7],[3,'normalMealList']])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[8])
Z(z[11])
Z(z[12])
Z([[2,'||'],[[2,'!'],[[7],[3,'isMealFold']]],[[2,'<'],[[7],[3,'index']],[[7],[3,'mealFoldThreshold']]]])
Z(z[14])
Z([1,false])
Z(z[15])
Z(z[16])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z([[7],[3,'hasMoreDeal']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_18=true;
var x=['./mt/components/food/poi-goods-shelf/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_18_1()
var aHL=_v()
_(r,aHL)
if(_oz(z,0,e,s,gg)){aHL.wxVkey=1
var tIL=_n('view')
var eJL=_v()
_(tIL,eJL)
if(_oz(z,1,e,s,gg)){eJL.wxVkey=1
var xML=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var fOL=_mz(z,'image',['class',4,'src',1],[],e,s,gg)
_(xML,fOL)
var cPL=_v()
_(xML,cPL)
var hQL=function(cSL,oRL,oTL,gg){
var aVL=_v()
_(oTL,aVL)
if(_oz(z,8,cSL,oRL,gg)){aVL.wxVkey=1
var tWL=_mz(z,'coupon-item',['checkCode',9,'data',1,'forceLogin',2,'index',3,'isMv',4,'isDp',5,'poiId',6,'poiIdEncrypt',7,'shopId',8,'shopIdEncrypt',9,'shopUuid',10,'shopUuidEncrypt',11,'source',12],[],cSL,oRL,gg)
_(aVL,tWL)
}
aVL.wxXCkey=1
aVL.wxXCkey=3
return oTL
}
cPL.wxXCkey=4
_2z(z,6,hQL,e,s,gg,cPL,'item','index','id')
var oNL=_v()
_(xML,oNL)
if(_oz(z,22,e,s,gg)){oNL.wxVkey=1
}
oNL.wxXCkey=1
_(eJL,xML)
}
var bKL=_v()
_(tIL,bKL)
if(_oz(z,23,e,s,gg)){bKL.wxVkey=1
}
var oLL=_v()
_(tIL,oLL)
if(_oz(z,24,e,s,gg)){oLL.wxVkey=1
var eXL=_mz(z,'view',['class',25,'style',1],[],e,s,gg)
var x1L=_mz(z,'image',['class',27,'src',1],[],e,s,gg)
_(eXL,x1L)
var bYL=_v()
_(eXL,bYL)
if(_oz(z,29,e,s,gg)){bYL.wxVkey=1
var o2L=_mz(z,'view',['class',30,'style',1],[],e,s,gg)
var f3L=_mz(z,'image',['class',32,'src',1],[],e,s,gg)
_(o2L,f3L)
var c4L=_v()
_(o2L,c4L)
var h5L=function(c7L,o6L,o8L,gg){
var a0L=_v()
_(o8L,a0L)
if(_oz(z,36,c7L,o6L,gg)){a0L.wxVkey=1
var tAM=_mz(z,'meal-item',['checkCode',37,'data',1,'forceLogin',2,'index',3,'isMv',4,'isDp',5,'isMustEat',6,'poiId',7,'poiIdEncrypt',8,'shopId',9,'shopIdEncrypt',10,'shopUuid',11,'shopUuidEncrypt',12,'source',13],[],c7L,o6L,gg)
_(a0L,tAM)
}
a0L.wxXCkey=1
a0L.wxXCkey=3
return o8L
}
c4L.wxXCkey=4
_2z(z,34,h5L,e,s,gg,c4L,'item','index','id')
_(bYL,o2L)
}
var eBM=_v()
_(eXL,eBM)
var bCM=function(xEM,oDM,oFM,gg){
var cHM=_v()
_(oFM,cHM)
if(_oz(z,53,xEM,oDM,gg)){cHM.wxVkey=1
var hIM=_mz(z,'meal-item',['checkCode',54,'data',1,'forceLogin',2,'index',3,'isMv',4,'isDp',5,'isMustEat',6,'poiId',7,'poiIdEncrypt',8,'shopId',9,'shopIdEncrypt',10,'shopUuid',11,'shopUuidEncrypt',12,'source',13],[],xEM,oDM,gg)
_(cHM,hIM)
}
cHM.wxXCkey=1
cHM.wxXCkey=3
return oFM
}
eBM.wxXCkey=4
_2z(z,51,bCM,e,s,gg,eBM,'item','index','id')
var oZL=_v()
_(eXL,oZL)
if(_oz(z,68,e,s,gg)){oZL.wxVkey=1
}
bYL.wxXCkey=1
bYL.wxXCkey=3
oZL.wxXCkey=1
_(oLL,eXL)
}
eJL.wxXCkey=1
eJL.wxXCkey=3
bKL.wxXCkey=1
oLL.wxXCkey=1
oLL.wxXCkey=3
_(aHL,tIL)
}
aHL.wxXCkey=1
aHL.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/components/food/poi-goods-shelf/index.wxml'] = [$gwx16_XC_18, './mt/components/food/poi-goods-shelf/index.wxml'];else __wxAppCode__['mt/components/food/poi-goods-shelf/index.wxml'] = $gwx16_XC_18( './mt/components/food/poi-goods-shelf/index.wxml' );
	;__wxRoute = "mt/components/food/poi-goods-shelf/index";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/food/poi-goods-shelf/index.js";define("mt/components/food/poi-goods-shelf/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),e=require("../../../../utils/lx.js"),o=getApp()||{},i=require("../../../../utils/util.js");Component({properties:{shopOptions:{type:Object,value:null},isDp:{type:Boolean,value:!0},dealCouponInfo:{type:Object,value:{},observer:"onDealCouponInfoChange"}},data:{shopId:"",shopIdEncrypt:"",shopUuid:"",shopUuidEncrypt:"",poiId:"",poiIdEncrypt:"",source:"",couponFoldThreshold:0,mealFoldThreshold:0,couponList:[],hasMoreCoupon:!1,normalMealList:[],mustEatMealList:[],hasMoreDeal:!1,couponFoldTitle:"",mealFoldTitle:"",isMealFold:!0,mealListLength:0,mustEatFrame:{},mustEatTexts:"",forceLogin:!1,checkCode:0},methods:{onDealCouponInfoChange:function(t){if(Object.keys(t).length){var e=t.coupon,o=t.meal,i=t.dpPoiId,s=t.dpPoiIdEncrypt,a=t.forceLogin,l=t.checkCode,r={},n=this.properties.shopOptions||{},d=n.shopUuid,c=void 0===d?"":d,p=n.shopUuidEncrypt,h=void 0===p?"":p,u=n.poiId,m=void 0===u?"":u,f=n.poiIdEncrypt,g=void 0===f?"":f,_=n.source,v=void 0===_?"":_;if(r.shopId=i||"",r.shopIdEncrypt=s||"",r.shopUuid=c||"",r.shopUuidEncrypt=h||"",r.source=v||"",r.poiId=m||"",r.poiIdEncrypt=g||"",r.forceLogin=a||!1,r.checkCode=l||0,e&&Array.isArray(e.couponList)&&e.couponList.length){r.couponList=e.couponList;var L=e.foldThreshold&&e.foldThreshold<e.couponList.length||a&&(e.forceTitleStatus||!1);r.hasMoreCoupon=L,r.couponFoldThreshold=e.foldThreshold||e.couponList.length+1,L&&(r.couponFoldTitle=e.foldTitle||"查看更多",this.reportFoldTitleMV(!1,0))}if(o&&Array.isArray(o.classificationList)&&o.classificationList.length){var y=0,T=o.classificationList.find((function(t){return"mustEat"===t.classification})),b=o.classificationList.find((function(t){return"default"===t.classification}));if(T&&Array.isArray(T.mealList)&&T.mealList.length&&(r.mustEatMealList=T.mealList,r.mustEatFrame=T.frame||{},r.mustEatTexts=T.frame&&T.frame.texts&&T.frame.texts.length?T.frame.texts.join("·"):"",y+=T.mealList.length),b&&Array.isArray(b.mealList)&&b.mealList.length){r.normalMealList=b.mealList,y+=b.mealList.length;var M=o.foldThreshold&&o.foldThreshold<b.mealList.length||a&&(o.forceTitleStatus||!1);r.mealFoldThreshold=o.foldThreshold||y+1,r.hasMoreDeal=M,M&&(r.mealFoldTitle=o.foldTitle||"查看更多",this.reportFoldTitleMV(!0,0))}r.mealListLength=y}this.setData(r)}},reportFoldTitleMV:function(t,o){if(t){var i=this.data.isDp?{type:o}:{select_status:o},s=this.data.isDp?"b_dianping_nova_t69vbegb_mv":"b_group_4ttk5caf_mv";e.moduleView(s,i,{cid:this.data.isDp?"c_1ilqz4n8":"c_doyuzb5v"})}else{var a=this.data.isDp?"b_dianping_nova_7k755t9s_mv":"b_group_xj69yixe_mv";e.moduleView(a,{},{cid:this.data.isDp?"c_1ilqz4n8":"c_doyuzb5v"})}},showForceLoginToast:function(){t.showToast({title:"登录状态异常，请尝试重新登录或联系客服咨询解决",icon:"none"})},showMore:function(s){var a=this;if(this.data.forceLogin){var l=i.getCurrentPagePath();[400,401,1600,101e3].includes(this.data.checkCode)?o.login((function(){l&&t.redirectTo({url:l})}),(function(){return a.showForceLoginToast()})):this.showForceLoginToast()}else{var r={};if("meal"===s.currentTarget.dataset.type){var n=this.data.isDp?"b_dianping_nova_t69vbegb_mc":"b_group_4ttk5caf_mc",d=this.data.isMealFold?1:0,c=this.data.isDp?{custom:{click_type:d}}:{select_status_change:d};e.moduleClick(n,c,{cid:this.data.isDp?"c_1ilqz4n8":"c_doyuzb5v"}),r.isMealFold=!this.data.isMealFold,this.data.normalMealList.length<10?r.hasMoreDeal=!1:this.reportFoldTitleMV(!0,d)}else{var p=this.data.isDp?"b_dianping_nova_7k755t9s_mc":"b_group_xj69yixe_mc";r.hasMoreCoupon=!1,e.moduleClick(p,{},{cid:this.data.isDp?"c_1ilqz4n8":"c_doyuzb5v"})}this.setData(r)}}}});
},{isPage:false,isComponent:true,currentFile:'mt/components/food/poi-goods-shelf/index.js'});require("mt/components/food/poi-goods-shelf/index.js");$gwx16_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_19 || [];
function gz$gwx16_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'data']],[[6],[[7],[3,'data']],[3,'id']]])
Z([3,'moduleTap'])
Z([3,'meal-item-container flex'])
Z([3,'left-Image'])
Z([3,'aspectFill'])
Z([[2,'||'],[[7],[3,'squareImgUrl']],[1,'']])
Z([[2,'&&'],[[6],[[7],[3,'data']],[3,'opTag']],[[6],[[6],[[7],[3,'data']],[3,'opTag']],[3,'icon']]])
Z([3,'img-cover-tag'])
Z(z[4])
Z([[6],[[6],[[7],[3,'data']],[3,'opTag']],[3,'icon']])
Z([3,'right-container'])
Z([[6],[[7],[3,'data']],[3,'title']])
Z([3,'content-container'])
Z([3,'content-container-left'])
Z([3,'deal-tags-dishes-container'])
Z([[7],[3,'isShowMustReason']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isShowMustReason']]],[[2,'!'],[[7],[3,'isMustEat']]]])
Z([3,'index'])
Z([[6],[[7],[3,'data']],[3,'dealTags']])
Z(z[17])
Z([[7],[3,'item']])
Z([[2,'&&'],[[2,'!=='],[[7],[3,'index']],[1,0]],[[6],[[7],[3,'item']],[3,'tagText']]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'hasPromotionTag']]],[[2,'!'],[[7],[3,'isShowLowPriceTag']]]],[[2,'!'],[[7],[3,'isShowMustReason']]]],[[2,'!'],[[7],[3,'isMustEat']]]])
Z([[2,'&&'],[[6],[[7],[3,'data']],[3,'dishes']],[[2,'||'],[[2,'!'],[[6],[[7],[3,'data']],[3,'board']]],[[2,'!'],[[6],[[6],[[7],[3,'data']],[3,'board']],[3,'description']]]]])
Z([[2,'&&'],[[6],[[7],[3,'data']],[3,'board']],[[6],[[6],[[7],[3,'data']],[3,'board']],[3,'description']]])
Z([[6],[[6],[[7],[3,'data']],[3,'board']],[3,'icon']])
Z(z[25])
Z([a,[3,'width: '],[[7],[3,'boardIconWidth']],[3,'rpx; height: '],[[7],[3,'boardIconHeight']],[3,'rpx']])
Z([3,'priceInfo-container'])
Z([3,'price-container'])
Z([3,'price-line-box'])
Z([[2,'||'],[[6],[[7],[3,'data']],[3,'price']],[[6],[[7],[3,'data']],[3,'forcePrice']]])
Z([[2,'&&'],[[6],[[7],[3,'data']],[3,'price']],[[2,'!'],[[7],[3,'forceLogin']]]])
Z([[7],[3,'forceLogin']])
Z([[2,'&&'],[[2,'&&'],[[2,'!=='],[[6],[[7],[3,'data']],[3,'price']],[[6],[[7],[3,'data']],[3,'value']]],[[7],[3,'showDiscount']]],[[2,'!'],[[7],[3,'forceLogin']]]])
Z([3,'discount-container'])
Z([3,'price-line-discount'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isMustEat']],[[6],[[7],[3,'data']],[3,'discountIcon']]],[[2,'>'],[[6],[[6],[[7],[3,'data']],[3,'discountIcon']],[3,'length']],[1,0]]])
Z([3,'discount-icon'])
Z([[6],[[7],[3,'data']],[3,'discountIcon']])
Z([[6],[[7],[3,'data']],[3,'discount']])
Z([[2,'&&'],[[2,'&&'],[[2,'!=='],[[6],[[7],[3,'data']],[3,'price']],[[6],[[7],[3,'data']],[3,'value']]],[[7],[3,'showOriginPrice']]],[[2,'!'],[[7],[3,'forceLogin']]]])
Z([[2,'&&'],[[2,'||'],[[7],[3,'hasPromotionTag']],[[7],[3,'isShowLowPriceTag']]],[[2,'!'],[[7],[3,'forceLogin']]]])
Z([3,'promotion-container'])
Z([[7],[3,'hasPromotionTag']])
Z([3,'#FFFFFF'])
Z([[6],[[7],[3,'data']],[3,'promotionTag']])
Z([3,'max-width:100%; margin-bottom: 4rpx'])
Z([[7],[3,'dealLowPriceTagVoList']])
Z(z[17])
Z([[7],[3,'isShowLowPriceTag']])
Z([3,'button-top-container'])
Z([[2,'==='],[[6],[[7],[3,'buttonTopTypeInfo']],[3,'type']],[1,'countDown']])
Z([[6],[[7],[3,'data']],[3,'countDownEndTime']])
Z([1,false])
Z([3,'#FF4B10'])
Z([[2,'==='],[[6],[[7],[3,'buttonTopTypeInfo']],[3,'type']],[1,'longTimeCountDown']])
Z([[6],[[7],[3,'data']],[3,'longTimeCountDown']])
Z([1,true])
Z(z[55])
Z([[2,'!=='],[[6],[[7],[3,'buttonTopTypeInfo']],[3,'type']],[1,'countDown']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_19=true;
var x=['./mt/components/food/poi-goods-shelf/meal-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_19_1()
var cKM=_v()
_(r,cKM)
if(_oz(z,0,e,s,gg)){cKM.wxVkey=1
var oLM=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var aNM=_mz(z,'image',['class',3,'mode',1,'src',2],[],e,s,gg)
_(oLM,aNM)
var lMM=_v()
_(oLM,lMM)
if(_oz(z,6,e,s,gg)){lMM.wxVkey=1
var tOM=_mz(z,'image',['class',7,'mode',1,'src',2],[],e,s,gg)
_(lMM,tOM)
}
var ePM=_n('view')
_rz(z,ePM,'class',10,e,s,gg)
var bQM=_v()
_(ePM,bQM)
if(_oz(z,11,e,s,gg)){bQM.wxVkey=1
}
var oRM=_n('view')
_rz(z,oRM,'class',12,e,s,gg)
var xSM=_n('view')
_rz(z,xSM,'class',13,e,s,gg)
var oTM=_n('view')
_rz(z,oTM,'class',14,e,s,gg)
var fUM=_v()
_(oTM,fUM)
if(_oz(z,15,e,s,gg)){fUM.wxVkey=1
}
var cVM=_v()
_(oTM,cVM)
if(_oz(z,16,e,s,gg)){cVM.wxVkey=1
var oXM=_v()
_(cVM,oXM)
var cYM=function(l1M,oZM,a2M,gg){
var e4M=_v()
_(a2M,e4M)
if(_oz(z,20,l1M,oZM,gg)){e4M.wxVkey=1
var b5M=_v()
_(e4M,b5M)
if(_oz(z,21,l1M,oZM,gg)){b5M.wxVkey=1
}
b5M.wxXCkey=1
}
e4M.wxXCkey=1
return a2M
}
oXM.wxXCkey=2
_2z(z,18,cYM,e,s,gg,oXM,'item','index','index')
}
var hWM=_v()
_(oTM,hWM)
if(_oz(z,22,e,s,gg)){hWM.wxVkey=1
var o6M=_n('view')
var x7M=_v()
_(o6M,x7M)
if(_oz(z,23,e,s,gg)){x7M.wxVkey=1
}
var o8M=_v()
_(o6M,o8M)
if(_oz(z,24,e,s,gg)){o8M.wxVkey=1
var f9M=_v()
_(o8M,f9M)
if(_oz(z,25,e,s,gg)){f9M.wxVkey=1
var c0M=_mz(z,'image',['src',26,'style',1],[],e,s,gg)
_(f9M,c0M)
}
f9M.wxXCkey=1
f9M.wxXCkey=3
}
x7M.wxXCkey=1
o8M.wxXCkey=1
o8M.wxXCkey=3
_(hWM,o6M)
}
fUM.wxXCkey=1
cVM.wxXCkey=1
hWM.wxXCkey=1
hWM.wxXCkey=3
_(xSM,oTM)
var hAN=_n('view')
_rz(z,hAN,'class',28,e,s,gg)
var cCN=_mz(z,'view',['class',29,'id',1],[],e,s,gg)
var oDN=_v()
_(cCN,oDN)
if(_oz(z,31,e,s,gg)){oDN.wxVkey=1
}
var lEN=_v()
_(cCN,lEN)
if(_oz(z,32,e,s,gg)){lEN.wxVkey=1
}
var aFN=_v()
_(cCN,aFN)
if(_oz(z,33,e,s,gg)){aFN.wxVkey=1
}
var tGN=_v()
_(cCN,tGN)
if(_oz(z,34,e,s,gg)){tGN.wxVkey=1
var bIN=_mz(z,'view',['class',35,'id',1],[],e,s,gg)
var oJN=_v()
_(bIN,oJN)
if(_oz(z,37,e,s,gg)){oJN.wxVkey=1
var oLN=_mz(z,'image',['class',38,'src',1],[],e,s,gg)
_(oJN,oLN)
}
var xKN=_v()
_(bIN,xKN)
if(_oz(z,40,e,s,gg)){xKN.wxVkey=1
}
oJN.wxXCkey=1
oJN.wxXCkey=3
xKN.wxXCkey=1
_(tGN,bIN)
}
var eHN=_v()
_(cCN,eHN)
if(_oz(z,41,e,s,gg)){eHN.wxVkey=1
}
oDN.wxXCkey=1
lEN.wxXCkey=1
aFN.wxXCkey=1
tGN.wxXCkey=1
tGN.wxXCkey=3
eHN.wxXCkey=1
_(hAN,cCN)
var oBN=_v()
_(hAN,oBN)
if(_oz(z,42,e,s,gg)){oBN.wxVkey=1
var fMN=_n('view')
_rz(z,fMN,'class',43,e,s,gg)
var cNN=_v()
_(fMN,cNN)
if(_oz(z,44,e,s,gg)){cNN.wxVkey=1
var hON=_mz(z,'promotion-tag',['backgroundColor',45,'promotionTag',1,'style',2],[],e,s,gg)
_(cNN,hON)
}
var oPN=_v()
_(fMN,oPN)
var cQN=function(lSN,oRN,aTN,gg){
var eVN=_v()
_(aTN,eVN)
if(_oz(z,50,lSN,oRN,gg)){eVN.wxVkey=1
}
eVN.wxXCkey=1
return aTN
}
oPN.wxXCkey=2
_2z(z,48,cQN,e,s,gg,oPN,'item','index','index')
cNN.wxXCkey=1
cNN.wxXCkey=3
_(oBN,fMN)
}
oBN.wxXCkey=1
oBN.wxXCkey=3
_(xSM,hAN)
_(oRM,xSM)
var bWN=_n('view')
_rz(z,bWN,'class',51,e,s,gg)
var oXN=_v()
_(bWN,oXN)
if(_oz(z,52,e,s,gg)){oXN.wxVkey=1
var f1N=_mz(z,'count-down',['countDownTime',53,'needDay',1,'textColor',2],[],e,s,gg)
_(oXN,f1N)
}
var xYN=_v()
_(bWN,xYN)
if(_oz(z,56,e,s,gg)){xYN.wxVkey=1
var c2N=_mz(z,'count-down',['countDownTime',57,'needDay',1,'textColor',2],[],e,s,gg)
_(xYN,c2N)
}
var oZN=_v()
_(bWN,oZN)
if(_oz(z,60,e,s,gg)){oZN.wxVkey=1
}
oXN.wxXCkey=1
oXN.wxXCkey=3
xYN.wxXCkey=1
xYN.wxXCkey=3
oZN.wxXCkey=1
_(oRM,bWN)
_(ePM,oRM)
bQM.wxXCkey=1
_(oLM,ePM)
lMM.wxXCkey=1
lMM.wxXCkey=3
_(cKM,oLM)
}
cKM.wxXCkey=1
cKM.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/components/food/poi-goods-shelf/meal-item/index.wxml'] = [$gwx16_XC_19, './mt/components/food/poi-goods-shelf/meal-item/index.wxml'];else __wxAppCode__['mt/components/food/poi-goods-shelf/meal-item/index.wxml'] = $gwx16_XC_19( './mt/components/food/poi-goods-shelf/meal-item/index.wxml' );
	;__wxRoute = "mt/components/food/poi-goods-shelf/meal-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/food/poi-goods-shelf/meal-item/index.js";define("mt/components/food/poi-goods-shelf/meal-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/slicedToArray");require("../../../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../../../@babel/runtime/helpers/objectSpread2"),o=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),i=require("../../../../../utils/lx.js"),a=require("../../../../../utils/util.js"),n=getApp()||{};Component({properties:{data:{type:Object,value:null,observer:"onDealDataChange"},poiId:{type:String,value:null},poiIdEncrypt:{type:String,value:null},shopId:{type:String,value:null},shopIdEncrypt:{type:String,value:null},shopUuid:{type:String,value:null},shopUuidEncrypt:{type:String,value:null},index:{type:Number,value:-1},isMv:{type:Boolean,value:!1,observer:"onMvChange"},isDp:{type:Boolean,value:!0},isMustEat:{type:Boolean,value:!1},forceLogin:{type:Boolean,value:!1},checkCode:{type:Number,value:0},source:{type:String,value:""}},data:{countdownTime:-1,countdownTimeStr:"",hasPromotionTag:!1,buttonTopTypeInfo:{},boardIconWidth:0,boardIconHeight:0,isShowMustReason:!1,showDiscount:!0,showOriginPrice:!0,squareImgUrl:"",dealLowPriceTagVoList:[],isShowLowPriceTag:!1},methods:{onMvChange:function(){if(this.setTagVisible(),this.data.data&&this.data.isMv){var t=this.getReportVal(),e=this.data.isDp?"b_dianping_nova_u8zxoqfp_mv":"b_group_55033kz9_mv";i.moduleView(e,t,{cid:this.data.isDp?"c_1ilqz4n8":"c_doyuzb5v"})}},getReportVal:function(){var t=this.data.data,o=t.id,i=void 0===o?"":o,a=t.promotionTag,n={deal_id:i,index:this.data.index,poi_id:this.data.poiId,poi_id_encrypt:this.data.poiIdEncrypt},r=e({custom:{promotion_title:a&&a.priceTag||"",promotion_type:a&&a.shortTag||""}},n),s=e({promotion_type:a&&a.shortTag||"",promotion_text:a&&a.priceTag||""},n);return this.data.isDp?r:s},moduleTap:function(){var t=this.getReportVal(),e=this.data.isDp?"b_dianping_nova_u8zxoqfp_mc":"b_group_55033kz9_mc";this._goToDeal(),i.moduleClick(e,t,{cid:this.data.isDp?"c_1ilqz4n8":"c_doyuzb5v"})},showForceLoginToast:function(){o.showToast({title:"登录状态异常，请尝试重新登录或联系客服咨询解决",icon:"none"})},handleBtn:function(){var t=this,e=this.data.data,r=e.id,s=e.mtId,c=e.clickStatus,d=e.showOrderSubmit,u=this.data,l=u.poiId,p=u.poiIdEncrypt,h=u.shopId,g=u.shopIdEncrypt,m=u.isDp,v=this.getReportVal(),y=this.data.isDp?"b_dianping_nova_l8w9wj7x_mc":"b_group_dutwd88w_mc";if(2!==c){var I=m?s:r;if(d){if(this.data.forceLogin){var b=a.getCurrentPagePath();return void([400,401,1600,101e3].includes(this.data.checkCode)?n.login((function(){b&&o.redirectTo({url:b})}),(function(){return t.showForceLoginToast()})):this.showForceLoginToast())}var f=m?"/packages/msdeal/pages/group-order-submit/index?dealID=".concat(I).concat(h?"&buyPoiId="+h:"").concat(g?"&buyPoiIdEncrypt="+g:""):"/food2/pages/group-order-submit-max/index?dealID=".concat(I).concat(l?"&buyPoiId="+l:"").concat(p?"&buyPoiIdEncrypt="+p:"");o.navigateTo({url:f})}else this._goToDeal();i.moduleClick(y,v,{cid:this.data.isDp?"c_1ilqz4n8":"c_doyuzb5v"})}else i.moduleClick(y,v,{cid:this.data.isDp?"c_1ilqz4n8":"c_doyuzb5v"})},_goToDeal:function(){var t=this.data,e=t.poiId,i=t.poiIdEncrypt,a=t.shopUuid,n=t.shopId,r=t.shopIdEncrypt,s=t.isDp,c=t.source,d=this.data.data,u=d.id,l=d.promotionId,p="";s?(p="/packages/msdeal/pages/deal-detail/deal-detail?dealGroupId=".concat(u).concat(n?"&buyPoiId="+n:"").concat(r?"&buyPoiIdEncrypt="+r:""),p+=a?"&shopUuid=".concat(a):"&shopId=".concat(n),l&&(p+="&campaignId=".concat(l))):(p="/food/pages/mt/deal/deal?dealId=".concat(u,"&prePoiId=").concat(e,"&prePoiIdEncrypt=").concat(i).concat(e?"&buyPoiId="+e:"").concat(i?"&buyPoiIdEncrypt="+i:""),l&&(p+="&campaignId=".concat(l)),c&&(p+="&source=".concat(c))),o.navigateTo({url:p})},onDealDataChange:function(t){if(Object.keys(t).length){var e=t,o=this.hasPromotion(e.promotionTag),i=this.getButtonTopInfo(e),a=this.getImageUrl(e.squareImgUrl||"");if(this.data.isDp&&this.data.isMustEat&&e.mustEatReason){var n=e.mustEatReason,r=n.title,s=n.text,c=n.dishNum,d=r&&r.length||s&&s.length||c&&c.length;this.setData({isShowMustReason:d})}var u=(e.dealLowPriceTagVoList||[]).filter((function(t){return t&&1===t.type&&t.content})),l=u.length>0&&!this.data.isMustEat;this.setData({hasPromotionTag:o,buttonTopTypeInfo:i,squareImgUrl:a,dealLowPriceTagVoList:u,isShowLowPriceTag:l}),this.getBoardSize(e.board&&e.board.icon)}},hasPromotion:function(t){return!(!t||!t.shortTag&&!t.priceTag)},getButtonTopInfo:function(t){var e=t.countDownEndTime,o=void 0===e?0:e,i=t.stockInfo,a=void 0===i?"":i,n=t.soldsDesc,r=void 0===n?"":n,s=t.clickStatus,c=t.limitedStockDesc,d=void 0===c?"":c,u=t.longTimeCountDown,l=void 0===u?0:u,p="none",h="";return this.data.isMustEat?(o>0?p="countDown":a&&a.length>0?(p="stockInfo",h=a):d&&d.length>0?(p="limitedStockDesc",h=d):l>0?p="longTimeCountDown":r&&r.length>0&&(p="soldsDesc",h=r),{type:p,text:h}):(1===s?o>0?p="countDown":a&&a.length>0?(p="stockInfo",h=a):r&&r.length>0&&(p="soldsDesc",h=r):r&&r.length>0&&(p="soldsDesc",h=r),{type:p,text:h})},getBoardSize:function(t){var e=122,o=32;if(t&&0!==t.length)for(var i=t.slice(t.indexOf("?")+1).split("&"),a=/^[0-9]*$/,n=0;n<i.length;n++){var r=i[n].split("=");r&&"width"===r[0]&&(e=a.test(r[1])?Number(r[1]):122),r&&"height"===r[0]&&(o=a.test(r[1])?Number(r[1]):32)}else e=0,o=0;this.setData({boardIconWidth:e,boardIconHeight:o})},getTagWidth:function(t){var e=this;return new Promise((function(i){o.createSelectorQuery().in(e).select("#".concat(t)).fields({size:!0},(function(t){i((t||{width:0}).width)})).exec()}))},setTagVisible:function(){var e=this;Promise.all(["price-line-box","price-line-icon","price-line-price","price-line-discount","price-line-value"].map((function(t){return e.getTagWidth(t)}))).then((function(o){var i=t(o,5),a=i[0],n=i[1],r=i[2],s=i[3],c=i[4],d=a-12;r+n+s>d?e.setData({showDiscount:!1,showOriginPrice:!1}):n+r+s+c>d&&e.setData({showOriginPrice:!1})})).catch((function(){}))},getImageUrl:function(t){var e=t||"";try{e=decodeURIComponent(t)}catch(e){return t}var o=/\.(jpg|png)/.test(e);return o&&(e=e.replace(/(\.jpg|\.png)(.*)$/,"$1"+encodeURIComponent("@168w_168h_1e_1c"))),o?e:t}}});
},{isPage:false,isComponent:true,currentFile:'mt/components/food/poi-goods-shelf/meal-item/index.js'});require("mt/components/food/poi-goods-shelf/meal-item/index.js");$gwx16_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_20 || [];
function gz$gwx16_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'promotionTag']],[3,'style']],[1,3]],[[2,'==='],[[6],[[7],[3,'promotionTag']],[3,'style']],[1,1]]])
Z([[6],[[7],[3,'promotionTag']],[3,'shortTag']])
Z([[2,'==='],[[6],[[7],[3,'promotionTag']],[3,'style']],[1,2]])
Z([[2,'==='],[[6],[[7],[3,'promotionTag']],[3,'style']],[1,4]])
Z([[6],[[7],[3,'promotionTag']],[3,'tagIcon']])
Z([[2,'||'],[[6],[[7],[3,'promotionTag']],[3,'tagIcon']],[1,'']])
Z([a,[3,'width: '],[[7],[3,'iconWidth']],[3,'rpx; height: '],[[7],[3,'iconHeight']],[3,'rpx; flex-shrink: 0;']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_20=true;
var x=['./mt/components/food/poi-goods-shelf/promotion-tag/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_20_1()
var o4N=_n('view')
var c5N=_v()
_(o4N,c5N)
if(_oz(z,0,e,s,gg)){c5N.wxVkey=1
var a8N=_v()
_(c5N,a8N)
if(_oz(z,1,e,s,gg)){a8N.wxVkey=1
}
a8N.wxXCkey=1
}
var o6N=_v()
_(o4N,o6N)
if(_oz(z,2,e,s,gg)){o6N.wxVkey=1
}
var l7N=_v()
_(o4N,l7N)
if(_oz(z,3,e,s,gg)){l7N.wxVkey=1
var t9N=_v()
_(l7N,t9N)
if(_oz(z,4,e,s,gg)){t9N.wxVkey=1
var e0N=_mz(z,'image',['src',5,'style',1],[],e,s,gg)
_(t9N,e0N)
}
t9N.wxXCkey=1
t9N.wxXCkey=3
}
c5N.wxXCkey=1
o6N.wxXCkey=1
l7N.wxXCkey=1
l7N.wxXCkey=3
_(r,o4N)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/components/food/poi-goods-shelf/promotion-tag/index.wxml'] = [$gwx16_XC_20, './mt/components/food/poi-goods-shelf/promotion-tag/index.wxml'];else __wxAppCode__['mt/components/food/poi-goods-shelf/promotion-tag/index.wxml'] = $gwx16_XC_20( './mt/components/food/poi-goods-shelf/promotion-tag/index.wxml' );
	;__wxRoute = "mt/components/food/poi-goods-shelf/promotion-tag/index";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/food/poi-goods-shelf/promotion-tag/index.js";define("mt/components/food/poi-goods-shelf/promotion-tag/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{promotionTag:{type:Object,value:null,observer:"onPromotionTagChange"},backgroundColor:{type:String,value:"#FFFFFF"}},data:{iconWidth:100,iconHeight:32},methods:{onPromotionTagChange:function(){if(!this.data.promotionTag||4===this.data.promotionTag.style){var o=this.data.promotionTag.iconWidth||50,t=this.data.promotionTag.iconHeight||16;this.setData({iconWidth:2*o,iconHeight:2*t})}}}});
},{isPage:false,isComponent:true,currentFile:'mt/components/food/poi-goods-shelf/promotion-tag/index.js'});require("mt/components/food/poi-goods-shelf/promotion-tag/index.js");$gwx16_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_21 || [];
function gz$gwx16_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'isShowScanCode']],[[2,'!'],[[7],[3,'isShowPopup']]]])
Z([[7],[3,'isDp']])
Z([[7],[3,'popupData']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isShowMultiPopup']]],[[7],[3,'isShowPopup']]])
Z(z[2])
Z([[2,'&&'],[[7],[3,'isShowMultiPopup']],[[7],[3,'isShowPopup']]])
Z(z[2])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_21=true;
var x=['./mt/components/food/poi-popup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_21_1()
var oBO=_n('view')
var xCO=_v()
_(oBO,xCO)
if(_oz(z,0,e,s,gg)){xCO.wxVkey=1
var cFO=_mz(z,'scan-code',['isDp',1,'scanCodePopupData',1],[],e,s,gg)
_(xCO,cFO)
}
var oDO=_v()
_(oBO,oDO)
if(_oz(z,3,e,s,gg)){oDO.wxVkey=1
var hGO=_n('single-popup')
_rz(z,hGO,'popupData',4,e,s,gg)
_(oDO,hGO)
}
var fEO=_v()
_(oBO,fEO)
if(_oz(z,5,e,s,gg)){fEO.wxVkey=1
var oHO=_n('multi-popup')
_rz(z,oHO,'popupData',6,e,s,gg)
_(fEO,oHO)
}
xCO.wxXCkey=1
xCO.wxXCkey=3
oDO.wxXCkey=1
oDO.wxXCkey=3
fEO.wxXCkey=1
fEO.wxXCkey=3
_(r,oBO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/components/food/poi-popup/index.wxml'] = [$gwx16_XC_21, './mt/components/food/poi-popup/index.wxml'];else __wxAppCode__['mt/components/food/poi-popup/index.wxml'] = $gwx16_XC_21( './mt/components/food/poi-popup/index.wxml' );
	;__wxRoute = "mt/components/food/poi-popup/index";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/food/poi-popup/index.js";define("mt/components/food/poi-popup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../utils/lx.js"),getApp(),require("../../../../utils/util.js");Component({properties:{shopOptions:{type:Object,value:null},isDp:{type:Boolean,value:!0},popupInfo:{type:Object,value:{},observer:"onPopupInfoChange"}},data:{popupData:null,isShowScanCode:!1,isShowPopup:!1,isShowMultiPopup:!1},methods:{onPopupInfoChange:function(o){if(Object.keys(o).length){var p=o.showType;"timedCouponPopup"===p?(this.setData({isShowScanCode:!0}),this.setScanCodePopupData(o&&o.couponPopup)):"scanOfflineCouponPopup"===p&&(this.setData({isShowPopup:!0}),this.setScanOfflineCouponPopupData(o&&o.scanOfflineCouponPopup))}},setScanCodePopupData:function(o){var p,t=null!==(p=o&&o.couponList)&&void 0!==p?p:[];if(0!==t.length){var e=t.filter((function(o){var p,t;return(null!==(p=o.shopName&&o.shopName.length)&&void 0!==p?p:0)>0&&o.price&&(null!==(t=o.thresholdValue&&o.thresholdValue.length)&&void 0!==t?t:0)>0}));0!==e.length&&this.setData({popupData:e[0]})}},setScanOfflineCouponPopupData:function(o){var p=o.multipleCoupons,t=o.popupModel;p?this.setData({isShowMultiPopup:!0,popupData:t}):this.setData({isShowMultiPopup:!1,popupData:t})}}});
},{isPage:false,isComponent:true,currentFile:'mt/components/food/poi-popup/index.js'});require("mt/components/food/poi-popup/index.js");$gwx16_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_22 || [];
function gz$gwx16_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([3,'background'])
Z([[7],[3,'backgroundUrl']])
Z([3,'infoLayout'])
Z([[7],[3,'reduce']])
Z([3,'rightContainer'])
Z([[2,'!'],[[7],[3,'isCountDown']]])
Z([[7],[3,'isCountDown']])
Z([[7],[3,'deadline']])
Z([1,false])
Z([3,'#FF4B10'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_22=true;
var x=['./mt/components/food/poi-popup/multi-popup/coupon-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_22_1()
var oJO=_n('view')
_rz(z,oJO,'class',0,e,s,gg)
var lKO=_mz(z,'image',['class',1,'src',1],[],e,s,gg)
_(oJO,lKO)
var aLO=_n('view')
_rz(z,aLO,'class',3,e,s,gg)
var tMO=_v()
_(aLO,tMO)
if(_oz(z,4,e,s,gg)){tMO.wxVkey=1
}
var eNO=_n('view')
_rz(z,eNO,'class',5,e,s,gg)
var bOO=_v()
_(eNO,bOO)
if(_oz(z,6,e,s,gg)){bOO.wxVkey=1
}
var oPO=_v()
_(eNO,oPO)
if(_oz(z,7,e,s,gg)){oPO.wxVkey=1
var xQO=_mz(z,'count-down',['countDownTime',8,'needDay',1,'textColor',2],[],e,s,gg)
_(oPO,xQO)
}
bOO.wxXCkey=1
oPO.wxXCkey=1
oPO.wxXCkey=3
_(aLO,eNO)
tMO.wxXCkey=1
_(oJO,aLO)
_(r,oJO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/components/food/poi-popup/multi-popup/coupon-item/index.wxml'] = [$gwx16_XC_22, './mt/components/food/poi-popup/multi-popup/coupon-item/index.wxml'];else __wxAppCode__['mt/components/food/poi-popup/multi-popup/coupon-item/index.wxml'] = $gwx16_XC_22( './mt/components/food/poi-popup/multi-popup/coupon-item/index.wxml' );
	;__wxRoute = "mt/components/food/poi-popup/multi-popup/coupon-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/food/poi-popup/multi-popup/coupon-item/index.js";define("mt/components/food/poi-popup/multi-popup/coupon-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{couponData:{type:Object,value:null,observer:"showCouponData"}},data:{backgroundUrl:"",reduce:"",notice:"",title:"",validPeriodText:"",deadline:0,deadlinePreText:"",isCountDown:!1},methods:{showCouponData:function(e){e&&this.initData(e)},initData:function(e){if(Object.keys(e).length){var t=e.bgIconUrl,i=e.reduce,n=e.notice,o=e.title,a=e.validPeriod,d={};if(d.backgroundUrl=t||"",d.reduce=i||"",d.notice=n||"",d.title=o||"",a&&Object.keys(a).length){var r=a.showType,l=a.validPeriodText,c=a.deadline,s=a.deadlinePreText;d.isCountDown=2===r,d.validPeriodText=l||"",d.deadline=c||0,d.deadlinePreText=s||""}this.setData(d)}}}});
},{isPage:false,isComponent:true,currentFile:'mt/components/food/poi-popup/multi-popup/coupon-item/index.js'});require("mt/components/food/poi-popup/multi-popup/coupon-item/index.js");$gwx16_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_23 || [];
function gz$gwx16_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showPopup']])
Z([3,'closeScanCodePopup'])
Z([3,'stopMove'])
Z([3,'container'])
Z([3,'infoViewTap'])
Z([3,'infoView'])
Z([3,'image-background'])
Z([3,'backgroundHead'])
Z([[7],[3,'headIconUrl']])
Z([3,'background-image'])
Z([[7],[3,'backgroundUrl']])
Z([[7],[3,'topAdCouponList']])
Z([3,'skuId'])
Z(z[11])
Z([[7],[3,'item']])
Z(z[1])
Z([3,'backIcon'])
Z([3,'https://p1.meituan.net/travelcube/01a909256efc197817914ccb6e53becc3465.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_23=true;
var x=['./mt/components/food/poi-popup/multi-popup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_23_1()
var fSO=_v()
_(r,fSO)
if(_oz(z,0,e,s,gg)){fSO.wxVkey=1
var cTO=_mz(z,'view',['bindtap',1,'catchtouchmove',1,'class',2],[],e,s,gg)
var hUO=_mz(z,'view',['catchtap',4,'class',1],[],e,s,gg)
var oVO=_n('view')
_rz(z,oVO,'class',6,e,s,gg)
var cWO=_mz(z,'image',['class',7,'src',1],[],e,s,gg)
_(oVO,cWO)
var oXO=_mz(z,'image',['class',9,'src',1],[],e,s,gg)
_(oVO,oXO)
var lYO=_v()
_(oVO,lYO)
var aZO=function(e2O,t1O,b3O,gg){
var x5O=_v()
_(b3O,x5O)
if(_oz(z,13,e2O,t1O,gg)){x5O.wxVkey=1
var o6O=_n('coupon-item')
_rz(z,o6O,'couponData',14,e2O,t1O,gg)
_(x5O,o6O)
}
x5O.wxXCkey=1
x5O.wxXCkey=3
return b3O
}
lYO.wxXCkey=4
_2z(z,11,aZO,e,s,gg,lYO,'item','index','skuId')
_(hUO,oVO)
var f7O=_mz(z,'image',['bindtap',15,'class',1,'src',2],[],e,s,gg)
_(hUO,f7O)
_(cTO,hUO)
_(fSO,cTO)
}
fSO.wxXCkey=1
fSO.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/components/food/poi-popup/multi-popup/index.wxml'] = [$gwx16_XC_23, './mt/components/food/poi-popup/multi-popup/index.wxml'];else __wxAppCode__['mt/components/food/poi-popup/multi-popup/index.wxml'] = $gwx16_XC_23( './mt/components/food/poi-popup/multi-popup/index.wxml' );
	;__wxRoute = "mt/components/food/poi-popup/multi-popup/index";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/food/poi-popup/multi-popup/index.js";define("mt/components/food/poi-popup/multi-popup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{popupData:{type:Object,value:null,observer:"showScanCodePopupData"}},data:{showPopup:!1,backgroundUrl:"",title:"",message:"",buttonText:"",headIconUrl:"",topAdCouponList:[]},methods:{showScanCodePopupData:function(t){t&&(this.initData(t),this.setData({showPopup:!0}))},initData:function(t){if(Object.keys(t).length){var e=t.headIconUrl,o=t.bgIconUrl,n=t.title,a=t.message,p=t.buttonText,s=t.topAdCouponList,i={};i.headIconUrl=e||"https://p0.meituan.net/ingee/55ed6b0867537639de7d2bd49c25910525071.png",i.backgroundUrl=o||"https://p0.meituan.net/ingee/1ed621b5afeb89fc6af15580abc188db126010.png",i.title=n||"",i.message=a||"",i.buttonText=p||"",i.topAdCouponList=s?s.slice(0,4):[],this.setData(i)}},closeScanCodePopup:function(){this.setData({showPopup:!1})},stopMove:function(){},infoViewTap:function(){}}});
},{isPage:false,isComponent:true,currentFile:'mt/components/food/poi-popup/multi-popup/index.js'});require("mt/components/food/poi-popup/multi-popup/index.js");$gwx16_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_24 || [];
function gz$gwx16_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showPopup']])
Z([3,'closeScanCodePopup'])
Z([3,'stopMove'])
Z([3,'container'])
Z([3,'infoViewTap'])
Z([3,'infoView'])
Z([3,'backgroundIcon'])
Z([[7],[3,'backgroundUrl']])
Z([3,'infoLayout'])
Z([[2,'&&'],[[6],[[7],[3,'scanCodePopupData']],[3,'shopName']],[[2,'>'],[[6],[[6],[[7],[3,'scanCodePopupData']],[3,'shopName']],[3,'length']],[1,0]]])
Z([3,'shopIcon'])
Z([3,'https://p0.meituan.net/travelcube/bdd489e33e528016ae22e4332b9225d31480.png'])
Z([[6],[[7],[3,'scanCodePopupData']],[3,'price']])
Z(z[1])
Z([3,'backIcon'])
Z([3,'https://p1.meituan.net/travelcube/01a909256efc197817914ccb6e53becc3465.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_24=true;
var x=['./mt/components/food/poi-popup/scan-code/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_24_1()
var h9O=_v()
_(r,h9O)
if(_oz(z,0,e,s,gg)){h9O.wxVkey=1
var o0O=_mz(z,'view',['bindtap',1,'catchtouchmove',1,'class',2],[],e,s,gg)
var cAP=_mz(z,'view',['catchtap',4,'class',1],[],e,s,gg)
var oBP=_mz(z,'image',['class',6,'src',1],[],e,s,gg)
_(cAP,oBP)
var lCP=_n('view')
_rz(z,lCP,'class',8,e,s,gg)
var aDP=_v()
_(lCP,aDP)
if(_oz(z,9,e,s,gg)){aDP.wxVkey=1
var eFP=_mz(z,'image',['class',10,'src',1],[],e,s,gg)
_(aDP,eFP)
}
var tEP=_v()
_(lCP,tEP)
if(_oz(z,12,e,s,gg)){tEP.wxVkey=1
}
aDP.wxXCkey=1
aDP.wxXCkey=3
tEP.wxXCkey=1
_(cAP,lCP)
var bGP=_mz(z,'image',['bindtap',13,'class',1,'src',2],[],e,s,gg)
_(cAP,bGP)
_(o0O,cAP)
_(h9O,o0O)
}
h9O.wxXCkey=1
h9O.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/components/food/poi-popup/scan-code/index.wxml'] = [$gwx16_XC_24, './mt/components/food/poi-popup/scan-code/index.wxml'];else __wxAppCode__['mt/components/food/poi-popup/scan-code/index.wxml'] = $gwx16_XC_24( './mt/components/food/poi-popup/scan-code/index.wxml' );
	;__wxRoute = "mt/components/food/poi-popup/scan-code/index";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/food/poi-popup/scan-code/index.js";define("mt/components/food/poi-popup/scan-code/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{scanCodePopupData:{type:Object,value:null,observer:"showScanCodePopupData"},isDp:{type:Boolean,value:!0}},data:{showPopup:!1,backgroundUrl:"https://p1.meituan.net/travelcube/e60488f9386d5eb205b29249d6c8f6e0646165.png",limitText:"可在美团小程序使用"},methods:{showScanCodePopupData:function(t){t&&(this.initData(),this.setData({showPopup:!0}))},initData:function(){this.setData({backgroundUrl:this.data.isDp?"https://p0.meituan.net/travelcube/c33eef805335943b1f05efcb2a806766645139.png":"https://p1.meituan.net/travelcube/e60488f9386d5eb205b29249d6c8f6e0646165.png",limitText:this.data.isDp?"可在点评小程序使用":"可在美团小程序使用"})},closeScanCodePopup:function(){this.setData({showPopup:!1})},stopMove:function(){},infoViewTap:function(){}}});
},{isPage:false,isComponent:true,currentFile:'mt/components/food/poi-popup/scan-code/index.js'});require("mt/components/food/poi-popup/scan-code/index.js");$gwx16_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_25 || [];
function gz$gwx16_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showPopup']])
Z([3,'closeScanCodePopup'])
Z([3,'stopMove'])
Z([3,'container'])
Z([3,'infoViewTap'])
Z([3,'infoView'])
Z([3,'backgroundIcon'])
Z([[7],[3,'backgroundUrl']])
Z([3,'infoLayout'])
Z([[7],[3,'reduce']])
Z([3,'bottomContainer'])
Z([[2,'!'],[[7],[3,'isCountDown']]])
Z([[7],[3,'isCountDown']])
Z([[7],[3,'deadline']])
Z([3,'28'])
Z([1,false])
Z([3,'#FF4B10'])
Z(z[1])
Z([3,'backIcon'])
Z([3,'https://p1.meituan.net/travelcube/01a909256efc197817914ccb6e53becc3465.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_25=true;
var x=['./mt/components/food/poi-popup/single-popup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_25_1()
var xIP=_v()
_(r,xIP)
if(_oz(z,0,e,s,gg)){xIP.wxVkey=1
var oJP=_mz(z,'view',['bindtap',1,'catchtouchmove',1,'class',2],[],e,s,gg)
var fKP=_mz(z,'view',['catchtap',4,'class',1],[],e,s,gg)
var cLP=_mz(z,'image',['class',6,'src',1],[],e,s,gg)
_(fKP,cLP)
var hMP=_n('view')
_rz(z,hMP,'class',8,e,s,gg)
var oNP=_v()
_(hMP,oNP)
if(_oz(z,9,e,s,gg)){oNP.wxVkey=1
}
var cOP=_n('view')
_rz(z,cOP,'class',10,e,s,gg)
var oPP=_v()
_(cOP,oPP)
if(_oz(z,11,e,s,gg)){oPP.wxVkey=1
}
var lQP=_v()
_(cOP,lQP)
if(_oz(z,12,e,s,gg)){lQP.wxVkey=1
var aRP=_mz(z,'count-down',['countDownTime',13,'fontSize',1,'needDay',2,'textColor',3],[],e,s,gg)
_(lQP,aRP)
}
oPP.wxXCkey=1
lQP.wxXCkey=1
lQP.wxXCkey=3
_(hMP,cOP)
oNP.wxXCkey=1
_(fKP,hMP)
var tSP=_mz(z,'image',['bindtap',17,'class',1,'src',2],[],e,s,gg)
_(fKP,tSP)
_(oJP,fKP)
_(xIP,oJP)
}
xIP.wxXCkey=1
xIP.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/components/food/poi-popup/single-popup/index.wxml'] = [$gwx16_XC_25, './mt/components/food/poi-popup/single-popup/index.wxml'];else __wxAppCode__['mt/components/food/poi-popup/single-popup/index.wxml'] = $gwx16_XC_25( './mt/components/food/poi-popup/single-popup/index.wxml' );
	;__wxRoute = "mt/components/food/poi-popup/single-popup/index";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/food/poi-popup/single-popup/index.js";define("mt/components/food/poi-popup/single-popup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{popupData:{type:Object,value:null,observer:"showScanCodePopupData"}},data:{showPopup:!1,isCountDown:!1,backgroundUrl:"",title:"",message:"",buttonText:"",couponType:1,reduce:"",promptText:"",promptColor:"",validPeriodText:"",deadline:0,deadlinePreText:""},methods:{showScanCodePopupData:function(e){e&&(this.initData(e),this.setData({showPopup:!0}))},initData:function(e){if(Object.keys(e).length){var t=e.bgIconUrl,o=e.title,n=e.message,a=e.buttonText,p=e.topAdCoupon,i={};if(i.backgroundUrl=t||"https://p0.meituan.net/ingee/1ed621b5afeb89fc6af15580abc188db126010.png",i.title=o||"",i.message=n||"",i.buttonText=a||"",p&&Object.keys(p).length){var d=p.couponType,r=p.reduce,s=p.promptText,u=p.promptColor,l=p.validPeriod;if(i.couponType=d||1,i.reduce=r||"",i.promptText=s||"",i.promptColor=u||"",l&&Object.keys(l).length){var c=l.showType,T=l.validPeriodText,b=l.deadline,h=l.deadlinePreText;i.isCountDown=2===c,i.validPeriodText=T||"",i.deadline=b||0,i.deadlinePreText=h||""}}this.setData(i)}},closeScanCodePopup:function(){this.setData({showPopup:!1})},stopMove:function(){},infoViewTap:function(){}}});
},{isPage:false,isComponent:true,currentFile:'mt/components/food/poi-popup/single-popup/index.js'});require("mt/components/food/poi-popup/single-popup/index.js");__wxCodeSpace__.batchAddCompiledTemplate(function(G,R,D,Q,gdc,X,Y,Z,RG={}){var P=RG.P||function(a){return typeof a==='function'?a:()=>{}};return {'mt/components/food/prompt-login-module/index':(()=>{var H={};var S;var I=(P)=>{if(!S)S=Object.assign({},H);return S[P]};H[""]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={},K=U===true,b,e=(C,T)=>{C||K||U.loginMsgTxt?T(Y(D.loginMsgTxt)):T()},f=(C,T)=>{C||K||U.loginBtnTxt?T(Y(D.loginBtnTxt)):T()},d=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"prompt-login-message")},e);E("view",{},(N,C)=>{if(C)L(N,"prompt-login-btn");if(C)O(N,"bindtap","login")},f)},c=(C,T,E)=>{if(b===1){E("view",{},(N,C)=>{if(C)L(N,"prompt-login-wrapper")},d)}},a=(C,T,E,B)=>{b=D.isLogged?1:0;B(b,c)};;return {C:a,B:A}};return Object.assign(function(R){return H[R]},{_:H})})(),}});;__wxRoute = "mt/components/food/prompt-login-module/index";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/food/prompt-login-module/index.js";define("mt/components/food/prompt-login-module/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{isLogged:Boolean,loginMsgTxt:{type:String,value:"登录查看更多优惠"},loginBtnTxt:{type:String,value:"立即登录"}},data:{},methods:{login:function(){this.triggerEvent("login")}}});
},{isPage:false,isComponent:true,currentFile:'mt/components/food/prompt-login-module/index.js'});require("mt/components/food/prompt-login-module/index.js");$gwx16_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_26 || [];
function gz$gwx16_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'hasDish']])
Z([3,'dish-warpper'])
Z([3,'jumptolist'])
Z([3,'flex l-r v-c m-title-line'])
Z([3,'b_p19mtswn'])
Z([3,'link-btn'])
Z([3,'https://p1.meituan.net/travelcube/bd5e09a3a1080fee0ede90e1659213ad613.png'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'merchantRecData']],[[6],[[7],[3,'merchantRecData']],[3,'dishList']]],[[6],[[6],[[7],[3,'merchantRecData']],[3,'dishList']],[3,'length']]])
Z([3,'merchant-rec-dishes'])
Z([[6],[[7],[3,'merchantRecData']],[3,'count']])
Z([[2,'>'],[[6],[[6],[[7],[3,'merchantRecData']],[3,'dishList']],[3,'length']],[1,2]])
Z([3,'height: 200rpx'])
Z([[6],[[7],[3,'merchantRecData']],[3,'dishList']])
Z([3,'id'])
Z([3,'jumptoh5'])
Z([3,'dish-item'])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([3,'img-warp'])
Z([[6],[[7],[3,'item']],[3,'imgUrl']])
Z([3,'dish-img'])
Z([3,'134'])
Z([1,true])
Z([3,'widthFix'])
Z(z[18])
Z([3,'180'])
Z([[6],[[7],[3,'item']],[3,'hasVideo']])
Z([3,'video-icon'])
Z([3,'https://p0.meituan.net/codeman/65488522b6553ecbf237cffd2ede7627387.png'])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'opTag']],[[6],[[6],[[7],[3,'item']],[3,'opTag']],[3,'content']]],[[6],[[6],[[7],[3,'item']],[3,'opTag']],[3,'color']]])
Z([[6],[[7],[3,'item']],[3,'promoFlag']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'netFriendRecData']],[[6],[[7],[3,'netFriendRecData']],[3,'dishList']]],[[6],[[6],[[7],[3,'netFriendRecData']],[3,'dishList']],[3,'length']]])
Z([3,'net-friend-rec-dishes'])
Z([3,'block-title flex v-c'])
Z([[6],[[6],[[7],[3,'netFriendRecData']],[3,'title']],[3,'iconUrl']])
Z([3,'icon28'])
Z(z[33])
Z([[6],[[7],[3,'netFriendRecData']],[3,'count']])
Z([[2,'&&'],[[2,'!'],[[2,'&&'],[[2,'&&'],[[7],[3,'merchantRecData']],[[6],[[7],[3,'merchantRecData']],[3,'dishList']]],[[6],[[6],[[7],[3,'merchantRecData']],[3,'dishList']],[3,'length']]]],[[2,'>'],[[7],[3,'imgCntInTop10']],[1,2]]])
Z([3,'height: 240rpx;'])
Z([[7],[3,'hasImgDishArr']])
Z(z[13])
Z([3,'jumptodetail'])
Z(z[15])
Z(z[16])
Z([[6],[[7],[3,'item']],[3,'frontImgUrl']])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[44])
Z(z[24])
Z([3,'icon20'])
Z([3,'https://p0.meituan.net/codeman/5b9d10ce6348365edf1969d26c55f43a1136.png'])
Z([[2,'&&'],[[2,'!'],[[2,'&&'],[[2,'&&'],[[7],[3,'merchantRecData']],[[6],[[7],[3,'merchantRecData']],[3,'dishList']]],[[6],[[6],[[7],[3,'merchantRecData']],[3,'dishList']],[3,'length']]]],[[2,'<'],[[7],[3,'imgCntInTop10']],[1,3]]])
Z(z[7])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_26=true;
var x=['./mt/components/food/recommended-dish/recommended-dish.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_26_1()
var bUP=_v()
_(r,bUP)
if(_oz(z,0,e,s,gg)){bUP.wxVkey=1
var oVP=_n('view')
_rz(z,oVP,'class',1,e,s,gg)
var fYP=_mz(z,'view',['bindtap',2,'class',1,'data-bid',2],[],e,s,gg)
var cZP=_mz(z,'image',['class',5,'src',1],[],e,s,gg)
_(fYP,cZP)
_(oVP,fYP)
var xWP=_v()
_(oVP,xWP)
if(_oz(z,7,e,s,gg)){xWP.wxVkey=1
var h1P=_n('view')
_rz(z,h1P,'class',8,e,s,gg)
var o2P=_v()
_(h1P,o2P)
if(_oz(z,9,e,s,gg)){o2P.wxVkey=1
}
var c3P=_v()
_(h1P,c3P)
if(_oz(z,10,e,s,gg)){c3P.wxVkey=1
var o4P=_mz(z,'scroll-view',['scrollX',-1,'style',11],[],e,s,gg)
var l5P=_v()
_(o4P,l5P)
var a6P=function(e8P,t7P,b9P,gg){
var xAQ=_mz(z,'view',['bindtap',14,'class',1,'data-id',2],[],e8P,t7P,gg)
var fCQ=_n('view')
_rz(z,fCQ,'class',17,e8P,t7P,gg)
var cDQ=_v()
_(fCQ,cDQ)
if(_oz(z,18,e8P,t7P,gg)){cDQ.wxVkey=1
var cGQ=_mz(z,'component-img',['class',19,'height',1,'isConCurrent',2,'mode',3,'src',4,'width',5],[],e8P,t7P,gg)
_(cDQ,cGQ)
}
var hEQ=_v()
_(fCQ,hEQ)
if(_oz(z,25,e8P,t7P,gg)){hEQ.wxVkey=1
var oHQ=_mz(z,'image',['class',26,'src',1],[],e8P,t7P,gg)
_(hEQ,oHQ)
}
var oFQ=_v()
_(fCQ,oFQ)
if(_oz(z,28,e8P,t7P,gg)){oFQ.wxVkey=1
}
cDQ.wxXCkey=1
cDQ.wxXCkey=3
hEQ.wxXCkey=1
hEQ.wxXCkey=3
oFQ.wxXCkey=1
_(xAQ,fCQ)
var oBQ=_v()
_(xAQ,oBQ)
if(_oz(z,29,e8P,t7P,gg)){oBQ.wxVkey=1
}
oBQ.wxXCkey=1
_(b9P,xAQ)
return b9P
}
l5P.wxXCkey=4
_2z(z,12,a6P,e,s,gg,l5P,'item','index','id')
_(c3P,o4P)
}
else{c3P.wxVkey=2
}
o2P.wxXCkey=1
c3P.wxXCkey=1
c3P.wxXCkey=3
_(xWP,h1P)
}
var oXP=_v()
_(oVP,oXP)
if(_oz(z,30,e,s,gg)){oXP.wxVkey=1
var lIQ=_n('view')
_rz(z,lIQ,'class',31,e,s,gg)
var bMQ=_n('view')
_rz(z,bMQ,'class',32,e,s,gg)
var oNQ=_v()
_(bMQ,oNQ)
if(_oz(z,33,e,s,gg)){oNQ.wxVkey=1
var oPQ=_mz(z,'image',['class',34,'src',1],[],e,s,gg)
_(oNQ,oPQ)
}
var xOQ=_v()
_(bMQ,xOQ)
if(_oz(z,36,e,s,gg)){xOQ.wxVkey=1
}
oNQ.wxXCkey=1
oNQ.wxXCkey=3
xOQ.wxXCkey=1
_(lIQ,bMQ)
var aJQ=_v()
_(lIQ,aJQ)
if(_oz(z,37,e,s,gg)){aJQ.wxVkey=1
var fQQ=_mz(z,'scroll-view',['scrollX',-1,'style',38],[],e,s,gg)
var cRQ=_v()
_(fQQ,cRQ)
var hSQ=function(cUQ,oTQ,oVQ,gg){
var aXQ=_mz(z,'view',['bindtap',41,'class',1,'data-id',2],[],cUQ,oTQ,gg)
var tYQ=_v()
_(aXQ,tYQ)
if(_oz(z,44,cUQ,oTQ,gg)){tYQ.wxVkey=1
var eZQ=_mz(z,'component-img',['class',45,'height',1,'isConCurrent',2,'mode',3,'src',4,'width',5],[],cUQ,oTQ,gg)
_(tYQ,eZQ)
}
var b1Q=_mz(z,'image',['class',51,'src',1],[],cUQ,oTQ,gg)
_(aXQ,b1Q)
tYQ.wxXCkey=1
tYQ.wxXCkey=3
_(oVQ,aXQ)
return oVQ
}
cRQ.wxXCkey=4
_2z(z,39,hSQ,e,s,gg,cRQ,'item','index','id')
_(aJQ,fQQ)
}
var tKQ=_v()
_(lIQ,tKQ)
if(_oz(z,53,e,s,gg)){tKQ.wxVkey=1
}
var eLQ=_v()
_(lIQ,eLQ)
if(_oz(z,54,e,s,gg)){eLQ.wxVkey=1
}
aJQ.wxXCkey=1
aJQ.wxXCkey=3
tKQ.wxXCkey=1
eLQ.wxXCkey=1
_(oXP,lIQ)
}
xWP.wxXCkey=1
xWP.wxXCkey=3
oXP.wxXCkey=1
oXP.wxXCkey=3
_(bUP,oVP)
}
bUP.wxXCkey=1
bUP.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/components/food/recommended-dish/recommended-dish.wxml'] = [$gwx16_XC_26, './mt/components/food/recommended-dish/recommended-dish.wxml'];else __wxAppCode__['mt/components/food/recommended-dish/recommended-dish.wxml'] = $gwx16_XC_26( './mt/components/food/recommended-dish/recommended-dish.wxml' );
	;__wxRoute = "mt/components/food/recommended-dish/recommended-dish";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/food/recommended-dish/recommended-dish.js";define("mt/components/food/recommended-dish/recommended-dish.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,a=require("../../../../@babel/runtime/helpers/interopRequireWildcard").default,i=require("../../../../@babel/runtime/helpers/slicedToArray"),e=a(require("../../../../npm/@mtfe/mt-weapp-city/index.js")),n=t(require("../../../../utils/promise-6.1.0.js")),o=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),r=require("../../../../utils/lx.js"),d=require("../../../../utils/util.js"),s=getApp(),c="https://apimeishi.meituan.com";Component({properties:{poiId:{type:String,default:null,observer:"onPoiChange"},poiIdEncrypt:{type:String,default:null}},data:{hasDish:!1,imgCntInTop10:0,hasImgDishArr:[],noImgDishArr:[],iconWidthList:[],merchantRecData:{},netFriendRecData:{}},methods:{onPoiChange:function(t){t&&this.loadData(t)},loadData:function(t){var a=this,o=this,d={data:{}},c=e.getCityInfo(),u=e.getLocation(),p=s.getSysInfo();return r.get("utm"),d.data.userId=s.globalData.userId,d.data.uuid=s.globalData.uuid||"",d.data.utm_medium="WEIXINPROGRAM",d.data.token=s.globalData.token,d.data.version="9.6.0",d.data.joint="new_wx",d.data.poiIdEncrypt=this.data.poiIdEncrypt,n.default.all([c,u,p]).then((function(t){var a=i(t,3),e=a[0],n=a[1],o=(a[2].system||"").replace(/[^a-z|A-Z]/g,"").toLocaleLowerCase();return d.data.cityId=e.id,d.data.lat=n.latitude,d.data.lng=n.longitude,d.data.platform=o,d})).catch((function(){return r.get("utm"),d.data.cityId=1,d.data.lat="",d.data.lng="",d.data.platform="",d})).then((function(e){var d=o.loadMerchantRecDishes(e,t),s=o.loadNetFriendRecDishes(e,t);return n.default.all([d,s]).then((function(e){var n=i(e,2),d=n[0],s=void 0===d?{}:d,c=n[1],u=void 0===c?{}:c,p={},l=Array.isArray((s.data||{}).dishList)&&s.data.dishList.length,m=Array.isArray((u.data||{}).dishList)&&u.data.dishList.length;if(l||m){if(l)s.data.dishList.map((function(t){return t.promoFlag=(t.promoFlag||"").substring(0,2),t}));p.hasDish=!0,p.merchantRecData=s.data||{},p.netFriendRecData=u.data||{},r.moduleView("b_kppsdojb",{poi_id:t,poi_id_encrypt:a.data.poiIdEncrypt}),l&&r.moduleView("b_3se0u4vv",{poi_id:t,poi_id_encrypt:a.data.poiIdEncrypt}),m&&r.moduleView("b_ou3rtax9",{poi_id:t,poi_id_encrypt:a.data.poiIdEncrypt})}if(m&&!l){var h=u.data.dishList.filter((function(t,a){return a<10})).filter((function(t){return t.frontImgUrl})).length;if(h>2){for(var g=[],f=[],y=Math.min(u.data.dishList.length,10),I=0;I<y;I++){var _=u.data.dishList[I];if(_.frontImgUrl){if(_.recommendCount>9999){var v=+(_.recommendCount/1e4).toFixed(1);_.recommendCount="".concat(v,"万")}f.push(_)}else g.push(_)}var b=u.data.dishList.filter((function(t,a){return a>9}));g=g.concat(b),p.hasImgDishArr=f,p.noImgDishArr=g}p.imgCntInTop10=h}o.setData(p)})).catch((function(t){console.log("exception",t)}))}))},loadMerchantRecDishes:function(t,a){var i=Object.assign({},t);return i.data=Object.assign({},t.data),i.url="".concat(c,"/meishi/weixinapp/v1/poi/merchantDishList/").concat(a),i.data.source_type="dish_summary",i.mtsi=!0,i.useSign=!0,i.useSignAndSiua=!0,d.request(i).then((function(t){return 200===t.statusCode?t.data:{code:-1,msg:t.message}}))},loadNetFriendRecDishes:function(t,a){var i=Object.assign({},t);return i.data=Object.assign({},t.data),i.url="".concat(c,"/meishi/weixinapp/v1/poi/recommendDishList/").concat(a),i.data.source_type="dish_summary",i.data.limit=25,i.data.offset=0,i.mtsi=!0,i.useSign=!0,i.useSignAndSiua=!0,d.request(i).then((function(t){return 200===t.statusCode?t.data:{code:-1,msg:t.message}}))},jumptolist:function(t){var a=this.data,i=a.poiId,e=a.poiIdEncrypt,n=t.currentTarget.dataset.bid;console.log("==jumptolist==",n),r.moduleClick(n,{poi_id:i,poi_id_encrypt:e}),o.navigateTo({url:"/food/pages/mt/dish-list/dish-list?poiId=".concat(i,"&poiIdEncrypt=").concat(e)})},jumptoh5:function(t){var a=this.data,i=a.poiId,n=a.poiIdEncrypt,d=t.currentTarget.dataset.id;r.moduleClick("b_2ev30s3m",{poi_id:i,poi_id_encrypt:n}),s.login((function(){e.getLocation().then((function(t){var a=t.latitude,e=t.longitude,r=encodeURIComponent("https://meishi.meituan.com/i/poi/special/".concat(i,"/").concat(d,"?render=1&isminiprogram=1&latitude=").concat(a,"&longitude=").concat(e,"&poiIdEncrypt=").concat(n));o.navigateTo({url:"/index/pages/h5/h5?weburl=".concat(r,"&f_token=1")})}))}))},jumptodetail:function(t){var a=this.data,i=a.poiId,e=a.poiIdEncrypt,n=t.currentTarget.dataset.id;r.moduleClick("b_gcxpjcl3",{poi_id:i,poi_id_encrypt:e}),o.navigateTo({url:"/food/pages/mt/dish-detail/dish-detail?poiId=".concat(i,"&dishId=").concat(n,"&poiIdEncrypt=").concat(e)})}}});
},{isPage:false,isComponent:true,currentFile:'mt/components/food/recommended-dish/recommended-dish.js'});require("mt/components/food/recommended-dish/recommended-dish.js");$gwx16_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_27 || [];
function gz$gwx16_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'jumpUrl']])
Z([3,'handleJump'])
Z([3,'food-safety-entry'])
Z([3,'icon'])
Z([3,'https://p0.meituan.net/travelcube/457433b05836f2f10c26bcca7b6b25ee379.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_27=true;
var x=['./mt/components/food/safety-file-entry/safety-file-entry.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_27_1()
var x3Q=_v()
_(r,x3Q)
if(_oz(z,0,e,s,gg)){x3Q.wxVkey=1
var o4Q=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var f5Q=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(o4Q,f5Q)
_(x3Q,o4Q)
}
x3Q.wxXCkey=1
x3Q.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/components/food/safety-file-entry/safety-file-entry.wxml'] = [$gwx16_XC_27, './mt/components/food/safety-file-entry/safety-file-entry.wxml'];else __wxAppCode__['mt/components/food/safety-file-entry/safety-file-entry.wxml'] = $gwx16_XC_27( './mt/components/food/safety-file-entry/safety-file-entry.wxml' );
	;__wxRoute = "mt/components/food/safety-file-entry/safety-file-entry";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/food/safety-file-entry/safety-file-entry.js";define("mt/components/food/safety-file-entry/safety-file-entry.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),i=require("../../../../utils/util.js"),e=require("../../../../utils/lx.js"),o=getApp().accountSDK;Component({properties:{poiId:{type:String,default:null,observer:"onPoiIdChange"},poiIdEncrypt:{type:String,default:null}},data:{jumpUrl:""},methods:{onPoiIdChange:function(t){var o=this;if(t){var n={url:"".concat("https://apimeishi.meituan.com","/meishi/weixinapp/v1/poi/extra/").concat(t),data:{poiIdEncrypt:this.data.poiIdEncrypt},useSign:!0,useSignAndSiua:!0},a=this;i.request(n).then((function(i){var n=i.statusCode,p=i.data||{},r=(p.data||{}).foodSafe||{};200===n&&200===p.code&&r.jumpUrl&&(a.setData({jumpUrl:r.jumpUrl}),e.moduleView("b_group_x22rhiis_mv",{poi_id:t,poi_id_encrypt:o.data.poiIdEncrypt}))}))}},handleJump:function(){var i=this;o.getAuthInfo(!0).then((function(o){if(o){e.moduleClick("b_group_x22rhiis_mc",{poi_id:i.data.poiId,poi_id_encrypt:i.data.poiIdEncrypt});var n=i.data.jumpUrl,a=encodeURIComponent(n);t.navigateTo({url:"/index/pages/h5/h5?weburl=".concat(a,"&f_token=1")})}else t.showToast({title:"登录状态异常，请尝试重新登录或联系客服咨询解决",icon:"none"})}))}}});
},{isPage:false,isComponent:true,currentFile:'mt/components/food/safety-file-entry/safety-file-entry.js'});require("mt/components/food/safety-file-entry/safety-file-entry.js");$gwx16_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_28 || [];
function gz$gwx16_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isMemberShop']])
Z(z[0])
Z([3,'handleClick'])
Z([3,'member-card-wrap'])
Z([a,[3,'margin:'],[[6],[[7],[3,'moduleConfig']],[3,'margin']]])
Z([[2,'!'],[[7],[3,'customConfig']]])
Z([3,'no-custom-skin'])
Z([3,'logoBox'])
Z([3,'logoBg'])
Z([3,'aspectFit'])
Z([3,'https://p0.meituan.net/travelcube/847f46ad0c90adedd7c14fbbb15482f841319.png'])
Z([3,'logoIcon'])
Z(z[9])
Z([[7],[3,'logoImg']])
Z([[7],[3,'subTitle']])
Z([[2,'!'],[[7],[3,'isReceived']]])
Z([[7],[3,'isReceived']])
Z([3,'goButton'])
Z(z[9])
Z([3,'https://p0.meituan.net/travelcube/100220adc8c623b0a1a32d47c5fe9cad1540.png'])
Z([[7],[3,'customConfig']])
Z([3,'custom-skin'])
Z([3,'cardInfo'])
Z([a,[3,'background-color: '],[[2,'?:'],[[7],[3,'isReceived']],[[7],[3,'backColor']],[[2,'||'],[[6],[[7],[3,'customConfig']],[3,'brandColor']],[1,'#E72A27']]]])
Z([3,'logo'])
Z(z[9])
Z(z[13])
Z([3,'mainContent'])
Z([a,[3,'color: '],[[2,'||'],[[6],[[7],[3,'customConfig']],[3,'cardTextColor']],[1,'#FFFFFF']]])
Z([3,'titleIcon'])
Z(z[9])
Z([3,'https://p0.meituan.net/travelcube/9e1fc539cd85466342424f0634cf430a9800.png'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isReceived']]],[[7],[3,'subTitle']]])
Z([[2,'&&'],[[7],[3,'isReceived']],[[2,'||'],[[6],[[7],[3,'customConfig']],[3,'poiCardLevelImg']],[[7],[3,'userName']]]])
Z([3,'showContent'])
Z([[6],[[7],[3,'customConfig']],[3,'poiCardLevelImg']])
Z([3,'poiCardLevelImg'])
Z(z[9])
Z(z[35])
Z([[7],[3,'userName']])
Z([3,'rightContent'])
Z(z[15])
Z(z[16])
Z(z[16])
Z([3,'showRightsIcon'])
Z(z[9])
Z([[2,'||'],[[6],[[7],[3,'customConfig']],[3,'cardArrowIcon']],[1,'https://p0.meituan.net/travelcube/5ce71506672745c58fc5e018d05ace771388.png']])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isReceived']]],[[7],[3,'rightList']]],[[6],[[7],[3,'rightList']],[3,'length']]])
Z([3,'rightLeft'])
Z(z[9])
Z([[2,'||'],[[6],[[7],[3,'customConfig']],[3,'cardRightIcon']],[1,'https://p0.meituan.net/travelcube/a80a36b98331ec67f397d8bda1a47b145452.png']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isReceived']],[[7],[3,'memberResource']]],[[6],[[7],[3,'memberResource']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_28=true;
var x=['./mt/components/food/shop-member-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_28_1()
var h7Q=_v()
_(r,h7Q)
if(_oz(z,0,e,s,gg)){h7Q.wxVkey=1
var o8Q=_v()
_(h7Q,o8Q)
if(_oz(z,1,e,s,gg)){o8Q.wxVkey=1
var c9Q=_mz(z,'view',['bindtap',2,'class',1,'style',2],[],e,s,gg)
var o0Q=_v()
_(c9Q,o0Q)
if(_oz(z,5,e,s,gg)){o0Q.wxVkey=1
var aBR=_n('view')
_rz(z,aBR,'class',6,e,s,gg)
var oFR=_n('view')
_rz(z,oFR,'class',7,e,s,gg)
var xGR=_mz(z,'image',['class',8,'mode',1,'src',2],[],e,s,gg)
_(oFR,xGR)
var oHR=_mz(z,'image',['class',11,'mode',1,'src',2],[],e,s,gg)
_(oFR,oHR)
_(aBR,oFR)
var tCR=_v()
_(aBR,tCR)
if(_oz(z,14,e,s,gg)){tCR.wxVkey=1
}
var eDR=_v()
_(aBR,eDR)
if(_oz(z,15,e,s,gg)){eDR.wxVkey=1
}
var bER=_v()
_(aBR,bER)
if(_oz(z,16,e,s,gg)){bER.wxVkey=1
var fIR=_mz(z,'image',['class',17,'mode',1,'src',2],[],e,s,gg)
_(bER,fIR)
}
tCR.wxXCkey=1
eDR.wxXCkey=1
bER.wxXCkey=1
bER.wxXCkey=3
_(o0Q,aBR)
}
var lAR=_v()
_(c9Q,lAR)
if(_oz(z,20,e,s,gg)){lAR.wxVkey=1
var cJR=_n('view')
_rz(z,cJR,'class',21,e,s,gg)
var cMR=_mz(z,'view',['class',22,'style',1],[],e,s,gg)
var oNR=_mz(z,'image',['class',24,'mode',1,'src',2],[],e,s,gg)
_(cMR,oNR)
var lOR=_mz(z,'view',['class',27,'style',1],[],e,s,gg)
var eRR=_mz(z,'image',['class',29,'mode',1,'src',2],[],e,s,gg)
_(lOR,eRR)
var aPR=_v()
_(lOR,aPR)
if(_oz(z,32,e,s,gg)){aPR.wxVkey=1
}
var tQR=_v()
_(lOR,tQR)
if(_oz(z,33,e,s,gg)){tQR.wxVkey=1
var bSR=_n('view')
_rz(z,bSR,'class',34,e,s,gg)
var oTR=_v()
_(bSR,oTR)
if(_oz(z,35,e,s,gg)){oTR.wxVkey=1
var oVR=_mz(z,'image',['class',36,'mode',1,'src',2],[],e,s,gg)
_(oTR,oVR)
}
var xUR=_v()
_(bSR,xUR)
if(_oz(z,39,e,s,gg)){xUR.wxVkey=1
}
oTR.wxXCkey=1
oTR.wxXCkey=3
xUR.wxXCkey=1
_(tQR,bSR)
}
aPR.wxXCkey=1
tQR.wxXCkey=1
tQR.wxXCkey=3
_(cMR,lOR)
var fWR=_n('view')
_rz(z,fWR,'class',40,e,s,gg)
var cXR=_v()
_(fWR,cXR)
if(_oz(z,41,e,s,gg)){cXR.wxVkey=1
}
var hYR=_v()
_(fWR,hYR)
if(_oz(z,42,e,s,gg)){hYR.wxVkey=1
}
var oZR=_v()
_(fWR,oZR)
if(_oz(z,43,e,s,gg)){oZR.wxVkey=1
var c1R=_mz(z,'image',['class',44,'mode',1,'src',2],[],e,s,gg)
_(oZR,c1R)
}
cXR.wxXCkey=1
hYR.wxXCkey=1
oZR.wxXCkey=1
oZR.wxXCkey=3
_(cMR,fWR)
_(cJR,cMR)
var hKR=_v()
_(cJR,hKR)
if(_oz(z,47,e,s,gg)){hKR.wxVkey=1
var o2R=_mz(z,'image',['class',48,'mode',1,'src',2],[],e,s,gg)
_(hKR,o2R)
}
var oLR=_v()
_(cJR,oLR)
if(_oz(z,51,e,s,gg)){oLR.wxVkey=1
}
hKR.wxXCkey=1
hKR.wxXCkey=3
oLR.wxXCkey=1
_(lAR,cJR)
}
o0Q.wxXCkey=1
o0Q.wxXCkey=3
lAR.wxXCkey=1
lAR.wxXCkey=3
_(o8Q,c9Q)
}
o8Q.wxXCkey=1
o8Q.wxXCkey=3
}
h7Q.wxXCkey=1
h7Q.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/components/food/shop-member-card/index.wxml'] = [$gwx16_XC_28, './mt/components/food/shop-member-card/index.wxml'];else __wxAppCode__['mt/components/food/shop-member-card/index.wxml'] = $gwx16_XC_28( './mt/components/food/shop-member-card/index.wxml' );
	;__wxRoute = "mt/components/food/shop-member-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/food/shop-member-card/index.js";define("mt/components/food/shop-member-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js"),r=e(require("../../../../npm/@analytics/wechat-sdk/lib/index.js")),i=require("./service.js"),a=require("./report.js"),o=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),s=getApp(),n=t.config&&t.config.config&&"test"===t.config.config.env?"1954-jkoje":"",u=!1,c="food-poi-memberCard";Component({properties:{poiId:{type:String,default:"",observer:"onPoiIdChange"},shopUuid:{type:String,default:"",observer:"onPoiIdChange"},moduleConfig:{type:String,default:""}},data:{isCaster:!0,isMemberShop:!1,memberResource:[],isReceived:!1,logoImg:"",title:"",subTitle:"",jumpUrl:"",customConfig:null,btnText:"领取",userName:"",rightList:[],valLab:{}},pageLifetimes:{show:function(){u&&(u=!1,this.refreshPage())}},methods:{onPoiIdChange:function(e,t){e&&e!==t&&this.initData()},initData:function(){var e=s.globalData.userId;if(!e||!this.isCorrectUserId(e))return(0,a.errorReport)("会员:获取userId错误","无法获取信息",{level:"warn"}),void this.fetchData(0);this.fetchData(e)},isCorrectUserId:function(e){return"number"==typeof e||"string"==typeof e},fetchData:function(e){var t=this,r=this.data,o={platform:"MT",poiId:r.poiId||0,shopUuid:r.shopUuid||0,userId:e,clientOs:"WXAPP",registerSource:"WXAPP_POI"},s=n?{swimlane:n}:{},u=this.getBaseUrl();(0,i.request)({path:"/meishi/member/queryCardBasicInfo",domain:u,url:u+"/meishi/member/queryCardBasicInfo",data:o,header:s}).then((function(e){var r=t.handleResponse(e,"cardInfo");t.handleCardData(r)})).catch((function(e){(0,a.metricReport)(c,0,{message:"card catch error"}),(0,a.errorReport)("poi会员接口返回错误-cardInfo",e,{level:"warn"})})),(0,i.request)({path:"/meishi/member/queryCardPropertyInfo",domain:u,url:u+"/meishi/member/queryCardPropertyInfo",data:o,header:s}).then((function(e){var r=t.handleResponse(e,"resourceInfo");t.handleResourceData(r)})).catch((function(e){(0,a.metricReport)(c,0,{message:"resource catch error"}),(0,a.errorReport)("poi会员接口返回错误-resource",e,{level:"warn"})}))},handleCardData:function(e){if(e){var t=e.isReceived,i=e.logoImg,a=e.title,o=e.subTitle,s=e.jumpUrl,n=e.customConfig,u=e.btnText,c=void 0===u?"领取":u,d=e.userName,p=e.rightList,m=e.cardTemplateId,l=e.backColor,h=this.handleCustomConfig(n);if(m){var f={card_id:m,poi_id:this.data.poiId||-1,shopuuid:this.data.shopUuid||-1,vip_card_status:t?1:0,custom:{card_id:m,vip_card_status:t?1:0}};this.setData({isMemberShop:!0}),r.default.moduleView("b_meishi_3fecpogn_mv",f,{category:"meishi"}),this.setData({isReceived:t,logoImg:i,title:a,subTitle:o,jumpUrl:s,customConfig:h,btnText:c,userName:d,rightList:p.slice(0,5),valLab:f,backColor:l})}}},handleResourceData:function(e){if(e){var t=e.propertyList,r=void 0===t?[]:t;this.setData({memberResource:r.slice(0,3)})}},handleResponse:function(e,t){var r=e||{},i=r.code?r.code:0;return 0===i&&r?((0,a.metricReport)(c,1,{code:i}),r):((0,a.metricReport)(c,0,{code:i,message:t}),(0,a.errorReport)("poi会员接口返回错误".concat(t),r,{level:"warn"}),null)},handleCustomConfig:function(e){return e?JSON.parse(e):{}},handleClick:function(){var e=this.data||{},t=e.jumpUrl,i=e.valLab;t||(0,a.errorReport)("会员:poi卡槽跳链为空",this.data,{level:"error"}),r.default.moduleClick("b_meishi_3fecpogn_mc",i,{category:"meishi"}),u=!0,o.navigateTo({url:t,fail:function(){(0,a.errorReport)("会员:poi卡槽跳转失败")}})},getBaseUrl:function(){var e="https://apimeishi.meituan.com";return s.appConfig&&"test"===s.appConfig.ENV&&(e="http://api.meishi.test.sankuai.com"),e},refreshPage:function(){this.initData()}}});
},{isPage:false,isComponent:true,currentFile:'mt/components/food/shop-member-card/index.js'});require("mt/components/food/shop-member-card/index.js");$gwx16_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_29 || [];
function gz$gwx16_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'takeoutData']],[[6],[[7],[3,'takeoutData']],[3,'tipText']]])
Z([[6],[[7],[3,'takeoutData']],[3,'iconUrl']])
Z([3,'icon'])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_29=true;
var x=['./mt/components/food/take-out/take-out.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_29_1()
var a4R=_v()
_(r,a4R)
if(_oz(z,0,e,s,gg)){a4R.wxVkey=1
var t5R=_v()
_(a4R,t5R)
if(_oz(z,1,e,s,gg)){t5R.wxVkey=1
var e6R=_mz(z,'image',['class',2,'src',1],[],e,s,gg)
_(t5R,e6R)
}
t5R.wxXCkey=1
t5R.wxXCkey=3
}
a4R.wxXCkey=1
a4R.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/components/food/take-out/take-out.wxml'] = [$gwx16_XC_29, './mt/components/food/take-out/take-out.wxml'];else __wxAppCode__['mt/components/food/take-out/take-out.wxml'] = $gwx16_XC_29( './mt/components/food/take-out/take-out.wxml' );
	;__wxRoute = "mt/components/food/take-out/take-out";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/food/take-out/take-out.js";define("mt/components/food/take-out/take-out.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{takeoutData:{type:Object,default:null}},data:{},methods:{}});
},{isPage:false,isComponent:true,currentFile:'mt/components/food/take-out/take-out.js'});require("mt/components/food/take-out/take-out.js");$gwx16_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_30 || [];
function gz$gwx16_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,0]])
Z([3,'componentClick'])
Z([3,'containery'])
Z([[7],[3,'features']])
Z([3,'feature-mark'])
Z([3,'https://p1.meituan.net/wxapp/061e4dbdee71a284d328c0401e55f89a1237.png'])
Z([[7],[3,'list']])
Z([3,'dealClick'])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([3,'none'])
Z([[12],[[6],[[7],[3,'utils']],[3,'getUrl']],[[5],[[5],[[5],[[6],[[7],[3,'item']],[3,'id']]],[[7],[3,'shopId']]],[[7],[3,'lyyuserid']]]])
Z([3,'grouping-item flex flex-vertical'])
Z([3,'flex'])
Z([3,'picture'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'item']],[3,'squareImgUrl']])
Z([3,'major'])
Z([3,'flex flex-end subtitle'])
Z(z[16])
Z([[6],[[7],[3,'item']],[3,'promotionInfo']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'item']],[3,'marketPriceHided']]],[[2,'!'],[[6],[[7],[3,'item']],[3,'promotionInfo']]]])
Z([[6],[[7],[3,'item']],[3,'mtDealTag']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'pintuanDeal']],[[6],[[6],[[7],[3,'item']],[3,'pintuanDeal']],[3,'priceDesc']]])
Z([[6],[[7],[3,'item']],[3,'timesCard']])
Z([[6],[[6],[[7],[3,'item']],[3,'timesCard']],[3,'promoDesc']])
Z([[2,'>'],[[7],[3,'folded']],[1,0]])
Z([3,'showAll'])
Z([3,'footer price'])
Z([3,'icon-more'])
Z([3,'https://p1.meituan.net/wxapp/98740ed755eeba10f7427e8004bbdf33595.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_30=true;
var x=['./mt/components/grouping-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_30_1()
var o8R=_v()
_(r,o8R)
if(_oz(z,0,e,s,gg)){o8R.wxVkey=1
var x9R=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var fAS=_v()
_(x9R,fAS)
var cBS=function(oDS,hCS,cES,gg){
var lGS=_mz(z,'image',['class',4,'src',1],[],oDS,hCS,gg)
_(cES,lGS)
return cES
}
fAS.wxXCkey=4
_2z(z,3,cBS,e,s,gg,fAS,'item','index','')
var aHS=_v()
_(x9R,aHS)
var tIS=function(bKS,eJS,oLS,gg){
var oNS=_mz(z,'navigator',['bindtap',7,'data-id',1,'hoverClass',2,'url',3],[],bKS,eJS,gg)
var fOS=_n('view')
_rz(z,fOS,'class',11,bKS,eJS,gg)
var hQS=_n('view')
_rz(z,hQS,'class',12,bKS,eJS,gg)
var oRS=_mz(z,'image',['class',13,'mode',1,'src',2],[],bKS,eJS,gg)
_(hQS,oRS)
var cSS=_n('view')
_rz(z,cSS,'class',16,bKS,eJS,gg)
var lUS=_n('view')
_rz(z,lUS,'class',17,bKS,eJS,gg)
var tWS=_n('view')
_rz(z,tWS,'class',18,bKS,eJS,gg)
var eXS=_v()
_(tWS,eXS)
if(_oz(z,19,bKS,eJS,gg)){eXS.wxVkey=1
}
var bYS=_v()
_(tWS,bYS)
if(_oz(z,20,bKS,eJS,gg)){bYS.wxVkey=1
}
eXS.wxXCkey=1
bYS.wxXCkey=1
_(lUS,tWS)
var aVS=_v()
_(lUS,aVS)
if(_oz(z,21,bKS,eJS,gg)){aVS.wxVkey=1
}
aVS.wxXCkey=1
_(cSS,lUS)
var oTS=_v()
_(cSS,oTS)
if(_oz(z,22,bKS,eJS,gg)){oTS.wxVkey=1
}
oTS.wxXCkey=1
_(hQS,cSS)
_(fOS,hQS)
var cPS=_v()
_(fOS,cPS)
if(_oz(z,23,bKS,eJS,gg)){cPS.wxVkey=1
var oZS=_v()
_(cPS,oZS)
if(_oz(z,24,bKS,eJS,gg)){oZS.wxVkey=1
}
oZS.wxXCkey=1
}
cPS.wxXCkey=1
_(oNS,fOS)
_(oLS,oNS)
return oLS
}
aHS.wxXCkey=4
_2z(z,6,tIS,e,s,gg,aHS,'item','index','')
var o0R=_v()
_(x9R,o0R)
if(_oz(z,25,e,s,gg)){o0R.wxVkey=1
var x1S=_mz(z,'view',['bindtap',26,'class',1],[],e,s,gg)
var o2S=_mz(z,'image',['class',28,'src',1],[],e,s,gg)
_(x1S,o2S)
_(o0R,x1S)
}
o0R.wxXCkey=1
o0R.wxXCkey=3
_(o8R,x9R)
}
o8R.wxXCkey=1
o8R.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/components/grouping-list/index.wxml'] = [$gwx16_XC_30, './mt/components/grouping-list/index.wxml'];else __wxAppCode__['mt/components/grouping-list/index.wxml'] = $gwx16_XC_30( './mt/components/grouping-list/index.wxml' );
	;__wxRoute = "mt/components/grouping-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/grouping-list/index.js";define("mt/components/grouping-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../@babel/runtime/helpers/slicedToArray"),a=require("../../../@babel/runtime/helpers/objectSpread2"),n=t(require("../../../npm/@analytics/wechat-sdk/lib/index.js")),o=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),i=require("../../../npm/@mtfe/mt-weapp-city/index.js").getCityInfo,c=getApp();Component({properties:{poi:{type:null,observer:"init"},lyyuserid:{type:null,value:""}},data:{title:"",list:[],allList:[],features:[],folded:0,total:0,shopId:0,componentVal:{}},methods:{init:function(t){if(t){var e=this;new Promise((function(a,n){var i="getPoiInfo",c={planId:10500206,platform:2,clientType:3,shopIds:[t]};o.request({url:"https://i.meituan.com/dzgm/shopview/shopinfo",data:c,method:"POST",success:function(o){if(200===o.statusCode&&o.data&&o.data[t]){var r=o.data[t],l=r.city,s=r.categoty||{},u=s.subcate,d=s.name,p={poi_id:t,cityid:l&&l.id,cat_id:d};e.setData({componentVal:p}),a(u)}else e.fire(i,c,o.data),n(o.data.message)},fail:function(t){e.fire(i,c,t),n(t)}})})).then((function(a){-1===(a||[]).findIndex((function(t){return"20423"==t}))&&e.fetchDealList(t)})).catch((function(a){console.log(a),e.fetchDealList(t)}))}},fetchDealList:function(t){var a=this;i({useIpGeo:!0}).then((function(i){var r={poiid:t,ci:i.id,lat:i.lat,lng:i.lng,token:c.globalData.token||"",clienttype:200400};o.request({url:"https://mapi.meituan.com/general/platform/mtshop/shopdeals.json",data:r,success:function(o){if(200===o.statusCode){var i=o.data,c=i.list;c&&(n.default.moduleView("b_group_7nk82hk8_mv",a.data.componentVal),c.forEach((function(t){t.promotionInfo=t.promotionInfos&&t.promotionInfos[0]&&t.promotionInfos[0].tag,t.mtDealTag=t.mtDealTag&&t.mtDealTag.text,t.squareImgUrl=function(t,a,n){if(!t)return"";if(t=decodeURIComponent(t),!/(http|https):\/\/(p0|p1|img).meituan.net\//.test(t))return t;t=t.replace(/^http:/,"https:");var o,i=encodeURIComponent("@"),c="";if(/\@/.test(t)){var r=t.split("@"),l=e(r,2);t=l[0],c=l[1]}if(o=c.split("|").find((function(t){return/watermark/.test(t)})),!a||!n){var s=["1e_80q"].concat(!!a&&"".concat(a,"w")).concat(!!n&&"".concat(n,"h")).filter((function(t){return t}));return o?"".concat(t).concat(i).concat(s.join("_"),"|").concat(o):"".concat(t).concat(i).concat(s.join("_"))}return o?"".concat(t).concat(i).concat(a,"w_").concat(n,"h_1e_1c_80q|").concat(o):"".concat(t).concat(i).concat(a,"w_").concat(n,"h_1e_1c_80q")}(t.squareImgUrl.replace("/w.h/","/"),150,150)})),a.setData({total:c.length,title:i.title,allList:c,list:c.slice(0,i.foldThreshold),features:i.featureLabels||[],folded:c.length-i.foldThreshold,shopId:t}))}else a.fire("getShopDeals",r,o.data)},fail:function(t){a.fire("getShopDeals",r,t)}})}))},showAll:function(){var t=this.data.allList;this.setData({list:t,folded:0})},fire:function(t,e,a){this.triggerEvent("error",{key:t,params:e,result:a})},getMtmlParam:function(){var t="";try{t=c.getMtlmParams&&c.getMtlmParams()||""}catch(e){t=""}return t},componentClick:function(){var t=this.getMtmlParam();n.default.moduleClick("b_zpwckh51",a(a({},this.data.componentVal),{},{alliance:t}))},dealClick:function(t){var e=Object.assign({},this.data.componentVal);e.deal_id=t.currentTarget.dataset.id,n.default.moduleClick("b_group_cins8j5g_mc",e)}}});
},{isPage:false,isComponent:true,currentFile:'mt/components/grouping-list/index.js'});require("mt/components/grouping-list/index.js");$gwx16_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_31 || [];
function gz$gwx16_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'cardList']],[3,'length']])
Z([3,'membership-card-list'])
Z([[2,'=='],[[6],[[7],[3,'cardList']],[3,'length']],[1,1]])
Z([3,'onTapCard'])
Z([3,'card-item flex flex-align-stretch'])
Z([3,'0'])
Z([a,[3,'background-image: url('],[[6],[[6],[[7],[3,'cardList']],[1,0]],[3,'backgroundUrl']],[3,')']])
Z([[6],[[6],[[7],[3,'cardList']],[1,0]],[3,'activityPBO']])
Z([3,'card-item__box flex-1 flex flex-vertical'])
Z([[2,'&&'],[[2,'=='],[[6],[[6],[[7],[3,'cardList']],[1,0]],[3,'cardType']],[1,2]],[[6],[[6],[[7],[3,'cardList']],[1,0]],[3,'promoDesc']]])
Z([3,'card-item__section flex flex-align-baseline'])
Z([[2,'=='],[[6],[[6],[[7],[3,'cardList']],[1,0]],[3,'cardType']],[1,1]])
Z([[2,'&&'],[[2,'=='],[[6],[[6],[[7],[3,'cardList']],[1,0]],[3,'cardType']],[1,2]],[[6],[[6],[[7],[3,'cardList']],[1,0]],[3,'storeCardPBO']]])
Z([3,'card-item__price-info'])
Z([[2,'=='],[[6],[[6],[[6],[[7],[3,'cardList']],[1,0]],[3,'storeCardPBO']],[3,'storeCardType']],[1,1]])
Z([[2,'=='],[[6],[[6],[[6],[[7],[3,'cardList']],[1,0]],[3,'storeCardPBO']],[3,'storeCardType']],[1,2]])
Z([[6],[[6],[[6],[[7],[3,'cardList']],[1,0]],[3,'storeCardPBO']],[3,'refundDesc']])
Z([3,'card-item__box flex flex-vertical flex-justify-center'])
Z([[6],[[6],[[7],[3,'cardList']],[1,0]],[3,'btn']])
Z([[6],[[6],[[7],[3,'cardList']],[1,0]],[3,'saleDesc']])
Z([[7],[3,'cardList']])
Z([[2,'||'],[[2,'<'],[[7],[3,'index']],[1,2]],[[2,'!'],[[7],[3,'isCollapsed']]]])
Z(z[3])
Z([3,'card-item'])
Z([[7],[3,'index']])
Z([a,z[6][1],[[6],[[7],[3,'item']],[3,'backgroundUrl']],z[6][3]])
Z([[6],[[7],[3,'item']],[3,'activityPBO']])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'cardType']],[1,2]],[[6],[[7],[3,'item']],[3,'promoDesc']]])
Z(z[10])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'cardType']],[1,1]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'cardType']],[1,2]],[[6],[[7],[3,'item']],[3,'storeCardPBO']]])
Z(z[13])
Z([[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'storeCardPBO']],[3,'storeCardType']],[1,1]])
Z([[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'storeCardPBO']],[3,'storeCardType']],[1,2]])
Z([[2,'>'],[[6],[[7],[3,'cardList']],[3,'length']],[1,2]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_31=true;
var x=['./mt/components/membership-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_31_1()
var c4S=_v()
_(r,c4S)
if(_oz(z,0,e,s,gg)){c4S.wxVkey=1
var h5S=_n('view')
_rz(z,h5S,'class',1,e,s,gg)
var o6S=_v()
_(h5S,o6S)
if(_oz(z,2,e,s,gg)){o6S.wxVkey=1
var c7S=_mz(z,'view',['bindtap',3,'class',1,'data-index',2,'style',3],[],e,s,gg)
var o8S=_v()
_(c7S,o8S)
if(_oz(z,7,e,s,gg)){o8S.wxVkey=1
}
var l9S=_n('view')
_rz(z,l9S,'class',8,e,s,gg)
var a0S=_v()
_(l9S,a0S)
if(_oz(z,9,e,s,gg)){a0S.wxVkey=1
}
var tAT=_n('view')
_rz(z,tAT,'class',10,e,s,gg)
var eBT=_v()
_(tAT,eBT)
if(_oz(z,11,e,s,gg)){eBT.wxVkey=1
}
var bCT=_v()
_(tAT,bCT)
if(_oz(z,12,e,s,gg)){bCT.wxVkey=1
var oDT=_n('view')
_rz(z,oDT,'class',13,e,s,gg)
var xET=_v()
_(oDT,xET)
if(_oz(z,14,e,s,gg)){xET.wxVkey=1
}
var oFT=_v()
_(oDT,oFT)
if(_oz(z,15,e,s,gg)){oFT.wxVkey=1
}
var fGT=_v()
_(oDT,fGT)
if(_oz(z,16,e,s,gg)){fGT.wxVkey=1
}
xET.wxXCkey=1
oFT.wxXCkey=1
fGT.wxXCkey=1
_(bCT,oDT)
}
eBT.wxXCkey=1
bCT.wxXCkey=1
_(l9S,tAT)
a0S.wxXCkey=1
_(c7S,l9S)
var cHT=_n('view')
_rz(z,cHT,'class',17,e,s,gg)
var hIT=_v()
_(cHT,hIT)
if(_oz(z,18,e,s,gg)){hIT.wxVkey=1
}
var oJT=_v()
_(cHT,oJT)
if(_oz(z,19,e,s,gg)){oJT.wxVkey=1
}
hIT.wxXCkey=1
oJT.wxXCkey=1
_(c7S,cHT)
o8S.wxXCkey=1
_(o6S,c7S)
}
else{o6S.wxVkey=2
var oLT=_v()
_(o6S,oLT)
var lMT=function(tOT,aNT,ePT,gg){
var oRT=_v()
_(ePT,oRT)
if(_oz(z,21,tOT,aNT,gg)){oRT.wxVkey=1
var xST=_mz(z,'view',['bindtap',22,'class',1,'data-index',2,'style',3],[],tOT,aNT,gg)
var oTT=_v()
_(xST,oTT)
if(_oz(z,26,tOT,aNT,gg)){oTT.wxVkey=1
}
var fUT=_v()
_(xST,fUT)
if(_oz(z,27,tOT,aNT,gg)){fUT.wxVkey=1
}
var cVT=_n('view')
_rz(z,cVT,'class',28,tOT,aNT,gg)
var hWT=_v()
_(cVT,hWT)
if(_oz(z,29,tOT,aNT,gg)){hWT.wxVkey=1
}
var oXT=_v()
_(cVT,oXT)
if(_oz(z,30,tOT,aNT,gg)){oXT.wxVkey=1
var cYT=_n('view')
_rz(z,cYT,'class',31,tOT,aNT,gg)
var oZT=_v()
_(cYT,oZT)
if(_oz(z,32,tOT,aNT,gg)){oZT.wxVkey=1
}
var l1T=_v()
_(cYT,l1T)
if(_oz(z,33,tOT,aNT,gg)){l1T.wxVkey=1
}
oZT.wxXCkey=1
l1T.wxXCkey=1
_(oXT,cYT)
}
hWT.wxXCkey=1
oXT.wxXCkey=1
_(xST,cVT)
oTT.wxXCkey=1
fUT.wxXCkey=1
_(oRT,xST)
}
oRT.wxXCkey=1
return ePT
}
oLT.wxXCkey=2
_2z(z,20,lMT,e,s,gg,oLT,'item','index','')
var cKT=_v()
_(o6S,cKT)
if(_oz(z,34,e,s,gg)){cKT.wxVkey=1
}
cKT.wxXCkey=1
}
o6S.wxXCkey=1
_(c4S,h5S)
}
c4S.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/components/membership-card/index.wxml'] = [$gwx16_XC_31, './mt/components/membership-card/index.wxml'];else __wxAppCode__['mt/components/membership-card/index.wxml'] = $gwx16_XC_31( './mt/components/membership-card/index.wxml' );
	;__wxRoute = "mt/components/membership-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/membership-card/index.js";define("mt/components/membership-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),i=require("../../../npm/@analytics/wechat-sdk/lib/index.js"),a=require("../../../npm/@mtfe/mt-weapp-city/index.js").getCityInfo,e=getApp();Component({properties:{poiId:{type:String,default:null}},data:{cardData:[],isCollapsed:!0},ready:function(){this.init()},methods:{init:function(){var d=this;a({useIpGeo:!0}).then((function(a){var n={poiid:d.data.poiId,cityid:a.id,clienttype:200400,token:e.globalData.token};t.request({url:"".concat("https://i.meituan.com","/mapi/marketing/times/card/shelf/mini/poicards.json"),data:n,method:"GET",success:function(t){if(t&&200===t.statusCode&&t.data){var a=t.data.cards||[];d.setData({cardList:a}),a.forEach((function(t,a){var e={poi_id:d.data.poiId,product_id:t.productId,index:a};i.moduleView("b_vpks3zqm",e)}))}},fail:function(t){new Error(t||"接口请求出错")}})}))},onTapCard:function(a){var e=a.currentTarget.dataset,d=e.index,n=e.isBtn,o=this.data.cardList[d]||{},r={poi_id:this.data.poiId,product_id:o.productId,index:d};i.moduleClick("b_ofj7npso",r);var s=o.redirectUrl;n&&(s=o.btn&&o.btn.clickUrl||s),s&&t.navigateTo({url:s})},onTapToggle:function(){var t=!this.data.isCollapsed;this.setData({isCollapsed:t})}}});
},{isPage:false,isComponent:true,currentFile:'mt/components/membership-card/index.js'});require("mt/components/membership-card/index.js");$gwx16_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_32 || [];
function gz$gwx16_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClick'])
Z([3,'midas-wraper'])
Z([[7],[3,'midasId']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_32=true;
var x=['./mt/components/mt-ktv-booking-shelf/components/midas-simple/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_32_1()
var t3T=_mz(z,'view',['bindtap',0,'class',1,'id',1],[],e,s,gg)
var e4T=_n('slot')
_(t3T,e4T)
_(r,t3T)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/components/mt-ktv-booking-shelf/components/midas-simple/index.wxml'] = [$gwx16_XC_32, './mt/components/mt-ktv-booking-shelf/components/midas-simple/index.wxml'];else __wxAppCode__['mt/components/mt-ktv-booking-shelf/components/midas-simple/index.wxml'] = $gwx16_XC_32( './mt/components/mt-ktv-booking-shelf/components/midas-simple/index.wxml' );
	;__wxRoute = "mt/components/mt-ktv-booking-shelf/components/midas-simple/index";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/mt-ktv-booking-shelf/components/midas-simple/index.js";define("mt/components/mt-ktv-booking-shelf/components/midas-simple/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t,i=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),a=require("./event.js"),r=require("./utils.js"),n=require("./owl.js");var s=r.createMidasFactory("midas-id-");Component({externalClasses:["midas-simple"],properties:{sendLoadPoint:{type:Boolean,value:!1},sendReachPoint:{type:Boolean,value:!1},extra:{type:String,value:""},callbackParams:{type:String,value:""},loadExtra:{type:String,value:""},impressionExtra:{type:String,value:""},clickExtra:{type:String,value:""},paddingTop:{type:String,value:""},paddingRight:{type:String,value:""},paddingBottom:{type:String,value:""},paddingLeft:{type:String,value:""},groupName:{type:String,value:""},gapTime:{type:Number,value:0}},data:{midasId:""},methods:{onClick:function(){try{this.triggerEvent("clickend",this.data.callbackParams,this.data.clickExtra)}catch(e){n.errorLog("clickend-error",e.message)}}},created:function(){n.tryRun(function(){this.isSendImpression=!1;var e=this;this._cleanSendImpressionHandle=function(t,i){(i||t===e.data.groupName)&&(e.isSendImpression=!1)},r.addCleanImpressionFn(this._cleanSendImpressionHandle)}.bind(this))},attached:function(){},ready:function(){n.tryRun(function(){var r=this;this.midasId=s(),this.setData({midasId:this.midasId});try{r.triggerEvent("loadend",r.data.callbackParams,r.data.loadExtra)}catch(e){n.errorLog("loadend-error",e.message)}var o=r.createSelectorQuery();o.selectViewport().fields({size:!0});var d,c=this.data.paddingTop&&parseFloat(this.data.paddingTop)||0,l=this.data.paddingRight&&parseFloat(this.data.paddingRight)||0,p=this.data.paddingBottom&&parseFloat(this.data.paddingBottom)||0,h=this.data.paddingLeft&&parseFloat(this.data.paddingLeft)||0,m=o.select(".midas-wraper").boundingClientRect(),g=function(){r.isSendImpression||m.exec((function(a){if(!r.isSendImpression){var n=a[0]||function(){if(e&&t)return{width:e,height:t};var a=i.getSystemInfoSync();return e=a.windowWidth,t=a.windowHeight,{width:e,height:t}}(),s=a[1];if(s&&n){var o=s.top<n.height-p&&s.bottom>0+c,d=s.left<n.width-h&&s.right>0+l;o&&d&&u()}}}))};function u(){if(!r.isSendImpression){r.isSendImpression=!0;try{r.triggerEvent("impressionend",r.data.callbackParams,r.data.impressionExtra)}catch(e){n.errorLog("impressionend-error",e.message)}}}var v=this.data.gapTime||100;this.__scroll=function(){clearTimeout(d),d=setTimeout(g,v)},i.createIntersectionObserver&&(this.__intersectionScroll=u,this.intersectionObserver=i.createIntersectionObserver(this).relativeToViewport(),setTimeout(function(){this.intersectionObserver.observe("#"+this.midasId,r.__intersectionScroll)}.bind(this),10)),a.onScroll(this.__scroll),setTimeout((function(){r.__scroll()}),10)}.bind(this))},moved:function(){},detached:function(){n.tryRun(function(){a.offScroll(this.__scroll);try{this.intersectionObserver&&this.intersectionObserver.disconnect()}catch(e){n.errorLog("impressionend-error",e.message)}r.removeCleanImpressionFn(this._cleanSendImpressionHandle)}.bind(this))}});
},{isPage:false,isComponent:true,currentFile:'mt/components/mt-ktv-booking-shelf/components/midas-simple/index.js'});require("mt/components/mt-ktv-booking-shelf/components/midas-simple/index.js");$gwx16_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_33 || [];
function gz$gwx16_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'showKtvShelf']],[[2,'>'],[[6],[[7],[3,'ktvBookDates']],[3,'length']],[1,0]]])
Z([3,'mt-ktv-shelf'])
Z([3,'right'])
Z([[7],[3,'saleCountInfo']])
Z([[7],[3,'refundTip']])
Z([3,'support-icon'])
Z([3,'https://p1.meituan.net/travelcube/e66b951b58b9c8827fbf92db626e49221350.png'])
Z([[2,'&&'],[[7],[3,'promoItems']],[[2,'>'],[[6],[[7],[3,'promoItems']],[3,'length']],[1,0]]])
Z([[7],[3,'isShowMoreActivity']])
Z([3,'hideMoreActivity'])
Z([3,'booking-activity-container'])
Z([3,'handleActivityAnimationEnd'])
Z([a,[3,'booking-activity-detail '],[[7],[3,'activityAnimationType']]])
Z(z[9])
Z([3,'booking-activity-close-btn'])
Z([3,'https://p0.meituan.net/travelcube/a3950943bc217031ae23e8754747d6ce837.png'])
Z([3,'promoIdx'])
Z([3,'promoItem'])
Z([[7],[3,'promoItems']])
Z(z[16])
Z([3,'booking-activity-promoicon'])
Z([[6],[[7],[3,'promoItem']],[3,'promoIcon']])
Z([3,'date-select'])
Z([3,'true'])
Z(z[23])
Z([[7],[3,'scrollLeft']])
Z(z[23])
Z(z[23])
Z([3,'false'])
Z(z[28])
Z([[7],[3,'ktvBookDates']])
Z([3,'bookDateTimestamp'])
Z([3,'handleDateChange'])
Z([a,[3,'date-item '],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[[7],[3,'activeDateIndex']]],[1,'active-bar'],[1,'']]])
Z([[7],[3,'index']])
Z([a,[3,'width: '],[[7],[3,'timeItemWidth']],[3,'rpx; margin-left:'],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[1,0]],[1,12],[[7],[3,'timeItemDistance']]],[3,'rpx']])
Z([3,'handleDateClick'])
Z([3,'handleDateView'])
Z(z[34])
Z([[6],[[6],[[7],[3,'ktvBookDates']],[[7],[3,'activeDateIndex']]],[3,'showFullTip']])
Z([[2,'&&'],[[6],[[6],[[7],[3,'ktvBookDates']],[[7],[3,'activeDateIndex']]],[3,'fullTip']],[[2,'>'],[[6],[[6],[[6],[[7],[3,'ktvBookDates']],[[7],[3,'activeDateIndex']]],[3,'fullTip']],[3,'length']],[1,0]]])
Z([[6],[[6],[[7],[3,'ktvBookDates']],[[7],[3,'activeDateIndex']]],[3,'ktvRoomTypes']])
Z([3,'box'])
Z(z[23])
Z(z[23])
Z([[7],[3,'bookingTypeScrollLeft']])
Z(z[23])
Z(z[23])
Z(z[28])
Z(z[28])
Z([3,'typeIndex'])
Z([3,'type'])
Z(z[41])
Z([3,'roomName'])
Z([3,'handleBookTypeSelect'])
Z([a,[3,'box-item '],[[2,'?:'],[[2,'==='],[[7],[3,'activeTypeIndex']],[[7],[3,'typeIndex']]],[1,'active'],[1,'']]])
Z([[7],[3,'typeIndex']])
Z([3,'handleBookingTypeView'])
Z(z[56])
Z([3,'roomItemIdx'])
Z([3,'roomItem'])
Z([[6],[[6],[[6],[[6],[[7],[3,'ktvBookDates']],[[7],[3,'activeDateIndex']]],[3,'ktvRoomTypes']],[[7],[3,'activeTypeIndex']]],[3,'ktvBookRooms']])
Z([3,'defaultItemId'])
Z([[2,'||'],[[2,'!'],[[7],[3,'showMore']]],[[2,'<='],[[7],[3,'roomItemIdx']],[1,2]]])
Z([3,'handleBookItemClick'])
Z([a,[3,'booking-item '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'roomItem']],[3,'status']],[[7],[3,'CAN_NOT_BOOK_STATUS']]],[1,'disabled'],[1,'']]])
Z([[7],[3,'roomItemIdx']])
Z([[7],[3,'roomItem']])
Z([3,'handleBookingItemView'])
Z(z[66])
Z(z[67])
Z([[6],[[7],[3,'roomItem']],[3,'discount']])
Z([3,'handleViewMoreView'])
Z([[2,'>'],[[6],[[6],[[6],[[6],[[6],[[7],[3,'ktvBookDates']],[[7],[3,'activeDateIndex']]],[3,'ktvRoomTypes']],[[7],[3,'activeTypeIndex']]],[3,'ktvBookRooms']],[3,'length']],[1,3]])
Z([3,'toggleViewMore'])
Z([3,'booking-view-more'])
Z([[7],[3,'showMore']])
Z([[2,'!'],[[7],[3,'showMore']]])
Z([[7],[3,'isShowBookingModal']])
Z([3,'handleAnimationend'])
Z([a,[3,'booking-detail '],[[7],[3,'bookAnimationType']]])
Z([[2,'==='],[[7],[3,'modalState']],[1,'normal']])
Z([3,'closeBookingDialog'])
Z([3,'close-btn'])
Z(z[15])
Z([3,'booking-detail-product-info'])
Z([[6],[[7],[3,'modalData']],[3,'roomName']])
Z([[2,'&&'],[[6],[[7],[3,'modalExtendInfo']],[3,'price']],[[2,'>='],[[6],[[7],[3,'modalExtendInfo']],[3,'price']],[1,0]]])
Z([3,'booking-detail-product-info-price'])
Z([[6],[[7],[3,'modalExtendInfo']],[3,'discount']])
Z([[2,'&&'],[[6],[[7],[3,'modalExtendInfo']],[3,'originalPrice']],[[2,'>='],[[6],[[7],[3,'modalExtendInfo']],[3,'originalPrice']],[1,0]]])
Z([[6],[[7],[3,'modalIntroductionConfig']],[3,'date']])
Z([[6],[[7],[3,'modalSelectTipsConfig']],[3,'isShow']])
Z([3,'periodIdx'])
Z([3,'periodItem'])
Z([[6],[[7],[3,'modalData']],[3,'periodPoint']])
Z(z[93])
Z([[6],[[7],[3,'periodItem']],[3,'displayPeriod']])
Z([3,'handleSelectPeriod'])
Z([3,'booking-detail-time-item'])
Z([[7],[3,'periodIdx']])
Z([[12],[[6],[[7],[3,'utils']],[3,'isNextDay']],[[5],[[5],[[5],[[6],[[7],[3,'modalExtendInfo']],[3,'selectedDate']]],[[6],[[7],[3,'modalData']],[3,'periodPoint']]],[[7],[3,'periodIdx']]]])
Z([[2,'==='],[[7],[3,'modalState']],[1,'loading']])
Z(z[82])
Z([3,'loading-close-btn'])
Z(z[15])
Z([[2,'==='],[[7],[3,'modalState']],[1,'error']])
Z(z[82])
Z([3,'error-close-btn'])
Z(z[15])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_33=true;
var x=['./mt/components/mt-ktv-booking-shelf/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_33_1()
var o6T=_v()
_(r,o6T)
if(_oz(z,0,e,s,gg)){o6T.wxVkey=1
var x7T=_n('view')
_rz(z,x7T,'class',1,e,s,gg)
var oBU=_n('view')
_rz(z,oBU,'class',2,e,s,gg)
var cCU=_v()
_(oBU,cCU)
if(_oz(z,3,e,s,gg)){cCU.wxVkey=1
}
var oDU=_v()
_(oBU,oDU)
if(_oz(z,4,e,s,gg)){oDU.wxVkey=1
var lEU=_mz(z,'image',['class',5,'src',1],[],e,s,gg)
_(oDU,lEU)
}
cCU.wxXCkey=1
oDU.wxXCkey=1
oDU.wxXCkey=3
_(x7T,oBU)
var o8T=_v()
_(x7T,o8T)
if(_oz(z,7,e,s,gg)){o8T.wxVkey=1
}
var f9T=_v()
_(x7T,f9T)
if(_oz(z,8,e,s,gg)){f9T.wxVkey=1
var aFU=_mz(z,'view',['catchtap',9,'class',1],[],e,s,gg)
var tGU=_mz(z,'view',['bindanimationend',11,'class',1],[],e,s,gg)
var eHU=_mz(z,'image',['catchtap',13,'class',1,'src',2],[],e,s,gg)
_(tGU,eHU)
var bIU=_v()
_(tGU,bIU)
var oJU=function(oLU,xKU,fMU,gg){
var hOU=_mz(z,'image',['class',20,'src',1],[],oLU,xKU,gg)
_(fMU,hOU)
return fMU
}
bIU.wxXCkey=4
_2z(z,18,oJU,e,s,gg,bIU,'promoItem','promoIdx','promoIdx')
_(aFU,tGU)
_(f9T,aFU)
}
var oPU=_mz(z,'scroll-view',['class',22,'enableFlex',1,'enhanced',2,'scrollLeft',3,'scrollWithAnimation',4,'scrollX',5,'scrollY',6,'showScrollbar',7],[],e,s,gg)
var cQU=_v()
_(oPU,cQU)
var oRU=function(aTU,lSU,tUU,gg){
var bWU=_mz(z,'view',['bindtap',32,'class',1,'data-index',2,'style',3],[],aTU,lSU,gg)
var oXU=_mz(z,'midas-simple',['bindclickend',36,'bindimpressionend',1,'data-index',2],[],aTU,lSU,gg)
_(bWU,oXU)
_(tUU,bWU)
return tUU
}
cQU.wxXCkey=4
_2z(z,30,oRU,e,s,gg,cQU,'item','index','bookDateTimestamp')
_(x7T,oPU)
var c0T=_v()
_(x7T,c0T)
if(_oz(z,39,e,s,gg)){c0T.wxVkey=1
var xYU=_v()
_(c0T,xYU)
if(_oz(z,40,e,s,gg)){xYU.wxVkey=1
}
xYU.wxXCkey=1
}
else{c0T.wxVkey=2
var oZU=_v()
_(c0T,oZU)
if(_oz(z,41,e,s,gg)){oZU.wxVkey=1
var f1U=_mz(z,'scroll-view',['class',42,'enableFlex',1,'enhanced',2,'scrollLeft',3,'scrollWithAnimation',4,'scrollX',5,'scrollY',6,'showScrollbar',7],[],e,s,gg)
var c2U=_v()
_(f1U,c2U)
var h3U=function(c5U,o4U,o6U,gg){
var a8U=_mz(z,'view',['bindtap',54,'class',1,'data-index',2],[],c5U,o4U,gg)
var t9U=_mz(z,'midas-simple',['bindimpressionend',57,'data-index',1],[],c5U,o4U,gg)
_(a8U,t9U)
_(o6U,a8U)
return o6U
}
c2U.wxXCkey=4
_2z(z,52,h3U,e,s,gg,c2U,'type','typeIndex','roomName')
_(oZU,f1U)
var e0U=_v()
_(oZU,e0U)
var bAV=function(xCV,oBV,oDV,gg){
var cFV=_v()
_(oDV,cFV)
if(_oz(z,63,xCV,oBV,gg)){cFV.wxVkey=1
var hGV=_mz(z,'view',['bindtap',64,'class',1,'data-index',2,'data-roomitem',3],[],xCV,oBV,gg)
var oHV=_mz(z,'midas-simple',['bindimpressionend',68,'data-index',1,'data-roomitem',2],[],xCV,oBV,gg)
var cIV=_v()
_(oHV,cIV)
if(_oz(z,71,xCV,oBV,gg)){cIV.wxVkey=1
}
cIV.wxXCkey=1
_(hGV,oHV)
_(cFV,hGV)
}
cFV.wxXCkey=1
cFV.wxXCkey=3
return oDV
}
e0U.wxXCkey=4
_2z(z,61,bAV,e,s,gg,e0U,'roomItem','roomItemIdx','defaultItemId')
var oJV=_n('midas-simple')
_rz(z,oJV,'bindimpressionend',72,e,s,gg)
var lKV=_v()
_(oJV,lKV)
if(_oz(z,73,e,s,gg)){lKV.wxVkey=1
var aLV=_mz(z,'view',['bindtap',74,'class',1],[],e,s,gg)
var tMV=_v()
_(aLV,tMV)
if(_oz(z,76,e,s,gg)){tMV.wxVkey=1
}
var eNV=_v()
_(aLV,eNV)
if(_oz(z,77,e,s,gg)){eNV.wxVkey=1
}
tMV.wxXCkey=1
eNV.wxXCkey=1
_(lKV,aLV)
}
lKV.wxXCkey=1
_(oZU,oJV)
}
else{oZU.wxVkey=2
}
oZU.wxXCkey=1
oZU.wxXCkey=3
}
var hAU=_v()
_(x7T,hAU)
if(_oz(z,78,e,s,gg)){hAU.wxVkey=1
var bOV=_mz(z,'view',['bindanimationend',79,'class',1],[],e,s,gg)
var oPV=_v()
_(bOV,oPV)
if(_oz(z,81,e,s,gg)){oPV.wxVkey=1
var hUV=_mz(z,'image',['bindtap',82,'class',1,'src',2],[],e,s,gg)
_(oPV,hUV)
var oVV=_n('view')
_rz(z,oVV,'class',85,e,s,gg)
var cWV=_v()
_(oVV,cWV)
if(_oz(z,86,e,s,gg)){cWV.wxVkey=1
}
var oXV=_v()
_(oVV,oXV)
if(_oz(z,87,e,s,gg)){oXV.wxVkey=1
var lYV=_n('view')
_rz(z,lYV,'class',88,e,s,gg)
var aZV=_v()
_(lYV,aZV)
if(_oz(z,89,e,s,gg)){aZV.wxVkey=1
}
var t1V=_v()
_(lYV,t1V)
if(_oz(z,90,e,s,gg)){t1V.wxVkey=1
}
aZV.wxXCkey=1
t1V.wxXCkey=1
_(oXV,lYV)
}
cWV.wxXCkey=1
oXV.wxXCkey=1
_(oPV,oVV)
var fSV=_v()
_(oPV,fSV)
if(_oz(z,91,e,s,gg)){fSV.wxVkey=1
}
var cTV=_v()
_(oPV,cTV)
if(_oz(z,92,e,s,gg)){cTV.wxVkey=1
}
var e2V=_v()
_(oPV,e2V)
var b3V=function(x5V,o4V,o6V,gg){
var c8V=_v()
_(o6V,c8V)
if(_oz(z,97,x5V,o4V,gg)){c8V.wxVkey=1
var h9V=_mz(z,'view',['bindtap',98,'class',1,'data-index',2],[],x5V,o4V,gg)
var o0V=_v()
_(h9V,o0V)
if(_oz(z,101,x5V,o4V,gg)){o0V.wxVkey=1
}
o0V.wxXCkey=1
_(c8V,h9V)
}
c8V.wxXCkey=1
return o6V
}
e2V.wxXCkey=2
_2z(z,95,b3V,e,s,gg,e2V,'periodItem','periodIdx','periodIdx')
fSV.wxXCkey=1
cTV.wxXCkey=1
}
var xQV=_v()
_(bOV,xQV)
if(_oz(z,102,e,s,gg)){xQV.wxVkey=1
var cAW=_mz(z,'image',['bindtap',103,'class',1,'src',2],[],e,s,gg)
_(xQV,cAW)
}
var oRV=_v()
_(bOV,oRV)
if(_oz(z,106,e,s,gg)){oRV.wxVkey=1
var oBW=_mz(z,'image',['bindtap',107,'class',1,'src',2],[],e,s,gg)
_(oRV,oBW)
}
oPV.wxXCkey=1
oPV.wxXCkey=3
xQV.wxXCkey=1
xQV.wxXCkey=3
oRV.wxXCkey=1
oRV.wxXCkey=3
_(hAU,bOV)
}
o8T.wxXCkey=1
f9T.wxXCkey=1
f9T.wxXCkey=3
c0T.wxXCkey=1
c0T.wxXCkey=3
hAU.wxXCkey=1
hAU.wxXCkey=3
_(o6T,x7T)
}
o6T.wxXCkey=1
o6T.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/components/mt-ktv-booking-shelf/index.wxml'] = [$gwx16_XC_33, './mt/components/mt-ktv-booking-shelf/index.wxml'];else __wxAppCode__['mt/components/mt-ktv-booking-shelf/index.wxml'] = $gwx16_XC_33( './mt/components/mt-ktv-booking-shelf/index.wxml' );
	;__wxRoute = "mt/components/mt-ktv-booking-shelf/index";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/mt-ktv-booking-shelf/index.js";define("mt/components/mt-ktv-booking-shelf/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../@babel/runtime/helpers/objectSpread2"),o=require("../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=t(require("../../../npm/@analytics/wechat-sdk/lib/index.js")),n=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),r="b_9U6ZJ",d="b_gc_KTVBooking_choose_mv",s="b_gc_KTVBooking_choose_mc",c="b_AOlXU",u="b_gc_b_AOlXU_mc",l="b_p1BVQ",h="b_POs2W",p="b_gc_KTVBooking_choosegoosebtn_mc",m="b_L9ijk",f="b_gc_b_L9ijk_mc",g={0:"周日",1:"周一",2:"周二",3:"周三",4:"周四",5:"周五",6:"周六"};Component({properties:{shopid:{type:null,observer:"init"},token:{type:null,value:""},cityid:{type:null,value:""}},data:{dpShopid:"",saleCountInfo:"",refundTip:"",ktvBookDates:[],showKtvShelf:!1,scrollLeft:0,bookingTypeScrollLeft:0,timeItemWidth:80,timeItemDistance:60,modalData:{},isShowMoreActivity:!1,CAN_NOT_BOOK_STATUS:0,activityAnimationType:"",promoItems:[],activeDateIndex:0,activeTypeIndex:0,activePeriodIndex:"",isShowBookingModal:!1,bookAnimationType:"",showMore:!0,modalIntroductionConfig:{date:"",time:"",hour:""},modalSelectTipsConfig:{text:"请选择开唱时间",isShow:!0},modalState:"",modalExtendInfo:{reductions:[],warning:"",discount:"",price:"",selectedDate:"",originalPrice:""}},methods:{init:function(t){var e=this;return i(o().mark((function i(){var a,n,r,d,s,c,u,l,h;return o().wrap((function(o){for(;;)switch(o.prev=o.next){case 0:if(!t){o.next=6;break}return o.next=3,e.fetchKtvList(t).catch((function(t){console.error("获取ktv预订信息失败:",t)}));case 3:a=o.sent,n=a.showable,r=a.shopId,d=a.ktvBookDates,s=void 0===d?[]:d,c=a.kTVBookPromoGroup,u=void 0===c?{}:c,l=a.saleCountInfo,h=a.refundTip,e.setData({showKtvShelf:n,dpShopid:r,saleCountInfo:l,refundTip:h,ktvBookDates:s,promoItems:u.promoItems||[]},(function(){e.handleKtvShelfView(n,s)}));case 6:case"end":return o.stop()}}),i)})))()},handleKtvShelfView:function(t,e){t&&e.length>0&&a.default.moduleView(r,{poi_id:this.properties.shopid})},getToken:function(){var t=this.properties.token;if(!t){var e=getApp(),o=e&&e.globalData;o&&(t=o.token)}return t},getKtvListParams:function(t){return{shopid:t,clienttype:"miniprogram",token:this.getToken()}},fetchKtvList:function(t){var e=this,o=this;return new Promise((function(i,a){n.request({method:"get",url:"https://mapi.dianping.com/fun/mtminiprogramshopdetailktvbooktable.json2",data:e.getKtvListParams(t),success:function(t){return o.checkResValidaty(t)?i(t.data.data):a(t.data)},fail:function(t){a(t)}})}))},resetData:function(){return{activeTypeIndex:0,activePeriodIndex:"",isShowBookingModal:!1,bookAnimationType:"",showMore:!0,bookingTypeScrollLeft:0,modalIntroductionConfig:{date:"",time:"",hour:""},modalSelectTipsConfig:{text:"请选择开唱时间",isShow:!0},modalState:"",modalExtendInfo:{reductions:[],warning:"",discount:"",price:"",selectedDate:"",originalPrice:""}}},getScrollLeft:function(t){return 140*t-345},handleDateChange:function(t){var o=t.currentTarget.dataset.index||0;this.data.activeDateIndex!==o&&this.setData(e({scrollLeft:this.getScrollLeft(o),activeDateIndex:o},this.resetData()))},handleBookTypeSelect:function(t){var e=t.currentTarget.dataset.index||0;this.handleBookTypeClick(e),this.setData({activeTypeIndex:e,showMore:!0,bookingTypeScrollLeft:this.getScrollLeft(e)})},checkResValidaty:function(t){return t&&t.data&&200===t.data.code&&t.data.data},stopScrolling:function(){return!1},getModalData:function(t,e){var o=this,i=e.defaultItemId,a=e.periodStartDate,r=e.periodEndDate,d=this;return new Promise((function(e,s){n.request({url:"https://mapi.dianping.com/mapi/fun/getmtminiprogramktvbookperiod.json2",data:{shopid:o.data.dpShopid,mtshopid:t,itemid:i,clienttype:"miniprogram",periodStartDate:a,periodEndDate:r},method:"get",success:function(t){return d.checkResValidaty(t)?e(t.data.data):s(t.data)},fail:function(t){s(t)}})}))},getDiscount:function(t){return t||0===t?"价"===(t=t.toString()).substr(-1)?t:"".concat(t,"价"):""},getBookingReportCommonParams:function(t,e){return{poi_id:this.properties.shopid,product_id:t.defaultItemId,index:e+1}},handleBookItemClick:function(t){var e=t.currentTarget.dataset,o=e.roomitem,i=void 0===o?{}:o,n=e.index;a.default.moduleClick(h,this.getBookingReportCommonParams(i,n)),this.showBookingModal(i)},showBookingModal:function(t){var e=this;return i(o().mark((function i(){var a,n,r,d,s,c;return o().wrap((function(o){for(;;)switch(o.prev=o.next){case 0:if(0!==t.status){o.next=2;break}return o.abrupt("return");case 2:return e.setData({isShowBookingModal:!0,modalState:"loading"}),a=e.data,n=a.ktvBookDates,r=void 0===n?{}:n,d=a.activeDateIndex,s=r[d]||{},o.next=7,e.getModalData(e.properties.shopid,t).catch((function(t){e.setData({modalState:"error"}),console.error("获取ktv弹窗信息失败：",t)}));case 7:(c=o.sent)&&e.setData({modalState:"normal",modalExtendInfo:{price:t.price||0,discount:e.getDiscount(s.discount),reductions:t.reductions||[],selectedDate:e.getTime(s.bookDateTimestamp).date,originalPrice:t.originalPrice},bookAnimationType:"flyin",modalData:c,modalIntroductionConfig:{date:"".concat(s.week,"(").concat(s.date,")").concat(t.period)}});case 9:case"end":return o.stop()}}),i)})))()},getTime:function(t){var e=new Date(t);return{month:this.addZero(e.getMonth()+1),date:this.addZero(e.getDate()),hour:this.addZero(e.getHours()),day:e.getDay(),minute:this.addZero(e.getMinutes())}},isNextDay:function(t,e){return t!==e},addZero:function(t){return t<10?"0"+t:t},getDisplayDate:function(t,e){var o=this.data.ktvBookDates,i=o[e];return this.getTime(i.bookDateTimestamp).date===t.date?1===e?"明天(".concat(i.date,")"):"".concat(i.week,"(").concat(i.date,")"):0===e?"明天(".concat(o[1].date,")"):e+1===o.length?"".concat(g[t.day],"(").concat(t.month,"-").concat(t.date,")"):"".concat(o[e+1].week,"(").concat(o[e+1].date,")")},getModalIntroduction:function(t,e,o){var i=t||{},a=i.timeStamp,n=i.actualHour,r=i.displayPeriod,d=this.getTime(a),s=this.getTime(3600*n*1e3+a),c=this.isNextDay(d.date,s.date),u="".concat(r,"-");return c&&(u+="次日"),u+="".concat(s.hour,":").concat(s.minute),{date:this.getDisplayDate(d,o),time:u,hour:"(".concat(n,"小时)")}},getModalSelectTips:function(t,e){return t.actualHour<e?{isShow:!0,text:"欢唱时间不足".concat(e,"小时， 按").concat(e,"小时计费")}:{isShow:!1}},getWarning:function(t,e){var o=(t||{}).timeStamp,i=this.getTime(o-18e5);return"".concat(this.getDisplayDate(i,e)).concat(i.hour,":").concat(i.minute)},handleSelectPeriod:function(t){var e=this.data.modalData,o=t.currentTarget.dataset.index,i=this.data,a=i.ktvBookDates,n=i.activeDateIndex,r=this.getModalIntroduction(e.periodPoint[o],a[n],n),d=this.getModalSelectTips(e.periodPoint[o],e.singHour),s=this.getWarning(e.periodPoint[o],n);this.setData({activePeriodIndex:o,modalIntroductionConfig:r,modalSelectTipsConfig:d,"modalExtendInfo.warning":s})},handleNextStep:function(t){var e=this.data,o=e.activePeriodIndex,i=e.modalData.periodPoint[o]||{},a=i.timeStamp,r=i.actualHour,d=t.currentTarget.dataset.url;d&&(d+="&arrivetime=".concat(a,"&actualhour=").concat(r,"&product=mtwxapp"),n.navigateTo({url:"/index/pages/h5/h5".concat("?f_openId=1&f_token=1&weburl=",encodeURIComponent(d))}))},showMoreActivity:function(){this.setData({isShowMoreActivity:!0,activityAnimationType:"fadein"})},hideMoreActivity:function(){this.setData({activityAnimationType:"fadeout"})},handleActivityAnimationEnd:function(){"fadeout"===this.data.activityAnimationType&&this.setData({activityAnimationType:"",isShowMoreActivity:!1})},toggleViewMore:function(){this.handleViewMoreClick(this.data.showMore),this.setData({showMore:!this.data.showMore})},closeBookingDialog:function(){this.setData({bookAnimationType:"flyout",activePeriodIndex:"",modalSelectTipsConfig:{text:"请选择开唱时间",isShow:!0}})},handleAnimationend:function(){"flyout"===this.data.bookAnimationType&&this.setData({isShowBookingModal:!1,bookAnimationType:""})},handleDateView:function(t){var e=t.currentTarget.dataset.index;a.default.moduleView(d,{poi_id:this.properties.shopid,Booking_Date:this.data.ktvBookDates[e].date})},handleDateClick:function(t){var e=t.currentTarget.dataset.index;a.default.moduleClick(s,{poi_id:this.properties.shopid,Booking_select_Date:this.data.ktvBookDates[e].date})},handleBookTypeClick:function(t){var e=this.data,o=e.ktvBookDates[e.activeDateIndex].ktvRoomTypes[t];a.default.moduleClick(u,{poi_id:this.properties.shopid,select_name:o.displayName,select_choose_index:t+1})},handleViewMoreView:function(){a.default.moduleView(m,{poi_id:this.properties.shopid})},handleViewMoreClick:function(t){var e=t?"查看更多":"收起";a.default.moduleClick(f,{poi_id:this.properties.shopid,click_type:e})},handleBtnClick:function(t){var o=t.currentTarget.dataset,i=o.roomitem,n=o.index,r=this.data,d=r.ktvBookDates,s=r.activeDateIndex;a.default.moduleClick(p,e({Booking_select_Date:d[s].date},this.getBookingReportCommonParams(i,n))),this.showBookingModal(i)},handleBookingItemView:function(t){var e=t.currentTarget.dataset,o=e.roomitem,i=e.index;a.default.moduleView(l,this.getBookingReportCommonParams(o,i))},handleBookingTypeView:function(t){var e=t.currentTarget.dataset.index,o=this.data,i=o.ktvBookDates,n=o.activeDateIndex;a.default.moduleView(c,{poi_id:this.properties.shopid,choose_name:i[n].ktvRoomTypes[e].displayName})}}});
},{isPage:false,isComponent:true,currentFile:'mt/components/mt-ktv-booking-shelf/index.js'});require("mt/components/mt-ktv-booking-shelf/index.js");$gwx16_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_34 || [];
function gz$gwx16_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'poi_id\x3d'],[[7],[3,'shopid']],[3,'\x26version\x3d'],[1,1]])
Z([3,'b_gc_b7arlmmv_mv'])
Z([[2,'>'],[[6],[[7],[3,'ktvBookDates']],[3,'length']],[1,0]])
Z([a,[3,'mt-ktv-shelf '],[[2,'?:'],[[7],[3,'isMT']],[1,''],[1,'dp']]])
Z([3,'title'])
Z([3,'icon'])
Z([[6],[[7],[3,'mainTitle']],[3,'icon']])
Z([3,'tagIdx'])
Z([3,'tag'])
Z([[6],[[7],[3,'mainTitle']],[3,'tags']])
Z(z[7])
Z([3,'support-icon'])
Z([[6],[[7],[3,'tag']],[3,'icon']])
Z([[2,'&&'],[[7],[3,'promoItems']],[[2,'>'],[[6],[[7],[3,'promoItems']],[3,'length']],[1,0]]])
Z([[7],[3,'isShowMoreActivity']])
Z([3,'hideMoreActivity'])
Z([3,'booking-activity-container'])
Z([3,'handleActivityAnimationEnd'])
Z([a,[3,'booking-activity-detail '],[[7],[3,'activityAnimationType']]])
Z(z[15])
Z([3,'booking-activity-close-btn'])
Z([3,'https://p0.meituan.net/travelcube/a3950943bc217031ae23e8754747d6ce837.png'])
Z([3,'promoIdx'])
Z([3,'promoItem'])
Z([[7],[3,'promoItems']])
Z(z[22])
Z([3,'booking-activity-promoicon'])
Z([[6],[[7],[3,'promoItem']],[3,'promoIcon']])
Z([3,'date-select'])
Z([3,'true'])
Z(z[29])
Z([[7],[3,'scrollLeft']])
Z(z[29])
Z(z[29])
Z([3,'false'])
Z(z[34])
Z([[7],[3,'ktvBookDates']])
Z([3,'bookDateTimestamp'])
Z([3,'handleDateChange'])
Z([a,[3,'date-item '],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[[7],[3,'activeDateIndex']]],[1,'active-bar'],[1,'']]])
Z([[7],[3,'index']])
Z([a,[3,'width: '],[[7],[3,'timeItemWidth']],[3,'rpx; margin-left:'],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[1,0]],[1,12],[[7],[3,'timeItemDistance']]],[3,'rpx']])
Z([3,'b_SDZKD'])
Z([a,[3,'index\x3d'],[[7],[3,'typeIndex']],[3,'\x26title\x3d'],[[6],[[6],[[7],[3,'type']],[3,'title']],[3,'text']],z[0][3],z[0][4],[3,'\x26card_type\x3d4\x26member_profile\x3d4']])
Z([3,'b_gc_b_SDZKD_mv'])
Z([[6],[[7],[3,'item']],[3,'tag']])
Z([3,'discount icon'])
Z(z[45])
Z([[6],[[6],[[6],[[7],[3,'ktvBookDates']],[[7],[3,'activeDateIndex']]],[3,'children']],[3,'length']])
Z([3,'scrollMove'])
Z([3,'box'])
Z(z[29])
Z(z[29])
Z([[7],[3,'newKtvRoomView']])
Z([[7],[3,'bookingTypeScrollLeft']])
Z(z[29])
Z(z[29])
Z(z[34])
Z(z[34])
Z([3,'typeIndex'])
Z([3,'type'])
Z([[6],[[6],[[7],[3,'ktvBookDates']],[[7],[3,'activeDateIndex']]],[3,'children']])
Z([3,'roomName'])
Z([3,'handleBookTypeSelect'])
Z([a,[3,'box-item '],[[2,'?:'],[[2,'==='],[[7],[3,'activeTypeIndex']],[[7],[3,'typeIndex']]],[1,'active'],[1,'']]])
Z(z[43][2])
Z([[2,'+'],[1,'new-ktv-room-'],[[7],[3,'typeIndex']]])
Z([3,'b_8TNPa'])
Z([a,z[43][1],z[43][2],z[43][3],z[43][4],z[0][3],z[0][4],z[43][7]])
Z([3,'b_gc_b_8TNPa_mv'])
Z([3,'roomItemIdx'])
Z([3,'roomItem'])
Z([[7],[3,'productItems']])
Z([3,'defaultItemId'])
Z([[2,'||'],[[2,'!'],[[7],[3,'showMore']]],[[2,'<='],[[7],[3,'roomItemIdx']],[1,2]]])
Z([3,'handleBookItemClick'])
Z([a,[3,'booking-item '],[[2,'?:'],[[6],[[7],[3,'roomItem']],[3,'available']],[1,''],[1,'disabled']]])
Z([[7],[3,'roomItemIdx']])
Z([[7],[3,'roomItem']])
Z([3,'b_POs2W'])
Z([[12],[[6],[[7],[3,'utils']],[3,'stringify']],[[5],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'booking_time',[[6],[[7],[3,'roomItem']],[3,'title']]],[[8],'index',[1,0]]],[[8],'card_type',[1,4]]],[[8],'member_profile',[1,4]]],[[8],'promotion_array',[[6],[[7],[3,'roomItem']],[3,'priceBottomTags']]]],[[8],'promotion_title',[[6],[[7],[3,'roomItem']],[3,'priceBottomTags']]]],[[8],'sku_id',[[6],[[7],[3,'roomItem']],[3,'itemId']]]],[[8],'version',[1,1]]]]])
Z([3,'b_p1BVQ'])
Z([3,'flex-box'])
Z([[6],[[6],[[7],[3,'roomItem']],[3,'purchase']],[3,'text']])
Z([3,'handleBtnClick'])
Z([3,'booking-item-btn'])
Z(z[77])
Z(z[78])
Z([3,'b_gc_KTVBooking_choosegoosebtn_mc'])
Z([[12],[[6],[[7],[3,'utils']],[3,'stringify']],[[5],[[9],[[9],[[9],[[9],[[9],[[8],'poi_id',[[7],[3,'shopid']]],[[8],'index',[1,0]]],[[8],'Booking_select_Date',[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'ktvBookDates']],[[7],[3,'activeDateIndex']]],[[6],[[6],[[7],[3,'ktvBookDates']],[[7],[3,'activeDateIndex']]],[3,'subTitle']]],[[6],[[6],[[6],[[7],[3,'ktvBookDates']],[[7],[3,'activeDateIndex']]],[3,'subTitle']],[3,'text']]]]],[[8],'Booking_select_sku_number',[[2,'+'],[[7],[3,'roomItemIdx']],[1,1]]]],[[8],'product_id',[[6],[[7],[3,'roomItem']],[3,'itemId']]]],[[8],'version',[1,1]]]]])
Z([[2,'>'],[[6],[[7],[3,'productItems']],[3,'length']],[1,3]])
Z([3,'toggleViewMore'])
Z([3,'booking-view-more'])
Z([3,'b_gc_sc2qqqg0_mc'])
Z([a,z[0][1],z[0][2],[3,'\x26click_type\x3d'],[[2,'?:'],[[7],[3,'showMore']],[1,'1'],[1,'2']],[3,'\x26version\x3d1']])
Z([3,'b_gc_sc2qqqg0_mv'])
Z([[7],[3,'showMore']])
Z([[2,'!'],[[7],[3,'showMore']]])
Z([[7],[3,'isShowBookingModal']])
Z([3,'handleAnimationend'])
Z([a,[3,'booking-detail '],[[7],[3,'bookAnimationType']]])
Z([[2,'==='],[[7],[3,'modalState']],[1,'normal']])
Z([3,'closeBookingDialog'])
Z([3,'close-btn'])
Z(z[21])
Z([3,'booking-detail-product-info'])
Z([[6],[[7],[3,'defaultModalItem']],[3,'title']])
Z([[6],[[7],[3,'defaultModalItem']],[3,'salePrice']])
Z([[6],[[7],[3,'defaultModalItem']],[3,'salePriceDesc']])
Z([3,'descIdx'])
Z([3,'descItem'])
Z([[6],[[7],[3,'curModalItem']],[3,'itemDesc']])
Z([[7],[3,'descItem']])
Z([[6],[[7],[3,'curModalItem']],[3,'subtitle']])
Z(z[109])
Z(z[110])
Z(z[113])
Z(z[112])
Z([3,'periodIdx'])
Z([3,'periodItem'])
Z([[6],[[6],[[7],[3,'modalData']],[3,'filterComponent']],[3,'filterBtns']])
Z(z[118])
Z([3,'handleSelectPeriod'])
Z([3,'booking-detail-time-item'])
Z([[7],[3,'periodIdx']])
Z([[6],[[7],[3,'periodItem']],[3,'tag']])
Z(z[109])
Z(z[110])
Z([[6],[[7],[3,'curModalItem']],[3,'bottomTips']])
Z(z[112])
Z([[2,'==='],[[7],[3,'modalState']],[1,'loading']])
Z(z[102])
Z([3,'loading-close-btn'])
Z(z[21])
Z([[2,'==='],[[7],[3,'modalState']],[1,'error']])
Z(z[102])
Z([3,'error-close-btn'])
Z(z[21])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_34=true;
var x=['./mt/components/new-ktv-book/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_34_1()
var aDW=_mz(z,'lx-module',['lxExtend',0,'lxViewBid',1],[],e,s,gg)
var tEW=_v()
_(aDW,tEW)
if(_oz(z,2,e,s,gg)){tEW.wxVkey=1
var eFW=_n('view')
_rz(z,eFW,'class',3,e,s,gg)
var fKW=_n('view')
_rz(z,fKW,'class',4,e,s,gg)
var cLW=_mz(z,'image',['class',5,'src',1],[],e,s,gg)
_(fKW,cLW)
var hMW=_v()
_(fKW,hMW)
var oNW=function(oPW,cOW,lQW,gg){
var tSW=_mz(z,'image',['class',11,'src',1],[],oPW,cOW,gg)
_(lQW,tSW)
return lQW
}
hMW.wxXCkey=4
_2z(z,9,oNW,e,s,gg,hMW,'tag','tagIdx','tagIdx')
_(eFW,fKW)
var bGW=_v()
_(eFW,bGW)
if(_oz(z,13,e,s,gg)){bGW.wxVkey=1
}
var oHW=_v()
_(eFW,oHW)
if(_oz(z,14,e,s,gg)){oHW.wxVkey=1
var eTW=_mz(z,'view',['catchtap',15,'class',1],[],e,s,gg)
var bUW=_mz(z,'view',['bindanimationend',17,'class',1],[],e,s,gg)
var oVW=_mz(z,'image',['catchtap',19,'class',1,'src',2],[],e,s,gg)
_(bUW,oVW)
var xWW=_v()
_(bUW,xWW)
var oXW=function(cZW,fYW,h1W,gg){
var c3W=_mz(z,'image',['class',26,'src',1],[],cZW,fYW,gg)
_(h1W,c3W)
return h1W
}
xWW.wxXCkey=4
_2z(z,24,oXW,e,s,gg,xWW,'promoItem','promoIdx','promoIdx')
_(eTW,bUW)
_(oHW,eTW)
}
var o4W=_mz(z,'scroll-view',['class',28,'enableFlex',1,'enhanced',2,'scrollLeft',3,'scrollWithAnimation',4,'scrollX',5,'scrollY',6,'showScrollbar',7],[],e,s,gg)
var l5W=_v()
_(o4W,l5W)
var a6W=function(e8W,t7W,b9W,gg){
var xAX=_mz(z,'view',['bindtap',38,'class',1,'data-index',2,'style',3],[],e8W,t7W,gg)
var oBX=_mz(z,'lx-module',['lxClickBid',42,'lxExtend',1,'lxViewBid',2],[],e8W,t7W,gg)
var fCX=_v()
_(oBX,fCX)
if(_oz(z,45,e8W,t7W,gg)){fCX.wxVkey=1
var cDX=_mz(z,'image',['class',46,'src',1],[],e8W,t7W,gg)
_(fCX,cDX)
}
fCX.wxXCkey=1
fCX.wxXCkey=3
_(xAX,oBX)
_(b9W,xAX)
return b9W
}
l5W.wxXCkey=4
_2z(z,36,a6W,e,s,gg,l5W,'item','index','bookDateTimestamp')
_(eFW,o4W)
var xIW=_v()
_(eFW,xIW)
if(_oz(z,48,e,s,gg)){xIW.wxVkey=1
var oFX=_mz(z,'scroll-view',['bindscroll',49,'class',1,'enableFlex',2,'enhanced',3,'scrollIntoView',4,'scrollLeft',5,'scrollWithAnimation',6,'scrollX',7,'scrollY',8,'showScrollbar',9],[],e,s,gg)
var cGX=_v()
_(oFX,cGX)
var oHX=function(aJX,lIX,tKX,gg){
var bMX=_mz(z,'view',['bindtap',63,'class',1,'data-index',2,'id',3],[],aJX,lIX,gg)
var oNX=_mz(z,'lx-module',['lxClickBid',67,'lxExtend',1,'lxViewBid',2],[],aJX,lIX,gg)
_(bMX,oNX)
_(tKX,bMX)
return tKX
}
cGX.wxXCkey=4
_2z(z,61,oHX,e,s,gg,cGX,'type','typeIndex','roomName')
_(xIW,oFX)
var xOX=_v()
_(xIW,xOX)
var oPX=function(cRX,fQX,hSX,gg){
var cUX=_v()
_(hSX,cUX)
if(_oz(z,74,cRX,fQX,gg)){cUX.wxVkey=1
var oVX=_mz(z,'view',['bindtap',75,'class',1,'data-index',2,'data-roomitem',3],[],cRX,fQX,gg)
var lWX=_mz(z,'lx-module',['lxClickBid',79,'lxExtend',1,'lxViewBid',2],[],cRX,fQX,gg)
var aXX=_n('view')
_rz(z,aXX,'class',82,cRX,fQX,gg)
var tYX=_v()
_(aXX,tYX)
if(_oz(z,83,cRX,fQX,gg)){tYX.wxVkey=1
}
var eZX=_mz(z,'view',['catchtap',84,'class',1,'data-index',2,'data-roomitem',3],[],cRX,fQX,gg)
var b1X=_mz(z,'lx-module',['lxClickBid',88,'lxExtend',1],[],cRX,fQX,gg)
_(eZX,b1X)
_(aXX,eZX)
tYX.wxXCkey=1
_(lWX,aXX)
_(oVX,lWX)
_(cUX,oVX)
}
cUX.wxXCkey=1
cUX.wxXCkey=3
return hSX
}
xOX.wxXCkey=4
_2z(z,72,oPX,e,s,gg,xOX,'roomItem','roomItemIdx','defaultItemId')
var hEX=_v()
_(xIW,hEX)
if(_oz(z,90,e,s,gg)){hEX.wxVkey=1
var o2X=_mz(z,'view',['bindtap',91,'class',1],[],e,s,gg)
var x3X=_mz(z,'lx-module',['lxClickBid',93,'lxExtend',1,'lxViewBid',2],[],e,s,gg)
var o4X=_v()
_(x3X,o4X)
if(_oz(z,96,e,s,gg)){o4X.wxVkey=1
}
var f5X=_v()
_(x3X,f5X)
if(_oz(z,97,e,s,gg)){f5X.wxVkey=1
}
o4X.wxXCkey=1
f5X.wxXCkey=1
_(o2X,x3X)
_(hEX,o2X)
}
hEX.wxXCkey=1
hEX.wxXCkey=3
}
else{xIW.wxVkey=2
}
var oJW=_v()
_(eFW,oJW)
if(_oz(z,98,e,s,gg)){oJW.wxVkey=1
var c6X=_mz(z,'view',['bindanimationend',99,'class',1],[],e,s,gg)
var h7X=_v()
_(c6X,h7X)
if(_oz(z,101,e,s,gg)){h7X.wxVkey=1
var lAY=_mz(z,'image',['bindtap',102,'class',1,'src',2],[],e,s,gg)
_(h7X,lAY)
var aBY=_n('view')
_rz(z,aBY,'class',105,e,s,gg)
var tCY=_v()
_(aBY,tCY)
if(_oz(z,106,e,s,gg)){tCY.wxVkey=1
}
var eDY=_v()
_(aBY,eDY)
if(_oz(z,107,e,s,gg)){eDY.wxVkey=1
var bEY=_v()
_(eDY,bEY)
if(_oz(z,108,e,s,gg)){bEY.wxVkey=1
}
bEY.wxXCkey=1
}
tCY.wxXCkey=1
eDY.wxXCkey=1
_(h7X,aBY)
var oFY=_v()
_(h7X,oFY)
var xGY=function(fIY,oHY,cJY,gg){
var oLY=_n('ktv-rich-text')
_rz(z,oLY,'item',112,fIY,oHY,gg)
_(cJY,oLY)
return cJY
}
oFY.wxXCkey=4
_2z(z,111,xGY,e,s,gg,oFY,'descItem','descIdx','')
var o0X=_v()
_(h7X,o0X)
if(_oz(z,113,e,s,gg)){o0X.wxVkey=1
var cMY=_v()
_(o0X,cMY)
var oNY=function(aPY,lOY,tQY,gg){
var bSY=_n('ktv-rich-text')
_rz(z,bSY,'item',117,aPY,lOY,gg)
_(tQY,bSY)
return tQY
}
cMY.wxXCkey=4
_2z(z,116,oNY,e,s,gg,cMY,'descItem','descIdx','')
}
var oTY=_v()
_(h7X,oTY)
var xUY=function(fWY,oVY,cXY,gg){
var oZY=_mz(z,'view',['bindtap',122,'class',1,'data-index',2],[],fWY,oVY,gg)
var c1Y=_v()
_(oZY,c1Y)
if(_oz(z,125,fWY,oVY,gg)){c1Y.wxVkey=1
}
c1Y.wxXCkey=1
_(cXY,oZY)
return cXY
}
oTY.wxXCkey=2
_2z(z,120,xUY,e,s,gg,oTY,'periodItem','periodIdx','periodIdx')
var o2Y=_v()
_(h7X,o2Y)
var l3Y=function(t5Y,a4Y,e6Y,gg){
var o8Y=_n('ktv-rich-text')
_rz(z,o8Y,'item',129,t5Y,a4Y,gg)
_(e6Y,o8Y)
return e6Y
}
o2Y.wxXCkey=4
_2z(z,128,l3Y,e,s,gg,o2Y,'descItem','descIdx','')
o0X.wxXCkey=1
o0X.wxXCkey=3
}
var o8X=_v()
_(c6X,o8X)
if(_oz(z,130,e,s,gg)){o8X.wxVkey=1
var x9Y=_mz(z,'image',['bindtap',131,'class',1,'src',2],[],e,s,gg)
_(o8X,x9Y)
}
var c9X=_v()
_(c6X,c9X)
if(_oz(z,134,e,s,gg)){c9X.wxVkey=1
var o0Y=_mz(z,'image',['bindtap',135,'class',1,'src',2],[],e,s,gg)
_(c9X,o0Y)
}
h7X.wxXCkey=1
h7X.wxXCkey=3
o8X.wxXCkey=1
o8X.wxXCkey=3
c9X.wxXCkey=1
c9X.wxXCkey=3
_(oJW,c6X)
}
bGW.wxXCkey=1
oHW.wxXCkey=1
oHW.wxXCkey=3
xIW.wxXCkey=1
xIW.wxXCkey=3
oJW.wxXCkey=1
oJW.wxXCkey=3
_(tEW,eFW)
}
tEW.wxXCkey=1
tEW.wxXCkey=3
_(r,aDW)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/components/new-ktv-book/index.wxml'] = [$gwx16_XC_34, './mt/components/new-ktv-book/index.wxml'];else __wxAppCode__['mt/components/new-ktv-book/index.wxml'] = $gwx16_XC_34( './mt/components/new-ktv-book/index.wxml' );
	;__wxRoute = "mt/components/new-ktv-book/index";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/new-ktv-book/index.js";define("mt/components/new-ktv-book/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/objectSpread2"),e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("./config.js"),o=require("./http.js"),i=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),r=getApp();Component({properties:{shopid:{type:null,observer:"init"},cityid:{type:null,value:""},isMT:{type:Boolean,default:!1}},data:{dpShopid:"",saleCountInfo:"",refundTip:"",showKtvShelf:!1,scrollLeft:0,bookingTypeScrollLeft:0,timeItemWidth:80,timeItemDistance:60,isShowMoreActivity:!1,CAN_NOT_BOOK_STATUS:0,activityAnimationType:"",promoItems:[],activeDateIndex:0,activeTypeIndex:0,activePeriodIndex:"",isShowBookingModal:!1,bookAnimationType:"",showMore:!0,modalIntroductionConfig:{date:"",time:"",hour:""},modalSelectTipsConfig:{text:"请选择开唱时间",isShow:!0},modalState:"",modalExtendInfo:{reductions:[],warning:"",discount:"",price:"",selectedDate:"",originalPrice:""},clientType:"",platform:"",mainTitle:null,ktvBookDates:[],productItems:null,filterIdAndProductAreas:[],modalData:{},curModalItem:{},defaultModalItem:{},newKtvRoomView:"",moveParams:{scrollLeft:0,screenHalfWidth:i.getSystemInfoSync().screenWidth/2}},lifetimes:{attached:function(){}},methods:{resetData:function(){return{activeTypeIndex:0,activePeriodIndex:"",isShowBookingModal:!1,bookAnimationType:"",showMore:!0,bookingTypeScrollLeft:0,modalIntroductionConfig:{date:"",time:"",hour:""},modalSelectTipsConfig:{text:"请选择开唱时间",isShow:!0},modalState:"",modalExtendInfo:{reductions:[],warning:"",discount:"",price:"",selectedDate:"",originalPrice:""}}},getScrollLeft:function(t){return 140*t-345},stopScrolling:function(){return!1},init:function(t){var o=this;return a(e().mark((function a(){var i,r,s,d;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!t){e.next=11;break}return o.setData(o.data.isMT?n.MTCof:n.DPCof),e.next=4,o.fetchKtvList(t);case 4:if((i=e.sent)&&i.shelfComponent&&i.shelfComponent.filter){e.next=7;break}return e.abrupt("return");case 7:r=i.shelfComponent.filter.filterBtns||[],s=i.shelfComponent.mainTitle,d=i.shelfComponent.filterIdAndProductAreas||[],o.setData({ktvBookDates:r,mainTitle:s,filterIdAndProductAreas:d},(function(){o.setData({productItems:o.getItemByFilterBtnId()})}));case 11:case"end":return e.stop()}}),a)})))()},handleDateChange:function(e){var a=this,n=e.currentTarget.dataset.index||0;this.data.activeDateIndex!==n&&this.setData(t({scrollLeft:this.getScrollLeft(n),activeDateIndex:n},this.resetData()),(function(){a.setData({productItems:a.getItemByFilterBtnId()})}))},handleBookTypeSelect:function(t){var e=this,a=t.currentTarget.dataset.index||0;this.getRect("#new-ktv-room-"+a),this.setData({activeTypeIndex:a,showMore:!0},(function(){e.setData({productItems:e.getItemByFilterBtnId()})}))},showBookingModal:function(t){var n=this;return a(e().mark((function a(){var o,i,r,s,d;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t.available){e.next=2;break}return e.abrupt("return");case 2:return n.setData({isShowBookingModal:!0,modalState:"loading"}),o=n.data,i=o.ktvBookDates,r=o.activeDateIndex,i[r],s=JSON.parse(t.jumpUrl||""),e.next=8,n.getModalData(s).catch((function(t){n.setData({modalState:"error"}),console.error("获取ktv弹窗信息失败：",t)}));case 8:(d=(d=e.sent).dzPopupComponent)&&n.setData({modalState:"normal",bookAnimationType:"flyin",modalData:d,curModalItem:d.defaultItem,defaultModalItem:d.defaultItem});case 11:case"end":return e.stop()}}),a)})))()},handleSelectPeriod:function(t){var e=t.currentTarget.dataset.index,a=this.data.modalData.filterComponent.filterBtns[e].filterBtnId,n=this.findItemByKey(this.data.modalData.filterIdAndItemAreas,"filterBtnId",a);this.setData({activePeriodIndex:e,curModalItem:n.itemArea.itemList[0]})},handleNextStep:function(t){var e=t.currentTarget.dataset.url;i.navigateTo({url:e})},fetchKtvList:function(t){var i=this;return a(e().mark((function a(){var s,d,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return s="".concat(n.HOST).concat(n.PATH.DATE_FILTER),d={shopid:t,token:r.globalData.token||"",sceneCode:"joy_poi_ktv_book_shelf",clientType:i.data.clientType,platform:i.data.platform},e.prev=2,e.next=5,(0,o.getFetch)(s,d);case 5:if(200===(c=e.sent).code){e.next=8;break}return e.abrupt("return");case 8:return e.abrupt("return",c.msg);case 11:e.prev=11,e.t0=e.catch(2),console.log("获取新 KTV 货架失败");case 14:case"end":return e.stop()}}),a,null,[[2,11]])})))()},getModalData:function(t){var i=this;return a(e().mark((function a(){var r,s,d;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=Object.assign({platform:i.data.platform,clientType:i.data.clientType},t),s="".concat(n.HOST).concat(n.PATH.TIME_FILTER),e.prev=2,e.next=5,(0,o.getFetch)(s,r);case 5:if(200===(d=e.sent).code){e.next=8;break}return e.abrupt("return");case 8:return e.abrupt("return",d.msg);case 11:e.prev=11,e.t0=e.catch(2),console.log("获取新 KTV 货架失败");case 14:case"end":return e.stop()}}),a,null,[[2,11]])})))()},getBookingReportCommonParams:function(t,e){return{poi_id:this.properties.shopid,product_id:t.defaultItemId,index:e+1}},handleBookItemClick:function(t){var e=t.currentTarget.dataset,a=e.roomitem,n=void 0===a?{}:a;e.index;this.showBookingModal(n)},findItemByKey:function(t,e,a){var n=t.filter((function(t){return t[e]===a})),o=null;return n.length&&(o=n[0]),o},showMoreActivity:function(){this.setData({isShowMoreActivity:!0,activityAnimationType:"fadein"})},hideMoreActivity:function(){this.setData({activityAnimationType:"fadeout"})},handleActivityAnimationEnd:function(){"fadeout"===this.data.activityAnimationType&&this.setData({activityAnimationType:"",isShowMoreActivity:!1})},toggleViewMore:function(){this.handleViewMoreClick(this.data.showMore),this.setData({showMore:!this.data.showMore})},closeBookingDialog:function(){this.setData({bookAnimationType:"flyout",activePeriodIndex:"",modalSelectTipsConfig:{text:"请选择开唱时间",isShow:!0}})},handleAnimationend:function(){"flyout"===this.data.bookAnimationType&&this.setData({isShowBookingModal:!1,bookAnimationType:""})},handleViewMoreClick:function(t){},handleBtnClick:function(t){var e=t.currentTarget.dataset,a=e.roomitem,n=(e.index,this.data);n.ktvBookDates,n.activeDateIndex;this.showBookingModal(a)},handleBookingItemView:function(t){var e=t.currentTarget.dataset;e.roomitem,e.index},handleBookingTypeView:function(t){t.currentTarget.dataset.index;var e=this.data;e.ktvBookDates,e.activeDateIndex},getItemByFilterBtnId:function(){var t=this.data.ktvBookDates&&this.data.ktvBookDates[this.data.activeDateIndex]&&this.data.ktvBookDates[this.data.activeDateIndex].children&&this.data.ktvBookDates[this.data.activeDateIndex].children[this.data.activeTypeIndex]&&this.data.ktvBookDates[this.data.activeDateIndex].children[this.data.activeTypeIndex].filterBtnId,e=(this.data.filterIdAndProductAreas||[]).filter((function(e){return e.filterBtnId===t})),a={};return e.length&&(a=e[0].productAreas&&e[0].productAreas[0]&&e[0].productAreas[0].itemArea&&e[0].productAreas[0].itemArea.productItems),a},getRect:function(t){var e=this;this.createSelectorQuery().select(t).boundingClientRect((function(t){var a=e.data.moveParams;a.subLeft=t.left,a.subHalfWidth=t.width/2,e.moveTo()})).exec()},moveTo:function(){var t=this.data.moveParams.subLeft,e=this.data.moveParams.screenHalfWidth,a=this.data.moveParams.subHalfWidth,n=this.data.moveParams.scrollLeft;n+=t-e+a,this.setData({bookingTypeScrollLeft:n})},scrollMove:function(t){var e=this.data.moveParams;e.scrollLeft=t.detail.scrollLeft,this.setData({moveParams:e})}}});
},{isPage:false,isComponent:true,currentFile:'mt/components/new-ktv-book/index.js'});require("mt/components/new-ktv-book/index.js");$gwx16_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_35 || [];
function gz$gwx16_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'moduleClick'])
Z([3,'lx-class'])
Z([a,[3,'lx-'],[[2,'||'],[[7],[3,'lxClickBid']],[[7],[3,'lxViewBid']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_35=true;
var x=['./mt/components/new-ktv-book/lx-module/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_35_1()
var cBZ=_mz(z,'view',['bindtap',0,'class',1,'id',1],[],e,s,gg)
var hCZ=_n('slot')
_(cBZ,hCZ)
_(r,cBZ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/components/new-ktv-book/lx-module/index.wxml'] = [$gwx16_XC_35, './mt/components/new-ktv-book/lx-module/index.wxml'];else __wxAppCode__['mt/components/new-ktv-book/lx-module/index.wxml'] = $gwx16_XC_35( './mt/components/new-ktv-book/lx-module/index.wxml' );
	;__wxRoute = "mt/components/new-ktv-book/lx-module/index";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/new-ktv-book/lx-module/index.js";define("mt/components/new-ktv-book/lx-module/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../../npm/@analytics/wechat-sdk/lib/index.js"));Component({externalClasses:["lx-class"],properties:{lxViewBid:{type:String,value:""},lxClickBid:{type:String,value:""},lxExtend:{type:String,value:"{}"},isObserver:{type:Boolean,value:!0},options:{type:Object,value:{}}},lifetimes:{ready:function(){this.data.lxViewBid&&this.moduleView()}},methods:{moduleView:function(){var t=this,i=this.data,l=i.lxClickBid,s=i.lxViewBid,n=i.options;if(1!==this.viewCount&&s)if(this.setLxModule(),this.data.isObserver){var o=this.createIntersectionObserver(this);o.relativeToViewport().observe("#lx-".concat(l||s),(function(i){i.intersectionRatio>0?(t.viewCount=1,e.default.moduleView(s,t._lxExtend,n),o.disconnect()):console.log("组件")}))}else e.default.moduleView(s,this._lxExtend,n)},setLxModule:function(){if(!this._lxExtend)try{var e=this.data.lxExtend;if(-1===e.indexOf("{")){var t=e.split("&"),i={};t&&t.length&&t.forEach((function(e){var t=e.split("=");i[t[0]]=t[1]})),this._lxExtend=i}else e=e.replace(/'/g,'"'),e=JSON.parse(e),this._lxExtend=e}catch(e){console.log("lx-module:",e)}},moduleClick:function(){var t=this.data,i=t.lxClickBid,l=t.options;i&&(this.setLxModule(),e.default.moduleClick(i,this._lxExtend,l),this.triggerEvent("click"))}}});
},{isPage:false,isComponent:true,currentFile:'mt/components/new-ktv-book/lx-module/index.js'});require("mt/components/new-ktv-book/lx-module/index.js");$gwx16_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_36 || [];
function gz$gwx16_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_36=true;
var x=['./mt/components/new-ktv-book/rich-text/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_36_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/components/new-ktv-book/rich-text/index.wxml'] = [$gwx16_XC_36, './mt/components/new-ktv-book/rich-text/index.wxml'];else __wxAppCode__['mt/components/new-ktv-book/rich-text/index.wxml'] = $gwx16_XC_36( './mt/components/new-ktv-book/rich-text/index.wxml' );
	;__wxRoute = "mt/components/new-ktv-book/rich-text/index";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/new-ktv-book/rich-text/index.js";define("mt/components/new-ktv-book/rich-text/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{item:{type:null}},attached:function(){console.log("pnload",this.data.item)}});
},{isPage:false,isComponent:true,currentFile:'mt/components/new-ktv-book/rich-text/index.js'});require("mt/components/new-ktv-book/rich-text/index.js");$gwx16_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_37 || [];
function gz$gwx16_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'feed-container'])
Z([3,'module-title flex-r-c-c'])
Z([3,'img'])
Z([3,'https://p0.meituan.net/ingee/8f6ae90a5a24d1a08ee19973acf80d7f4410.png'])
Z(z[2])
Z([3,'https://p0.meituan.net/ingee/e7ad5688852cdf5e873c346f9c0c653b4360.png'])
Z([[7],[3,'showNoDataPage']])
Z([3,'widthFix'])
Z([3,'https://p0.meituan.net/ingee/1007fd30e02fa863f940b458592be43156581.png'])
Z([[6],[[7],[3,'noDataMap']],[[7],[3,'activeTabId']]])
Z(z[7])
Z(z[8])
Z([3,'feed-section flex-r-c-fs'])
Z([3,'pageIndex'])
Z([3,'pageDataList'])
Z([[6],[[7],[3,'allTabDataMap']],[[7],[3,'activeTabId']]])
Z(z[13])
Z([a,[3,'card-page page-height-'],[[7],[3,'pageIndex']],[3,' flex-c-fs-c']])
Z(z[17][2])
Z([[7],[3,'activeTabId']])
Z([[2,'&&'],[[7],[3,'pageDataList']],[[2,'>'],[[6],[[7],[3,'pageDataList']],[3,'length']],[1,0]]])
Z([3,'cardIndex'])
Z([3,'card'])
Z([[7],[3,'pageDataList']])
Z(z[21])
Z([[6],[[7],[3,'card']],[3,'isLeft']])
Z([[9],[[10],[[7],[3,'card']]],[[8],'activeTabId',[[7],[3,'activeTabId']]]])
Z(z[22])
Z(z[13])
Z(z[14])
Z(z[15])
Z(z[13])
Z([a,[3,'page-height-'],z[17][2],z[17][3]])
Z(z[17][2])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[21])
Z([[2,'!'],[[6],[[7],[3,'card']],[3,'isLeft']]])
Z(z[26])
Z(z[22])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'noDataMap']],[[7],[3,'activeTabId']]]],[[6],[[7],[3,'noMoreDataMap']],[[7],[3,'activeTabId']]]])
Z(z[22])
Z([3,'onClickCard'])
Z([3,'card-box flex-c-fs-c'])
Z([[7],[3,'cardIndex']])
Z(z[19])
Z([3,'card-img-box'])
Z([3,'card-img'])
Z([[7],[3,'itemImg']])
Z([[7],[3,'itemTag']])
Z([[2,'>'],[[7],[3,'itemOriginalPrice']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_37=true;
var x=['./mt/components/new-user-feed/index.wxml'];d_[x[0]]={}
d_[x[0]]["card"]=function(e,s,r,gg){
var z=gz$gwx16_XC_37_1()
var b=x[0]+':card'
r.wxVkey=b
gg.f=$gdc(f_["./mt/components/new-user-feed/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',45,'class',1,'data-card-index',2,'data-tab-id',3],[],e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',49,e,s,gg)
var cF=_mz(z,'image',['class',50,'src',1],[],e,s,gg)
_(oD,cF)
var fE=_v()
_(oD,fE)
if(_oz(z,52,e,s,gg)){fE.wxVkey=1
}
fE.wxXCkey=1
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,53,e,s,gg)){xC.wxVkey=1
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
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_37_1()
var oFZ=_n('view')
_rz(z,oFZ,'class',0,e,s,gg)
var aHZ=_n('view')
_rz(z,aHZ,'class',1,e,s,gg)
var tIZ=_mz(z,'image',['class',2,'src',1],[],e,s,gg)
_(aHZ,tIZ)
var eJZ=_mz(z,'image',['class',4,'src',1],[],e,s,gg)
_(aHZ,eJZ)
_(oFZ,aHZ)
var lGZ=_v()
_(oFZ,lGZ)
if(_oz(z,6,e,s,gg)){lGZ.wxVkey=1
var bKZ=_mz(z,'image',['mode',7,'src',1],[],e,s,gg)
_(lGZ,bKZ)
}
else{lGZ.wxVkey=2
var oLZ=_v()
_(lGZ,oLZ)
if(_oz(z,9,e,s,gg)){oLZ.wxVkey=1
var oNZ=_mz(z,'image',['mode',10,'src',1],[],e,s,gg)
_(oLZ,oNZ)
}
else{oLZ.wxVkey=2
var fOZ=_n('view')
_rz(z,fOZ,'class',12,e,s,gg)
var cPZ=_v()
_(fOZ,cPZ)
var hQZ=function(cSZ,oRZ,oTZ,gg){
var aVZ=_mz(z,'view',['class',17,'data-offset',1,'data-tab-id',2],[],cSZ,oRZ,gg)
var tWZ=_v()
_(aVZ,tWZ)
if(_oz(z,20,cSZ,oRZ,gg)){tWZ.wxVkey=1
var eXZ=_v()
_(tWZ,eXZ)
var bYZ=function(x1Z,oZZ,o2Z,gg){
var c4Z=_v()
_(o2Z,c4Z)
if(_oz(z,25,x1Z,oZZ,gg)){c4Z.wxVkey=1
var h5Z=_v()
_(c4Z,h5Z)
var o6Z=_oz(z,27,x1Z,oZZ,gg)
var c7Z=_gd(x[0],o6Z,e_,d_)
if(c7Z){
var o8Z=_1z(z,26,x1Z,oZZ,gg) || {}
var cur_globalf=gg.f
h5Z.wxXCkey=3
c7Z(o8Z,o8Z,h5Z,gg)
gg.f=cur_globalf
}
else _w(o6Z,x[0],1,1625)
}
c4Z.wxXCkey=1
return o2Z
}
eXZ.wxXCkey=2
_2z(z,23,bYZ,cSZ,oRZ,gg,eXZ,'card','cardIndex','cardIndex')
}
else{tWZ.wxVkey=2
}
tWZ.wxXCkey=1
_(oTZ,aVZ)
return oTZ
}
cPZ.wxXCkey=2
_2z(z,15,hQZ,e,s,gg,cPZ,'pageDataList','pageIndex','pageIndex')
var l9Z=_v()
_(fOZ,l9Z)
var a0Z=function(eB1,tA1,bC1,gg){
var xE1=_mz(z,'view',['class',32,'data-offset',1,'data-tab-id',2],[],eB1,tA1,gg)
var oF1=_v()
_(xE1,oF1)
if(_oz(z,35,eB1,tA1,gg)){oF1.wxVkey=1
var fG1=_v()
_(oF1,fG1)
var cH1=function(oJ1,hI1,cK1,gg){
var lM1=_v()
_(cK1,lM1)
if(_oz(z,40,oJ1,hI1,gg)){lM1.wxVkey=1
var aN1=_v()
_(lM1,aN1)
var tO1=_oz(z,42,oJ1,hI1,gg)
var eP1=_gd(x[0],tO1,e_,d_)
if(eP1){
var bQ1=_1z(z,41,oJ1,hI1,gg) || {}
var cur_globalf=gg.f
aN1.wxXCkey=3
eP1(bQ1,bQ1,aN1,gg)
gg.f=cur_globalf
}
else _w(tO1,x[0],1,2302)
}
lM1.wxXCkey=1
return cK1
}
fG1.wxXCkey=2
_2z(z,38,cH1,eB1,tA1,gg,fG1,'card','cardIndex','cardIndex')
}
else{oF1.wxVkey=2
}
oF1.wxXCkey=1
_(bC1,xE1)
return bC1
}
l9Z.wxXCkey=2
_2z(z,30,a0Z,e,s,gg,l9Z,'pageDataList','pageIndex','pageIndex')
_(oLZ,fOZ)
}
var xMZ=_v()
_(lGZ,xMZ)
if(_oz(z,43,e,s,gg)){xMZ.wxVkey=1
}
oLZ.wxXCkey=1
oLZ.wxXCkey=3
xMZ.wxXCkey=1
}
lGZ.wxXCkey=1
lGZ.wxXCkey=3
lGZ.wxXCkey=3
_(r,oFZ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/components/new-user-feed/index.wxml'] = [$gwx16_XC_37, './mt/components/new-user-feed/index.wxml'];else __wxAppCode__['mt/components/new-user-feed/index.wxml'] = $gwx16_XC_37( './mt/components/new-user-feed/index.wxml' );
	;__wxRoute = "mt/components/new-user-feed/index";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/new-user-feed/index.js";define("mt/components/new-user-feed/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireWildcard").default,a=require("../../../@babel/runtime/helpers/defineProperty"),e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../@babel/runtime/helpers/objectSpread2"),n=require("../../../@babel/runtime/helpers/slicedToArray"),o=require("../../../npm/@mtfe/mt-weapp-sdks/index.js"),s=t(require("../../../utils/pt-report.js")),c=require("../../../utils/find-page.js"),l=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),p={cid:"c_group_ac9y1m1z",category:"group"},u="b_group_619ao9et_mc",d="b_group_619ao9et_mv",b="b_group_v3qo335f_mc",g="b_group_v3qo335f_mv";function h(t,a){var e=null;return function(){if(!e){e=setTimeout((function(){clearTimeout(e),e=null}),a);var i=this,r=arguments;t.apply(i,r)}}}function f(t){var a=t&&t.indexOf("?")||-1;if(-1===a)return{};for(var e={},i=t.slice(a+1).split("&"),r=0;r<i.length;r++){var o=i[r]&&i[r].split("=")||[null,null],s=n(o,2),c=s[0],l=s[1];c&&(e[c]=decodeURIComponent(l))}return e}var v=!0;Component({options:{virtualHost:!0},properties:{totalHeight:{type:Number,value:64},reachBottomTag:{type:Number,value:0,observer:function(){this.loadMore()}},loginState:{type:Boolean,value:!0,observer:function(){v||this.init()}}},data:{tabList:[],noDataMap:{},activeTabId:"",noMoreDataMap:{},allTabDataMap:{},allTabHeightMap:{},showNoDataPage:!1},attached:function(){},detached:function(){var t=this;["pageObserver","cardObserver"].map((function(a){return t.disconnectObserver(a)}))},ready:function(){this.init()},methods:{init:function(){v=!1,this.lxTabMap={},this.allTabDataMap={},this.allLxTabDataMap={},this.tabSticky=!1,this.totalNum=0,this.getTabList()},fetchData:function(t){return new Promise((function(a){var e=getApp().globalData,i=e.userId,n=e.token;o.apiSDK.request({url:"https://web.meituan.com/api/newUserZone/getNewUserSupply",data:r({userId:i},t),header:{token:n||""},method:"POST",success:function(t){a(t)},fail:function(){a(null)}})}))},getTabList:function(){var t=this;return i(e().mark((function a(){var i,r,n,o,c,l,p,u,d,b;return e().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return i=getApp(),r=i.globalData||{},n=r.token,o=r.uuid,c=r.openId,a.next=4,t.getCityId();case 4:return l=a.sent,p=l.ci,a.next=8,t.getLatAndLng();case 8:u=a.sent,d=u.lat,b=u.lng,t.fetchData({lat:d,lng:b,uuid:o,limit:60,clientType:"xiaochengxu",clientVersion:"11.0.201",token:n||"",openId:c||"",cityId:p,globalId:"",commonTabId:""}).then((function(a){var e=a&&a.data||{},i=e.code,r=e.data;if(0===i&&r){s.reduceAction("new_user_feed_request",{type:"render",val:1});var n=r.globalId,o=r.supplyChooseId,c=r.supplyActivityId,l=r.tabList,p=r.newUserSupplyList,u=[],d="",b={},g={};(l||[]).map((function(a,e){var i=a||{},r=i.title,s=i.commonTabId;u.push(a),t.lxTabMap[s]={reqParams:{commonTabId:s,globalId:0===e?n:""},lxParams:{tab_index:e,tab_title:r},cardLxParams:{global_id:0===e?n:"",tab_index:e,tab_title:r,supply_choose_id:o,supply_activity_id:c},offset:0,totalNum:0,hasReport:!1},t.allTabDataMap[s]=[],t.allLxTabDataMap[s]=[],b[s]=!1,g[s]=!1,0===e&&(d=s)})),t.setData({tabList:u,noDataMap:b,activeTabId:d,noMoreDataMap:g,showNoDataPage:0===u.length},(function(){if(s.reduceAction("new_user_feed_render",{type:"render",val:1}),u&&u.length>0){var a=t.formatTabData(d,p),e=a.pageList,i=a.pageHeight;t.setTabData(d,0,e,i)}}))}else t.setData({showNoDataPage:!0})}));case 12:case"end":return a.stop()}}),a)})))()},getTabDataList:function(t,a){var n=this;return i(e().mark((function i(){var o,s,c,l,p,u,d,b,g,h,f,v,m,T;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!n.loading){e.next=2;break}return e.abrupt("return");case 2:if(n.loading=!0,!n.allTabDataMap[t][a]){e.next=8;break}o=n.allTabDataMap[t][a].pageList,n.setTabData(t,a,o),e.next=23;break;case 8:return s=getApp(),c=s.globalData||{},l=c.token,p=c.uuid,u=c.openId,e.next=12,n.getCityId();case 12:return d=e.sent,b=d.ci,e.next=16,n.getLatAndLng();case 16:g=e.sent,h=g.lat,f=g.lng,v=n.lxTabMap[t],m=v.reqParams,T=r({lat:h,lng:f,uuid:p,limit:60,clientType:"xiaochengxu",clientVersion:"11.0.201",token:l||"",openId:u||"",cityId:b},m),n.fetchData(T).then((function(e){var i=e&&e.data||{},r=i.code,o=i.data;if(0===r&&o){var s=o.globalId,c=o.newUserSupplyList;v.reqParams.globalId=s,v.cardLxParams.global_id=s;var l=n.formatTabData(t,c).pageList;n.setTabData(t,a,l)}else{var p=n.formatTabData(t,[]).pageList;n.setTabData(t,a,p)}}));case 23:case"end":return e.stop()}}),i)})))()},formatTabData:function(t,a){var e=this,i=this.lxTabMap[t]||{},n=i.totalNum,o=i.cardLxParams,s=n||0,c=[],l=this.allLxTabDataMap[t];return(a||[]).map((function(t){var a=t.buCode,n=t.itemId,p=t.itemImg,u=t.itemTag,d=t.itemType,b=t.supplyMge,g=t.itemTitle,h=t.itemPrice,f=t.pageLink,v=t.itemOriginalPrice,m={itemImg:e.formatCardImgUrl(p,353,264),itemTag:u,cardIndex:s,itemTitle:g,itemPrice:h,itemOriginalPrice:v>h?v:0};m.isLeft=s%2==0,c.push(m);var T=r({bu:a,bu_code:a,item_id:n,item_index:s,item_type:d,supply_mge:b,trace:-999,view_type:s<6?0:1},o);l.push({lxParams:T,pageLink:e.formatCardUrl(d,f),hasReport:!1}),s++,i.totalNum++})),{pageList:c}},setTabData:function(t,e,i){var r=this;this.setData(a(a(a({},"allTabDataMap.".concat(t,"[").concat(e,"]"),i),"noMoreDataMap.".concat(t),e>0&&(!i||0===i.length)),"noDataMap.".concat(t),0===e&&(!i||0===i.length)),(function(){r.totalNum+=i&&i.length||0,r.loading=!1,r.updatePageHeight(t,e,i)}))},updatePageHeight:function(t,a,e){var i=this;this.createSelectorQuery().selectAll(".feed-container >>> .page-height-".concat(a)).boundingClientRect((function(r){var n=r[0]&&r[0].height||0,o=r[1]&&r[1].height||0,s=i.lxTabMap[t],c=i.allTabDataMap[t];s.offset=a,c[a]={pageList:e,pageHeight:{left:n,right:o}},i.initPageObserver(),i.initCardObserver()})).exec()},formatCardImgUrl:function(){for(var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,e=arguments.length>2&&void 0!==arguments[2]?arguments[2]:0,i=[".png",".jpg",".jpeg",".gif"],r=0;r<i.length;r++){var n=i[r];if(t.indexOf(n)>-1){t=t.split(n)[0]+n;break}}if(-1!==t.indexOf(".bmp")&&(t="".concat(t,"@format=jpeg")),a&&e){var o=/w.h/g;o.test(t)&&(t=t.replace(o,"".concat(a,".").concat(e))),t.indexOf(".gif")>-1&&t.replace("p0.meituan.net","p0.meituan.net/".concat(a,".").concat(e)),-1===t.indexOf("@")&&(t="".concat(t,"@".concat(a,"w_").concat(e,"h_80q_1e_1c")))}return t},formatCardUrl:function(t,a){var e="",i=f(a);switch(t){case"DAOCAN_DEAL":var r=i.did;e="/food/pages/mt/deal/deal?dealId=".concat(r);break;case"SPU_SHANGOU":var n=i.path;e=n;break;case"SPU_WAIMAI":var o=i.path,s=i.poi_id,c=i.spu_id;e=o||"/waimai/pages/restaurant/restaurant?poi_id=".concat(s,"&spu_id=").concat(c);break;case"SKU_YOUXUAN":e=a;break;case"SKU_MALL":var l=i.targetPath;e=l;break;case"SKU_LINGSHOU":var p=i.targetPath,u=void 0===p?"":p,d=i.poiId,b=i.poiList,g=i.sku_id,h=i.recommendSkuIds,v=i.skuIds,m=f(u),T=m.protocol,x=void 0===T?"":T,D=f(x),M=D.poiId,y=D.sku_id;e="/maicai/pages/skuDetail/index?originalPoiId=".concat(d||M||b,"&skuId=").concat(y||h||v||g);break;case"HOTEL_POI":var I=i.id;e="/hotel/pages/poi/poi?poiId=".concat(I)}return e||a},onClickTab:h((function(t){var e=this,i=((t&&t.currentTarget).dataset||{}).tabId,r=this.data,o=r.activeTabId,s=r.noDataMap;if(i!==o){if(this.tabSticky){var c=this.createSelectorQuery();c.select(".tab-feed-sticky-line").boundingClientRect(),c.selectViewport().scrollOffset(),c.exec((function(t){var a=n(t,2),i=a[0],r=a[1],o=e.data.totalHeight,s=i||{},c=s.top,p=void 0===c?0:c,u=s.height,d=void 0===u?4:u,b=r&&r.scrollTop||0;l.pageScrollTo({scrollTop:b+p-o+d,duration:30})}))}var p=(this.lxTabMap[i]||{}).lxParams;this.lxReport("MC",u,p),this.totalNum=0,this.setData(a(a(a({activeTabId:i},"allTabDataMap.".concat(i),[]),"allLxTabDataMap.".concat(i),[]),"noMoreDataMap.".concat(i),!1),(function(){s&&s[i]||e.getTabDataList(i,0)}))}}),500),onClickCard:h((function(t){var a=this,e=(t&&t.currentTarget||{}).dataset||{},i=e.cardIndex,r=e.tabId,n=(this.allLxTabDataMap[r]||[])[i]||{},o=n.lxParams,s=n.pageLink;this.lxReport("MC",b,o,!0),this.pageJump(s,(function(){a.msgReport({content:JSON.stringify({card:n}),sec_category:"新客专区供给跳转失败"})}))}),500),loadMore:h((function(){var t=this.data,a=t.activeTabId,e=t.noDataMap,i=t.noMoreDataMap,r=t.showNoDataPage,n=(this.lxTabMap&&this.lxTabMap[a]||{}).offset;r||e[a]||i[a]||this.getTabDataList(a,n+1)}),300),getWindowHeight:function(){var t=getApp();return t.globalData.sysInfo&&t.globalData.sysInfo.windowHeight||l.getSystemInfoSync().windowHeight},initTabStickyObserver:function(){var t=this,a=this.getWindowHeight();this.tabStickyObserver=this.createIntersectionObserver().relativeToViewport({top:1e9,bottom:this.data.totalHeight+5-a}),this.tabStickyObserver.observe(".tab-feed-sticky-line",(function(a){a.intersectionRatio>0?t.tabSticky=!0:t.tabSticky=!1}))},initTabObserver:function(){var t=this;this.disconnectObserver("tabObserver"),this.tabObserver=this.createIntersectionObserver({observeAll:!0}).relativeToViewport({right:-10}),this.tabObserver.observe(".tab-box",(function(a){if(a&&a.intersectionRatio>0){var e=(a.dataset||{}).tabId,i=t.lxTabMap&&t.lxTabMap[e],r=i||{},n=r.lxParams,o=r.hasReport;void 0===o||o||(t.lxReport("MV",d,n),i.hasReport=!0),(Object.keys(t.lxTabMap)||[]).every((function(a){return t.lxTabMap&&t.lxTabMap[a]&&t.lxTabMap[a].hasReport}))&&t.disconnectObserver("tabObserver")}}))},initPageObserver:function(){var t=this;this.disconnectObserver("pageObserver");var e=this.getWindowHeight();this.pageObserver=this.createIntersectionObserver({observeAll:!0}).relativeToViewport({top:3*e,bottom:3*e}),this.pageObserver.observe(".card-page",(function(e){var i=e&&e.dataset||{},r=i.offset,n=i.tabId,o=t.allTabDataMap&&t.allTabDataMap[n],s=o&&o[r]||{},c=s.pageList,l=s.pageHeight,p=t.data,u=p.activeTabId,d=p.allTabDataMap;if(c&&l&&u===n)if(e&&e.intersectionRatio<=0)t.setData(a(a({},"allTabDataMap.".concat(n,"[").concat(r,"]"),[]),"allTabHeightMap.".concat(n,"[").concat(r,"]"),l));else{var b=d&&d[n]&&d[n][r];if(b&&b.length>0)return;t.setData(a({},"allTabDataMap.".concat(n,"[").concat(r,"]"),c))}}))},initCardObserver:function(){var t=this;this.disconnectObserver("cardObserver"),this.cardObserver=this.createIntersectionObserver({observeAll:!0}).relativeToViewport({bottom:-50}),this.cardObserver.observe(".card-box",(function(a){if(a&&a.intersectionRatio>0){var e=a&&a.dataset||{},i=e.tabId,r=e.cardIndex,n=t.allLxTabDataMap&&t.allLxTabDataMap[i];r+2===t.totalNum&&t.loadMore();var o=n&&n[r],s=o||{},c=s.lxParams,l=s.hasReport;void 0===l||l||(t.lxReport("MV",g,c),o.hasReport=!0)}}))},disconnectObserver:function(t){this[t]&&(this[t].disconnect(),this[t]=null)},getCityId:function(){return new Promise((function(t){o.citySDK.getCityInfo().then((function(a){var e=a.id;t({ci:e})})).catch((function(){t({ci:0})}))}))},getLatAndLng:function(){return new Promise((function(t){o.citySDK.getLocation().then((function(a){var e=a.latitude,i=a.longitude;t({lat:e,lng:i})})).catch((function(){t({lat:0,lng:0})}))}))},pageJump:function(t,a){s.recordAction("new_user_feed_navigate",{type:"navigate"}),console.log("==========>>>>>跳链","wx.navigateTo({url: '".concat(t,"'})")),l.navigateTo({url:t,fail:function(){l.switchTab({url:t,fail:function(){l.hideLoading(),l.hideToast(),l.showToast({title:"页面跳转失败",icon:"none",duration:1e3}),a&&a()}})}})},lxReport:function(t,e,i){var n=arguments.length>3&&void 0!==arguments[3]&&arguments[3];if("MC"===t){if(n){var s=(0,c.findPage)(this);o.lxSDK.setTagWithCtx(s,p.category,a({},p.cid,r({bid:e},i)))}o.lxSDK.moduleClick(e,i,p)}else"MV"===t&&o.lxSDK.moduleView(e,i,p)},msgReport:function(t){var a=t.content,e=t.sec_category,i=getApp();i.owl&&i.owl.error&&i.owl.error.pushError({sec_category:e,content:a,category:"jsError",level:"info"},!0)}}});
},{isPage:false,isComponent:true,currentFile:'mt/components/new-user-feed/index.js'});require("mt/components/new-user-feed/index.js");$gwx16_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_38 || [];
function gz$gwx16_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[2,'!'],[[7],[3,'buttonData']]]])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_38=true;
var x=['./mt/components/product-bottom-bar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_38_1()
var xS1=_v()
_(r,xS1)
if(_oz(z,0,e,s,gg)){xS1.wxVkey=1
}
var oT1=_v()
_(r,oT1)
if(_oz(z,1,e,s,gg)){oT1.wxVkey=1
}
xS1.wxXCkey=1
oT1.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/components/product-bottom-bar/index.wxml'] = [$gwx16_XC_38, './mt/components/product-bottom-bar/index.wxml'];else __wxAppCode__['mt/components/product-bottom-bar/index.wxml'] = $gwx16_XC_38( './mt/components/product-bottom-bar/index.wxml' );
	;__wxRoute = "mt/components/product-bottom-bar/index";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/product-bottom-bar/index.js";define("mt/components/product-bottom-bar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../@babel/runtime/helpers/slicedToArray"),a=t(require("../../../utils/util.js")),i=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),o=require("../../../npm/@analytics/wechat-sdk/lib/index.js");Component({properties:{shopId:{type:Number,observer:"initComponent"}},data:{buttonData:null,token:"",isIpx:a.default.isIphoneX()},methods:{initComponent:function(t,a){var n=this;if(t||t!==a){this.setData({buttonData:null});var r="";getApp&&getApp().globalData&&getApp().globalData.token&&(r=getApp().globalData.token),this.setData({token:r});var p={url:"https://mapi.meituan.com/dzgm/shopview/toolbar.bin",data:{shopId:this.data.shopId},header:{token:r,isMicroMessenger:!0,appName:"meituan"},success:function(t){if(t&&t.data&&t.data.commonToolbarViewType){var a=t.data.commonToolbarViewType.rightBarViews;if(a&&a.length){var i=e(a,1)[0],r=i.jumpUrl,p=i.title;r&&p&&(n.setData({buttonData:{jumpUrl:r,title:p}}),o.moduleView("b_le0lfx7w",{poi_id:n.data.shopId}))}}}};i.request(p)}},onButtonClick:function(){var t={url:"/index/pages/h5/h5?weburl=".concat(encodeURIComponent(this.data.buttonData.jumpUrl))};o.moduleClick("b_rjkwk6lq",{poi_id:this.data.shopId}),i.navigateTo(t)}}});
},{isPage:false,isComponent:true,currentFile:'mt/components/product-bottom-bar/index.js'});require("mt/components/product-bottom-bar/index.js");$gwx16_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_39 || [];
function gz$gwx16_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'product-shelf-page-wrapper'])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'shopType']],[1,'married']],[[2,'!'],[[7],[3,'isEmotionalConsultationCate']]]],[[2,'!'],[[7],[3,'isFollowCate']]]])
Z([3,'goToMoreProducts'])
Z([3,'goToProductDetail'])
Z([3,'lXAnalytics'])
Z([3,'lxFirstNav'])
Z([3,'lxFirstNavMv'])
Z([3,'lxSecondNav'])
Z([3,'lxSecondNavMv'])
Z([[7],[3,'channel']])
Z([[7],[3,'cityid']])
Z([[7],[3,'env']])
Z([[7],[3,'isListPage']])
Z([[7],[3,'lx']])
Z([[6],[[7],[3,'poi']],[3,'id']])
Z([[2,'&&'],[[7],[3,'showAsyncWeddingProdctShelf']],[[7],[3,'isFollowCate']]])
Z(z[14])
Z([[2,'&&'],[[2,'||'],[[2,'!=='],[[7],[3,'shopType']],[1,'married']],[[7],[3,'isEmotionalConsultationCate']]],[[7],[3,'isDealShow']]])
Z(z[14])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_39=true;
var x=['./mt/components/product-shelf/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_39_1()
var cV1=_n('view')
_rz(z,cV1,'class',0,e,s,gg)
var hW1=_v()
_(cV1,hW1)
if(_oz(z,1,e,s,gg)){hW1.wxVkey=1
var oZ1=_mz(z,'productShelf',['bind:goToMoreProducts',2,'bind:goToProductDetail',1,'bind:lXAnalytics',2,'bind:lxFirstNav',3,'bind:lxFirstNavMv',4,'bind:lxSecondNav',5,'bind:lxSecondNavMv',6,'channel',7,'cityid',8,'env',9,'isListPage',10,'lx',11,'poiid',12],[],e,s,gg)
_(hW1,oZ1)
}
var oX1=_v()
_(cV1,oX1)
if(_oz(z,15,e,s,gg)){oX1.wxVkey=1
var l11=_n('wedding-product-shelf')
_rz(z,l11,'poi',16,e,s,gg)
_(oX1,l11)
}
var cY1=_v()
_(cV1,cY1)
if(_oz(z,17,e,s,gg)){cY1.wxVkey=1
var a21=_n('group-list')
_rz(z,a21,'poi',18,e,s,gg)
_(cY1,a21)
}
hW1.wxXCkey=1
hW1.wxXCkey=3
oX1.wxXCkey=1
oX1.wxXCkey=3
cY1.wxXCkey=1
cY1.wxXCkey=3
_(r,cV1)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/components/product-shelf/index.wxml'] = [$gwx16_XC_39, './mt/components/product-shelf/index.wxml'];else __wxAppCode__['mt/components/product-shelf/index.wxml'] = $gwx16_XC_39( './mt/components/product-shelf/index.wxml' );
	;__wxRoute = "mt/components/product-shelf/index";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/product-shelf/index.js";define("mt/components/product-shelf/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),i=getApp(),o=require("../../../utils/lx.js");Component({properties:{poi:{type:Object,default:{}},shelfnavtagid:{type:Number|String},isListPage:{type:Boolean,default:!1},isDealShow:{type:Boolean,default:!1}},data:{cityid:1,channel:"mt",env:"prod",lng:"",lat:"",lxDone:!1,isFollowCate:!1,showAsyncWeddingProdctShelf:!1},pageLifetimes:{show:function(){this.loadWeddingProductShelf()}},lifetimes:{attached:function(){this.loadWeddingProductShelf()}},methods:{goToMoreProducts:function(i){var o=i.detail;t.navigateTo({url:"/gnc/pages/product-shelf/index?poiid=".concat(o.poiid,"&shelfnavtagid=").concat(o&&o.shelfnavtagid||"")})},goToProductDetail:function(i){var a=i.detail;o&&o.moduleClick("b_gc_bcyk5j9n_mc",{poi_id:this.data.poi.id||""}),setTimeout((function(){t.navigateTo({url:a})}),200)},lXAnalytics:function(t){var i=t.detail;this.data.lxDone||(o&&o.pageView("c_gc_2nk2u8l3",{poi_id:this.data.poi.id||"",product_id:i}),o&&o.moduleView("b_gc_bcyk5j9n_mv",{poi_id:this.data.poi.id||""}),this.setData({lxDone:!0}))},lxSecondNav:function(){o&&o.moduleClick("b_gc_pledvfxr_mc",{poi_id:this.data.poi.id||""})},lxFirstNav:function(){o&&o.moduleClick("b_gc_5pwpfupz_mc",{poi_id:this.data.poi.id||""})},lxFirstNavMv:function(){o&&o.moduleView("b_gc_5pwpfupz_mv",{poi_id:this.data.poi.id||""})},lxSecondNavMv:function(){o&&o.moduleView("b_gc_pledvfxr_mv",{poi_id:this.data.poi.id||""})},loadWeddingProductShelf:function(){var t=this;this.data.showAsyncWeddingProdctShelf||i&&i.loadSubPackage("dz-async").then((function(){t.setData({showAsyncWeddingProdctShelf:!0})})).catch((function(){t.setData({showAsyncWeddingProdctShelf:!1})}))}},ready:function(){var t=this.data.poi,o=t.subCate,a=void 0===o?[]:o,e=t.showType,d=void 0===e?"":e,n=this;i.getCityInfo({useIpGeo:!0}).then((function(t){n.setData({cityid:t.id||1,lng:i.globalData&&i.globalData.cityInfo&&i.globalData.cityInfo.lng||"",lat:i.globalData&&i.globalData.cityInfo&&i.globalData.cityInfo.lat||"",isEmotionalConsultationCate:a.length&&21429===a[a.length-1],shopType:d,isFollowCate:a.length&&20207===a[a.length-1]})}))}});
},{isPage:false,isComponent:true,currentFile:'mt/components/product-shelf/index.js'});require("mt/components/product-shelf/index.js");$gwx16_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_40 || [];
function gz$gwx16_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'clickMask'])
Z([3,'myCatchTouch'])
Z([a,[3,'mask '],[[2,'?:'],[[7],[3,'isMaskCenter']],[1,'mask-center'],[1,'']]])
Z([[2,'!'],[[7],[3,'isMaskCenter']]])
Z([3,'stopPropagation'])
Z([3,'modal-content'])
Z(z[5])
Z([3,'modal-content modal-content-center'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_40=true;
var x=['./mt/components/shop-backroom-reserve/components/common-modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_40_1()
var e41=_v()
_(r,e41)
if(_oz(z,0,e,s,gg)){e41.wxVkey=1
var b51=_mz(z,'view',['catchtap',1,'catchtouchmove',1,'class',2],[],e,s,gg)
var o61=_v()
_(b51,o61)
if(_oz(z,4,e,s,gg)){o61.wxVkey=1
var x71=_mz(z,'view',['catchtap',5,'class',1],[],e,s,gg)
var o81=_n('slot')
_(x71,o81)
_(o61,x71)
}
else{o61.wxVkey=2
var f91=_mz(z,'view',['catchtap',7,'class',1],[],e,s,gg)
var c01=_n('slot')
_(f91,c01)
_(o61,f91)
}
o61.wxXCkey=1
_(e41,b51)
}
e41.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/components/shop-backroom-reserve/components/common-modal/index.wxml'] = [$gwx16_XC_40, './mt/components/shop-backroom-reserve/components/common-modal/index.wxml'];else __wxAppCode__['mt/components/shop-backroom-reserve/components/common-modal/index.wxml'] = $gwx16_XC_40( './mt/components/shop-backroom-reserve/components/common-modal/index.wxml' );
	;__wxRoute = "mt/components/shop-backroom-reserve/components/common-modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/shop-backroom-reserve/components/common-modal/index.js";define("mt/components/shop-backroom-reserve/components/common-modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{show:{type:Boolean,value:!1},isMaskCenter:{type:Boolean,value:!1},title:{type:String,value:""},isIphoneX:{type:Boolean,value:!1}},data:{},methods:{clickMask:function(){this.setData({show:!1})},myStopPropagation:function(){},myCatchTouch:function(){return!1},cancel:function(){this.setData({show:!1}),this.triggerEvent("cancel")},confirm:function(){this.setData({show:!1}),this.triggerEvent("confirm")}}});
},{isPage:false,isComponent:true,currentFile:'mt/components/shop-backroom-reserve/components/common-modal/index.js'});require("mt/components/shop-backroom-reserve/components/common-modal/index.js");$gwx16_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_41 || [];
function gz$gwx16_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'moduleClick'])
Z([3,'lx-class'])
Z([a,[3,'lx-'],[[2,'||'],[[7],[3,'lxClickBid']],[[7],[3,'lxViewBid']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_41=true;
var x=['./mt/components/shop-backroom-reserve/components/lx-module/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_41_1()
var oB2=_mz(z,'view',['bindtap',0,'class',1,'id',1],[],e,s,gg)
var cC2=_n('slot')
_(oB2,cC2)
_(r,oB2)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/components/shop-backroom-reserve/components/lx-module/index.wxml'] = [$gwx16_XC_41, './mt/components/shop-backroom-reserve/components/lx-module/index.wxml'];else __wxAppCode__['mt/components/shop-backroom-reserve/components/lx-module/index.wxml'] = $gwx16_XC_41( './mt/components/shop-backroom-reserve/components/lx-module/index.wxml' );
	;__wxRoute = "mt/components/shop-backroom-reserve/components/lx-module/index";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/shop-backroom-reserve/components/lx-module/index.js";define("mt/components/shop-backroom-reserve/components/lx-module/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../../../utils/lx.js"));Component({externalClasses:["lx-class"],properties:{lxViewBid:{type:String,value:""},lxClickBid:{type:String,value:""},lxExtend:{type:String,value:"{}"},isObserver:{type:Boolean,value:!0},options:{type:Object,value:{}}},lifetimes:{ready:function(){this.data.lxViewBid&&this.moduleView()}},methods:{moduleView:function(){var t=this,i=this.data,l=i.lxClickBid,s=i.lxViewBid,n=i.options;if(1!==this.viewCount&&s)if(this.setLxModule(),this.data.isObserver){var o=this.createIntersectionObserver(this);o.relativeToViewport().observe("#lx-".concat(l||s),(function(i){i.intersectionRatio>0?(t.viewCount=1,e.default.moduleView(s,t._lxExtend,n),o.disconnect()):console.log("组件")}))}else e.default.moduleView(s,this._lxExtend,n)},setLxModule:function(){if(!this._lxExtend)try{var e=this.data.lxExtend;if(-1===e.indexOf("{")){var t=e.split("&"),i={};t&&t.length&&t.forEach((function(e){var t=e.split("=");i[t[0]]=t[1]})),this._lxExtend=i}else e=e.replace(/'/g,'"'),e=JSON.parse(e),this._lxExtend=e}catch(e){console.log("lx-module:",e)}},moduleClick:function(){var t=this.data,i=t.lxClickBid,l=t.options;i&&(this.setLxModule(),e.default.moduleClick(i,this._lxExtend,l),this.triggerEvent("click"))}}});
},{isPage:false,isComponent:true,currentFile:'mt/components/shop-backroom-reserve/components/lx-module/index.js'});require("mt/components/shop-backroom-reserve/components/lx-module/index.js");$gwx16_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_42 || [];
function gz$gwx16_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'themes']],[[6],[[7],[3,'themes']],[3,'length']]])
Z([3,'backroom-reserve'])
Z([a,[3,'margin:'],[[6],[[7],[3,'moduleConfig']],[3,'margin']]])
Z([a,[3,'poi_id\x3d'],[[7],[3,'shopid']]])
Z([3,'b_group_l4360k2l_mv'])
Z([3,'dp-theme-list-container'])
Z([[7],[3,'themes']])
Z([3,'productId'])
Z([a,[3,'dp-theme-card dp-'],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[1,0]],[1,'theme-card-start'],[1,'']],[3,' dp-'],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'theme']],[3,'productId']],[[6],[[7],[3,'item']],[3,'productId']]],[1,'current'],[1,'']]])
Z([3,'dp-img'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'item']],[3,'headPic']])
Z([3,'dp-tag-content'])
Z([[6],[[7],[3,'item']],[3,'huiIcon']])
Z([3,'dp-tag'])
Z(z[13])
Z([[6],[[7],[3,'item']],[3,'pinIcon']])
Z(z[14])
Z(z[16])
Z([[6],[[7],[3,'item']],[3,'videoUrl']])
Z([3,'video-player'])
Z([3,'http://p0.meituan.net/scarlett/cd97c0b08431d0a238c2084b563587dd1691.png'])
Z([3,'true'])
Z([3,'position:absolute;left:0;top:0;right:0;bottom:0;'])
Z([3,'b_group_sw7bgi15_mc'])
Z([a,[3,'product_id\x3d'],[[6],[[7],[3,'theme']],[3,'productId']]])
Z(z[25][2])
Z([3,'tapDetails'])
Z([3,'dp-theme-info scale-1px'])
Z([3,'theme-title-line'])
Z([[6],[[7],[3,'theme']],[3,'score']])
Z([[6],[[7],[3,'theme']],[3,'poolRuleDesc']])
Z([[6],[[7],[3,'theme']],[3,'bookingNum']])
Z([3,'dp-theme-info-tips'])
Z([3,'tag'])
Z([[7],[3,'themeDescTags']])
Z([3,'index'])
Z([[2,'&&'],[[7],[3,'themeDescTags']],[[6],[[7],[3,'themeDescTags']],[3,'length']]])
Z([3,'mb-arrow'])
Z([3,'http://p0.meituan.net/scarlett/22896dbf19f8f5b4730e3d15c8a2ba1e750.png'])
Z([3,'dp-theme-info-tags'])
Z([[6],[[7],[3,'theme']],[3,'rankInfo']])
Z([[7],[3,'themeAidTags']])
Z(z[36])
Z([[2,'&&'],[[7],[3,'themeAidTags']],[[6],[[7],[3,'themeAidTags']],[3,'length']]])
Z([a,z[3][1],z[3][2]])
Z([3,'b_group_vy16m4xh_mv'])
Z([[2,'&&'],[[7],[3,'days']],[[2,'!'],[[7],[3,'noDate']]]])
Z([3,'dayScroll'])
Z([3,'scroll-view'])
Z([[7],[3,'currentDay']])
Z([[7],[3,'dayScrollLeft']])
Z(z[22])
Z(z[22])
Z([3,'width: 100%; height: 93rpx;'])
Z([[7],[3,'days']])
Z(z[36])
Z([3,'tapDay'])
Z([a,[3,'item '],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'day']],[3,'extra']],[[6],[[7],[3,'item']],[3,'extra']]],[1,'on'],[1,'']],[3,' ']])
Z([3,'dateType'])
Z([[7],[3,'index']])
Z([[6],[[6],[[7],[3,'days']],[[7],[3,'index']]],[3,'id']])
Z([3,'b_group_6hcg88fo_mc'])
Z([a,[3,'index\x3d'],z[60],[3,'\x26title\x3d'],[[6],[[6],[[7],[3,'item']],[3,'title']],[3,'text']],[3,'\x26product_id\x3d'],z[25][2]])
Z([3,'b_group_6hcg88fo_mv'])
Z([[6],[[7],[3,'item']],[3,'tag']])
Z([3,'daytab-item-tag'])
Z([3,'heightFix'])
Z(z[65])
Z([[2,'=='],[[6],[[7],[3,'day']],[3,'extra']],[[6],[[7],[3,'item']],[3,'extra']]])
Z([[2,'&&'],[[7],[3,'noDate']],[[2,'!'],[[7],[3,'isloading']]]])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'reserveList']],[3,'length']]],[[2,'!'],[[7],[3,'noDate']]]],[[2,'!'],[[7],[3,'isloading']]]])
Z([3,'empty-icon'])
Z([3,'https://p1.meituan.net/scarlett/2c4756f05f6901546c2adf80dc1785742769.png'])
Z([3,'daylist'])
Z([[2,'&&'],[[6],[[7],[3,'reserveList']],[3,'length']],[[2,'!'],[[7],[3,'isloading']]]])
Z([[7],[3,'reserveList']])
Z(z[36])
Z([[2,'||'],[[2,'<'],[[7],[3,'index']],[1,3]],[[7],[3,'showAllDayList']]])
Z([3,'tabSession'])
Z([a,[3,'daylist-item '],[[2,'?:'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'reserveList']],[3,'length']],[[2,'+'],[[7],[3,'index']],[1,1]]],[[2,'<='],[[6],[[7],[3,'reserveList']],[3,'length']],[1,3]]],[1,''],[1,'scale-1px']],z[58][3],[[2,'?:'],[[2,'!'],[[6],[[7],[3,'item']],[3,'available']]],[1,'item-disabled'],[1,'']]])
Z(z[60])
Z([3,'b_group_7lx5pwyo_mc'])
Z([a,z[63][1],z[60],[3,'\x26coupon_status\x3d'],[[2,'?:'],[[6],[[6],[[7],[3,'item']],[3,'promo']],[3,'name']],[1,1],[1,0]],[3,'\x26group_status\x3d'],[[2,'?:'],[[6],[[7],[3,'item']],[3,'available']],[1,1],[1,0]],[3,'\x26sku_id\x3d'],[[6],[[7],[3,'item']],[3,'itemId']],z[63][5],z[25][2]])
Z([3,'b_group_7lx5pwyo_mv'])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'afterTitleTag']],[[6],[[6],[[7],[3,'item']],[3,'afterTitleTag']],[3,'icon']]],[[6],[[6],[[6],[[7],[3,'item']],[3,'afterTitleTag']],[3,'icon']],[3,'picUrl']]])
Z(z[34])
Z(z[67])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'afterTitleTag']],[3,'icon']],[3,'picUrl']])
Z([[6],[[6],[[7],[3,'item']],[3,'pinSession']],[3,'joined']])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'pinSession']],[[6],[[7],[3,'item']],[3,'available']]],[[2,'!'],[[6],[[6],[[7],[3,'item']],[3,'pinSession']],[3,'joined']]]])
Z([3,'b_group_v7g03blu_mc'])
Z([a,[3,'sku_id\x3d'],z[83][8],z[63][5],z[25][2]])
Z([3,'b_group_v7g03blu_mv'])
Z([[6],[[6],[[7],[3,'item']],[3,'pinSession']],[3,'peoplesDesc']])
Z([3,'showCenterModal'])
Z([3,'info-content flex-item-center'])
Z(z[60])
Z([[2,'&&'],[[6],[[6],[[7],[3,'item']],[3,'pinSession']],[3,'peoples']],[[6],[[6],[[6],[[7],[3,'item']],[3,'pinSession']],[3,'peoples']],[3,'length']]])
Z([3,'user-avatar'])
Z([[6],[[6],[[6],[[6],[[6],[[7],[3,'item']],[3,'pinSession']],[3,'peoples']],[1,0]],[3,'smallPic']],[3,'picUrl']])
Z([3,'content-right'])
Z([3,'right-line1 flex-item-center'])
Z([[2,'&&'],[[7],[3,'vipPrice']],[[6],[[7],[3,'vipPrice']],[3,'tagImg']]])
Z([[6],[[6],[[7],[3,'Vippirice']],[3,'tagImg']],[3,'picUrl']])
Z([3,'price-card'])
Z([3,'book-box'])
Z([[2,'!'],[[6],[[6],[[7],[3,'item']],[3,'pinSession']],[3,'joined']]])
Z(z[89])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'promo']],[[6],[[6],[[7],[3,'item']],[3,'promo']],[3,'length']]])
Z([[2,'&&'],[[6],[[6],[[7],[3,'item']],[3,'promo']],[1,0]],[[6],[[6],[[6],[[7],[3,'item']],[3,'promo']],[1,0]],[3,'detail']]])
Z([3,'showRuleModalHandle'])
Z([3,'rule-icon'])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'promo']],[1,0]],[3,'detail']])
Z([3,'https://img.meituan.net/dpmobile/d580af73af904e86c1fb13b424be9f6e2325.png'])
Z([3,'b_group_d482hc4o_mc'])
Z([a,z[25][1],z[25][2]])
Z([3,'b_group_d482hc4o_mv'])
Z([[7],[3,'moreTip']])
Z([3,'modalCancel'])
Z([3,'modalConfirm'])
Z([[7],[3,'isIphoneX']])
Z([[7],[3,'modalStatus']])
Z([[6],[[6],[[7],[3,'theme']],[3,'poolRuleDesc']],[3,'title']])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'theme']],[3,'poolRuleDesc']],[[6],[[6],[[7],[3,'theme']],[3,'poolRuleDesc']],[3,'title']]],[[6],[[6],[[7],[3,'theme']],[3,'poolRuleDesc']],[3,'itemList']]])
Z(z[119])
Z(z[120])
Z(z[22])
Z([[7],[3,'centerModalStatus']])
Z([3,'拼场玩家'])
Z([[7],[3,'sessionUserInfo']])
Z(z[36])
Z([[6],[[6],[[7],[3,'item']],[3,'pic']],[3,'picUrl']])
Z([3,'closeRuleModal'])
Z(z[133])
Z(z[22])
Z([[7],[3,'showRuleModal']])
Z([[6],[[7],[3,'ruleDetail']],[3,'title']])
Z(z[133])
Z([3,'rule-btn'])
Z([3,'https://img.meituan.net/dpmobile/bcdf799181499afdae20c794862750b222339.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_42=true;
var x=['./mt/components/shop-backroom-reserve/shop-backroom-reserve.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_42_1()
var lE2=_v()
_(r,lE2)
if(_oz(z,0,e,s,gg)){lE2.wxVkey=1
var aF2=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var tG2=_n('view')
var eH2=_mz(z,'lx-module',['lxExtend',3,'lxViewBid',1],[],e,s,gg)
var bI2=_n('view')
_rz(z,bI2,'class',5,e,s,gg)
var oJ2=_v()
_(bI2,oJ2)
var xK2=function(fM2,oL2,cN2,gg){
var oP2=_n('view')
_rz(z,oP2,'class',8,fM2,oL2,gg)
var cQ2=_mz(z,'image',['class',9,'mode',1,'src',2],[],fM2,oL2,gg)
_(oP2,cQ2)
var oR2=_n('view')
_rz(z,oR2,'class',12,fM2,oL2,gg)
var lS2=_v()
_(oR2,lS2)
if(_oz(z,13,fM2,oL2,gg)){lS2.wxVkey=1
var eV2=_mz(z,'image',['class',14,'src',1],[],fM2,oL2,gg)
_(lS2,eV2)
}
var aT2=_v()
_(oR2,aT2)
if(_oz(z,16,fM2,oL2,gg)){aT2.wxVkey=1
var bW2=_mz(z,'image',['class',17,'src',1],[],fM2,oL2,gg)
_(aT2,bW2)
}
var tU2=_v()
_(oR2,tU2)
if(_oz(z,19,fM2,oL2,gg)){tU2.wxVkey=1
var oX2=_mz(z,'image',['class',20,'src',1],[],fM2,oL2,gg)
_(tU2,oX2)
}
lS2.wxXCkey=1
lS2.wxXCkey=3
aT2.wxXCkey=1
aT2.wxXCkey=3
tU2.wxXCkey=1
tU2.wxXCkey=3
_(oP2,oR2)
_(cN2,oP2)
return cN2
}
oJ2.wxXCkey=4
_2z(z,6,xK2,e,s,gg,oJ2,'item','index','productId')
var xY2=_mz(z,'scroll-view',['scrollX',22,'style',1],[],e,s,gg)
_(bI2,xY2)
_(eH2,bI2)
_(tG2,eH2)
var oZ2=_mz(z,'lx-module',['lxClickBid',24,'lxExtend',1],[],e,s,gg)
var f12=_v()
_(oZ2,f12)
if(_oz(z,26,e,s,gg)){f12.wxVkey=1
var c22=_mz(z,'view',['bindtap',27,'class',1],[],e,s,gg)
var h32=_n('view')
_rz(z,h32,'class',29,e,s,gg)
var o42=_v()
_(h32,o42)
if(_oz(z,30,e,s,gg)){o42.wxVkey=1
}
var c52=_v()
_(h32,c52)
if(_oz(z,31,e,s,gg)){c52.wxVkey=1
}
var o62=_v()
_(h32,o62)
if(_oz(z,32,e,s,gg)){o62.wxVkey=1
}
o42.wxXCkey=1
c52.wxXCkey=1
o62.wxXCkey=1
_(c22,h32)
var l72=_n('view')
_rz(z,l72,'class',33,e,s,gg)
var a82=_v()
_(l72,a82)
var t92=function(bA3,e02,oB3,gg){
var oD3=_v()
_(oB3,oD3)
if(_oz(z,37,bA3,e02,gg)){oD3.wxVkey=1
}
oD3.wxXCkey=1
return oB3
}
a82.wxXCkey=2
_2z(z,35,t92,e,s,gg,a82,'tag','index','index')
var fE3=_mz(z,'image',['class',38,'src',1],[],e,s,gg)
_(l72,fE3)
_(c22,l72)
var cF3=_n('view')
_rz(z,cF3,'class',40,e,s,gg)
var hG3=_v()
_(cF3,hG3)
if(_oz(z,41,e,s,gg)){hG3.wxVkey=1
}
var oH3=_v()
_(cF3,oH3)
var cI3=function(lK3,oJ3,aL3,gg){
var eN3=_v()
_(aL3,eN3)
if(_oz(z,44,lK3,oJ3,gg)){eN3.wxVkey=1
}
eN3.wxXCkey=1
return aL3
}
oH3.wxXCkey=2
_2z(z,42,cI3,e,s,gg,oH3,'item','index','index')
hG3.wxXCkey=1
_(c22,cF3)
_(f12,c22)
}
f12.wxXCkey=1
f12.wxXCkey=3
_(tG2,oZ2)
var bO3=_mz(z,'lx-module',['lxExtend',45,'lxViewBid',1],[],e,s,gg)
var oP3=_v()
_(bO3,oP3)
if(_oz(z,47,e,s,gg)){oP3.wxVkey=1
var fS3=_mz(z,'scroll-view',['bindscroll',48,'class',1,'scrollIntoView',2,'scrollLeft',3,'scrollWithAnimation',4,'scrollX',5,'style',6],[],e,s,gg)
var cT3=_v()
_(fS3,cT3)
var hU3=function(cW3,oV3,oX3,gg){
var aZ3=_mz(z,'view',['bindtap',57,'class',1,'data-clickType',2,'data-index',3,'id',4],[],cW3,oV3,gg)
var e23=_mz(z,'lx-module',['lxClickBid',62,'lxExtend',1,'lxViewBid',2],[],cW3,oV3,gg)
var b33=_v()
_(e23,b33)
if(_oz(z,65,cW3,oV3,gg)){b33.wxVkey=1
var o43=_mz(z,'image',['class',66,'mode',1,'src',2],[],cW3,oV3,gg)
_(b33,o43)
}
b33.wxXCkey=1
b33.wxXCkey=3
_(aZ3,e23)
var t13=_v()
_(aZ3,t13)
if(_oz(z,69,cW3,oV3,gg)){t13.wxVkey=1
}
t13.wxXCkey=1
_(oX3,aZ3)
return oX3
}
cT3.wxXCkey=4
_2z(z,55,hU3,e,s,gg,cT3,'item','index','index')
_(oP3,fS3)
}
var xQ3=_v()
_(bO3,xQ3)
if(_oz(z,70,e,s,gg)){xQ3.wxVkey=1
}
var oR3=_v()
_(bO3,oR3)
if(_oz(z,71,e,s,gg)){oR3.wxVkey=1
var x53=_mz(z,'image',['class',72,'src',1],[],e,s,gg)
_(oR3,x53)
}
var o63=_mz(z,'view',['class',74,'vIf',1],[],e,s,gg)
var f73=_v()
_(o63,f73)
var c83=function(o03,h93,cA4,gg){
var lC4=_v()
_(cA4,lC4)
if(_oz(z,78,o03,h93,gg)){lC4.wxVkey=1
var aD4=_mz(z,'view',['bindtap',79,'class',1,'data-index',2],[],o03,h93,gg)
var tE4=_mz(z,'lx-module',['lxClickBid',82,'lxExtend',1,'lxViewBid',2],[],o03,h93,gg)
var eF4=_n('view')
var bG4=_v()
_(eF4,bG4)
if(_oz(z,85,o03,h93,gg)){bG4.wxVkey=1
var oJ4=_mz(z,'image',['class',86,'mode',1,'src',2],[],o03,h93,gg)
_(bG4,oJ4)
}
var oH4=_v()
_(eF4,oH4)
if(_oz(z,89,o03,h93,gg)){oH4.wxVkey=1
}
var xI4=_v()
_(eF4,xI4)
if(_oz(z,90,o03,h93,gg)){xI4.wxVkey=1
var fK4=_mz(z,'lx-module',['lxClickBid',91,'lxExtend',1,'lxViewBid',2],[],o03,h93,gg)
var cL4=_v()
_(fK4,cL4)
if(_oz(z,94,o03,h93,gg)){cL4.wxVkey=1
var hM4=_mz(z,'view',['catchtap',95,'class',1,'data-index',2],[],o03,h93,gg)
var oN4=_v()
_(hM4,oN4)
if(_oz(z,98,o03,h93,gg)){oN4.wxVkey=1
var cO4=_mz(z,'image',['class',99,'src',1],[],o03,h93,gg)
_(oN4,cO4)
}
oN4.wxXCkey=1
oN4.wxXCkey=3
_(cL4,hM4)
}
cL4.wxXCkey=1
cL4.wxXCkey=3
_(xI4,fK4)
}
bG4.wxXCkey=1
bG4.wxXCkey=3
oH4.wxXCkey=1
xI4.wxXCkey=1
xI4.wxXCkey=3
_(tE4,eF4)
_(aD4,tE4)
var oP4=_n('view')
_rz(z,oP4,'class',101,o03,h93,gg)
var aR4=_n('view')
_rz(z,aR4,'class',102,o03,h93,gg)
var tS4=_v()
_(aR4,tS4)
if(_oz(z,103,o03,h93,gg)){tS4.wxVkey=1
var eT4=_mz(z,'image',[':src',104,'class',1],[],o03,h93,gg)
_(tS4,eT4)
}
var bU4=_n('view')
_rz(z,bU4,'class',106,o03,h93,gg)
var oV4=_v()
_(bU4,oV4)
if(_oz(z,107,o03,h93,gg)){oV4.wxVkey=1
}
var xW4=_v()
_(bU4,xW4)
if(_oz(z,108,o03,h93,gg)){xW4.wxVkey=1
}
oV4.wxXCkey=1
xW4.wxXCkey=1
_(aR4,bU4)
tS4.wxXCkey=1
tS4.wxXCkey=3
_(oP4,aR4)
var lQ4=_v()
_(oP4,lQ4)
if(_oz(z,109,o03,h93,gg)){lQ4.wxVkey=1
var oX4=_v()
_(lQ4,oX4)
if(_oz(z,110,o03,h93,gg)){oX4.wxVkey=1
var fY4=_mz(z,'image',['catchtap',111,'class',1,'data-rule-item',2,'src',3],[],o03,h93,gg)
_(oX4,fY4)
}
oX4.wxXCkey=1
oX4.wxXCkey=3
}
lQ4.wxXCkey=1
lQ4.wxXCkey=3
_(aD4,oP4)
_(lC4,aD4)
}
lC4.wxXCkey=1
lC4.wxXCkey=3
return cA4
}
f73.wxXCkey=4
_2z(z,76,c83,e,s,gg,f73,'item','index','index')
var cZ4=_mz(z,'lx-module',['lxClickBid',115,'lxExtend',1,'lxViewBid',2],[],e,s,gg)
var h14=_v()
_(cZ4,h14)
if(_oz(z,118,e,s,gg)){h14.wxVkey=1
}
h14.wxXCkey=1
_(o63,cZ4)
_(bO3,o63)
oP3.wxXCkey=1
oP3.wxXCkey=3
xQ3.wxXCkey=1
oR3.wxXCkey=1
oR3.wxXCkey=3
_(tG2,bO3)
_(aF2,tG2)
var o24=_mz(z,'modal',['bindcancel',119,'bindconfirm',1,'isIphoneX',2,'show',3,'title',4,'vx:if',5],[],e,s,gg)
_(aF2,o24)
var c34=_mz(z,'modal',['bindcancel',125,'bindconfirm',1,'isMaskCenter',2,'show',3,'title',4],[],e,s,gg)
var o44=_v()
_(c34,o44)
var l54=function(t74,a64,e84,gg){
var o04=_n('image')
_rz(z,o04,'src',132,t74,a64,gg)
_(e84,o04)
return e84
}
o44.wxXCkey=4
_2z(z,130,l54,e,s,gg,o44,'item','index','index')
_(aF2,c34)
var xA5=_mz(z,'modal',['bindcancel',133,'bindconfirm',1,'isMaskCenter',2,'show',3,'title',4],[],e,s,gg)
var oB5=_mz(z,'image',['bindtap',138,'class',1,'src',2],[],e,s,gg)
_(xA5,oB5)
_(aF2,xA5)
_(lE2,aF2)
}
lE2.wxXCkey=1
lE2.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/components/shop-backroom-reserve/shop-backroom-reserve.wxml'] = [$gwx16_XC_42, './mt/components/shop-backroom-reserve/shop-backroom-reserve.wxml'];else __wxAppCode__['mt/components/shop-backroom-reserve/shop-backroom-reserve.wxml'] = $gwx16_XC_42( './mt/components/shop-backroom-reserve/shop-backroom-reserve.wxml' );
	;__wxRoute = "mt/components/shop-backroom-reserve/shop-backroom-reserve";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/shop-backroom-reserve/shop-backroom-reserve.js";define("mt/components/shop-backroom-reserve/shop-backroom-reserve.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireWildcard").default,e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,a=require("../../../@babel/runtime/helpers/toConsumableArray"),i=require("../../../utils/cat.js"),s=e(require("../../../npm/@dp/owl-wxapp/es6/util/logan.js")),o=t(require("../../../npm/@mtfe/mt-weapp-city/index.js")),r=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),n=require("../../../utils/lx.js"),d="/api/dzviewscene/productlist/backroombooking",h="/api/dzviewscene/productshelf/dzbookshelf",l="/api/dzviewscene/productshelf/dzshelfbooks",c=require("./vendors/finger.js"),u=getApp();n.debug(!0,{code:123456}),Component({properties:{shopOptions:{type:Object,vaule:null},moduleConfig:{type:Object}},data:{theme:{},themes:[],day:{},days:[],reserveList:[],sessionUserInfo:{},baseSize:"",scrollLeft:0,animation:!1,modalStatus:!1,centerModalStatus:!1,cityid:"",shopid:"",shopuuid:"",token:"",productid:"",dayIndex:0,title:"",bookingNum:{},titleTag:{},showAllDayList:!1,isIphoneX:!1,noDate:!1,header:{isMicroMessenger:"true"},moreTip:"",platform:2,currentDay:"",dayScrollLeft:0,scrollInfo:{},isloading:!1,themeDescTags:[],themeAidTags:[],showRuleModal:!1,ruleDetail:null},ready:function(){this.onLoad()},methods:{onLoad:function(){var t=this,e={prevDistance:0,screenHalfwidth:r.getSystemInfoSync().windowWidth/2};this.setData({scrollInfo:e});var a=this,i=r.getSystemInfoSync(),s=0;s=375===i.windowWidth?85:i.windowWidth<375?82.7:84;var n=i.windowWidth/375*s;this.finger=new c({pressMove:function(t){a.setData({scrollLeft:Math.floor(a.data.scrollLeft+t.deltaX),animation:!1}),this.timeStamp&&(this.speed=t.deltaX/(t.timeStamp-this.timeStamp)),this.timeStamp=t.timeStamp},touchEnd:function(){this.speed=this.speed||0;var t=parseInt((-1*(a.data.scrollLeft+60*this.speed)+n/2)/n,10);a.data.themes.length>3&&(t=parseInt((-1*(a.data.scrollLeft+60*this.speed+45)+n/2)/n,10)),0!==this.speed&&(this.speed=0,a.themeChange(t))},tap:function(){}}),this.setData({baseSize:n});var d=u.globalData.token,h=this.properties.shopOptions,l=h.shopId,p=h.shopUuid,m=void 0===p?"":p;this.setData({shopid:l,shopuuid:m}),o.getCityInfo().then((function(e){var a=e&&e.id,i=e&&e.lng,s=e&&e.lat;t.setData({cityid:a,lng:i,lat:s,token:d},(function(){t.getThemesList()}))})),this.getIsIphoneX(i)},getThemesList:function(){var t=this,e=this.data,a=e.shopid,o=e.cityid,n=e.header,h=e.token,l=e.shopuuid,c=e.platform;r.request({header:n,url:this._getDomain()+d,data:{shopid:a-0||0,shopuuid:l,cityid:o,token:h,clientType:202,platform:c}}).then((function(e){if(e.data&&e.data.msg&&200==e.data.code){var a=e.data.msg,s=0;a.themeList.length>=3&&(s=1);var o=a.themeList[s];t.setData({themes:a.themeList,theme:o,title:a.title,bookingNum:a.bookingNum,titleTag:a.titleTag}),t.themeChange(s)}else i.owl.error.addError("密室预定主题列表reject:",JSON.stringify(e))})).catch((function(t){s.default.log("backroom error: ".concat(t))}))},getReserveList:function(){var t=this,e=this.data,a=e.day,o=e.shopid,n=e.cityid,d=e.theme,h=e.header,c=e.lng,u=e.lat,p=e.shopuuid,m=e.platform,f=e.token,g={shopid:o-0||0,shopuuid:p,cityid:n,uaCode:202,extra:a&&a.extra,filterbtnid:0,lng:c,lat:u,selectdate:a&&a.extra,productid:d.productId,platform:m,token:f};r.request({header:h,url:this._getDomain()+l,data:g}).then((function(e){if(e&&e.data&&200==e.data.code)if(e.data.msg){var a=e.data.msg,s=a.productAreas?a.productAreas[0]:{},o=s.itemArea&&s.itemArea.productItems;t.setData({reserveList:o,moreTip:o.length>3&&s.more.text,isloading:!1})}else t.setData({reserveList:[],moreTip:"",isloading:!1});else t.setData({isloading:!1}),i.owl.error.addError("密室预定主题列表reject:",JSON.stringify(e))})).catch((function(t){s.default.log("error: ".concat(t))}))},showModal:function(){n.moduleClick("b_group_aqrhhznx_mc",{product_id:this.data.theme.productId},{cid:"c_doyuzb5v"}),this.setData({modalStatus:!0})},showCenterModal:function(t){var e=t.currentTarget.dataset.index,a=this.data.reserveList[e].pinSession.peoples;this.setData({sessionUserInfo:a,centerModalStatus:!0}),n.moduleClick("b_group_v7g03blu_mc",{sku_id:this.data.reserveList[e].itemId},{cid:"c_doyuzb5v"})},modalCancel:function(t){console.log("modalCancel",t)},tabSession:function(t){var e=t.currentTarget.dataset.index,a=this.data.reserveList[e].btn.jumpUrl;this._gotoWebView(a)},tapDay:function(t){var e=this,a=t.currentTarget.dataset.index,i=this.data.days[a].extra,s=this;this.createSelectorQuery().select("#id_"+i).boundingClientRect((function(t){var i=t.left,o=t.width/2,r=e.data.scrollInfo.prevDistance,n=e.data.scrollInfo.screenHalfwidth;s.setData({day:e.data.days[a],dayIndex:a,currentDay:e.data.days[a].id,dayScrollLeft:i-n+o+r}),s.getReserveList()})).exec()},dayScroll:function(t){var e=t.detail.scrollLeft;this.setData({scrollInfo:{prevDistance:e,screenHalfwidth:r.getSystemInfoSync().windowWidth/2}})},tapTheme:function(t){var e=parseInt(-1*this.data.scrollLeft/this.data.baseSize+.5,10);this.data.themes.length>3&&(e=parseInt((-1*this.data.scrollLeft-45)/this.data.baseSize,10));var a=r.getSystemInfoSync(),i=parseInt((t.detail.x+60)/a.windowWidth*375/100,10)-2;this.data.themes.length>3&&(i=parseInt((t.detail.x-45)/a.windowWidth*375/80+.2,10)-1),this.openDetails(this.data.theme,e+i),0!==i&&(this.themeChange(e+i),n.moduleClick("b_group_4ptqa5vb_mc",{index:e,product_id:this.data.theme.productId},{cid:"c_doyuzb5v"}))},changeShowAllDay:function(){this.setData({showAllDayList:!this.data.showAllDayList})},_gotoWebView:function(t){t&&r.navigateTo({url:t})},openDetails:function(t,e){e<0&&(e=0),e>this.data.themes.length-1&&(e=this.data.themes.length-1),t.productId===this.data.themes[e].productId&&this._gotoWebView(t.detailUrl)},tapDetails:function(){this._gotoWebView(this.data.theme.detailUrl)},themeChange:function(t){t<0&&(t=0),t>this.data.themes.length-1&&(t=this.data.themes.length-1);var e=this.data.themes[t],i=[];e&&(i=[].concat(a(e.tips||[]),a(e.tags||[])));var s=[];e&&e.aidTags&&e.aidTags.length&&(s=e.aidTags.map((function(t){return{text:t.text&&t.text.text}})).filter(Boolean)),this.data.themes.length>3?this.setData({scrollLeft:-1*this.data.baseSize*t-45,animation:!0,theme:e,reserveList:[],moreTip:"",isloading:!0,themeDescTags:i,themeAidTags:s}):this.setData({scrollLeft:-1*this.data.baseSize*t,animation:!0,theme:e,reserveList:[],moreTip:"",isloading:!0,themeDescTags:i,themeAidTags:s}),this.getShelfInfo()},getShelfInfo:function(){var t=this,e=this.data,a=e.shopid,o=e.cityid,n=e.header,d=e.token,l=e.shopuuid,c=e.theme,u=e.platform,p={shopid:a-0||0,shopuuid:l,cityid:o,token:d,clientType:202,productid:c.productId,platform:u};r.request({header:n,url:this._getDomain()+h,data:p}).then((function(e){if(e.data&&e.data.msg&&200==e.data.code){var a=e.data.msg.shelfComponent;a.filter&&a.filter.filterBtns&&a.filter.filterBtns.length>2&&a.filter.filterBtns.pop();var s=a.filter&&a.filter.filterBtns;s.forEach((function(t){t.id="id_".concat(t.extra)}));var o=s,r=o[t.data.dayIndex||0];t.setData({days:o||[],day:r,noDate:!Number(o[0].extra)}),t.getReserveList()}else i.owl.error.addError("密室预定主题列表reject:",JSON.stringify(e))})).catch((function(t){s.default.log("backroom error: ".concat(t))}))},touchstart:function(t){this.finger.start(t)},touchmove:function(t){this.finger.move(t)},touchend:function(t){this.finger.end(t)},touchcancel:function(t){this.finger.cancel(t)},_getDomain:function(){return"https://mapi.dianping.com"},getIsIphoneX:function(t){var e=!1;-1!=t.model.search("iPhone X")||-1!=t.model.search("iPhone 11")?e=!0:-1!=t.platform.search("ios")?-1!=t.model.search("unknown")&&(e=!0):e=!1,this.setData({isIphoneX:e})},showRuleModalHandle:function(t){var e=t.currentTarget.dataset&&t.currentTarget.dataset.ruleItem;this.setData({showRuleModal:!0,ruleDetail:e})},closeRuleModal:function(){this.setData({showRuleModal:!1})}}});
},{isPage:false,isComponent:true,currentFile:'mt/components/shop-backroom-reserve/shop-backroom-reserve.js'});require("mt/components/shop-backroom-reserve/shop-backroom-reserve.js");__wxCodeSpace__.batchAddCompiledTemplate(function(G,R,D,Q,gdc,X,Y,Z,RG={}){var P=RG.P||function(a){return typeof a==='function'?a:()=>{}};return {'mt/components/shop-prepaid/shop-prepaid':(()=>{var H={};var S;var I=(P)=>{if(!S)S=Object.assign({},H);return S[P]};H[""]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={},K=U===true,b,g=(C,T)=>{C?T("精选商品"):T()},j=(C)=>{},k=(C,T)=>{C?T("随时退"):T()},i=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"buy-icon")},j);E("text",{},(N,C)=>{if(C)L(N,"tag-name")},k)},m=(C)=>{},n=(C,T)=>{C?T("过期退"):T()},l=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"buy-icon")},m);E("text",{},(N,C)=>{if(C)L(N,"tag-name")},n)},h=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"prepaidTag")},i);E("view",{},(N,C)=>{if(C)L(N,"prepaidTag")},l)},o=(C)=>{},f=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"title")},g);E("view",{},(N,C)=>{if(C)L(N,"prepaidTags")},h);E("view",{},(N,C)=>{if(C)L(N,"iconOpen")},o)},p,s=(C,t,u,v,w,x,T,E)=>{var y=(C,T)=>{C||K||!!Z(v,"extra")||undefined?T(Y(" "+Y(X(t).extra)+" ")):T()};E("view",{},(N,C)=>{var $A=D.activeTab===X(t).filterBtnId;if(C||K||!!(U.activeTab||Z(v,"filterBtnId")||($A?undefined:undefined))||undefined)L(N,"navTag "+Y($A?"active":""));if(C)O(N,"ontap","changeTab");if(C||K||v)R.d(N,"tab",t);if(C||K||!!Z(v,"filterBtnId")||undefined)R.i(N,"nav_"+Y(X(t).filterBtnId))},y)},r=(C,T,E,B,F)=>{F(D.tabList,"{{item.filterBtnId}}",U?U.tabList:undefined,[0,"tabList"],s)},q=(C,T,E)=>{if(p===1){E("scroll-view",{},(N,C)=>{if(C)L(N,"prepaidNav");if(C)O(N,"scroll-x","true");if(C)O(N,"scroll-with-animation",true);if(C||K||U.tabScrollLeft)O(N,"scroll-left",D.tabScrollLeft)},r)}},u=(C,v,w,x,y,z,T,E)=>{var C0=(C)=>{},D0,G0=(C,T)=>{C||K||!!(Z(x,"purchase")||Z(Z(x,"purchase"),"text"))||undefined?T(Y(X(v).purchase&&X(X(v).purchase).text)):T()},F0=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"recent-bought")},G0)},E0=(C,T,E)=>{if(D0===1){E("view",{},(N,C)=>{if(C)L(N,"recent-bought-wrap")},F0)}},H0,J0=(C)=>{},K0=(C,T)=>{C||K||Z(x,"activityTagText")?T(Y(X(v).activityTagText)):T()},L0=(C)=>{},I0=(C,T,E)=>{if(H0===1){E("image",{},(N,C)=>{if(C)L(N,"shelves-tag-img");if(C)O(N,"mode","heightFix");if(C||K||Z(x,"_activePic"))O(N,"src",X(v)._activePic)},J0)}else if(H0===2){E("view",{},(N,C)=>{if(C)L(N,"shelves-pintuan-tag")},K0)}else if(H0===3){E("view",{},(N,C)=>{if(C)L(N,"shelves-selection-tag")},L0)}},B0=(C,T,E,B)=>{E("image",{},(N,C)=>{if(C)L(N,"shelves-img");if(C)O(N,"mode","scaleToFill");if(C||K||!!(Z(x,"pic")||Z(Z(x,"pic"),"pic")||Z(Z(Z(x,"pic"),"pic"),"picUrl"))||undefined)O(N,"src",X(v).pic&&X(X(v).pic).pic&&X(X(X(v).pic).pic).picUrl)},C0);D0=X(v).purchase&&X(X(v).purchase).text?1:0;B(D0,E0);H0=X(v)._activePic?1:X(v).activityTagText?2:X(v).type===1?3:0;B(H0,I0)},P0,R0=(C,T)=>{C||K||!!(Z(x,"preTitleTag")||Z(Z(x,"preTitleTag"),"label"))||undefined?T(Y("["+Y(X(v).preTitleTag&&X(X(v).preTitleTag).label)+"]")):T()},Q0=(C,T,E)=>{if(P0===1){E("text",{},(N,C)=>{},R0)}},S0=(C,T)=>{C||K||Z(x,"title")?T(Y(X(v).title)):T()},O0=(C,T,E,B)=>{P0=X(v).preTitleTag?1:0;B(P0,Q0);E("text",{},(N,C)=>{},S0)},N0=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"shelves-name")},O0)},W0,Z0=(C,T)=>{C?T("¥"):T()},a0=(C,T)=>{C||K||Z(x,"salePrice")?T(Y(X(v).salePrice)):T()},Y0=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"label")},Z0);E("text",{},(N,C)=>{if(C)L(N,"price-num")},a0)},X0=(C,T,E)=>{if(W0===1){E("view",{},(N,C)=>{if(C)L(N,"cur-price")},Y0)}},b0,d0=(C,T)=>{var $A=0;C||K||Z(Z(Z(x,"promo"),$A),"name")?T(Y(X(X(X(v).promo)[$A]).name)):T()},c0=(C,T,E)=>{if(b0===1){E("view",{},(N,C)=>{if(C)L(N,"discounts")},d0)}},V0=(C,T,E,B)=>{W0=X(v).salePrice?1:0;B(W0,X0);var $A=0;var $B=0;b0=X(v).promo&&X(X(v).promo)[$A]&&X(X(X(v).promo)[$B]).name?1:0;B(b0,c0)},e0,g0=(C,T)=>{C||K||!!Z(x,"sale")||undefined?T(Y(" "+Y(X(v).sale)+" ")):T()},f0=(C,T,E)=>{if(e0===1){E("view",{},(N,C)=>{if(C)L(N,"sale-box__container")},g0)}},U0=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"cost-box__container")},V0);e0=X(v).sale?1:0;B(e0,f0)},h0,k0,n0,q0=(C,T)=>{C||K||!!Z(Z(x,"pinTuanModel"),"price")||undefined?T(Y("￥"+Y(X(X(v).pinTuanModel).price)+"/人")):T()},p0=(C,T,E)=>{C||K||!!Z(Z(x,"pinTuanModel"),"pinPersonNum")||undefined?T(Y(" "+Y(X(X(v).pinTuanModel).pinPersonNum)+"人团")):T();E("text",{},(N,C)=>{if(C)L(N,"high-light")},q0)},s0=(C,T)=>{C||K||!!Z(Z(x,"packageModel"),"avgPrice")||undefined?T(Y("￥"+Y(X(X(v).packageModel).avgPrice)+"/次")):T()},r0=(C,T,E)=>{C||K||!!Z(Z(x,"packageModel"),"packageDesc")||undefined?T(Y(" "+Y(X(X(v).packageModel).packageDesc))):T();E("text",{},(N,C)=>{if(C)L(N,"high-light")},s0)},u0=(C,T)=>{C||K||!!Z(Z(x,"prepayModel"),"prePayPrice")||undefined?T(Y("￥"+Y(X(X(v).prepayModel).prePayPrice))):T()},t0=(C,T,E)=>{C?T(" 预付"):T();E("text",{},(N,C)=>{if(C)L(N,"high-light")},u0)},v0=(C)=>{},o0=(C,T,E)=>{if(n0===1){E("view",{},(N,C)=>{},p0)}else if(n0===2){E("view",{},(N,C)=>{},r0)}else if(n0===3){E("view",{},(N,C)=>{},t0)}else{E("view",{},(N,C)=>{if(C)L(N,"empty-content")},v0)}},m0=(C,T,E,B)=>{n0=X(v).pinTuanModel&&X(X(v).pinTuanModel).pinPersonNum&&X(X(v).pinTuanModel).price?1:X(v).packageModel&&X(X(v).packageModel).avgPrice?2:X(v).prepayModel&&X(X(v).prepayModel).prePayPrice?3:0;B(n0,o0)},l0=(C,T,E)=>{if(k0===1){E("view",{},(N,C)=>{if(C)L(N,"text-tag")},m0)}},j0=(C,T,E,B)=>{k0=X(v).pinTuanModel||X(v).packageModel||X(v).prepayModel||X(v).showPackage?1:0;B(k0,l0)},i0=(C,T,E)=>{if(h0===1){E("view",{},(N,C)=>{if(C)L(N,"shelves-package-box")},j0)}},T0=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"shelves-cost-box")},U0);h0=X(v).pinTuanModel||X(v).packageModel||X(v).prepayModel||X(v).showPackage?1:0;B(h0,i0)},M0=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"shelves-base-info-wrap")},N0);E("view",{},(N,C)=>{if(C)L(N,"shelves-price-box")},T0)},A0=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"shelves-img-wrap")},B0);E("view",{},(N,C)=>{if(C)L(N,"shelves-detail-wrap")},M0)};E("view",{},(N,C)=>{if(C)L(N,"shelves-item");if(C)O(N,"ontap","itemTap");if(C||K||Z(x,"jumpUrl"))R.d(N,"url",X(v).jumpUrl);if(C||K||Z(x,"itemId"))R.d(N,"id",X(v).itemId)},A0)},t=(C,T,E,B,F)=>{F(D.goodsList,"{{item.itemId}}",U?U.goodsList:undefined,[0,"goodsList"],u)},e=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"prepaidTitle");if(C)O(N,"ontap","toMore");if(C)R.d(N,"type","1")},f);p=D.tabList&&X(D.tabList).length?1:0;B(p,q);E("view",{},(N,C)=>{if(C)L(N,"prepaidList")},t)},v,z=(C,T)=>{C||K||U.totalCount?T(Y(D.totalCount)):T()},y=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"moreText")},z)},x=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"moreText")},y)},w=(C,T,E)=>{if(v===1){E("view",{},(N,C)=>{if(C)L(N,"toMore");if(C)O(N,"ontap","toMore")},x)}},d=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"prepaidMain")},e);v=D.hasMore?1:0;B(v,w)},c=(C,T,E)=>{if(b===1){E("view",{},(N,C)=>{if(C)L(N,"prepaidInfo");if(C||K||!!Z(U.moduleConfig,"margin")||undefined)R.y(N,"margin:"+Y(X(D.moduleConfig).margin))},d)}},a=(C,T,E,B)=>{b=D.showModule&&D.show?1:0;B(b,c)};;return {C:a,B:A}};return Object.assign(function(R){return H[R]},{_:H})})(),}});;__wxRoute = "mt/components/shop-prepaid/shop-prepaid";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/shop-prepaid/shop-prepaid.js";define("mt/components/shop-prepaid/shop-prepaid.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/objectSpread2"),e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js"),a=require("../../../npm/@mtfe/mt-weapp-city/index.js"),r=require("../../../utils/cat.js"),i=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),o=i,s=getApp(),d=require("../../../utils/lx.js"),n="b_7o2d0bv6",c="b_4szn8kgp",l="b_wj6jp8p7",u="b_lu1fqilk",p="b_ue3z7zy9",h="b_v5mv2zbs",m="b_k9glwn50",f="/api/dzviewscene/productshelf/dzproductshelf",g="/api/dzviewscene/productshelf/dzshelfproducts";Component({behaviors:[],properties:{poi:{type:null,observer:"_shopOptionsChange"},moduleConfig:{type:Object},cateInfo:{type:null,observer:"_isShowModule"}},data:{windowWidth:i.getSystemInfoSync().windowWidth,tabScrollLeft:0,cityId:1,shopId:0,title:"精选商品",tabList:[],activeTab:0,activeTabName:"",goodsList:[],totalCount:0,hasMore:!1,cardListUrl:"",showModule:!1,Observer:null,show:!1,lxRecord:{},mtlm:null==getApp().getMtlmParams()?"":getApp().getMtlmParams()},ready:function(){},detached:function(){this.data.Observer&&this.data.Observer.disconnect()},methods:{_isShowModule:function(){var t=this,e=[22,20423].every((function(e){return t.data.cateInfo.includes(e)}));this.setData({show:e})},changeTab:function(t){var e=t.currentTarget.dataset.tab,a=t.detail.x,r=t.currentTarget.offsetLeft+a-this.data.windowWidth/2-30;r>t.currentTarget.offsetLeft&&(r=r-this.data.windowWidth/2-30),this.setData({activeTab:e.filterBtnId,activeTabName:e.extra,tabScrollLeft:r}),this.data.lxRecord={},d.moduleClick(c,{poi_id:this.data.shopId,title:e.extra}),this._getGoodList(e.filterBtnId,e.extra)},_getTabList:function(a){var i=this;return(0,e.request)({url:this._getDomain()+f,data:a}).then((function(e){if(e&&e.data&&200==e.data.code){var a=e.data.msg&&e.data.msg.shelfComponent,o=a.filter&&a.filter.filterBtns||[],s=a.filterIdAndProductAreas&&a.filterIdAndProductAreas[0]&&a.filterIdAndProductAreas[0].productAreas&&a.filterIdAndProductAreas[0].productAreas[0]&&a.filterIdAndProductAreas[0].productAreas[0]||[];if(o.length&&(i.setData({activeTab:o[0].filterBtnId,activeTabName:o[0].extra,title:o[0].extra,tabList:o,showModule:!0}),d.moduleView(n,{poi_id:a.shopid})),s&&s.itemArea&&s.itemArea.productItems&&s.itemArea.productItems.length){var c=s.itemArea.productItems.map((function(e){var a=i._getTags(e);return t(t({},e),a)}));i.setData({goodsList:c,totalCount:s.more&&s.more.text,hasMore:s.more&&s.more.jumpUrl,cardListUrl:s.more&&s.more.jumpUrl}),i.intersectionObserver()}}else i.setData({showModule:!1}),r.owl.error.addError("goodTab error",JSON.stringify(e.statusCode))})).catch((function(){i.setData({showModule:!1})}))},_getGoodList:function(a,r,i,o){var n=this,c={shopid:i||this.data.shopId,cityid:o||this.data.cityId,extra:r||"推荐",filterbtnid:a||200122528,token:s.globalData.token||"",platform:202,pagesource:"mtlm=".concat(this.data.mtlm)};return(0,e.request)({url:this._getDomain()+g,query:c}).then((function(e){if(e&&e.data&&200==e.data.code){var a=e.data.msg&&e.data.msg.productAreas&&e.data.msg.productAreas[0],r=a.itemArea&&a.itemArea.productItems||[];if(r.length){var o=r.map((function(e){var a=n._getTags(e);return t(t({},e),a)}));n.setData({goodsList:o,totalCount:a.more&&a.more.text,hasMore:a.more&&a.more.text,cardListUrl:a.more&&a.more.jumpUrl}),n.intersectionObserver()}a.hasMore&&d.moduleView(p,{poi_id:i||n.data.shopId})}else n.setData({showModule:!1}),n.fire("goodList error",c,e)})).catch((function(t){n.fire("goodList error",c,t),n.setData({showModule:!1})}))},_shopOptionsChange:function(t){var e=this;if(t){var r={shopid:t,token:s.globalData.token||"",platform:202,pagesource:"mtlm=".concat(this.data.mtlm)};(0,a.getCityInfo)().then((function(t){var a={cityId:t.id,cityid:t.id};a&&a.cityId&&(r.cityid=a.cityId),e.setData({cityId:r.cityid,shopId:r.shopid}),e._getTabList(r)}))}},itemTap:function(t){var e=t.currentTarget.dataset.id;d.moduleClick(u,{poi_id:this.data.shopId,productid:e,alliance:this.data.mtlm});var a=t.currentTarget.dataset.url;a&&o.navigateTo({url:a})},toMore:function(t){var e=this.data.cardListUrl;1==t.currentTarget.dataset.type?d.moduleClick(h,{poi_id:this.data.shopId}):d.moduleClick(m,{poi_id:this.data.shopId}),o.navigateTo({url:e})},launchAppError:function(t){console.log("launchAppError",t),this.data.launchFailUrl&&o.navigateTo({url:this.data.launchFailUrl})},_getDomain:function(){return"https://mapi.dianping.com"},intersectionObserver:function(){var t=this,e=this.data.observe;e||(e=this.createIntersectionObserver({thresholds:[0,.2,.3,.9,1],observeAll:!0}).relativeToViewport(),this.data.observer=e),e.observe(".shelves-item",(function(e){e.intersectionRatio>=0&&!t.data.lxRecord[e.dataset.id]&&(d.moduleView(l,{poi_id:t.data.shopId,productid:e.dataset.id,alliance:t.data.mtlm}),t.data.lxRecord[e.dataset.id]=!0)}))},fire:function(t,e,a){r.owl.error.addError(t,a,!0),this.triggerEvent("error",{key:t,params:e,result:a})},_checkHeight:function(t,e,a){return!!(a.packageModel||a.pinTuanModel||a.prepayModel)||(!((e+1)%2==0||!t[e+1]||!(t[e+1].packageModel||t[e+1].pinTuanModel||t[e+1].prepayModel))||!((e+1)%2!=0||!t[e-1]||!(t[e-1].packageModel||t[e-1].pinTuanModel||t[e-1].prepayModel)))},_checkPriceWidth:function(t){return!(t.price&&t.discountDesc&&t.discountDesc.length+t.price.length>13)&&!(t.price&&t.marketPrice&&t.marketPrice.length+t.price.length>17)},_getTags:function(t){var e={};return t&&t.pic&&t.pic.floatTags&&t.pic.floatTags.forEach((function(t){1===t.position?e._activePic=t.icon&&t.icon.picUrl:2===t.position||3===t.position||4===t.position||t.position})),e}}});
},{isPage:false,isComponent:true,currentFile:'mt/components/shop-prepaid/shop-prepaid.js'});require("mt/components/shop-prepaid/shop-prepaid.js");$gwx16_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_43 || [];
function gz$gwx16_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_43=true;
var x=['./mt/components/voucher/voucher.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_43_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/components/voucher/voucher.wxml'] = [$gwx16_XC_43, './mt/components/voucher/voucher.wxml'];else __wxAppCode__['mt/components/voucher/voucher.wxml'] = $gwx16_XC_43( './mt/components/voucher/voucher.wxml' );
	;__wxRoute = "mt/components/voucher/voucher";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/voucher/voucher.js";define("mt/components/voucher/voucher.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{item:{type:Object},selected:{type:null},nobtn:{type:Boolean}},attached:function(){var e=Object.assign({},this.properties.item);this.properties.item.discountDesc&&"¥"===this.properties.item.discountDesc[0]&&(e.discountDesc=this.properties.item.discountDesc.substring(1),e.prefix="¥"),this.setData({voucherInfo:e})},data:{voucherInfo:{}},methods:{selectAndBack:function(e){var t=e.currentTarget.dataset,s=t.code,i=t.url;this.triggerEvent("selectAndBack",{code:s,url:i})}}});
},{isPage:false,isComponent:true,currentFile:'mt/components/voucher/voucher.js'});require("mt/components/voucher/voucher.js");$gwx16_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_44 || [];
function gz$gwx16_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cityPick'])
Z([3,'cityShow'])
Z([3,'citySearchClick'])
Z([3,'citySearchResShow'])
Z([[7],[3,'cityData']])
Z([[7],[3,'initCb']])
Z([[7],[3,'startGetData']])
Z([[7],[3,'startInitView']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_44=true;
var x=['./mt/pages/city/city.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_44_1()
var hE5=_mz(z,'mt-weapp-cityPick',['bind:cityPick',0,'bind:cityShow',1,'bind:searchClick',1,'bind:searchResShow',2,'config',3,'initCb',4,'startGetData',5,'startInitView',6],[],e,s,gg)
_(r,hE5)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/pages/city/city.wxml'] = [$gwx16_XC_44, './mt/pages/city/city.wxml'];else __wxAppCode__['mt/pages/city/city.wxml'] = $gwx16_XC_44( './mt/pages/city/city.wxml' );
	;__wxRoute = "mt/pages/city/city";__wxRouteBegin = true;__wxAppCurrentFile__="mt/pages/city/city.js";define("mt/pages/city/city.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,i=require("../../../@babel/runtime/helpers/interopRequireWildcard").default,t=require("../../../@babel/runtime/helpers/objectSpread2"),n=require("../../../@babel/runtime/helpers/slicedToArray"),r=i(require("../../../npm/@mtfe/mt-weapp-city/index.js")),a=require("../../../index/pages/city/config.js"),o=i(require("../../../utils/pt-report.js")),c=(require("../../../npm/@mtfe/archer/dist/es6/index.js").page,require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0})),u=require("../../../npm/@mtfe/mt-weapp-monitor/lib/index.js").default.getInstance().page,m=require("../../../utils/lx.js"),d=getApp();u({data:{initCb:function(){o.reduceAction("city_render",{type:"render",val:1})},startGetData:function(){},startInitView:function(){}},onLoad:function(e){var i=this,t=e.key;o.recordAction("city_render",{type:"render",tags:{key:t||"mt"}}),t&&a.config[t]?this.setData({cityData:a.config[t],key:t}):Promise.all([r.getCityInfo(),r.getLocalCity()]).then((function(e){var t=n(e,2),r=t[0],a=t[1];i.setData({key:"mt",cityData:{isShowSearch:!0,isShowCurrent:!0,currentCity:{id:r.id,name:r.name,lat:r.lat,lng:r.lng},isShowRecent:!0,recentStorage:"mt-recent-City",isShowHot:!0,hotCityList:[],totalCityList:[],localCity:a}})}))},onShow:function(){e=+new Date-0;var i=getCurrentPages();i&&i.length>=2&&("index/pages/mt/mt"===i[i.length-2].route&&(this.innerSource=!0));d.lxPvReport("c_369augie",{custom:{inner_source:this.innerSource}})},onHide:function(){o.pageHideReduce(),m.pageDisappear({duration:+new Date-e})},onUnload:function(){o.pageHideReduce(),m.pageDisappear({duration:+new Date-e})},cityPick:function(e){var i=this,n=e.detail,u=n,s=u.bid,_=u.valLab;o.recordAction("city_click",{type:"navigate",tags:{key:this.data.key}}),"mt"===this.data.key?r.getLocalCity().then((function(e){Number(e.id)===Number(n.id)&&(n=e),m.set("cityid",n.id),r.setCityInfo(n,{timestamp:Date.now()}),d.event.emit("cityChange",n);try{["b_group_levm4mp1_mc","b_group_0r6vnilj_mc"].indexOf(s)>=0&&m.setTag("group",{c_369augie:{bid:s}}),m.moduleClick(s,t(t({},_),{},{inner_source:i.innerSource}))}catch(e){console.warn("城市点击埋点失败",e)}c.navigateBack()})):a.state.resolve(n)},citySearchClick:function(){m.moduleClick("b_group_4iihohkw_mc",{inner_source:this.innerSource})},citySearchResShow:function(e){var i=this,t=e.detail,n=t.cityList,r=void 0===n?[]:n,a=t.currentCity;r.forEach((function(e){m.moduleView("b_group_levm4mp1_mv",{item_id:e.cityId,item_name:e.cityName,front_city_id:a.id,front_city_name:a.name,inner_source:i.innerSource})}))},cityShow:function(e){var i=e.detail,t=i.isShowSearch,n=i.currentCity,r=i.isShowRecent,a=i.isShowHot;t&&m.moduleView("b_group_4iihohkw_mv",{inner_source:this.innerSource}),m.moduleView("b_group_0r6vnilj_mv",{item_id:n.id,item_name:n.name,front_city_id:n.id,front_city_name:n.name,inner_source:this.innerSource}),r&&m.moduleView("b_group_etxb9a1w_mv",{item_id:n.id,item_name:n.name,front_city_id:n.id,front_city_name:n.name,inner_source:this.innerSource}),a&&m.moduleView("b_group_1yqvsvhl_mv",{item_id:n.id,item_name:n.name,front_city_id:n.id,front_city_name:n.name,inner_source:this.innerSource}),m.moduleView("b_group_m0ktjby8_mv",{item_id:n.id,item_name:n.name,front_city_id:n.id,front_city_name:n.name,inner_source:this.innerSource})},_eConfig:{fcp:[],fst:[],tti:["data.initCb"],times:{complete:"cityPick",getData:"data.startGetData",initView:"data.startInitView"}}});
},{isPage:true,isComponent:true,currentFile:'mt/pages/city/city.js'});require("mt/pages/city/city.js");$gwx16_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_45 || [];
function gz$gwx16_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_45=true;
var x=['./mt/pages/collections/collections.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_45_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/pages/collections/collections.wxml'] = [$gwx16_XC_45, './mt/pages/collections/collections.wxml'];else __wxAppCode__['mt/pages/collections/collections.wxml'] = $gwx16_XC_45( './mt/pages/collections/collections.wxml' );
	;__wxRoute = "mt/pages/collections/collections";__wxRouteBegin = true;__wxAppCurrentFile__="mt/pages/collections/collections.js";define("mt/pages/collections/collections.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=require("../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),t=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,o=require("../../../utils/util.js"),i=require("../../../utils/pt-report.js").reportAction,n=getApp();t({onLoad:function(t){try{i("collectionList_notfound_redirect",1);var s=(getCurrentPages()||[]).map((function(e){return e&&e.route||""}));n&&n.mtLogger&&n.mtLogger.info({message:"collectionList_notfound_redirect",extraInfo:JSON.stringify(s)})}catch(e){console.warn(e)}r.redirectTo({url:o.formatUrl("/pt-skyline/collections/collections",e(e({},t),{},{redirectFromNotFound:1}))})}});
},{isPage:true,isComponent:true,currentFile:'mt/pages/collections/collections.js'});require("mt/pages/collections/collections.js");__wxCodeSpace__.batchAddCompiledTemplate(function(G,R,D,Q,gdc,X,Y,Z,RG={}){var P=RG.P||function(a){return typeof a==='function'?a:()=>{}};return {'mt/pages/comment/comment':(()=>{var H={};var S;var I=(P)=>{if(!S)S=Object.assign({},H);return S[P]};H[""]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={},K=U===true,b=(C)=>{},e=(C,f,g,h,i,j,T,E)=>{var l=(C,T)=>{C||K||Z(h,"tag")?T(Y(X(f).tag)):T()},m,o=(C,T)=>{C||K||!!Z(h,"total")||undefined?T(Y("("+Y(X(f).total)+")")):T()},n=(C,T,E)=>{if(m===1){E("text",{},(N,C)=>{},o)}},p,r=(C,T)=>{C||K||!!U.total||undefined?T(Y("("+Y(D.total)+")")):T()},q=(C,T,E)=>{if(p===1){E("text",{},(N,C)=>{},r)}},s,u=(C,T)=>{C||K||!!Z(h,"total")||undefined?T(Y("("+Y(X(f).total)+")")):T()},t=(C,T,E)=>{if(s===1){E("text",{},(N,C)=>{},u)}},k=(C,T,E,B)=>{E("text",{},(N,C)=>{if(C)R.y(N,"margin-right: 8rpx")},l);m=X(f).type!==4&&X(f).type!==1&&X(f).total> -1?1:0;B(m,n);p=X(f).type===1&&!!D.total?1:0;B(p,q);s=X(f).type===1&&!D.total&&X(f).total> -1?1:0;B(s,t)};E("view",{},(N,C)=>{var $A=D.activeType==X(f).type;if(C||K||!!(U.activeType||Z(h,"type")||($A?undefined:undefined))||undefined)L(N,"tag-item "+Y($A?"tag-active":""));if(C)O(N,"bindtap","checkTab");if(C||K||Z(h,"type"))R.d(N,"type",X(f).type)},k)},d=(C,T,E,B,F)=>{F(D.commentsTags,"{{index}}",U?U.commentsTags:undefined,[0,"commentsTags"],e)},g=(C,h,i,j,k,l,T,E)=>{var n,q,t=(C,u,v,w,x,y,T,E,B)=>{var z,B0=(C,T)=>{C||K||!!(Z(w,"tag")||Z(w,"count"))||undefined?T(Y(" "+Y(X(u).tag)+" "+Y(X(u).count)+" ")):T()},A0=(C,T,E)=>{if(z===1){E("view",{},(N,C)=>{var $A=D.currentTag==X(u).tag;var $B=X(u).isPositive==1;if(C||K||!!(U.currentTag||Z(w,"tag"))||($A?undefined:!!Z(w,"isPositive")||($B?undefined:undefined)))L(N,$A?"fb-tag-active":$B?"fb-tag":"fb-tag-2");if(C)O(N,"bindtap","tapTag");if(C||K||Z(w,"tag"))R.d(N,"tag",X(u).tag)},B0)}};z=v<10?1:0;B(z,A0)},s=(C,T,E,B,F)=>{F(D.tags,"{{index}}",U?U.tags:undefined,[0,"tags"],t)},r=(C,T,E)=>{if(q===1){E("view",{},(N,C)=>{if(C)L(N,"feedback-tags-2")},s)}},u=(C,v,w,x,y,z,T,E)=>{var C0=(C)=>{},B0=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"fb-user-avatar");if(C||K||Z(x,"avatarUrl"))O(N,"src",X(v).avatarUrl)},C0)},G0,I0=(C)=>{},H0=(C,T,E)=>{if(G0===1){E("image",{},(N,C)=>{if(C)L(N,"vip-icon");if(C||K||Z(x,"userGradeIconUrl"))O(N,"src",X(v).userGradeIconUrl);if(C)O(N,"mode","heightFix")},I0)}},F0=(C,T,E,B)=>{C||K||!!Z(x,"userName")||undefined?T(Y(" "+Y(X(v).userName)+" ")):T();G0=X(v).platform===2&&X(v).userGradeIconUrl?1:0;B(G0,H0)},J0=(C,T)=>{C||K||Z(x,"modifyTime")?T(Y(X(v).modifyTime)):T()},K0,M0=(C)=>{},L0=(C,T,E)=>{if(K0===1){E("image",{},(N,C)=>{if(C)L(N,"icon-quality");if(C)O(N,"src","https://p0.meituan.net/wxapp/d980f29e840a429a78d5638f74fa7f648311.png")},M0)}},E0=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"fb-user-info")},F0);E("text",{},(N,C)=>{if(C)L(N,"fb-time")},J0);K0=X(v).isQuality?1:0;B(K0,L0)},P0=(C,Q0,R0,S0,T0,U0,T,E,B)=>{var V0,X0=(C)=>{},W0=(C,T,E)=>{if(V0===1){E("image",{},(N,C)=>{if(C)L(N,"score-star-icon");if(C)O(N,"src","https://p1.meituan.net/wxapp/d2424cf1c17dfe0194206f5670247b681138.png")},X0)}},Y0,a0=(C)=>{},Z0=(C,T,E)=>{if(Y0===1){E("image",{},(N,C)=>{if(C)L(N,"score-star-icon");if(C)O(N,"src","https://p0.meituan.net/wxapp/f719afccda6d34ae9b716b1020a0c3341138.png")},a0)}},b0,d0=(C)=>{},c0=(C,T,E)=>{if(b0===1){E("image",{},(N,C)=>{if(C)L(N,"score-star-icon");if(C)O(N,"src","https://p0.meituan.net/wxapp/0c285c4ec3d18919ee1141e4f123fd7c1026.png")},d0)}};V0=Q0===1?1:0;B(V0,W0);Y0=Q0===2?1:0;B(Y0,Z0);b0=Q0===0?1:0;B(b0,c0)},O0=(C,T,E,B,F)=>{F(X(v).starArr,"{{index}}",U?Z(x,"starArr"):undefined,[...z,"starArr"],P0)},Q0,S0=(C,T)=>{var $A=X(v).platform===1;C||K||!!(Z(x,"platform")||($A?undefined:undefined))||undefined?T(Y(" "+Y($A?"大众点评网友":"")+" ")):T()},R0=(C,T,E)=>{if(Q0===1){E("text",{},(N,C)=>{if(C)L(N,"fb-source")},S0)}},N0=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"star-container")},O0);Q0=D.showType==="food"?1:0;B(Q0,R0)},T0=(C,T)=>{C||K||!!Z(x,"commentBody")||undefined?T(Y(" "+Y(X(v).commentBody)+" ")):T()},V0=(C,W0,X0,Y0,Z0,a0,T,E,B)=>{var b0,d0=(C)=>{},c0=(C,T,E)=>{if(b0===1){E("image",{},(N,C)=>{if(C)L(N,"fb-share-img");if(C)O(N,"bindtap","showFeedbackImg");if(C||K||Z(Y0,"url"))O(N,"src",X(W0).url);if(C||K||Z(Y0,"url"))R.d(N,"url",X(W0).url);if(C||K||!!(Z(j,"type")||y)||undefined)R.d(N,"index",Y(X(h).type-1)+","+Y(w))},d0)}};b0=X0<4?1:0;B(b0,c0)},W0,Y0=(C,T)=>{C||K||!!Z(Z(x,"pics"),"length")||undefined?T(Y(" "+Y(X(X(v).pics).length)+" ")):T()},X0=(C,T,E)=>{if(W0===1){E("view",{},(N,C)=>{if(C)L(N,"img-count")},Y0)}},U0=(C,T,E,B,F)=>{F(X(v).pics,"{{index}}",U?Z(x,"pics"):undefined,[...z,"pics"],V0);W0=X(X(v).pics).length>4?1:0;B(W0,X0)},a0=(C,T)=>{C||K||!!Z(x,"readCount")||undefined?T(Y("浏览"+Y(X(v).readCount))):T()},c0=(C)=>{},d0=(C,T)=>{var $A=X(v).voteCount==0;C||K||!!(Z(x,"voteCount")||($A?undefined:Z(x,"voteCount")))||undefined?T(Y(" "+Y($A?"赞":X(v).voteCount)+" ")):T()},b0=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"vote-icon");var $A=X(v).isVoted;if(C||K||!!Z(x,"isVoted")||($A?undefined:undefined))O(N,"src",$A?"https://p1.meituan.net/wxapp/576decd2bade25a738d55c0c275d2846747.png":"https://p1.meituan.net/wxapp/2f4d9e19438a5e53f4085d186adad4441049.png")},c0);E("text",{},(N,C)=>{if(C)L(N,"fb-like-text")},d0)},Z0=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"read-count")},a0);E("view",{},(N,C)=>{if(C)L(N,"fb-like");if(C)O(N,"bindtap","voteGood");if(C||K||Z(x,"isVoted"))R.d(N,"voted",X(v).isVoted);if(C||K||!!(Z(j,"type")||y)||undefined)R.d(N,"index",Y(X(h).type-1)+","+Y(w));if(C||K||Z(x,"reviewId"))R.d(N,"id",X(v).reviewId)},b0)},D0=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"fb-user-name")},E0);E("view",{},(N,C)=>{if(C)L(N,"fb-score")},N0);E("text",{},(N,C)=>{var $A=!X(v).flod;var $B=!X(v).flod;if(C||K||!!(Z(x,"flod")||($A?U.renderer:undefined)||Z(x,"flod")||($B?undefined:undefined))||undefined)L(N,"fb-content "+Y($A?D.renderer:"")+" "+Y($B?"two-line-elip":""));var $C=!X(v).flod;if(C||K||!!Z(x,"flod")||($C?undefined:undefined))O(N,"max-lines",$C?6:100);if(C)O(N,"bindtap","commentFlod");if(C||K||y)R.d(N,"index",w)},T0);E("view",{},(N,C)=>{if(C)L(N,"fb-user-share-img")},U0);E("view",{},(N,C)=>{if(C)L(N,"fb-bottom")},Z0)},A0=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"fb-user-img")},B0);E("view",{},(N,C)=>{if(C||K||!!U.renderer||undefined)L(N,"fb-user-feedback "+Y(D.renderer))},D0)};E("view",{},(N,C)=>{if(C)L(N,"feedback-item")},A0)},v,x=(C,T)=>{var $A=X(h).loadCompleted;C||K||!!(Z(j,"loadCompleted")||($A?undefined:undefined))||undefined?T(Y(" "+Y($A?"没有更多了":"载入中...")+" ")):T()},w=(C,T,E)=>{if(v===1){E("view",{},(N,C)=>{if(C)L(N,"loadding-text")},x)}},p=(C,T,E,B,F)=>{q=X(D.tags).length>0&&D.activeType==1?1:0;B(q,r);F(X(h).comments,"{{commentIndex}}",U?Z(j,"comments"):undefined,[...l,"comments"],u);v=X(X(h).comments).length>9?1:0;B(v,w)},o=(C,T,E)=>{if(n===1){E("scroll-view",{},(N,C)=>{if(C)L(N,"poi-album-list");if(C||K||!!U.albumHeigh||undefined)R.y(N,"height: "+Y(D.albumHeigh)+"px");if(C)O(N,"type","list");if(C)O(N,"scroll-y",true);if(C)O(N,"bindscrolltolower","addComments");if(C)O(N,"enable-back-to-top",true);if(C||K||Z(j,"type"))R.d(N,"type",X(h).type)},p)}},y,A0=(C,T)=>{C?T("没有相关评价"):T()},z=(C,T,E)=>{if(y===1){E("view",{},(N,C)=>{if(C)L(N,"none-comments")},A0)}},m=(C,T,E,B)=>{n=X(h).total>0?1:0;B(n,o);y=X(h).total===0?1:0;B(y,z)};E("swiper-item",{},(N,C)=>{},m)},f=(C,T,E,B,F)=>{F(D.commentsTags,"{{index}}",U?U.commentsTags:undefined,[0,"commentsTags"],g)},c=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"comments-tags")},d);E("swiper",{},(N,C)=>{if(C||K||!!U.albumHeigh||undefined)R.y(N,"height: "+Y(D.albumHeigh)+"px");if(C)O(N,"bindchange","swiperChange");if(C||K||!!U.activeType||undefined)O(N,"current",D.activeType-1)},f)},a=(C,T,E)=>{E("nav-bar",{},(N,C)=>{if(C)O(N,"title","用户评价");if(C)R.i(N,"nav-bar")},b);E("view",{},(N,C)=>{if(C)L(N,"comments")},c)};;return {C:a,B:A}};return Object.assign(function(R){return H[R]},{_:H})})(),}});;__wxRoute = "mt/pages/comment/comment";__wxRouteBegin = true;__wxAppCurrentFile__="mt/pages/comment/comment.js";define("mt/pages/comment/comment.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,a=require("../../../@babel/runtime/helpers/toConsumableArray"),o=e(require("../../../utils/skyline-performance.js")),n=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),s=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,c=require("../../../utils/util.js"),i=require("../../../config.js"),m=getApp(),r="",d=!1,g="",u="",l=!1,f=!1;s({data:{renderer:"webview",activeIndex:"",albumHeigh:n.getSystemInfoSync().windowHeight-50,activeType:1,tags:[],currentTag:"",showType:"",commentsTags:[{tag:"全部",type:1,comments:[],total:-1,offset:0,loadCompleted:!1},{tag:"晒图",type:2,comments:[],total:-1,offset:0,loadCompleted:!1},{tag:"低分",type:3,comments:[],total:-1,offset:0,loadCompleted:!1},{tag:"最新",type:4,comments:[],total:-1,offset:0,loadCompleted:!1}]},onLoad:function(e){this.perfInstance=new o.default(this,{route:"mt/pages/comment/comment",renderer:this.renderer,modules:["nav-bar",[".feedback-item",".feedback-tags-2"]],timeout:1e4,ptReportKey:"comment-render-skyline",perfKey:"page-comment-render"}),t=e.id,console.log("windowHeight",n.getSystemInfoSync().windowHeight),console.log("albumHeigh",this.data.albumHeigh);var a=e.isFromWriteDpMiniProgram,s=e.showType||"",c=e.currentTag,m=void 0===c?"":c,r=e.total,d=void 0===r?"":r,l=e.type,f=void 0===l?"poi":l;switch(this.setData({currentTag:m,total:d,activeType:a?4:1,showType:s,renderer:this.renderer}),f){case"poi":g=i.commentsApi,u=i.commentPoiTagsApi;break;case"deal":g=i.commentsDealApi,u=i.commentDealTagsApi}n.showLoading({title:"加载中",mask:!0}),this.getTags(t,s),this.getComment({type:1},s),this.getComment({type:2},s),this.getComment({type:3},s),this.getComment({type:4},s)},onReady:function(){},onShow:function(){m.lxPvReport(c.getCid())},onUnload:function(){this.perfInstance.onPageHide()},showFeedbackImg:function(t){var e=t.currentTarget.dataset.index;if("string"==typeof e){var a=e.split(","),o=t.currentTarget.dataset.url,s=+a[0],c=+a[1];n.previewImage({_mt:{sceneToken:"pt-6cc65e4bf0173693"},current:o,urls:this.data.commentsTags[s].comments[c].picUrls})}},hideFbImgModal:function(){this.setData({hideFbBigImgs:!1})},getTags:function(t){var e=this;c.request({url:"".concat(u).concat(t,"/commenttags?isFusion=true"),mtsi:!0,success:function(t){var a=t.data;e.setData({tags:a})}})},checkTab:function(t){var e=t.currentTarget.dataset.type;e===this.data.activeType||f||(f=!0,this.setData({activeType:e},(function(){f=!1})))},swiperChange:function(t){var e=t.detail.current+1;e===this.data.activeType||f||(f=!0,this.setData({activeType:e},(function(){f=!1})))},addComments:function(t){var e=t.currentTarget.dataset.type,a=this.data.showType;d||(d=!0,this.getComment({type:e,fromStart:!1},a,(function(){setTimeout((function(){d=!1}),1e3)})))},tapTag:function(e){var o=this,s=this,i=this.data.showType;n.showLoading({title:"数据加载中",mask:!0});var d=e.currentTarget.dataset.tag;if(d==this.data.currentTag)return this.setData({currentTag:""}),r="".concat(g).concat(t,"/comments?isFusion=true"),void this.getComment({type:1,fromStart:!0},i,(function(){var t=o.data.commentsTags;t[0].loadCompleted=!1,o.setData({commentsTags:t})}));r="".concat(g).concat(t,"/tag/").concat(encodeURI(d),"/comments?isFusion=true");var u={offset:0,limit:10,id:t,sortType:2,type:1,userId:m.globalData.userId||""};c.request({url:r,mtsi:!0,data:u,success:function(t){var e=t.data;if(!e)return n.hideLoading(),void m.showErrTip("数据读取失败,请重试");e.comments&&e.comments.forEach((function(t){var e=t.star/10;t.starArr=c.getScoreArr(e),t.commentBody=t.commentBody&&t.commentBody.replace(/\n/g,""),t.modifyTime=c.formatDate(new Date(t.modifyTime),"-"),t.picUrls=t.pics.map((function(t){return t.url}))}));var o=s.data.commentsTags;o[0].loadCompleted=!1,o[0].comments=a(e.comments),o[0].offset=10,s.setData({commentsTags:o,currentTag:d},(function(){n.hideLoading()}))},fail:function(){n.hideLoading(),m.showErrTip("数据读取失败,请重试")}})},voteGood:function(e){var a=this,o=m.globalData.token,s=e.currentTarget.dataset.id,r=e.currentTarget.dataset.index.split(","),d=+r[0]+1;try{n.canIUse("vibrateShort")&&n.vibrateShort({type:"light"})}catch(t){console.log(t)}function g(t){if(!0!==l){l=!0,a.timeout=setTimeout((function(){l=!1}),1e3);var e=a.data.commentsTags,m=(t?t.comments:e[+r[0]].comments)[+r[1]].isVoted;e[+r[0]].comments[+r[1]].isVoted=!m;var d=m?"".concat(i.votegoodApi).concat(s,"/cancelvotegood"):"".concat(i.votegoodApi).concat(s,"/votegood");c.request(d,{data:{id:s,token:o}}).then((function(t){if(1==t.data){console.log("isVoted",m);var o=e[+r[0]].comments[+r[1]].voteCount-1;m?e[+r[0]].comments[+r[1]].voteCount=o>=0?o:0:e[+r[0]].comments[+r[1]].voteCount+=1,a.setData({commentsTags:e},(function(){a.timeout&&clearTimeout(a.timeout),l=!1}))}})).catch((function(){n.showModal({title:"似乎出现问题了",content:"请检查当前网络状况",showCancel:!1})}))}}o?g():m.login((function(){o=m.globalData.token,a.getTags(t),a.getComment({type:1,fromStart:!0,limit:a.data.commentsTags[+r[0]].comments.length},(function(t){1==d&&g(t)})),a.getComment({type:2,fromStart:!0,limit:a.data.commentsTags[+r[0]].comments.length},(function(t){2==d&&g(t)})),a.getComment({type:3,fromStart:!0,limit:a.data.commentsTags[+r[0]].comments.length},(function(t){3==d&&g(t)})),a.getComment({type:4,fromStart:!0,limit:a.data.commentsTags[+r[0]].comments.length},(function(t){4==d&&g(t)}))}))},commentFlod:function(t){var e=+t.currentTarget.dataset.index,a=this.data.commentsTags,o=this.data.activeType;a[o-1]&&a[o-1].comments&&(a[o-1].comments[e].flod=!a[o-1].comments[e].flod),this.setData({commentsTags:a})},getComment:function(e,o,s){var i=this,d=e.fromStart,u=void 0!==d&&d,l=e.type,f=e.limit,p=void 0===f?10:f,h=this,T=this.data.commentsTags[l-1],y=h.data.commentsTags,v=y[l-1].comments,w={offset:u?0:T.offset,limit:p,id:t,userId:m.globalData.userId||"",isFusion:!0};switch(0===w.offset&&n.showLoading({title:"数据加载中",mask:!0}),l){case 1:w.sortType=2,w.type=1,r=h.data.currentTag?"".concat(g).concat(t,"/tag/").concat(encodeURI(h.data.currentTag),"/comments"):"".concat(g).concat(t,"/comments");break;case 2:w.hasPic=!0,w.type=4,r="".concat(g).concat(t,"/comments");break;case 3:w.starRange="10,20",w.type=3,r="".concat(g).concat(t,"/comments");break;case 4:w.sortType=1,w.type=3,r="".concat(g).concat(t,"/comments")}c.request({url:r,mtsi:!0,data:w}).then((function(t){var e=t.data;if(!e)return n.hideLoading(),void m.showErrTip("数据读取失败,请重试");e.comments&&e.comments.forEach((function(t){var e=t.star/10;t.starArr=c.getScoreArr(e),t.commentBody=t.commentBody&&t.commentBody.replace(/\n/g,""),t.modifyTime=c.formatDate(new Date(t.modifyTime),"-"),t.picUrls=t.pics.map((function(t){return t.url})),"https://www.dpfile.com/ugc/user/anonymous.png"!==t.avatarUrl&&t.avatarUrl||(t.avatarUrl="https://p0.meituan.net/travelcube/92179d61ccef0509fe9df8d71b8db183251897.png@120w_120h_1e_1c")})),y[l-1].comments=u?a(e.comments):[].concat(a(v),a(e.comments)),v&&0===v.length&&(y[l-1].total=e.total),e.comments&&0===e.comments.length?y[l-1].loadCompleted=!0:y[l-1].loadCompleted=!1,y[l-1].offset+=10;try{i.perfInstance.beforeSetData(),h.setData({commentsTags:y},(function(){n.hideLoading(),i.perfInstance.afterSetData();var e=h.data.commentsTags.some((function(t){return t.comments&&t.comments.length>0}));!i._firstLoaded&&e&&(i.perfInstance.observeIntersection(),i._firstLoaded=!0),s&&s.call(h,t.data)}))}catch(e){i.perfInstance.reportError(e),s&&s.call(h,t.data)}})).catch((function(){n.hideLoading(),m.showErrTip("数据读取失败,请重试")}))}});
},{isPage:true,isComponent:true,currentFile:'mt/pages/comment/comment.js'});require("mt/pages/comment/comment.js");$gwx16_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_46 || [];
function gz$gwx16_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_46=true;
var x=['./mt/pages/deal/deal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_46_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_46";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/pages/deal/deal.wxml'] = [$gwx16_XC_46, './mt/pages/deal/deal.wxml'];else __wxAppCode__['mt/pages/deal/deal.wxml'] = $gwx16_XC_46( './mt/pages/deal/deal.wxml' );
	;__wxRoute = "mt/pages/deal/deal";__wxRouteBegin = true;__wxAppCurrentFile__="mt/pages/deal/deal.js";define("mt/pages/deal/deal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),e=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,d=require("../../../config.js"),t=require("../../../utils/util.js"),i=require("../../../npm/@dp/adu_track/index.js"),n=getApp();e({data:{ad_source:""},onLoad:function(e){var d=e.id,t=e.shopId;d?(this.adTrack(e),this.loadPageData(d,t)):a.navigateBack()},loadPageData:function(e,i){n.showLoading();var o=this;t.request(t.formatUrl(d.dealApi2,{id:e})).then((function(d){t.hideLoading(o),n.hideLoading();var r=d&&d.data;if(r&&r.data&&r.data.data){var c,s=r.data.data[0];c=s&&"food"==s.channel?"/food/pages/mt/deal/deal?d=".concat(e).concat(i?"&p="+i:""):"/gc/pages/deal/dealdetail/dealdetail?dealid=".concat(e).concat(i?"&shopId="+i:""),a.redirectTo({url:c})}})).catch((function(){n.hideLoading(),t.hideLoading(o),n.showErrTip("数据读取失败,请重试")}))},adTrack:function(a){var e=this,d=a.id,t=a.ad_source,o={env:"product",ishttp:!1};"union"==t&&n.getOpenId().then((function(n){i.init(a,{mtaddeal_id:d,pageName:"tuandetail",openid:n},o),e.setData({ad_source:t})}))}});
},{isPage:true,isComponent:true,currentFile:'mt/pages/deal/deal.js'});require("mt/pages/deal/deal.js");$gwx16_XC_47=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_47 || [];
function gz$gwx16_XC_47_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_47_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_47_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_47_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'coin-detail-container'])
Z([[2,'==='],[[7],[3,'detailType']],[1,1]])
Z([[9],[[9],[[8],'recordList',[[7],[3,'recordList']]],[[8],'detailType',[[7],[3,'detailType']]]],[[8],'showLoading',[[7],[3,'showLoading']]]])
Z([3,'list'])
Z([[2,'>'],[[6],[[7],[3,'recordList']],[3,'length']],[1,0]])
Z([[7],[3,'showLoading']])
Z(z[3])
Z([[2,'!'],[[2,'&&'],[[7],[3,'recordList']],[[2,'>'],[[6],[[7],[3,'recordList']],[3,'length']],[1,0]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_47_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_47_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_47=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_47=true;
var x=['./mt/pages/detail/index.wxml'];d_[x[0]]={}
d_[x[0]]["list"]=function(e,s,r,gg){
var z=gz$gwx16_XC_47_1()
var b=x[0]+':list'
r.wxVkey=b
gg.f=$gdc(f_["./mt/pages/detail/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,7,e,s,gg)){oB.wxVkey=1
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
var z=gz$gwx16_XC_47_1()
var lI5=_n('view')
_rz(z,lI5,'class',0,e,s,gg)
var aJ5=_v()
_(lI5,aJ5)
if(_oz(z,1,e,s,gg)){aJ5.wxVkey=1
}
var eL5=_v()
_(lI5,eL5)
var bM5=_oz(z,3,e,s,gg)
var oN5=_gd(x[0],bM5,e_,d_)
if(oN5){
var xO5=_1z(z,2,e,s,gg) || {}
var cur_globalf=gg.f
eL5.wxXCkey=3
oN5(xO5,xO5,eL5,gg)
gg.f=cur_globalf
}
else _w(bM5,x[0],1,2204)
var tK5=_v()
_(lI5,tK5)
if(_oz(z,4,e,s,gg)){tK5.wxVkey=1
var oP5=_v()
_(tK5,oP5)
if(_oz(z,5,e,s,gg)){oP5.wxVkey=1
}
oP5.wxXCkey=1
}
aJ5.wxXCkey=1
tK5.wxXCkey=1
_(r,lI5)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_47";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_47();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/pages/detail/index.wxml'] = [$gwx16_XC_47, './mt/pages/detail/index.wxml'];else __wxAppCode__['mt/pages/detail/index.wxml'] = $gwx16_XC_47( './mt/pages/detail/index.wxml' );
	;__wxRoute = "mt/pages/detail/index";__wxRouteBegin = true;__wxAppCurrentFile__="mt/pages/detail/index.js";define("mt/pages/detail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../npm/@mtfe/mt-weapp-sdks/index.js"),a=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),e=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,o="https://web.meituan.com/web/user",n="".concat(o,"/points/coinLog"),i="".concat(o,"/points/cashLog"),s="".concat(o,"/points"),r={cid:"c_group_qlf1l2no",category:"group"},c="b_group_eoycyp2k_mc",l="b_group_eoycyp2k_mv",g="b_group_pljzwt8l_mc",d="b_group_pljzwt8l_mv";function h(t,a){var e=function(t){return t>9?t:"0"+t},o=new Date(t),n=o.getFullYear(),i=o.getMonth()+1,s=o.getDate(),r=o.getHours(),c=o.getMinutes();return"title"===a?"".concat(n,"年").concat(i,"月"):"".concat(n,"-").concat(e(i),"-").concat(e(s)," ").concat(e(r),":").concat(e(c))}function u(t,a){var e="",o=a||{},n=o.taskName,i=o.type;if(1===t)/^积分兑换/.test(e=n||"金币变动")&&(e=e.replace(/^积分/,"金币"));else if(2===t)switch(i){case 1:e="签到随机奖励";break;case 2:e="金币兑换现金";break;case 3:e="幸运抽免单";break;default:e="现金变动"}return e}e({data:{statusBarHeight:20,navBarHeight:44,totalHeight:64,navStyleBg:"transparent",count:0,detailType:1,addType:0,hasShownAll:!1,showLoading:!0,recordList:[]},onLoad:function(){a.hideShareMenu({menus:["shareAppMessage","shareTimeline"]}),this.initNavBarStyle(),this.init()},onShow:function(){t.lxSDK.pageView(r.cid,{},r)},onUnload:function(){},onPageScroll:function(t){var a=t.scrollTop;this.navOpacityChange(a)},init:function(){var t=this;this.pageNum=1,this.logListMap={allCoinLog:[],earnCoinLog:[],lostCoinLog:[],allCashLog:[]},getApp().login().then((function(){t.getUserPoint();var a="allCoinLog",e=t.pageNum;t.getUserLog(a,1,0,e).then((function(o){t.formatUserPointLog(a,1,o,e)})),t.mvReport()})).catch((function(){}))},mvReport:function(){["金币明细","现金明细"].map((function(a){t.lxSDK.moduleView(l,{tab_name:a},r)})),["全部","获得","使用/失效"].map((function(a,e){t.lxSDK.moduleView(d,{index:e,tab_id:a,tab_name:"金币明细"},r)}))},getUserPoint:function(){var a=this,e=getApp().globalData,o=e.token,n=e.userId;t.apiSDK.request({url:s,method:"GET",data:{token:o,userId:n}}).then((function(t){var e=t&&t.data||{},o=e.code,n=e.data;if(0===o){var i=n.count;a.setData({count:i})}}))},getUserLog:function(a,e,o,s){var r=this;this[a]||(this[a]=[]);var c=this[a];if(c[s])return Promise.resolve(c[s]);var l=getApp().globalData,g=l.token,d=void 0===g?"":g,h=l.userId,u=n,p={token:d,userId:h,pageSize:10,pageNum:s};return 1===e?Object.assign(p,{addType:o}):(u=i,Object.assign(p,{type:0,state:3})),new Promise((function(a){t.apiSDK.request({url:u,data:p,method:"GET"}).then((function(t){var e=t&&t.data||{},o=e.code,n=e.data,i=e.message;0!==o?(r.onShowToast(i||"获取用户明细失败"),a({})):a(n)})).catch((function(){r.onShowToast("获取用户明细失败"),a({})}))}))},formatUserPointLog:function(t,a,e,o){var n=e||{},i=n.totalPage,s=void 0===i?1:i,r=n.dataList;if(r&&r.length>0){this[t]||(this[t]=[]),this[t][o]=e,this.pageNum=o;var c=this.data.recordList||[],l=c.length-1;if(l<0){var g=r[0].addTime.replace(/-/g,"/");c.push({now:g,time:h(g,"title"),list:[]}),l=0}var d=c[l].now,p=c[l].list;r.map((function(t){var e,o,n,i,s=t||{},r=s.addTime,g=void 0===r?"":r,m=s.changeCount,f=s.addType;g=g.replace(/-/g,"/"),e=d,o=g.toString(),n=new Date(e),i=new Date(o),n.getFullYear()===i.getFullYear()&&n.getMonth()===i.getMonth()?p.push({name:u(a,t),addTime:h(g),count:m,addType:f}):(c[l].list=p,d=g,c.push({now:d,time:h(d,"title"),list:[]}),l=c.length-1,(p=c[l].list).push({name:u(a,t),addTime:h(g),count:m,addType:f}))})),this.setData({recordList:c,hasShownAll:o>=s,showLoading:!1})}else this.setData({showLoading:!1})},initNavBarStyle:function(){var t=this;a.getSystemInfo({success:function(a){var e=a||{},o=e.system,n=void 0===o?"":o,i=e.statusBarHeight,s=void 0===i?20:i,r=n.includes("iOS")?44:48;t.setData({totalHeight:s+r,navBarHeight:r,statusBarHeight:s})}})},onClickTab:function(e){var o=this,n=(e&&e.currentTarget||{}).dataset||{},i=n.detailType,s=n.addType,l=this.data,d=l.detailType,h=l.addType,u=l.showLoading;i===d&&s===h||u||(i!==d?t.lxSDK.moduleClick(c,{tab_name:1===i?"金币明细":"现金明细"},r):s!==this.data.addType&&t.lxSDK.moduleClick(g,{index:s,tab_id:["全部","获得","使用/失效"][s],tab_name:"金币明细"},r),this.setData({detailType:i,addType:s,recordList:[],hasShownAll:!1,showLoading:!0},(function(){a.pageScrollTo({scrollTop:0,duration:0}),o.pageNum=1;var t="allCoinLog";t=1===i?["allCoinLog","earnCoinLog","lostCoinLog"][s]:"allCashLog";var e=o.pageNum;o.getUserLog(t,i,s,e).then((function(a){o.formatUserPointLog(t,i,a,e)}))})))},onReachBottom:function(){var t=this,a="allCoinLog",e=this.data,o=e.detailType,n=e.addType,i=e.showLoading,s=e.hasShownAll;a=1===o?["allCoinLog","earnCoinLog","lostCoinLog"][n]:"allCashLog",i||this.setData({showLoading:!0},(function(){if(s)setTimeout((function(){t.setData({showLoading:!1})}),2e3);else{var e=t.pageNum+1;t.getUserLog(a,o,n,e).then((function(n){t.formatUserPointLog(a,o,n,e)}))}}))},goBack:function(){getCurrentPages().length>1?a.navigateBack():a.reLaunch({url:"/index/pages/mt/mt"})},onShowToast:function(t){a.hideLoading(),a.hideToast(),a.showToast({title:t,icon:"none",duration:1e3})},navOpacityChange:function(t){var a=this.data.totalHeight,e=void 0===a?64:a;t>e&&1===this.opacity||(t<10?this.opacity>0&&(this.opacity=0,this.setData({navStyleBg:"transparent"})):(this.opacity=t>e?1:t/e,this.setData({navStyleBg:"rgba( 255, 55, 111, ".concat(this.opacity,")")})))}});
},{isPage:true,isComponent:true,currentFile:'mt/pages/detail/index.js'});require("mt/pages/detail/index.js");$gwx16_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_48 || [];
function gz$gwx16_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'main '],[[2,'?:'],[[7],[3,'showModalStatus']],[1,'height-fix'],[1,'']]])
Z([[7],[3,'canvasShow']])
Z([[2,'&&'],[[7],[3,'bizPunishInfo']],[[6],[[7],[3,'bizPunishInfo']],[3,'desc']]])
Z([3,'jumpToTipUrl'])
Z([3,'tip-bar'])
Z([[6],[[7],[3,'bizPunishInfo']],[3,'nextUrl']])
Z([3,'left-img'])
Z([3,'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAMAAADXqc3KAAAAYFBMVEUAAAD/SxD/SxD/SxH/TRH/TBH/Xx3/TBD/TBD/TBH/TBD/TBD/TBD/TBH/TBD/Th3/TBH/SxD/TBD/SxH/TBL/TBP/TxP/TBH/SxH/TBH/SxL/TBD/UhD/TBL/URf/SxCJm3oLAAAAH3RSTlMA+nuWhWkIz6pIvrKgbzsP8+3Iw1ZCJ+WLdWNcH5EWxa2VvQAAAKpJREFUKM9t0kkSgyAURVEQGxDEvk/y9r/L1CeWGL93IsUZII2I1V0pnsp74BgZ15YRNALkg24A2HP+jTZAAaBIpnN+hfQBVFm9RGwHBhEgNiVKKYlK3GCUoBZxhwI6yzIjGEjk9OEA/A99QnkOM6iZg0kpw4Ev/vy74wF8gysBPxIH7AFYFaT5wWK3z1VSNP68j/568u64qHqztKqLYhGAbNBNd3sMLP58voxgEKZmonLsAAAAAElFTkSuQmCC'])
Z([[7],[3,'id']])
Z([[7],[3,'idEncrypt']])
Z([[7],[3,'isShowDaCheModel']])
Z([3,'poi-addr'])
Z([[6],[[7],[3,'poi']],[3,'address']])
Z([3,'openMap'])
Z([3,'poi-info-item-2'])
Z(z[12])
Z([[6],[[7],[3,'poi']],[3,'lat']])
Z([[6],[[7],[3,'poi']],[3,'lng']])
Z([[6],[[7],[3,'poi']],[3,'name']])
Z([3,'address'])
Z([3,'poi-icon'])
Z([3,'https://p0.meituan.net/wxapp/412d290f253b2caeb7710f325e5251a9906.png'])
Z([[7],[3,'dacheUrl']])
Z([3,'goToDache'])
Z([3,'icon-dache'])
Z([3,'dache-image'])
Z([3,'dache-text'])
Z([3,'https://p0.meituan.net/travelcube/546442d7023d2cc8e6995afc8f0f1fa92515.png'])
Z([3,'image-icon'])
Z([3,'https://p0.meituan.net/travelcube/8d548f3d975f31753c82efca0f6457121362.png'])
Z([3,'callShopPhone'])
Z([3,'icon-phone'])
Z([[6],[[7],[3,'poi']],[3,'phone']])
Z([3,'phone'])
Z(z[20])
Z([3,'https://p1.meituan.net/travelcube/8cdab596126f0cdd9332b91a3aad14b9999.png'])
Z([[7],[3,'loginStatus']])
Z([3,'showOrHideMaskShare'])
Z([3,'compHandleShareNavigate'])
Z([3,'getUserStautsAndShare'])
Z([3,'handleCollectClick'])
Z([3,'handleZan'])
Z([3,'loginAndShare'])
Z([3,'loginAndZan'])
Z([1,true])
Z([3,'poi-bottom-tabs'])
Z([[7],[3,'isLogin']])
Z([[7],[3,'isOfflineMerchantsQrcode']])
Z([[7],[3,'lxParams']])
Z(z[8])
Z(z[9])
Z([[7],[3,'rebateInfo']])
Z([[7],[3,'shareCode']])
Z([[7],[3,'showShareTips']])
Z([[7],[3,'showZan']])
Z([[7],[3,'zanStatus']])
Z([[7],[3,'bizId']])
Z([[7],[3,'ceDealId']])
Z([[7],[3,'isShowDealGuidanceModal']])
Z(z[8])
Z(z[9])
Z([[7],[3,'source']])
Z([[7],[3,'ticketId']])
Z([3,'24rpx 30rpx'])
Z(z[8])
Z(z[9])
Z(z[8])
Z(z[9])
Z(z[36])
Z(z[9])
Z(z[8])
Z([[7],[3,'showType']])
Z(z[8])
Z(z[9])
Z(z[8])
Z(z[9])
Z(z[44])
Z([3,'20rpx 0'])
Z([3,'catering_mt_wx_mp'])
Z([[7],[3,'shopOptions']])
Z([[2,'&&'],[[6],[[7],[3,'midasParams']],[3,'shopId']],[[7],[3,'loginStatus']]])
Z([3,'font-size: 30rpx;color:#333333;font-weight:bold;'])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'nears']],[3,'length']],[1,0]],[1,'display:block;margin-top:20rpx;margin-bottom: 20rpx'],[1,'margin-bottom: 20rpx;margin-top:20rpx']])
Z([3,'midas-middle-process'])
Z([[7],[3,'midasParams']])
Z([[7],[3,'showModalStatus']])
Z([3,'cancleSubscribe'])
Z([3,'drawer_screen'])
Z([3,'hidePopup'])
Z([3,'food-poi-image'])
Z([3,'https://p0.meituan.net/travelcube/6cd168d5aec40ddd67d4a2f3c28f073d150273.png@570w_800h_80q'])
Z([[7],[3,'showAsyncComp']])
Z(z[37])
Z([3,'makeShareFriendCode'])
Z([3,'shareClick'])
Z([3,'showShareFriendCircle'])
Z([3,'showShareOption'])
Z([3,'make-share-code'])
Z([[7],[3,'isShareMaskShow']])
Z([[7],[3,'shareOutFile']])
Z([[7],[3,'shareResource']])
Z([[7],[3,'rewardRules']])
Z(z[53])
Z([[7],[3,'userShareStatus']])
Z([3,'handleJoin'])
Z([3,'handleReject'])
Z([[7],[3,'joinMaskShow']])
Z([3,'handleCancel'])
Z([3,'handleConfirm'])
Z(z[43])
Z([[7],[3,'confirmInfo']])
Z([[7],[3,'confirmShow']])
Z(z[46])
Z([3,'loginAndNavigateToPoiPage'])
Z([[2,'!'],[[7],[3,'loginStatus']]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_48=true;
var x=['./mt/pages/food/poi.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_48_1()
var hS5=_n('view')
_rz(z,hS5,'class',0,e,s,gg)
var oT5=_v()
_(hS5,oT5)
if(_oz(z,1,e,s,gg)){oT5.wxVkey=1
}
var cU5=_v()
_(hS5,cU5)
if(_oz(z,2,e,s,gg)){cU5.wxVkey=1
var b15=_mz(z,'view',['bindtap',3,'class',1,'data-tip-url',2],[],e,s,gg)
var o25=_mz(z,'image',['class',6,'src',1],[],e,s,gg)
_(b15,o25)
_(cU5,b15)
}
var x35=_mz(z,'poi-charge-header',['poiId',8,'poiIdEncrypt',1],[],e,s,gg)
_(hS5,x35)
var oV5=_v()
_(hS5,oV5)
if(_oz(z,10,e,s,gg)){oV5.wxVkey=1
var o45=_n('view')
_rz(z,o45,'class',11,e,s,gg)
var f55=_v()
_(o45,f55)
if(_oz(z,12,e,s,gg)){f55.wxVkey=1
var h75=_mz(z,'view',['bindtap',13,'class',1,'data-address',2,'data-lat',3,'data-lng',4,'data-title',5,'data-type',6],[],e,s,gg)
var o85=_mz(z,'image',['class',20,'src',1],[],e,s,gg)
_(h75,o85)
_(f55,h75)
}
var c65=_v()
_(o45,c65)
if(_oz(z,22,e,s,gg)){c65.wxVkey=1
var c95=_mz(z,'view',['bindtap',23,'class',1],[],e,s,gg)
var o05=_n('view')
_rz(z,o05,'class',25,e,s,gg)
var lA6=_mz(z,'image',['class',26,'src',1],[],e,s,gg)
_(o05,lA6)
var aB6=_mz(z,'image',['class',28,'src',1],[],e,s,gg)
_(o05,aB6)
_(c95,o05)
_(c65,c95)
}
var tC6=_mz(z,'view',['bindtap',30,'class',1,'data-phone',2,'data-type',3],[],e,s,gg)
var eD6=_mz(z,'image',['class',34,'src',1],[],e,s,gg)
_(tC6,eD6)
_(o45,tC6)
f55.wxXCkey=1
f55.wxXCkey=3
c65.wxXCkey=1
c65.wxXCkey=3
_(oV5,o45)
}
var lW5=_v()
_(hS5,lW5)
if(_oz(z,36,e,s,gg)){lW5.wxVkey=1
var bE6=_mz(z,'poi-bottom-tabs',['bind:compHandleShare',37,'bind:compHandleShareNavigate',1,'bind:getUserStautsAndShare',2,'bind:handleCollectClick',3,'bind:handleZan',4,'bind:loginAndShare',5,'bind:loginAndZan',6,'hasPaid',7,'id',8,'isLogin',9,'isOfflineMerchantsQrcode',10,'lxParams',11,'poiId',12,'poiIdEncrypt',13,'rebateInfo',14,'shareCode',15,'showShareTips',16,'showZan',17,'zanStatus',18],[],e,s,gg)
_(lW5,bE6)
}
var oF6=_mz(z,'food-pack',['bizId',56,'ceDealId',1,'isShowDealGuidanceModal',2,'poiId',3,'poiIdEncrypt',4,'source',5,'ticketId',6],[],e,s,gg)
_(hS5,oF6)
var xG6=_mz(z,'member-card',['moduleConfig',63,'poiId',1,'poiIdEncrypt',2],[],e,s,gg)
_(hS5,xG6)
var oH6=_mz(z,'recommended-dish',['poiId',66,'poiIdEncrypt',1],[],e,s,gg)
_(hS5,oH6)
var aX5=_v()
_(hS5,aX5)
if(_oz(z,68,e,s,gg)){aX5.wxVkey=1
var fI6=_mz(z,'feedback',['poiIdEncrypt',69,'poiid',1,'showType',2],[],e,s,gg)
_(aX5,fI6)
}
var cJ6=_mz(z,'food-safety-entry',['poiId',72,'poiIdEncrypt',1],[],e,s,gg)
_(hS5,cJ6)
var hK6=_mz(z,'food-components-nps',['poiId',74,'poiIdEncrypt',1],[],e,s,gg)
_(hS5,hK6)
var oL6=_mz(z,'poi-merchants-component',['isMT',76,'margin',1,'scene',2,'shopOptions',3],[],e,s,gg)
_(hS5,oL6)
var tY5=_v()
_(hS5,tY5)
if(_oz(z,80,e,s,gg)){tY5.wxVkey=1
var cM6=_mz(z,'midas-middle-process',['customTitleStyle',81,'customWrapperStyle',1,'id',2,'midasParams',3],[],e,s,gg)
_(tY5,cM6)
}
var eZ5=_v()
_(hS5,eZ5)
if(_oz(z,85,e,s,gg)){eZ5.wxVkey=1
var oN6=_mz(z,'view',['catchtap',86,'class',1],[],e,s,gg)
var lO6=_mz(z,'image',['catchtap',88,'class',1,'src',2],[],e,s,gg)
_(oN6,lO6)
_(eZ5,oN6)
}
oT5.wxXCkey=1
cU5.wxXCkey=1
cU5.wxXCkey=3
oV5.wxXCkey=1
oV5.wxXCkey=3
lW5.wxXCkey=1
lW5.wxXCkey=3
aX5.wxXCkey=1
aX5.wxXCkey=3
tY5.wxXCkey=1
tY5.wxXCkey=3
eZ5.wxXCkey=1
eZ5.wxXCkey=3
_(r,hS5)
var cR5=_v()
_(r,cR5)
if(_oz(z,91,e,s,gg)){cR5.wxVkey=1
var aP6=_mz(z,'mt-share',['bind:hideMaskShare',92,'bind:makeShareFriendCode',1,'bind:shareClick',2,'bind:showShareFriend',3,'bind:showShareOption',4,'id',5,'maskShow',6,'outfile',7,'resource',8,'rewardRules',9,'showShareTips',10,'userShareStatus',11],[],e,s,gg)
_(cR5,aP6)
}
var tQ6=_mz(z,'join-share-dialog',['bind:handleJoin',104,'bind:handleReject',1,'joinMaskShow',2],[],e,s,gg)
_(r,tQ6)
var eR6=_mz(z,'common-confirm',['bind:handleCancel',107,'bind:handleConfirm',1,'bind:loginAndZan',2,'confirmInfo',3,'confirmShow',4,'isLogin',5],[],e,s,gg)
_(r,eR6)
var bS6=_mz(z,'prompt-login-module',['bind:login',113,'isLogged',1],[],e,s,gg)
_(r,bS6)
cR5.wxXCkey=1
cR5.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/pages/food/poi.wxml'] = [$gwx16_XC_48, './mt/pages/food/poi.wxml'];else __wxAppCode__['mt/pages/food/poi.wxml'] = $gwx16_XC_48( './mt/pages/food/poi.wxml' );
	;__wxRoute = "mt/pages/food/poi";__wxRouteBegin = true;__wxAppCurrentFile__="mt/pages/food/poi.js";define("mt/pages/food/poi.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireWildcard").default,e=require("../../../@babel/runtime/helpers/defineProperty"),a=require("../../../@babel/runtime/helpers/slicedToArray"),o=require("../../../@babel/runtime/helpers/objectSpread2"),i=t(require("../../../npm/@mtfe/mt-weapp-city/index.js")),n=require("../../../utils/pt-report.js"),r=require("../../../utils/raptor-click-keys.js"),s=require("../poi/poi-share.js"),c=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,d=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),h=require("../../../utils/util.js"),l=require("../../../config.js"),u=require("../../../utils/lx.js"),p=require("../../utils/commonPoi.js"),f=require("../../../utils/weapp-qrcode.js"),m=["VRv1vQpibdSaJnlw3q5oUeJ54mys1Aa4r-Tgj-0EVVw","fj6Z7QjPPvNVFOZwGaY9RElqkK9EwAVjzzh7ihkA3CE","L-qa5yx4N4ULyrwVind1UsciTP1FBFh5uQ34nrvQtBc"],g=["dWFKbxrl2oUbCjCEfgRTu0020LsidSGXREpfxd9eNDY","b5mF8yXKlrtGqzfZSdhjwQ96FYsdhbSkGwE-UTG1gHs","L-qa5yx4N4ULyrwVind1UsciTP1FBFh5uQ34nrvQtBc"];var S=d.getSystemInfoSync().windowWidth;function w(t){return Math.round(S*t/750)}var b=getApp(),y=b.accountSDK,D="";c({extraData:{poiId:"",poiIEncrypt:"",merchantVouchersIdMap:{},startTime:Date.now()},data:{id:"",idEncrypt:"",poi:{headIcon:"https://p0.meituan.net/wxapp/2dd4bab98b12b409c29a1738ecb750b421963.png"},tags:[],currentType:1,isToFood:!1,midasParams:{},isShareMaskShow:!1,couponBagOptions:null,utm_source:"",showModalStatus:!1,showType:null,isCallAppInPoi:!1,feedbackListToAppUrl:"",feedbackDetailToAppUrl:"",dacheUrl:"",shareCode:"",rebateInfo:null,isOfflineMerchantsQrcode:!1,shareInfo:{url:""},showShareTips:!1,showZan:!1,secretKey:"",isLogin:b.globalData&&b.globalData.token||!1,userShareStatus:!1,shareId:"",zanStatus:!1,joinMaskShow:!1,rewardRules:"",confirmShow:!1,confirmInfo:{title:"您的朋友邀请您为本店点赞",cancelText:"不点赞",confirmText:"点赞"},lxParams:{},canvasShow:!0,showAsyncComp:!1,loginStatus:!0,isShowDaCheModel:!0,ticketId:"",bizId:"",shopOptions:{shopUuid:0}},loginCode:"",lxParams:{code_id:-999,share_id:-999,share_source:-999},options:{},scrollTop:0,poiOnline:!1,ad_source:"",performanceObserver:null,fmp:{startTime:0,endTime:0,hasReport:!1,pageName:"mt/pages/food/poi",key:"page-fmp-click"},needNavigateBack:!1,onShow:function(){u.clearTag(this);var t=d.getStorageSync("writeDpPassBackExtraData")||null;if(t&&200===t.status){try{d.setStorageSync("writeDpPassBackExtraData",null)}catch(t){}d.navigateTo({url:"/mt/pages/comment/comment?id=".concat(this.data.id,"&idEncrypt=").concat(this.data.idEncrypt,"&isFromWriteDpMiniProgram=true&showType=food")})}this.extraData.startTime=Date.now();var e=this.options||{};e.secretKey&&(this.lxParams.code_id=e.secretKey),e.shareId&&(this.lxParams.share_id=e.shareId),e&&e.utm_source&&0===e.utm_source.indexOf("poi_qrcode")&&(this.lxParams.share_source=e.share_source||3),this.setData({lxParams:this.lxParams}),p.onPageShow.call(this,this.lxParams),this.userRebateSearch()},onHide:function(){(0,n.pageHideReduce)(),u.pageDisappear({duration:Date.now()-this.extraData.startTime}),p.destroyPerformanceObserver.call(this)},onUnload:function(){(0,n.pageHideReduce)(),u.pageDisappear({duration:Date.now()-this.extraData.startTime}),p.destroyPerformanceObserver.call(this)},loadAsyncComp:function(){var t=this;this.data.showAsyncComp||b&&b.loadSubPackage("dz-async").then((function(){t.setData({showAsyncComp:!0})})).catch((function(){t.setData({showAsyncComp:!1})}))},callShopPhone:function(t){(0,n.recordAction)(r.foodPoiContactClick,{type:"func"}),p.moduleClick.call(this,t),this.data.loginStatus?h.callShopPhone(t,this.poiOnline,this.extraData.poiId,r.foodPoiContactClick,this.extraData.poiIdEncrypt):this.loginAndNavigateToPoiPage()},onShareTimeline:function(){var t=this.data.poi,e=this.extraData,a=e.poiId,o=e.poiIdEncrypt,i=t&&t.headIcon;return i&&(i=h.fixImageUrl(i)),{title:t.name,query:"id=".concat(a,"&idEncrypt=").concat(o,"&utm_source=xcxfx"),imageUrl:i}},onShareAppMessage:function(){var t,e,a=this.data.poi.name,o=this.extraData,i=o.poiId,n=o.poiIdEncrypt,r=this.data.rebateInfo;r&&(t=r.hasActivity,e=r.shareCode),u.moduleClick("b_j85o0bqf",{type_id:i||n,type:"poi",title:a,source:"union"==this.ad_source?"联盟广告":""});var s=this.data.poi,c=s&&s.headIcon;if(c&&(c=h.fixImageUrl(c)),this.data.showShareTips){var d="share_source=1&id=".concat(this.data.id,"&idEncrypt=").concat(this.data.idEncrypt,"&utm_source=").concat(this.data.utm_source,"&shareId=").concat(this.data.shareId,"&secretKey=").concat(this.data.secretKey);return console.log("shareParams------",d),{title:s.name,desc:s.address,path:"/mt/pages/food/poi?".concat(d),imageUrl:c}}return 1===t?(this.postShareRecords(),{title:s.name,desc:s.address,path:"/mt/pages/food/poi?id=".concat(i,"&idEncrypt=").concat(n,"&shareCode=").concat(e),imageUrl:c}):{title:s.name,desc:s.address,path:"/mt/pages/food/poi?id=".concat(i,"&idEncrypt=").concat(n,"&utm_source=xcxfx"),imageUrl:c}},checkOffline:function(){switch(b.globalData.scene){case 1011:case 1012:case 1013:case 1047:case 1048:case 1049:return!0;default:return!1}},reportParams:function(t){t.shareCode&&(0,n.reportAction)("params-shareCode",1),t.secretKey&&(0,n.reportAction)("params-secretKey",1)},onLoad:function(t){this.options=t||{},this.init(t),this.reportParams(t)},onReady:function(){console.log((new Date).getTime()-this._startLoad),this.isUnderLoad||this.embedded||this.showPopUp()},reload:function(){this.init(this.options)},updateLoginStatus:function(){var t=this;y.getAuthInfo(!0).then((function(e){t.setData({loginStatus:!!e,"midasParams.ext":{userToken:b.globalData.token}})}))},init:function(t){var e=this;this.updateLoginStatus(),this.loadAsyncComp(),"true"==this.options.offModal&&(this.isUnderLoad=!0),"embedded"!==b.globalData.apiCategory&&"nativeFunctionalized"!==b.globalData.apiCategory||(this.embedded=!0),this._startLoad=(new Date).getTime(),this._FMPcount=0,this.userInfo={},this.generalParams={},this.isGuidePopupShow=!0,this.guidePopupType=2,this.guidePopupText="添加到我的小程序，查询商家优惠更方便";var a=b.globalData.foodShareCode,o=t.shareCode,i=t.utm_source;if("null"===a&&(b.globalData.foodShareCode="",a=""),o&&"null"!==o&&(b.globalData.foodShareCode=o||"",(0,n.reportAction)("poi-shareCode",1)),t.shareId&&(0,n.reportAction)("poi-shareId",1),t.scene&&!t.id){var r=decodeURIComponent(t.scene).split("_"),s=r.length;t.id=r[0],1==s?this.data.utm_source="pyqfx":2==r.length?u.setUTM({utm_source:r[1]}):r[2]&&u.setUTM({utm_source:r[2]})}this.extraData.poiId=t.id,this.extraData.poiIdEncrypt=t.idEncrypt||"";var c=i&&/poi_qrcode/.test(i)||!1,h=b.globalData.appShareId;D=h?"".concat(h,"___"):"",p.validatePoiid.call(this,t.id),this.setData({isShowDealGuidanceModal:t.isShowDealGuidanceModal||"",id:t.id,idEncrypt:t.idEncrypt||"",source:t.source||null,ceDealId:t.ceDealId||null,shareCode:o||a||"",isOfflineMerchantsQrcode:c,embedded:this.embedded,offModal:t.offModal||this.embedded,isCallAppInPoi:p.judgeCallAppInPoi(),feedbackListToAppUrl:"imeituan://www.meituan.com/reviewlist?referid=".concat(t.id,"&referidEncrypt=").concat(t.idEncrypt,"&refertype=0&lch=").concat(D,"agroup_bWXApp_cPOI_duserreview"),feedbackDetailToAppUrl:"imeituan://www.meituan.com/feed/detail?lch=".concat(D,"agroup_bWXApp_cPOI_duserreview&type=1"),ticketId:t.ticketId||"",bizId:t.bizId||""}),t.utm_source&&(this.data.utm_source=t.utm_source,0===t.utm_source.indexOf("poi_qrcode_share")&&(this.setData({secretKey:t.secretKey||"",utm_source:t.utm_source,shareId:t.shareId}),this.getPoiShareStatus(t.secretKey),t.shareId&&this.setData({showZan:!0}),b.globalData.token?(console.log("testToken----------",b.globalData.token),this.setData({isLogin:!0,"midasParams.ext":{userToken:b.globalData.token}},(function(){t.shareId&&e.showZanConfirm()}))):this.getAuthInfo().then((function(){console.log("----------new",b.globalData),b.globalData.token?e.setData({isLogin:!0,"midasParams.ext":{userToken:b.globalData.token}},(function(){t.shareId&&e.showZanConfirm()})):t.shareId&&e.showConfirmAndReport()})))),p.getPoiStatus.call(this).then((function(t){var a=t.data;a&&a.data&&e.setData({bizPunishInfo:a.data})})),p.getAllPoiInfo.call(this).then((function(t){var a=t&&t.data||{};if(-2===a.code&&"not login"===a.message&&e.setData({isShowDaCheModel:!1}),t&&t.data&&-1===t.data.code&&console.error("request allpoiinfo error",t),t&&t.data&&t.data.data){var o=t.data.data,i=o.baseInfo,n=o.poiOnline,r=void 0!==n&&n;e.poiOnline=r,i&&!i.nodata?(e.setData({showType:i.showType}),p.getDacheInfo.call(e,i,"MTMP_MEISHI_POI_DETAIL_PAGE"),e.getBasicInfo(e.extraData.poiId,{data:i}),p.setMidasParam.call(e,i)):d.switchTab({url:"/index/pages/mt/mt"})}})),p.adTrack.call(this,t);var l=this.selectComponent("#midas-middle-process");l&&l.triggerScroll();var f=b.globalData.scene;1007!=f&&1008!=f&&1036!=f&&1044!=f||1!=getCurrentPages().length||this.setData({guidePopupText:"添加到我的小程序，下次进入更方便"}),b.globalData.token&&p.createPerformanceObserver.call(this,(function(t){var a=t.getEntries()[0].startTime;e.fmp.startTime=a,p.reportMetrics.call(e,"fmp"),p.destroyPerformanceObserver.call(e)})),this.setData({shopOptions:{shopUuid:this.extraData.poiId}})},loginAndNavigateToPoiPage:function(){var t=getApp(),e=h.getCurrentPagePath();t.accountSDK.login({waitBack:!0}).then((function(a){if(a&&a.token)try{d.redirectTo({url:e}),t&&t.event&&t.event.emit&&t.event.emit("login",a)}catch(t){console.log(t)}}))},jumpToTipUrl:function(t){var e=t.currentTarget.dataset.tipUrl;e&&d.navigateTo({url:decodeURIComponent(e)})},goToDache:function(){(0,n.recordAction)(r.foodPoiDacheClick,{type:"navigate"}),d.navigateTo({url:this.data.dacheUrl})},getBasicInfo:function(t,e){var a=this,o=p.getPoiBasicInfo.call(this,e);o&&o.id||(o.id=t);var i={poi:o},n=function(){a.fmp.endTime=Date.now(),p.reportMetrics.call(a,"fmp")};this.metricsFMP?this.metricsFMP(i,n):this.setData(i,n)},onPageScroll:function(t){var e=this.selectComponent("#midas-middle-process");e&&e.triggerScroll();var a=t.scrollTop;this.scrollTop=a||0},openMap:function(t){p.moduleClick.call(this,t),p.openLocation.call(this,t)},showShareFriendCircle:function(){p.lxShareReport.call(this,"moduleView","b_9fkbbpy9")},showShareOption:function(){p.lxShareReport.call(this,"moduleView","b_g6al75hc",null,null,null,o({},this.lxParams))},shareClick:function(t){var e=this;"share"===t.detail.type?p.lxShareReport.call(this,"moduleClick","b_jmg7akic",t.detail.btn_name||"",null,null,o({},this.lxParams)):p.lxShareReport.call(this,"moduleClick","b_yyzca5mv",t.detail.btn_name||""),setTimeout((function(){e.isGuidePopupShow=!0,e.guidePopupType=1,e.guidePopupText="添加到我的小程序，下次分享【".concat(e.data.poi.name,"】更便捷")}),3e3)},showOrHideMaskShare:function(t){var e=this;(0,n.reduceAction)(r.foodPoiShareClick,{type:"func",val:1}),this.data.isShareMaskShow&&t&&t.detail&&("close"===t.detail.type?p.lxShareReport.call(this,"moduleClick","b_yyzca5mv","取消"):t&&t.detail&&"cancel"===t.detail.type&&p.lxShareReport.call(this,"moduleClick","b_jmg7akic","取消")),this.data.shareResource?this.setData({isShareMaskShow:!this.data.isShareMaskShow}):(0,s.getShareImgData)(this.data.poi,this.data.rebateInfo,this.data.showShareTips?this.data.shareInfo:null).then((function(t){e.setData({isShareMaskShow:!e.data.isShareMaskShow,shareOutFile:{filetype:"jpg",quality:1,x:0,y:0,width:750,height:1056},shareResource:t})}))},compHandleShare:function(t){(0,n.reportAction)("poi-compHandleShare",1),this.setData({isShareMaskShow:t},this.showOrHideMaskShare)},compHandleShareDialog:function(){this.data.userShareStatus?this.showOrHideMaskShare():((0,n.reportAction)("poi-joinMaskShow-true",1),this.setData({joinMaskShow:!0}),p.lxReport.call(this,"moduleView","b_group_hk77xfoh_mv",o({},this.lxParams)))},handleCollectClick:function(){this.isGuidePopupShow=!0,this.guidePopupType=1,this.guidePopupText="添加到我的小程序，下次光顾【".concat(this.data.poi.name,"】更便捷")},handleClick:function(t){p.handleClick.call(this,t,"foodPoi")},launchAppError:function(t){p.launchAppError.call(this,t)},getAuthInfo:function(){return b.getAuthInfo()},getLocation:function(){return b.getLocation()},getGeneralParams:function(){var t=this,e=i.getCityInfo();return Promise.all([this.getAuthInfo(),this.getLocation(),e]).then((function(e){var o=a(e,3),i=o[0],n=o[1],r=o[2],s=i.token,c=i.userId,d=b.globalData,h=d.uuid,l=d.sysInfo,u=r.id,p=l.os,f=l.version,m=n.latitude,g=n.longitude;t.generalParams={token:s,userid:c,uuid:h,ci:Number(u),utm_medium:p,version_name:f,lat:m,lng:g,app_platform:"mt_wx"},t.userInfo=i}))},userRebateSearch:function(){var t=this,e=this.data,a=e.id,o=e.idEncrypt,i=b.globalData.foodShareCode;"null"===i&&(b.globalData.foodShareCode="",i=""),this.getGeneralParams().then((function(){var e=t.generalParams,r="".concat(l.reBateApi,"/rebate/query"),s=h.formatUrl(r,e),c=e.ci,d=e.userid,u=e.token;u&&h.request({url:s,data:{ci:c,shareObjectId:Number(a),shareObjectIdEncrypt:o,shareObjectType:0,userId:d,token:u,shareCode:i||""},header:{"content-type":"application/json"},method:"POST"}).then((function(e){e.data&&e.data.data&&t.setData({rebateInfo:e.data.data}),e.data.data&&e.data.data.hasActivity&&(0,n.reportAction)("poi-userRebateSearch",1)}))}))},postShareRecords:function(){(0,n.reportAction)("poi-postShareRecords",1);var t=this.generalParams,e=t.ci,a=t.userid,o=t.token,i=this.data,r=i.id,s=i.idEncrypt,c=this.data.rebateInfo,d=c.shareCode,u=c.activityId,p="".concat(l.reBateApi,"/rebate/clickshare"),f=h.formatUrl(p,t);return h.request({url:f,data:{ci:e,shareObjectId:Number(r),shareObjectIdEncrypt:s,shareObjectType:0,userId:a,activityId:u,token:o,shareCode:d},header:{"content-type":"application/json"},method:"POST"})},beforeShareAndZanLogin:function(){var t=this;return(0,n.reportAction)("poi-beforeShareAndZanLogin",1),y.login().then((function(e){if(!e||!e.token)return d.showToast({title:"登录失败",icon:"none",duration:2e3}),Promise.reject();b.saveLoginData(e),t.setData({isLogin:!!b.globalData.token,"midasParams.ext":{userToken:b.globalData.token}},(function(){return Promise.resolve()}))})).catch((function(){return d.showModal({title:"提示",content:"用户拒绝授权手机号",showCancel:!1,confirmText:"确定"}),Promise.reject()}))},loginAndShare:function(){var t=this;(0,n.reportAction)("loginAndShare",1),this.beforeShareAndZanLogin().then(this.getUserShareStatus).then((function(){return t.data.userShareStatus?(t.getRewardRules(),t.getShareId()):Promise.resolve()})).then((function(){t.compHandleShareDialog()}))},getPoiShareStatus:function(){var t=this;h.request({url:"".concat(l.userShareApi,"/checkMerchantCode"),data:{secretKey:this.data.secretKey},method:"GET",success:function(e){console.log("getPoiShareStatus----------",e),e&&e.data&&0===e.data.code&&(t.setData({showShareTips:1===e.data.data}),1===e.data.data&&(0,n.reportAction)("getPoiShareStatus",1))},fail:function(t){console.log("err".concat(JSON.stringify(t)))}})},getUserShareStatus:function(){var t=this;return(0,n.reportAction)("poi-getUserShareStatus",1),h.request({url:"".concat(l.userShareApi,"/getUserJoinStatus"),data:{userId:b.globalData.userId,token:b.globalData.token},method:"GET"}).then((function(e){return console.log("getUserStatus----------",e),new Promise((function(a){e&&e.data&&0===e.data.code?t.setData({userShareStatus:1===e.data.data},(function(){a()})):a()}))})).catch((function(t){return Promise.reject(t)}))},getUserStautsAndShare:function(){var t=this;(0,n.reportAction)("poi-getUserStautsAndShare",1),this.getUserShareStatus().then((function(){return t.data.userShareStatus?(t.getRewardRules(),t.getShareId()):Promise.resolve()})).then(this.compHandleShareDialog)},drawTmpCode:function(t,a){var o=this;this.setData({canvasShow:!0},(function(){try{var i=new f("tmp-canvas",{width:w(600),height:w(600),colorDark:"#000000",colorLight:"white",correctLevel:f.CorrectLevel.L,typeNumber:4});console.log("qrCodeObj--------------------",i),i.makeCode(t,{},(function(){setTimeout((function(){i.exportImage((function(t){console.log("tmpPath============",t);var i=o.data.shareResource;i.forEach((function(e){e.nextStep&&(e.url=t)})),console.log("newResource",i),o.setData(e(e({},"shareInfo.url",t),"shareResource",i),a)}))}),1e3)}))}catch(t){d.hideLoading()}}))},getShareId:function(){var t=this;return(0,n.reportAction)("poi-getShareId",1),h.request({url:"".concat(l.userShareApi,"/setUserShare"),data:{userId:b.globalData.userId,token:b.globalData.token,poiId:this.data.id||"",poiIdEncrypt:this.data.idEncrypt||""},method:"POST",success:function(e){return console.log("getUserShareId---------",e),new Promise((function(a,o){e&&e.data&&0===e.data.code?t.setData({shareId:String(e.data.data||"")},(function(){a()})):(d.showToast({icon:"none",title:"生成shareId失败: ".concat(e.data&&e.data.message||"")}),console.log("shareErr",e.data),o())}))},fail:function(t){console.log("err".concat(JSON.stringify(t)))}})},makeShareFriendCode:function(){var t=this;d.showLoading({title:"生成图片中"});var e="http://i.meituan.com/wrapapi/qrcode/d?share_source=2&id=".concat(this.data.id,"&idEncrypt=").concat(this.data.idEncrypt,"&utm_source=").concat(this.data.utm_source,"&shareId=").concat(this.data.shareId,"&secretKey=").concat(this.data.secretKey);console.log("shareUrl=========",e),this.setData({canvasShow:!1},(function(){t.drawTmpCode(e,(function(){t.selectComponent("#make-share-code").canvasInit()}))}))},handleZan:p.debounce((function(t){var e=this;return(0,n.reportAction)("poi-handleZan",1),this.data.zanStatus&&!0!==t?h.request({url:"".concat(l.userShareApi,"/cancelUserVote"),data:{userId:b.globalData.userId,token:b.globalData.token,shareId:this.data.shareId||""},method:"POST"}).then((function(t){return console.log("cancelUserVote---------",t),new Promise((function(a,o){t&&t.data&&0===t.data.code?e.setData({zanStatus:!1},(function(){a()})):(d.showToast({icon:"none",title:t.data&&t.data.message}),o())}))})).catch((function(t){return console.log("err".concat(JSON.stringify(t))),Promise.reject(t)})):h.request({url:"".concat(l.userShareApi,"/setUserVote"),data:{userId:b.globalData.userId,token:b.globalData.token,shareId:this.data.shareId||"",latitude:this.generalParams&&this.generalParams.lat||"",longitude:this.generalParams&&this.generalParams.lng||""},method:"POST"}).then((function(t){return console.log("setUserVote---------",t),new Promise((function(a,o){t&&t.data&&0===t.data.code?e.setData({zanStatus:!0},(function(){a()})):(d.showToast({icon:"none",title:t.data&&t.data.message}),o())}))})).catch((function(t){return console.log("err".concat(JSON.stringify(t))),Promise.reject(t)}))})),getZanStatus:function(){var t=this;return(0,n.reportAction)("poi-getZanStatus",1),h.request({url:"".concat(l.userShareApi,"/getUserVoteStatus"),data:{userId:b.globalData.userId,token:b.globalData.token,poiId:this.data.id||"",poiIdEncrypt:this.data.idEncrypt||""},method:"GET"}).then((function(e){return console.log("getUserVoteStatus---------",e),new Promise((function(a,o){e&&e.data&&0===e.data.code?t.setData({zanStatus:1===e.data.data},(function(){a()})):(d.showToast({icon:"none",title:e.data&&e.data.message}),o())}))})).catch((function(t){return Promise.reject(t)}))},loginAndZan:function(){var t=this;(0,n.reportAction)("poi-loginAndZan",1),this.beforeShareAndZanLogin().then((function(){return t.getZanStatus()})).then((function(){return new Promise((function(e){t.data.zanStatus?(t.setData({confirmShow:!1}),e()):(t.handleZan(!0),t.setData({confirmShow:!1}),e())}))})).catch((function(e){console.err("err",e),t.setData({confirmShow:!1})}))},handleJoin:function(){var t=this;return(0,n.reportAction)("poi-handleJoin",1),p.lxReport.call(this,"moduleClick","b_group_gbqwjxis_mc",o({},this.lxParams)),h.request({url:"".concat(l.userShareApi,"/setUserSign"),data:{userId:b.globalData.userId,token:b.globalData.token,joinStatus:1},method:"POST"}).then((function(e){e&&e.data&&0===e.data.code?t.setData({joinMaskShow:!1},(function(){t.getUserStautsAndShare()})):d.showToast({icon:"none",title:e.data&&e.data.message})})).catch((function(t){return console.log("err",t)}))},handleReject:function(){(0,n.reportAction)("poi-handleReject",1),this.setData({joinMaskShow:!1})},getRewardRules:function(){var t=this;if((0,n.reportAction)("poi-getRewardRules",1),!this.data.rewardRules)return h.request({url:"".concat(l.userShareApi,"/getSignInfo"),data:{userId:b.globalData.userId,token:b.globalData.token,poiId:this.data.id||"",poiIdEncrypt:this.data.idEncrypt||""},method:"GET"}).then((function(e){if(e&&e.data&&0===e.data.code){var a=e.data.data||{},o=a.deadlineTime?" 至".concat((i=a.deadlineTime,n=new Date(i),r="".concat(n.getFullYear(),"年"),s="".concat(n.getMonth()+1,"月"),c="".concat(n.getDate(),"日"),"".concat(r).concat(s).concat(c)),"截止"):"";t.setData({rewardRules:"".concat(a.rewardRule||"").concat(o)})}else d.showToast({icon:"none",title:e.data&&e.data.message});var i,n,r,s,c})).catch((function(t){console.log("err",t)}))},showZanConfirm:function(){var t=this;(0,n.reportAction)("poi-showZanConfirm",1),this.getZanStatus().then((function(){t.data.zanStatus||t.showConfirmAndReport()})).catch((function(){t.showConfirmAndReport()}))},showConfirmAndReport:function(){(0,n.reportAction)("poi-showConfirmAndReport",1),this.setData({confirmShow:!0})},handleCancel:function(){(0,n.reportAction)("poi-handleCancel",1),this.setData({confirmShow:!1})},handleConfirm:p.debounce((function(){(0,n.reportAction)("poi-handleConfirm",1),this.data.zanStatus||this.handleZan(!0),this.setData({confirmShow:!1})})),cancleSubscribe:function(){this.setData({showModalStatus:!1})},showPopUp:function(){var t=this,e=(new Date).getDate(),a=d.getStorageSync("lastViewDate"),o=this;if(e!==a){try{d.setStorageSync("lastViewDate",e)}catch(t){}d.getSetting({withSubscriptions:!0,success:function(e){var a=e&&e.subscriptionsSetting;if(!a||a.mainSwitch){var i=a&&a.itemSettings,n=a&&a.itemSettings?Object.keys(a.itemSettings):[],r=[],s=[];(t.isUnderLoad?g:m).forEach((function(t){-1!==n.indexOf(t)&&r.push(t)}));var c=!(r.length>0);c?u.moduleView("b_group_1bvqb0or_mv",{type:t.isUnderLoad?"offline":"online"},{cid:"c_doyuzb5v"}):(r.forEach((function(t){var e="accept"===(i&&i[t]);s.push({templateId:t,auth:e})})),o.subMsgReq(s)),o.setData({showModalStatus:c})}}})}},hidePopup:function(){u.moduleClick("b_group_1bvqb0or_mc",{type:this.isUnderLoad?"offline":"online"},{cid:"c_doyuzb5v"}),(0,n.recordAction)(r.foodPoiMessageClick,{type:"func"});var t=[],e=this,a=e.isUnderLoad?g:m;"function"==typeof d.requestSubscribeMessage&&d.requestSubscribeMessage({tmplIds:a,_bizType:"0501",_scenesType:e.isUnderLoad?"foodcoupon,foodcouponddl,poiActivity":"spike01,daocanHuodong22102501,poiActivity",success:function(t){console.log("====订阅消息success",t)},fail:function(t){console.log("订阅消息failed",t)},complete:function(o){a.forEach((function(e){var a=o&&o[e]||"";t.push({templateId:e,auth:"accept"===a})})),e.subMsgReq(t)}}),this.setData({showModalStatus:!1},(function(){(0,n.reduceAction)(r.foodPoiMessageClick,{type:"func",val:1})}))},subMsgReq:function(t){b.getAuthInfo().then((function(e){var a=e.token;a&&h.request({url:"https://apimeishi.meituan.com/report/api/poi/templateAuthV2",data:t,header:{token:a},method:"POST"}).then((function(t){console.log("====授权弹窗请求成功",t)})).catch((function(t){console.log("====授权弹窗请求失败",t)}))}))}});
},{isPage:true,isComponent:true,currentFile:'mt/pages/food/poi.js'});require("mt/pages/food/poi.js");$gwx16_XC_49=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_49 || [];
function gz$gwx16_XC_49_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_49_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_49_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_49_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_49_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_49_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_49=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_49=true;
var x=['./mt/pages/mycomment/my-comment.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_49_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_49";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_49();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/pages/mycomment/my-comment.wxml'] = [$gwx16_XC_49, './mt/pages/mycomment/my-comment.wxml'];else __wxAppCode__['mt/pages/mycomment/my-comment.wxml'] = $gwx16_XC_49( './mt/pages/mycomment/my-comment.wxml' );
	;__wxRoute = "mt/pages/mycomment/my-comment";__wxRouteBegin = true;__wxAppCurrentFile__="mt/pages/mycomment/my-comment.js";define("mt/pages/mycomment/my-comment.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=require("../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),t=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,o=require("../../../utils/util.js"),n=require("../../../utils/pt-report.js").reportAction,i=getApp();t({onLoad:function(t){try{n("mycomment_notfound_redirect",1);var m=(getCurrentPages()||[]).map((function(e){return e&&e.route||""}));i&&i.mtLogger&&i.mtLogger.info({message:"mycomment_notfound_redirect",extraInfo:JSON.stringify(m)})}catch(e){console.warn(e)}r.redirectTo({url:o.formatUrl("/pt-skyline/mycomment/my-comment",e(e({},t),{},{redirectFromNotFound:1}))})}});
},{isPage:true,isComponent:true,currentFile:'mt/pages/mycomment/my-comment.js'});require("mt/pages/mycomment/my-comment.js");$gwx16_XC_50=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_50 || [];
function gz$gwx16_XC_50_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_50_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_50_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_50_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'new-user-container flex-c-fs-c'])
Z([3,'goback'])
Z([3,'back-btn-box flex-r-c-c'])
Z([3,'back-btn'])
Z([3,'https://p0.meituan.net/ingee/7175a7bc78b327c91b6e64c1f65da1bb910.png'])
Z([3,'coupon-container flex-c-fs-c'])
Z([3,'module-title flex-r-c-c'])
Z([3,'img'])
Z([3,'https://p0.meituan.net/ingee/8f6ae90a5a24d1a08ee19973acf80d7f4410.png'])
Z([[2,'&&'],[[2,'&&'],[[2,'>'],[[7],[3,'totalMoney']],[1,0]],[[2,'==='],[[7],[3,'newUserCouponStatus']],[1,1]]],[[2,'!'],[[7],[3,'modalVisible']]]])
Z(z[7])
Z([3,'https://p0.meituan.net/ingee/e7ad5688852cdf5e873c346f9c0c653b4360.png'])
Z([[2,'==='],[[7],[3,'newUserCouponStatus']],[1,3]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'newUserCouponStatus']],[1,1]],[[2,'!'],[[7],[3,'modalVisible']]]])
Z([3,'coupon-box flex-r-fs-fs'])
Z([[2,'==='],[[6],[[7],[3,'couponList']],[3,'length']],[1,1]])
Z([[9],[[10],[[6],[[7],[3,'couponList']],[1,0]]],[[8],'index',[1,0]]])
Z([3,'single-coupon'])
Z([[2,'==='],[[6],[[7],[3,'couponList']],[3,'length']],[1,2]])
Z([3,'coupon'])
Z([[7],[3,'couponList']])
Z([3,'index'])
Z([[9],[[10],[[7],[3,'coupon']]],[[8],'index',[[7],[3,'index']]]])
Z([3,'two-coupon'])
Z(z[19])
Z(z[20])
Z(z[21])
Z([[9],[[9],[[10],[[7],[3,'coupon']]],[[8],'foldList',[[7],[3,'foldList']]]],[[8],'index',[[7],[3,'index']]]])
Z(z[19])
Z([3,'onClickMoreBtn'])
Z([3,'more-btn-box flex-r-c-c'])
Z([[2,'?:'],[[7],[3,'showMoreBtn']],[1,''],[1,'min-height: 4rpx;']])
Z([[7],[3,'showMoreBtn']])
Z(z[7])
Z([3,'https://p0.meituan.net/ingee/a8baea552cad32db4ab3b2c51bbb6e11776.png'])
Z([[2,'?:'],[[7],[3,'foldList']],[1,''],[1,'transform: rotateX(180deg);']])
Z([[7],[3,'hasLogin']])
Z([[7],[3,'reachBottomTag']])
Z([[7],[3,'totalHeight']])
Z([[7],[3,'modalVisible']])
Z([3,'onClickCloseBtn'])
Z([3,'catchTap'])
Z([3,'modal-mask flex-r-c-c'])
Z([3,'mask'])
Z(z[41])
Z([3,'modal-container flex-c-fs-c'])
Z([3,'header flex-c-fs-c'])
Z(z[40])
Z([3,'close-btn'])
Z([3,'closeBtn'])
Z([3,'https://p0.meituan.net/ingee/6dcb4e3ad44a712d21647ede30c21dfa2105.png'])
Z([3,'goCouponPage'])
Z([3,'modal-sub-title flex-r-c-c'])
Z([3,'arrow'])
Z(z[34])
Z([3,'modal-coupon-box flex-c-fs-c'])
Z([1,true])
Z(z[56])
Z(z[56])
Z(z[56])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[27])
Z([3,'modal-coupon'])
Z(z[40])
Z([3,'btn'])
Z(z[66])
Z([3,'https://p0.meituan.net/ingee/78efbb2f7523441b147a7a5c75aada1324406.png'])
Z(z[17])
Z([3,'onClickCoupon'])
Z([a,[3,'single-coupon coupon-mv flex-r-sb-c '],[[2,'?:'],[[7],[3,'canUse']],[1,''],[1,'coupon-gray']]])
Z([[7],[3,'index']])
Z([[7],[3,'couponTab']])
Z(z[23])
Z(z[70])
Z([a,[3,'two-coupon coupon-mv flex-r-sb-c '],z[71][2]])
Z(z[72])
Z([[2,'?:'],[[2,'==='],[[7],[3,'index']],[1,0]],[1,'margin-right: 12rpx'],[1,'']])
Z(z[73])
Z(z[19])
Z(z[70])
Z([a,[3,'coupon coupon-mv flex-c-fs-c '],z[71][2]])
Z(z[72])
Z([[2,'&&'],[[2,'!'],[[2,'&&'],[[7],[3,'foldList']],[[2,'<'],[[7],[3,'index']],[1,6]]]],[[7],[3,'foldList']]])
Z([[2,'?:'],[[2,'<'],[[2,'%'],[[7],[3,'index']],[1,3]],[1,2]],[1,'margin-right: 12rpx;'],[1,'']])
Z(z[73])
Z(z[64])
Z(z[73])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_50_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_50_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_50=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_50=true;
var x=['./mt/pages/new-user/index.wxml'];d_[x[0]]={}
d_[x[0]]["single-coupon"]=function(e,s,r,gg){
var z=gz$gwx16_XC_50_1()
var b=x[0]+':single-coupon'
r.wxVkey=b
gg.f=$gdc(f_["./mt/pages/new-user/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',70,'class',1,'data-index',2],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,73,e,s,gg)){xC.wxVkey=1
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
d_[x[0]]["two-coupon"]=function(e,s,r,gg){
var z=gz$gwx16_XC_50_1()
var b=x[0]+':two-coupon'
r.wxVkey=b
gg.f=$gdc(f_["./mt/pages/new-user/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',75,'class',1,'data-index',2,'style',3],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,79,e,s,gg)){xC.wxVkey=1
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
d_[x[0]]["coupon"]=function(e,s,r,gg){
var z=gz$gwx16_XC_50_1()
var b=x[0]+':coupon'
r.wxVkey=b
gg.f=$gdc(f_["./mt/pages/new-user/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',81,'class',1,'data-index',2,'hidden',3,'style',4],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,86,e,s,gg)){xC.wxVkey=1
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
d_[x[0]]["modal-coupon"]=function(e,s,r,gg){
var z=gz$gwx16_XC_50_1()
var b=x[0]+':modal-coupon'
r.wxVkey=b
gg.f=$gdc(f_["./mt/pages/new-user/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,88,e,s,gg)){oB.wxVkey=1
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
var z=gz$gwx16_XC_50_1()
var fW6=_n('view')
_rz(z,fW6,'class',0,e,s,gg)
var cX6=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var hY6=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(cX6,hY6)
_(fW6,cX6)
var oZ6=_n('view')
_rz(z,oZ6,'class',5,e,s,gg)
var o26=_n('view')
_rz(z,o26,'class',6,e,s,gg)
var a46=_mz(z,'image',['class',7,'src',1],[],e,s,gg)
_(o26,a46)
var l36=_v()
_(o26,l36)
if(_oz(z,9,e,s,gg)){l36.wxVkey=1
}
var t56=_mz(z,'image',['class',10,'src',1],[],e,s,gg)
_(o26,t56)
l36.wxXCkey=1
_(oZ6,o26)
var c16=_v()
_(oZ6,c16)
if(_oz(z,12,e,s,gg)){c16.wxVkey=1
}
else if(_oz(z,13,e,s,gg)){c16.wxVkey=2
var e66=_n('view')
_rz(z,e66,'class',14,e,s,gg)
var b76=_v()
_(e66,b76)
if(_oz(z,15,e,s,gg)){b76.wxVkey=1
var o86=_v()
_(b76,o86)
var x96=_oz(z,17,e,s,gg)
var o06=_gd(x[0],x96,e_,d_)
if(o06){
var fA7=_1z(z,16,e,s,gg) || {}
var cur_globalf=gg.f
o86.wxXCkey=3
o06(fA7,fA7,o86,gg)
gg.f=cur_globalf
}
else _w(x96,x[0],1,1370)
}
else if(_oz(z,18,e,s,gg)){b76.wxVkey=2
var cB7=_v()
_(b76,cB7)
var hC7=function(cE7,oD7,oF7,gg){
var aH7=_v()
_(oF7,aH7)
var tI7=_oz(z,23,cE7,oD7,gg)
var eJ7=_gd(x[0],tI7,e_,d_)
if(eJ7){
var bK7=_1z(z,22,cE7,oD7,gg) || {}
var cur_globalf=gg.f
aH7.wxXCkey=3
eJ7(bK7,bK7,aH7,gg)
gg.f=cur_globalf
}
else _w(tI7,x[0],1,1572)
return oF7
}
cB7.wxXCkey=2
_2z(z,20,hC7,e,s,gg,cB7,'coupon','index','index')
}
else{b76.wxVkey=3
var oL7=_v()
_(b76,oL7)
var xM7=function(fO7,oN7,cP7,gg){
var oR7=_v()
_(cP7,oR7)
var cS7=_oz(z,28,fO7,oN7,gg)
var oT7=_gd(x[0],cS7,e_,d_)
if(oT7){
var lU7=_1z(z,27,fO7,oN7,gg) || {}
var cur_globalf=gg.f
oR7.wxXCkey=3
oT7(lU7,lU7,oR7,gg)
gg.f=cur_globalf
}
else _w(cS7,x[0],1,1740)
return cP7
}
oL7.wxXCkey=2
_2z(z,25,xM7,e,s,gg,oL7,'coupon','index','index')
}
b76.wxXCkey=1
_(c16,e66)
var aV7=_mz(z,'view',['bindtap',29,'class',1,'style',2],[],e,s,gg)
var tW7=_v()
_(aV7,tW7)
if(_oz(z,32,e,s,gg)){tW7.wxVkey=1
var eX7=_mz(z,'image',['class',33,'src',1,'style',2],[],e,s,gg)
_(tW7,eX7)
}
tW7.wxXCkey=1
tW7.wxXCkey=3
_(c16,aV7)
}
else{c16.wxVkey=3
}
c16.wxXCkey=1
c16.wxXCkey=3
_(fW6,oZ6)
var bY7=_mz(z,'feed',['loginState',36,'reachBottomTag',1,'totalHeight',2],[],e,s,gg)
_(fW6,bY7)
_(r,fW6)
var oV6=_v()
_(r,oV6)
if(_oz(z,39,e,s,gg)){oV6.wxVkey=1
var oZ7=_mz(z,'view',['bindtap',40,'catchtouchmove',1,'class',2,'data-source',3],[],e,s,gg)
var x17=_mz(z,'view',['catchtap',44,'class',1],[],e,s,gg)
var o27=_n('view')
_rz(z,o27,'class',46,e,s,gg)
var f37=_mz(z,'image',['bindtap',47,'class',1,'data-source',2,'src',3],[],e,s,gg)
_(o27,f37)
var c47=_mz(z,'view',['bindtap',51,'class',1],[],e,s,gg)
var h57=_mz(z,'image',['class',53,'src',1],[],e,s,gg)
_(c47,h57)
_(o27,c47)
_(x17,o27)
var o67=_mz(z,'scroll-view',['class',55,'enableFlex',1,'enhanced',2,'scrollY',3,'showScrollbar',4],[],e,s,gg)
var c77=_v()
_(o67,c77)
var o87=function(a07,l97,tA8,gg){
var bC8=_v()
_(tA8,bC8)
var oD8=_oz(z,64,a07,l97,gg)
var xE8=_gd(x[0],oD8,e_,d_)
if(xE8){
var oF8=_1z(z,63,a07,l97,gg) || {}
var cur_globalf=gg.f
bC8.wxXCkey=3
xE8(oF8,oF8,bC8,gg)
gg.f=cur_globalf
}
else _w(oD8,x[0],1,3974)
return tA8
}
c77.wxXCkey=2
_2z(z,61,o87,e,s,gg,c77,'coupon','index','index')
_(x17,o67)
var fG8=_mz(z,'image',['bindtap',65,'class',1,'data-source',2,'src',3],[],e,s,gg)
_(x17,fG8)
_(oZ7,x17)
_(oV6,oZ7)
}
oV6.wxXCkey=1
oV6.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_50";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_50();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/pages/new-user/index.wxml'] = [$gwx16_XC_50, './mt/pages/new-user/index.wxml'];else __wxAppCode__['mt/pages/new-user/index.wxml'] = $gwx16_XC_50( './mt/pages/new-user/index.wxml' );
	;__wxRoute = "mt/pages/new-user/index";__wxRouteBegin = true;__wxAppCurrentFile__="mt/pages/new-user/index.js";define("mt/pages/new-user/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireWildcard").default,t=require("../../../@babel/runtime/helpers/defineProperty"),o=require("../../../@babel/runtime/helpers/objectSpread2");require("../../../@babel/runtime/helpers/Arrayincludes");var n=require("../../../npm/@mtfe/mt-weapp-sdks/index.js"),i=e(require("../../../utils/pt-report.js")),r=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),a=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,s=require("../../../npm/@mtfe/wx-rc-finger/dist/finger.js"),u=function(e){return e<10?"0"+e:e},p={2:"去使用",3:"已使用",4:"已过期"},c="b_group_noh6r33p_mv",l="b_group_jd569asv_mc",d="b_group_jd569asv_mv",h="b_group_85rbp216_mc",g="b_group_so6axtlj_mc",m="b_group_so6axtlj_mv",_="b_group_9xy3ap0h_mc",v="b_group_9xy3ap0h_mv",b="b_group_a32k5ath_mc",f="b_group_a32k5ath_mv",y="b_group_srq6em8p_mc",x="b_group_srq6em8p_mv",C="b_group_xej7eo5o_mc",R="b_group_xej7eo5o_mv",w={cid:"c_group_ac9y1m1z",category:"group"},M="/pt-skyline/coupons/coupons";function S(e,t){var o=null;return function(){if(!o){o=setTimeout((function(){clearTimeout(o),o=null}),t);var n=this,i=arguments;e.apply(n,i)}}}a({data:{statusBarHeight:20,navBarHeight:44,totalHeight:64,hasLogin:!0,couponList:[],totalMoney:0,showMoreBtn:!0,foldList:!0,modalVisible:!1,newUserCouponStatus:0,reachBottomTag:0},firstPv:!0,onLoad:function(){this.initNavBarStyle(),i.recordActionMult([{key:"new_user_coupon_request",type:"render"},{key:"new_user_feed_render",type:"render"},{key:"new_user_feed_request",type:"render"}]),this.lxCouponList=[],getApp().globalData.token?this.getCouponList():(this.setData({hasLogin:!1}),this.lxReport("MV",f,{button_name:"登录"}))},onShow:function(){this.lxReport("PV"),this.firstPv?this.firstPv=!1:this.checkLoginState()},checkLoginState:function(){var e=this,t=getApp().globalData.token,o=this.data.hasLogin;t&&!o&&this.setData({hasLogin:!!t},(function(){e.getCouponList()}))},onHide:function(){this.lxReport("PD"),i.pageHideReduce()},onUnload:function(){this.lxReport("PD"),i.pageHideReduce(),this.couponObserver&&this.couponObserver.disconnect(),this.couponObserver=null},onReachBottom:S((function(){this.setData({reachBottomTag:Date.now()})}),500),onShareAppMessage:function(){return{title:"恭喜你获得新人大额券包",imageUrl:"https://p0.meituan.net/travelcube/e16d56bdcf77178ec32bf717f3006b07203068.png"}},initNavBarStyle:function(){var e=this;r.getSystemInfo({success:function(t){var o=t||{},n=o.system,i=void 0===n?"":n,r=o.statusBarHeight,a=void 0===r?20:r,s=i.includes("iOS")?44:48;e.setData({totalHeight:a+s,navBarHeight:s,statusBarHeight:a})}})},onClickCover:S((function(e){var t=((e&&e.currentTarget||{}).dataset||{}).source;"login"===t?(this.lxReport("MC",b,{button_name:"登录"}),getApp().login()):"receive"===t&&(this.lxReport("MC",b,{button_name:"领取"}),this.getCouponList())}),500),onClickCoupon:S((function(e){var t=this,o=(e&&e.currentTarget||{}).dataset||{},n=o.index,r=o.poi,a=this.lxCouponList[n]||{},s=a.playWayId,u=a.btnName,p=a.couponJumpUrl;"modal"===r?this.lxReport("MC",_,{item_index:n,play_type_id:s},!0):this.lxReport("MC",y,{item_index:n,play_type_id:s,button_name:u},!0),"去使用"===u&&(i.recordAction("new_user_coupon_navigate",{type:"navigate"}),this.pageJump(p||M,(function(){t.pageJump(M,(function(){t.msgReport({content:JSON.stringify({coupon:a}),sec_category:"新客专区券包跳转失败"})}))})))}),500),onClickMoreBtn:function(){var e=this,t=this.data.foldList,o=!t;this.lxReport("MC",C,{button_name:t?"查看更多":"收起"}),this.setData({foldList:o},(function(){e.lxReport("MV",R,{button_name:o?"查看更多":"收起"})}))},goback:function(){var e=getCurrentPages();e&&e.length>1?r.navigateBack():r.reLaunch({url:"/index/pages/mt/mt"})},catchTap:function(){},onClickCloseBtn:function(e){var t=this,o=((e&&e.target||{}).dataset||{}).source;"closeBtn"===o?this.lxReport("MC",h):"btn"===o&&this.lxReport("MC",l),this.setData({modalVisible:!1,newUserCouponStatus:1},(function(){t.initCouponObserver(),t.data.showMoreBtn&&t.lxReport("MV",R,{button_name:"查看更多"})}))},getCouponList:function(){var e=this,t=getApp();t.login().then((function(){s.g((function(o){var r=t.version,a=t.globalData,s=a.uuid,l=a.appid,h=a.token,g=a.openId,_=a.openIdCipher;n.apiSDK.request({url:"https://web.meituan.com/api/newUserZone/toReceiveList",header:{token:h},method:"POST",useSign:!0,data:{uuid:s,appid:l,token:h,version:r,appletsFingerprint:o,openid:g,expoId:_},success:function(t){if(t&&t.data){var o=t.data,n=o.code,r=o.data||{},a=r.couponList,s=r.newUserCouponStatus;if(i.reduceAction("new_user_coupon_request",{type:"render",val:1}),0===n&&a){i.recordAction("new_user_coupon_render",{type:"render"}),0===a.length?s=3:2===s&&(a=a.filter((function(e){return e&&2===e.couponStatus})));var l=0,h=[];a=a.map((function(e){var t=e.money,o=e.playWayId,n=e.minConsume,i=e.couponTab,r=e.couponStatus,a=e.couponJumpUrl,s=e.playWayTitle,c=e.activityEndTime;isNaN(t)||(l+=t);var d,g,m,_,v,b=p[r]||"已失效";return h.push({playWayId:o,couponJumpUrl:a,btnName:b,hasReportInModal:!1,hasReport:!1}),{money:t,btnName:b,couponTab:i,playWayTitle:s,minConsume:0===n?"无门槛":"满".concat(n,"元可用"),expireTime:(d=c,g=new Date(d),m=g.getFullYear(),_=g.getMonth()+1,v=g.getDate(),"有效期至".concat(u(m),".").concat(u(_),".").concat(u(v))),canUse:"去使用"===b}})),e.lxCouponList=h;var g=2===s,_=a.length>6;e.setData({totalMoney:l,couponList:a,showMoreBtn:_,modalVisible:g,newUserCouponStatus:s},(function(){i.reduceAction("new_user_coupon_render",{type:"render",val:1}),g?(e.lxReport("MV",c),e.lxReport("MV",d),e.lxReport("MV",m),e.initCouponObserver()):4===s?e.lxReport("MV",f,{button_name:"领取"}):1===s&&(e.initCouponObserver(),_&&e.lxReport("MV",R,{button_name:"查看更多"}))}))}else 3006===n?e.onShowToast("仅限新用户参加~"):e.onShowToast("领券失败，请稍后重试")}},fail:function(){e.onShowToast("领券失败，请稍后重试")}})}))}))},goCouponPage:function(){this.lxReport("MC",g,{},!0),this.pageJump(M)},pageJump:function(e,t){r.navigateTo({url:e,fail:function(){r.switchTab({url:e,fail:function(){r.hideLoading(),r.hideToast(),r.showToast({title:"页面跳转失败",icon:"none",duration:1e3}),t&&t()}})}})},onShowToast:function(e){r.hideLoading(),r.hideToast(),r.showToast({title:e,icon:"none",duration:1e3})},initCouponObserver:function(){var e=this;this.couponObserver&&(this.couponObserver.disconnect(),this.couponObserver=null),this.couponObserver=this.createIntersectionObserver({observeAll:!0}).relativeToViewport(),this.couponObserver.observe(".coupon-mv",(function(t){if(t&&t.intersectionRatio>0){var o=t.dataset||{},n=o.index,i=o.poi,r=e.lxCouponList[n]||{},a=r.playWayId,s=r.btnName,u=r.hasReportInModal,p=void 0===u||u,c=r.hasReport,l=void 0===c||c,d="modal"===i?"hasReportInModal":"hasReport";"modal"===i?p||(e.lxReport("MV",v,{item_index:n,play_type_id:a},!0),r.hasReportInModal=!0):l||(e.lxReport("MV",x,{item_index:n,play_type_id:a,button_name:s},!0),r.hasReport=!0),(e.lxCouponList||[]).every((function(e){return e&&e[d]}))&&(e.couponObserver.disconnect(),e.couponObserver=null)}}))},lxReport:function(e,i){var r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},a=arguments.length>3&&void 0!==arguments[3]&&arguments[3];"PV"===e?n.lxSDK.pageView(w.cid,{},w):"PD"===e?n.lxSDK.pageDisappear():"MC"===e?(a&&n.lxSDK.setTagWithCtx(this,w.category,t({},w.cid,o({bid:i},r))),n.lxSDK.moduleClick(i,r,w)):"MV"===e&&n.lxSDK.moduleView(i,r,w)},msgReport:function(e){var t=e.content,o=e.sec_category,n=getApp();n.owl&&n.owl.error&&n.owl.error.pushError({sec_category:o,content:t,category:"jsError",level:"info"},!0)}});
},{isPage:true,isComponent:true,currentFile:'mt/pages/new-user/index.js'});require("mt/pages/new-user/index.js");$gwx16_XC_51=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_51 || [];
function gz$gwx16_XC_51_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_51_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_51_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_51_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'cards']],[[6],[[7],[3,'cards']],[3,'length']]])
Z([[7],[3,'cards']])
Z([[7],[3,'index']])
Z([3,'selectCard'])
Z(z[3])
Z([[6],[[7],[3,'item']],[3,'cipher']])
Z([[7],[3,'item']])
Z([[7],[3,'selected']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_51_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_51_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_51=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_51=true;
var x=['./mt/pages/order/merchant-vouchers.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_51_1()
var hI8=_v()
_(r,hI8)
if(_oz(z,0,e,s,gg)){hI8.wxVkey=1
var oJ8=_v()
_(hI8,oJ8)
var cK8=function(lM8,oL8,aN8,gg){
var eP8=_mz(z,'voucher',['bind:selectAndBack',3,'bindtap',1,'data-code',2,'item',3,'selected',4],[],lM8,oL8,gg)
_(aN8,eP8)
return aN8
}
oJ8.wxXCkey=4
_2z(z,1,cK8,e,s,gg,oJ8,'item','index','{{index}}')
}
else{hI8.wxVkey=2
}
hI8.wxXCkey=1
hI8.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_51";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_51();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/pages/order/merchant-vouchers.wxml'] = [$gwx16_XC_51, './mt/pages/order/merchant-vouchers.wxml'];else __wxAppCode__['mt/pages/order/merchant-vouchers.wxml'] = $gwx16_XC_51( './mt/pages/order/merchant-vouchers.wxml' );
	;__wxRoute = "mt/pages/order/merchant-vouchers";__wxRouteBegin = true;__wxAppCurrentFile__="mt/pages/order/merchant-vouchers.js";define("mt/pages/order/merchant-vouchers.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),t=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,n=require("./order.api.js"),o=getApp();t({data:{selected:0,cards:[]},selectCard:function(t){var n=t.currentTarget.dataset.code;n==this.data.selected?(delete o.globalData.merchantVoucherscode,this.setData({selected:0})):(this.setData({selected:n}),o.globalData.merchantVoucherscode=n,e.navigateBack())},onLoad:function(t){var o=this;switch(t.type){case"1":this.getMerchantVouchers=n.getvouchers;break;case"2":this.getMerchantVouchers=n.getYuleCoupon;break;default:this.getMerchantVouchers=n.getYuleCoupon}this.setData({selected:t.code||0}),this.getMerchantVouchers({dealId:t.id,price:t.price,quantity:t.quantity,cityid:t.ci,offlinechannel:t.offlinechannel,type:2}).then((function(n){return n&&(n=n.filter((function(e){return e.canUse}))).length>0&&(o.setData({cards:n}),"2"===t.type&&e.setStorage({key:"shopCouponList",data:n,success:function(){console.log("setshopCouponListStorage success")},fail:function(){console.log("setshopCouponListStorage fail")}})),null}))},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){}});
},{isPage:true,isComponent:true,currentFile:'mt/pages/order/merchant-vouchers.js'});require("mt/pages/order/merchant-vouchers.js");$gwx16_XC_52=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_52 || [];
function gz$gwx16_XC_52_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_52_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_52_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_52_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'cards']],[[6],[[7],[3,'cards']],[3,'length']]])
Z([[7],[3,'cards']])
Z([[7],[3,'index']])
Z([3,'selectAndBack'])
Z([3,'selectCard'])
Z([[6],[[7],[3,'item']],[3,'cipher']])
Z([[7],[3,'item']])
Z([[7],[3,'selected']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_52_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_52_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_52=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_52=true;
var x=['./mt/pages/order/vouchers.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_52_1()
var oR8=_v()
_(r,oR8)
if(_oz(z,0,e,s,gg)){oR8.wxVkey=1
var xS8=_v()
_(oR8,xS8)
var oT8=function(cV8,fU8,hW8,gg){
var cY8=_mz(z,'voucher',['bind:selectAndBack',3,'bindtap',1,'data-code',2,'item',3,'selected',4],[],cV8,fU8,gg)
_(hW8,cY8)
return hW8
}
xS8.wxXCkey=4
_2z(z,1,oT8,e,s,gg,xS8,'item','index','{{index}}')
}
else{oR8.wxVkey=2
}
oR8.wxXCkey=1
oR8.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_52";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_52();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/pages/order/vouchers.wxml'] = [$gwx16_XC_52, './mt/pages/order/vouchers.wxml'];else __wxAppCode__['mt/pages/order/vouchers.wxml'] = $gwx16_XC_52( './mt/pages/order/vouchers.wxml' );
	;__wxRoute = "mt/pages/order/vouchers";__wxRouteBegin = true;__wxAppCurrentFile__="mt/pages/order/vouchers.js";define("mt/pages/order/vouchers.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),t=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,a=require("./order.api.js"),o=getApp();t({data:{selected:0,cards:[]},selectCard:function(e){var t=e.currentTarget.dataset.code;t==this.data.selected?(delete o.globalData.voucherscode,this.setData({selected:0})):(this.setData({selected:t}),o.globalData.voucherscode=t)},tapback:function(){this.back()},back:function(t){var a=t||this.data.selected;a?o.globalData.voucherscode=a:delete o.globalData.voucherscode,e.navigateBack()},selectAndBack:function(e){var t=e.detail.code;this.back(t)},onLoad:function(t){var o=this;try{var c=e.getSystemInfoSync();/iPhone X/i.test(c.model)&&this.setData({isIpx:!0})}catch(e){console.error(e)}switch(t.type){case"1":this.getvouchers=a.getvouchers;break;case"2":this.getvouchers=a.getYuleCoupon;break;default:this.getvouchers=a.getYuleCoupon}this.setData({selected:t.code||0}),this.getvouchers({dealId:t.id,price:t.price,quantity:t.quantity,cityid:t.ci,offlinechannel:t.offlinechannel}).then((function(a){return a&&(a=a.filter((function(e){return e.canUse}))).length>0&&(o.setData({cards:a}),console.log("抵用券",a),"2"===t.type&&e.setStorage({key:"couponList",data:a,success:function(){console.log("setStorage success")},fail:function(){console.log("setStorage fail")}})),null}))},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){}});
},{isPage:true,isComponent:true,currentFile:'mt/pages/order/vouchers.js'});require("mt/pages/order/vouchers.js");$gwx16_XC_53=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_53 || [];
function gz$gwx16_XC_53_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_53_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_53_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_53_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'swiperChange'])
Z([[7],[3,'activeIndex']])
Z([a,[3,'height: '],[[7],[3,'albumHeigh']],[3,'px']])
Z([[7],[3,'album']])
Z([[7],[3,'index']])
Z([3,'poi-album-list'])
Z([a,z[2][1],z[2][2],z[2][3]])
Z([3,'pic'])
Z([[6],[[7],[3,'item']],[3,'pics']])
Z(z[4])
Z([3,'previewImg'])
Z([3,'pic-view'])
Z(z[4])
Z(z[1])
Z([3,'listImgErr'])
Z([3,'poi-pic'])
Z([[6],[[7],[3,'pic']],[3,'url']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_53_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_53_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_53=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_53=true;
var x=['./mt/pages/poi/album.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_53_1()
var l18=_mz(z,'swiper',['bindchange',0,'current',1,'style',1],[],e,s,gg)
var a28=_v()
_(l18,a28)
var t38=function(b58,e48,o68,gg){
var o88=_mz(z,'scroll-view',['enableBackToTop',-1,'scrollY',-1,'class',5,'style',1],[],b58,e48,gg)
var f98=_v()
_(o88,f98)
var c08=function(oB9,hA9,cC9,gg){
var lE9=_mz(z,'view',['bindtap',10,'class',1,'data-index',2,'data-tagindex',3],[],oB9,hA9,gg)
var aF9=_mz(z,'image',['lazyLoad',-1,'binderror',14,'class',1,'src',2],[],oB9,hA9,gg)
_(lE9,aF9)
_(cC9,lE9)
return cC9
}
f98.wxXCkey=4
_2z(z,8,c08,b58,e48,gg,f98,'pic','index','{{index}}')
_(o68,o88)
return o68
}
a28.wxXCkey=4
_2z(z,3,t38,e,s,gg,a28,'item','index','{{index}}')
_(r,l18)
var tG9=_n('mt-back')
_(r,tG9)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_53";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_53();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/pages/poi/album.wxml'] = [$gwx16_XC_53, './mt/pages/poi/album.wxml'];else __wxAppCode__['mt/pages/poi/album.wxml'] = $gwx16_XC_53( './mt/pages/poi/album.wxml' );
	;__wxRoute = "mt/pages/poi/album";__wxRouteBegin = true;__wxAppCurrentFile__="mt/pages/poi/album.js";define("mt/pages/poi/album.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../@babel/runtime/helpers/toConsumableArray"),i=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),a=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,n=require("../../../config.js"),r=require("../../../utils/util.js"),s=(require("../../../utils/lx.js"),require("../../../utils/pt-report.js")),c=s.recordAction,o=s.reduceAction,u=getApp(),p="album-image-render";a({data:{activeIndex:"",album:[],albumHeigh:i.getSystemInfoSync().windowHeight-50,imgheights:{}},swiperChange:function(e){this.setData({activeIndex:e.detail.current})},imageLoad:function(e){var t=e.detail.width,i=e.detail.height,a=e.currentTarget.dataset.index,n=(i=750/(t/i),this.data.imgheights);n[a]=i,this.setData({imgheights:n})},onLoad:function(t){e=t.id;var a=this;this.getAlbum({poiId:e},(function(e){if(c(p,{type:"render"}),e instanceof Array){var t=new Map;(e=e||[]).forEach((function(e){if(e.typeName){var i=t.get(e.typeId);if(i)i.pics.push(e),t.set(e.typeId,{typeName:e.typeName,pics:i.pics});else{var a=[];a.push(e),t.set(e.typeId,{typeName:e.typeName,pics:a})}}})),t.set(100,{typeName:"全部",pics:e});var n=[];t.forEach((function(e,t){var i={typeId:t,typeName:e.typeName,pics:e.pics};n.push(i)}));var r=n.map((function(e){return e.pics.map((function(e){return e.url}))}));a.setData({album:n,activeIndex:0,albumUrls:r},(function(){o(p,{type:"render",val:1})}))}else i.showToast({title:"数据读取失败,即将返回首页",icon:"none",duration:1500,success:function(){setTimeout((function(){o(p,{type:"render",val:0}),i.hideToast(),i.reLaunch({url:"/index/pages/mt/mt"})}),1500)}})}))},checkTab:function(e){var t=e.currentTarget.dataset.index;this.setData({activeIndex:t})},onReady:function(){},onShow:function(){u.lxPvReport(r.getCid()),i.setNavigationBarTitle({title:"商家相册"})},closeBigImg:function(){this.setData({showBig:!1})},getSwiperPics:function(e){var i=this.data.album[this.tagIndex].pics,a=i.slice(e-5>0?e-5:0,e),n=i.slice(e+1,e+1+5),r=[].concat(t(a),[i[e]],t(n));console.log("picsPart1",a),console.log("picsPart2",n);var s=5;return a.length<5&&(s=a.length),{swiperPics:r,currentIndex:s}},previewImg:function(e){var t=e.currentTarget.dataset,a=+t.index,n=+t.tagindex,r=this.data.album[n].pics,s=this.data.albumUrls[n];i.previewImage({_mt:{sceneToken:"pt-6cc65e4bf0173693"},current:r[a].url,urls:s})},getAlbum:function(e,t,a){var s=this,c=n.poiAlunmApi,o=e.poiId?e.poiId:o;i.showToast({title:"数据读取中.",icon:"loading",duration:1e4}),r.request({url:"".concat(c).concat(o),mtsi:!0,success:function(e){i.hideToast(),t&&t.call(s,e.data)},fail:function(e){a&&a.call(s,e),u.showErrTip("数据读取失败,请重试")}})},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'mt/pages/poi/album.js'});require("mt/pages/poi/album.js");$gwx16_XC_54=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_54 || [];
function gz$gwx16_XC_54_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_54_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_54_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_54_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_54_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_54_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_54=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_54=true;
var x=['./mt/pages/poi/poi.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_54_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_54";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_54();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/pages/poi/poi.wxml'] = [$gwx16_XC_54, './mt/pages/poi/poi.wxml'];else __wxAppCode__['mt/pages/poi/poi.wxml'] = $gwx16_XC_54( './mt/pages/poi/poi.wxml' );
	;__wxRoute = "mt/pages/poi/poi";__wxRouteBegin = true;__wxAppCurrentFile__="mt/pages/poi/poi.js";define("mt/pages/poi/poi.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../utils/handle-poi-jump.js"),a=require("../../../utils/pt-report.js"),t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),i=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,o=require("../../../utils/lx.js"),r=require("../../utils/commonPoi.js"),d=getApp();i({extraData:{poiId:""},data:{utm_source:""},onLoad:function(e){var a=this;if("embedded"!==d.globalData.apiCategory&&"nativeFunctionalized"!==d.globalData.apiCategory||this.setData({embedded:!0,offModal:!0}),t.showLoading({title:"加载中..."}),e.scene&&!e.id){var i=decodeURIComponent(e.scene).split("_"),s=i.length;e.id=i[0],1==s?this.data.utm_source="pyqfx":2==i.length?o.setUTM({utm_source:i[1]}):i[2]&&o.setUTM({utm_source:i[2]})}this.extraData.poiId=e.id,r.validatePoiid.call(this,e.id),r.getAllPoiInfo.call(this,!0).then((function(t){var i=t&&t.data||{};if(-2===i.code&&"not login"===i.message&&(d.globalData.token||d.login()),t&&t.data&&-1===t.data.code&&console.error("request allpoiinfo error",t),t&&t.data&&t.data.data){var o=(t.data.data.baseInfo||{}).showType;a.handleDiscriminate(o,e)}}))},handleDiscriminate:function(i,o){(0,a.recordAction)("poi-transit-click",{type:"navigate"});var d=o||{},s=d.id,n=d.propagateData,c=d.movieid,l=d.source,u=d.query,p=u?"&".concat(r.formatUrl(u)):"";switch(t.hideLoading(),i){case"food":case"shopping":case"travel":e.gotoPoi[i]({id:s,query:p});break;case"hotel":e.gotoPoi[i]({id:s,propagateData:n,query:p});break;case"cinema":e.gotoPoi[i]({id:s,movieid:c,query:p});break;case"OverseaHotel":e.gotoPoi[i]({id:s,propagateData:n,query:p});break;case"zhenguo":e.gotoPoi[i]({id:s,source:l,query:p});break;default:t.redirectTo({url:"/gcpoi/pages/index?id=".concat(s).concat(p)})}}});
},{isPage:true,isComponent:true,currentFile:'mt/pages/poi/poi.js'});require("mt/pages/poi/poi.js");$gwx16_XC_55=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_55 || [];
function gz$gwx16_XC_55_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_55_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_55_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_55_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'loadMore'])
Z([3,'poi-list-view'])
Z([3,'true'])
Z([a,[3,'height:'],[[6],[[7],[3,'sysInfo']],[3,'windowHeight']],[3,'px']])
Z([[7],[3,'pois']])
Z([[7],[3,'index']])
Z([3,'callShopPhone'])
Z([3,'poi-phone'])
Z([[6],[[7],[3,'item']],[3,'phone']])
Z([3,'poi-info_phone'])
Z([3,'https://p1.meituan.net/wxapp/63cc06db327647d4b937a20a1ed19f4a1061.png'])
Z([[2,'||'],[[7],[3,'loading']],[[2,'!'],[[7],[3,'finished']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_55_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_55_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_55=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_55=true;
var x=['./mt/pages/poi/poi-list.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_55_1()
var oJ9=_mz(z,'scroll-view',['bindscrolltolower',0,'class',1,'scrollY',1,'style',2],[],e,s,gg)
var oL9=_v()
_(oJ9,oL9)
var fM9=function(hO9,cN9,oP9,gg){
var oR9=_mz(z,'view',['catchtap',6,'class',1,'data-phone',2],[],hO9,cN9,gg)
var lS9=_mz(z,'image',['class',9,'src',1],[],hO9,cN9,gg)
_(oR9,lS9)
_(oP9,oR9)
return oP9
}
oL9.wxXCkey=4
_2z(z,4,fM9,e,s,gg,oL9,'item','index','{{index}}')
var xK9=_v()
_(oJ9,xK9)
if(_oz(z,11,e,s,gg)){xK9.wxVkey=1
}
xK9.wxXCkey=1
_(r,oJ9)
var aT9=_n('mt-back')
_(r,aT9)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_55";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_55();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/pages/poi/poi-list.wxml'] = [$gwx16_XC_55, './mt/pages/poi/poi-list.wxml'];else __wxAppCode__['mt/pages/poi/poi-list.wxml'] = $gwx16_XC_55( './mt/pages/poi/poi-list.wxml' );
	;__wxRoute = "mt/pages/poi/poi-list";__wxRouteBegin = true;__wxAppCurrentFile__="mt/pages/poi/poi-list.js";define("mt/pages/poi/poi-list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,i=require("../../../utils/pt-report.js"),a=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),e=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,o=require("../../../config.js"),s=require("../../../utils/util.js"),n=require("../../../utils/lx.js"),d=require("../../../utils/raptor-click-keys.js"),r=d.foodBranchListClick,c=d.foodBranchContactClick,f=getApp();e({data:{pois:[],offset:0,dealId:null,totalCount:0,finished:!1,loading:!0},onReady:function(){},onShow:function(){t=new Date-0,f.lxPvReport(s.getCid())},onHide:function(){n.pageDisappear({duration:new Date-t})},gotoPoi:function(t){var e=(t.currentTarget&&t.currentTarget.dataset).id;e?a.navigateTo({url:"/mt/pages/poi/poi?id=".concat(e),success:function(){(0,i.reportAction)(r,1)},fail:function(){(0,i.reportAction)(r,0)}}):(0,i.reportAction)(r,0)},callShopPhone:function(t){(0,i.recordAction)(c,{type:"func"}),s.callShopPhone(t,void 0,void 0,c)},onLoad:function(t){var i=t.id||36976268;this.setData({dealId:i}),this.setData({sysInfo:a.getSystemInfoSync()}),this.readData(!0)},loadMore:function(){this.data.finished||this.data.loading||this.readData(!1)},readData:function(t){var i=this;this.setData({loading:!0}),console.log("offset",this.data.offset),s.request({url:s.formatUrl(o.poiListApi,{id:this.data.dealId,offset:this.data.offset}),mtsi:!0,success:function(a){var e=a.data.data||{},o=e.data||[];o.length<10&&i.setData({finished:!0}),i.setData({totalCount:e.paging&&e.paging.count||"以下",pois:[].concat(i.data.pois).concat(o),offset:i.data.offset+o.length},(function(){i.firstReadTwice.call(i,t)})),setTimeout((function(){i.setData({loading:!1})}),500)},fail:function(){i.setData({loading:!1})}})},firstReadTwice:function(t){var i=this,e=this&&this.data&&this.data.pois&&this.data.pois.length,o=this&&this.data&&this.data.sysInfo&&this.data.sysInfo.windowHeight,s=this&&this.data&&this.data.finished;if(this&&this.itemHeight)e*this.itemHeight<=o&&!1===s&&this.readData(!1);else try{a.createSelectorQuery().select(".poi-list-item").boundingClientRect((function(t){var a=t.height;i.itemHeight=a,e*a<=o&&!1===s&&i.readData(!1)})).exec()}catch(i){t&&this.loadMore()}}});
},{isPage:true,isComponent:true,currentFile:'mt/pages/poi/poi-list.js'});require("mt/pages/poi/poi-list.js");__wxCodeSpace__.batchAddCompiledTemplate(function(G,R,D,Q,gdc,X,Y,Z,RG={}){var P=RG.P||function(a){return typeof a==='function'?a:()=>{}};return {'mt/pages/privacy/privacy':(()=>{var H={};var S;var I=(P)=>{if(!S)S=Object.assign({},H);return S[P]};H["contentRecTpl"]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={},K=U===true,b=(C,T)=>{C?T("个性化内容推荐，是指为您提供更加便捷、更加符合您个性化需求的商家/商品及服务信息展示，有助于提升您的访购体验。"):T()},c=(C,T)=>{C?T("我们致力于为您提供更好的服务，为您展示相关度更高、更符合您兴趣的商家/商品及服务信息，我们可能会使用到以下必要的信息：您操作、使用的行为信息（包括浏览、搜索、点击、收藏、分享、添加至购物车、交易、售后），您主动提供的信息（评价、反馈），日志信息，IP地址，订单交易信息，位置信息（包括您授权的GPS定位以及WLAN接入点、蓝牙和基站等传感器信息），设备信息（包括设备型号、操作系统版本、设备设置、设备环境、MAC地址及IMEI、IMSI、IDFA、OAID等设备标识符、移动应用列表、电信运营商等软硬件特征信息），以及将您在美团账号下使用某项服务中提供的信息与来自其他服务中的信息结合起来，进行综合统计、分析以提取您的偏好特征，用来向您推荐或展示您可能感兴趣的商家/商品及服务信息。"):T()},d=(C,T)=>{C?T("若您不想看到为您推荐的商家/商品及服务等信息，您可以在“我的”—“账户设置”— “隐私管理”—“个性化内容推荐”中点击相应按钮进行关闭，关闭后将会影响小程序的默认推荐内容。您可以自主决定开启或关闭，这有助于您对推荐内容的控制及自主决策。"):T()},a=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"detail-text")},b);E("view",{},(N,C)=>{if(C)L(N,"detail-text")},c);E("view",{},(N,C)=>{if(C)L(N,"detail-text")},d)};;return {C:a,B:A}};H["adRecTpl"]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={},K=U===true,b=(C,T)=>{C?T("个性化广告推荐技术是一种常见、通用、安全的广告兴趣度适度匹配技术，有助于提供更契合用户需求的广告信息。"):T()},c=(C,T)=>{C?T("为致力于向您提供优质的服务，保障良好的用户体验，我们持续改进和优化广告推荐机制。我们将根据您使用相关商品/服务的情况，您主动提供的信息以及将您在美团账号下的行为信息等进行统计、分析用来向您展示您更感兴趣的广告。在此过程中我们将严格遵守法律法规的相关规定，尊重并保护用户隐私，并采用安全技术措施努力保护您数据的安全性。"):T()},d=(C,T)=>{C?T("如果您不希望接收个性化广告推荐，您可以在“我的”—“账户设置”— “隐私管理”—“个性化广告推荐”中点击相应按钮选择关闭或开启接收个性化广告。"):T()},e=(C,T)=>{C?T("当您关闭个性化广告后，您看到的广告数量并不会减少，但您看到的广告相关性会降低。"):T()},a=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"detail-text")},b);E("view",{},(N,C)=>{if(C)L(N,"detail-text")},c);E("view",{},(N,C)=>{if(C)L(N,"detail-text")},d);E("view",{},(N,C)=>{if(C)L(N,"detail-text")},e)};;return {C:a,B:A}};H[""]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={"adRecStatus":new Array(1),"contentRecStatus":new Array(1)},K=U===true,b=(C)=>{},e=(C,T)=>{C?T("推荐管理"):T()},i=(C,T)=>{C?T("接受个性化内容推荐"):T()},k=(C,T)=>{C?T(" 内容推荐算法说明 "):T()},j=(C,T,E)=>{C?T(" 关闭后无法收到个性化内容推荐，建议开启以看到更多感兴趣的内容 "):T();E("text",{},(N,C)=>{if(C)L(N,"text-link");if(C)O(N,"bindtap","clickAlgorithm");if(C)R.d(N,"cur_rec_name","contentRecStatus")},k)},h=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"text-item text-title")},i);E("text",{},(N,C)=>{if(C)L(N,"text-detail")},j)},l=(C)=>{},g=(C,T,E)=>{E("view",{},(N,C)=>{},h);E("switch",{},(N,C)=>{if(C)R.y(N,"transform: scale(0.7);position:relative;right:-18rpx;");if(C)O(N,"bindchange","changeRec");if(C||K||U.contentRecStatus)O(N,"checked",D.contentRecStatus);A["contentRecStatus"][0]=(D,E,T)=>{O(N,"checked",D.contentRecStatus);E(N)};if(C)O(N,"color","#FFC300");if(C)R.d(N,"cur_rec_name","contentRecStatus")},l)},m=(C)=>{},p=(C,T)=>{C?T("接受个性化广告推荐"):T()},r=(C,T)=>{C?T(" 广告推荐算法说明 "):T()},q=(C,T,E)=>{C?T(" 关闭后仍会看到广告，但相关性会下降，建议开启以过滤更多不感兴趣的广告 "):T();E("text",{},(N,C)=>{if(C)L(N,"text-link");if(C)O(N,"bindtap","clickAlgorithm");if(C)R.d(N,"cur_rec_name","adRecStatus")},r)},o=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"text-item text-title")},p);E("text",{},(N,C)=>{if(C)L(N,"text-detail")},q)},s=(C)=>{},n=(C,T,E)=>{E("view",{},(N,C)=>{},o);E("switch",{},(N,C)=>{if(C)R.y(N,"transform: scale(0.7);position:relative;right:-18rpx;");if(C)O(N,"bindchange","changeRec");if(C||K||U.adRecStatus)O(N,"checked",D.adRecStatus);A["adRecStatus"][0]=(D,E,T)=>{O(N,"checked",D.adRecStatus);E(N)};if(C)O(N,"color","#FFC300");if(C)R.d(N,"cur_rec_name","adRecStatus")},s)},f=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"setting-item noborder");if(C)R.y(N,"box-sizing:border-box;border-radius: 24rpx 24rpx 0 0;")},g);E("view",{},(N,C)=>{if(C)L(N,"card-line")},m);E("view",{},(N,C)=>{if(C)L(N,"setting-item noborder");if(C)R.y(N,"box-sizing:border-box;border-radius: 0 0 24rpx 24rpx;")},n)},t=(C,T)=>{C?T("隐私说明"):T()},w=(C,T)=>{C?T("隐私政策"):T()},x=(C)=>{},v=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"text-item")},w);E("image",{},(N,C)=>{if(C)L(N,"arrow-icon");if(C)O(N,"src","https://p0.meituan.net/travelcube/d0ff46276c2b8b5996f56f7948d0519f501.png")},x)},y=(C)=>{},A0=(C,T)=>{C?T("未成年人保护"):T()},B0=(C)=>{},z=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"text-item")},A0);E("image",{},(N,C)=>{if(C)L(N,"arrow-icon");if(C)O(N,"src","https://p0.meituan.net/travelcube/d0ff46276c2b8b5996f56f7948d0519f501.png")},B0)},u=(C,T,E)=>{E("button",{},(N,C)=>{if(C)L(N,"setting-item privacy-policy noborder");if(C)R.y(N,"border-radius: 24rpx 24rpx 0 0;");if(C)O(N,"bindtap","submitHandler");if(C)R.d(N,"id","gotoPolicy")},v);E("view",{},(N,C)=>{if(C)L(N,"card-line")},y);E("button",{},(N,C)=>{if(C)L(N,"setting-item privacy-policy noborder");if(C)R.y(N,"border-radius: 0 0 24rpx 24rpx;");if(C)O(N,"bindtap","submitHandler");if(C)R.d(N,"id","gotoProtect")},z)},d=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"setting-title")},e);E("view",{},(N,C)=>{if(C)L(N,"form-view")},f);E("view",{},(N,C)=>{if(C)L(N,"setting-title")},t);E("view",{},(N,C)=>{if(C)L(N,"customform form-view")},u)},C0,G0=(C)=>{},I0=(C,T)=>{C||K||!!U.alName||undefined?T(Y(Y(D.alName)+"推荐算法说明")):T()},J0=(C)=>{},M0,N0=(C,T,E,B,F,S,J)=>{var $A=I(M0);if(M0&&$A)$A(R,C,"",undefined).C(C,T,E,B,F,S,J)},L0=(C,T,E,B,F,S,J)=>{M0=D.currentRec;B(M0,N0)},K0=(C,T,E)=>{E("view",{},(N,C)=>{if(C)R.y(N,"display: flex; flex-direction: column;  justify-content: center;")},L0)},H0=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"pop-title")},I0);E("image",{},(N,C)=>{if(C)L(N,"pop-icon");if(C)O(N,"bindtap","closeAlgorithm");if(C)O(N,"src","https://p0.meituan.net/travelcube/1920fa0b770d61c3a6386f4a05da72001484.png")},J0);E("scroll-view",{},(N,C)=>{if(C)L(N,"pop-content");if(C)O(N,"type","list");if(C||K||undefined)O(N,"scroll-y",true)},K0)},F0=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"pop-mask");if(C)O(N,"catchtap","closeAlgorithm")},G0);E("view",{},(N,C)=>{if(C)L(N,"pop-box")},H0)},E0=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"pop-container")},F0)},D0=(C,T,E)=>{if(C0===1){E("root-portal",{},(N,C)=>{if(C)O(N,"enable","true")},E0)}},c=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"setting-list")},d);C0=D.showAlgorithmPop?1:0;B(C0,D0)},a=(C,T,E)=>{E("nav-bar",{},(N,C)=>{if(C)O(N,"title","隐私管理");if(C)R.i(N,"navigation")},b);E("view",{},(N,C)=>{if(C)L(N,"setting-page")},c)};;return {C:a,B:A}};return Object.assign(function(R){return H[R]},{_:H})})(),}});;__wxRoute = "mt/pages/privacy/privacy";__wxRouteBegin = true;__wxAppCurrentFile__="mt/pages/privacy/privacy.js";define("mt/pages/privacy/privacy.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/defineProperty"),e=require("../../../utils/pt-report.js"),a=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),c=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,n=require("../../../config.js").joinkey,i="privacy-settings-from-click",o="privacy-setting-spolicy-click",r=getApp();c({data:{showAlgorithmPop:!1,alName:"",currentRec:"",contentRecStatus:!0,adRecStatus:!0},onLoad:function(){r.lx.pageView("c_group_gnys4v2i");var t=!0,e=!0,a=r.getPrivacyStatusSync("mtpt-wxapp").privacySwitches;(void 0===a?[]:a).forEach((function(a){switch(a&&a.type){case 1:t=!a.status;break;case 2:e=!a.status}})),this.setData({contentRecStatus:t,adRecStatus:e})},clickAlgorithm:function(t){var e=t&&t.currentTarget&&t.currentTarget.dataset&&t.currentTarget.dataset.cur_rec_name,a="contentRecStatus"===e?"内容":"广告",c="contentRecStatus"===e?"contentRecTpl":"adRecTpl";this.setData({showAlgorithmPop:!0,alName:a,currentRec:c})},closeAlgorithm:function(){this.setData({showAlgorithmPop:!1})},changeRec:function(c){var n=this,o=c&&c.currentTarget&&c.currentTarget.dataset&&c.currentTarget.dataset.cur_rec_name,s=c&&c.detail&&c.detail.value,u=s?"点击打开":"点击关闭",p="",l="",d="";switch(o){case"contentRecStatus":p="内容",l="推荐更多感兴趣的内容",d="b_group_uu40na2o_mc";break;case"adRecStatus":p="广告",l="过滤更多不感兴趣的广告",d="b_group_z20qap8r_mc"}r.lx.moduleClick(d,{button_name:u}),(0,e.recordAction)(i,{type:"func"}),n.setData(t({},o,s)),s?n.postUserStatus(o,s).then((function(){(0,e.reduceAction)(i,{type:"func",val:1}),a.showToast({title:"成功开启接收",icon:"none",duration:2e3})})).catch((function(){(0,e.reduceAction)(i,{type:"func",val:0}),n.changeFailed(t({},o,!s))})):a.showModal({title:"确定关闭个性化".concat(p,"推荐？"),content:"关闭后将无法为你".concat(l),confirmText:"确认关闭",cancelText:"取消",success:function(a){r.lx.moduleView("b_group_s6w3gti3_mv",{type:"".concat(p,"推荐")}),a.cancel?(n.setData(t({},o,!s)),r.lx.moduleClick("b_group_s6w3gti3_mc",{type:"".concat(p,"推荐"),button_name:"取消"})):a.confirm&&(n.postUserStatus(o,s).then((function(){(0,e.reduceAction)(i,{type:"func",val:1})})).catch((function(){(0,e.reduceAction)(i,{type:"func",val:0}),n.changeFailed(t({},o,!s))})),r.lx.moduleClick("b_group_s6w3gti3_mc",{type:"".concat(p,"推荐"),button_name:"确认关闭"}))}})},postUserStatus:function(t,e){var c=this,i="contentRecStatus"===t?1:2,o=!0===e?0:1;return new Promise((function(t,e){a.request({url:"https://open.meituan.com/user/privacy/modify-switches",method:"POST",header:{"content-type":"application/x-www-form-urlencoded"},data:{token:r.globalData.token,type:i,status:o,uuid:r.globalData.uuid,version_name:r.version,packageName:r.globalData.appid,joinkey:n,appName:"group"},success:function(a){var n=a&&a.data&&a.data.data,s=n&&n.type,u=n&&n.status;if(n&&s===i&&u===o){var p=c.formatModifiedData(n);r.setPrivacyStatus(p),t(a)}else e(a)},fail:function(t){e(t)}})}))},changeFailed:function(t){this.setData(t),a.showToast({title:"网络不给力,请稍后再试",icon:"none",duration:2e3})},submitHandler:function(t){(0,e.recordAction)(o,{type:"navigate"});var c="",n="";switch(t.target.dataset.id){case"gotoPolicy":c="隐私政策",n="/index/pages/h5/h5?weburl=https://fe-config.meituan.com/bm/config/52e8516781g96304jb.html";break;case"gotoProtect":c="未成年人保护",n="/lancer/index?scene=563"}r.lx.setTagWithCtx(this,"group",{c_group_gnys4v2i:{bid:"b_group_p5jt2re2_mc",button_name:c}}),r.lx.moduleClick("b_group_p5jt2re2_mc",{button_name:c},{cid:"c_group_gnys4v2i"}),a.navigateTo({url:n,success:function(){(0,e.reduceAction)(o,{type:"navigate",val:1})},fail:function(){(0,e.reduceAction)(o,{type:"navigate",val:0})}})},formatModifiedData:function(t){var e=r.getPrivacyStatusSync();return e.privacySwitches?e.privacySwitches.forEach((function(e){var a=e.type;t.type===a&&(e.status=t.status)})):(e.privacySwitches=[],e.privacySwitches.push(t)),e}});
},{isPage:true,isComponent:true,currentFile:'mt/pages/privacy/privacy.js'});require("mt/pages/privacy/privacy.js");__wxCodeSpace__.batchAddCompiledTemplate(function(G,R,D,Q,gdc,X,Y,Z,RG={}){var P=RG.P||function(a){return typeof a==='function'?a:()=>{}};return {'mt/pages/setting/setting':(()=>{var H={};var S;var I=(P)=>{if(!S)S=Object.assign({},H);return S[P]};H[""]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={"mobile":new Array(1),"renderer":new Array(1)},K=U===true,b=(C)=>{},h=(C,T)=>{C?T("修改手机号码"):T()},j=(C,T)=>{C||K||U.mobile?T(Y(D.mobile),(N)=>{A["mobile"][0]=(D,E,T)=>{T(N,Y(D.mobile))}}):T()},l=(C)=>{},k=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"arrow-icon");if(C)O(N,"src","https://p0.meituan.net/travelcube/edd72bad97d39d4094de95e2c8816a06203.png")},l)},i=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"phone")},j);E("view",{},(N,C)=>{if(C)L(N,"arrow-icon-container")},k)},g=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"text-item")},h);E("view",{},(N,C)=>{if(C)L(N,"mobile-item")},i)},m=(C)=>{},o=(C,T)=>{C?T("账号切换常见问题"):T()},p=(C)=>{},n=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"text-item")},o);E("image",{},(N,C)=>{if(C)L(N,"arrow-icon");if(C)O(N,"src","https://p0.meituan.net/travelcube/edd72bad97d39d4094de95e2c8816a06203.png");if(C)R.v(N,"tap","goInstruction",!1,!1,!1,!1)},p)},f=(C,T,E)=>{E("button",{},(N,C)=>{if(C)L(N,"setting-item noborder");if(C)R.y(N,"border-radius: 24rpx 24rpx 0 0;");if(C)O(N,"bindtap","submitHandler");if(C)R.d(N,"id","goChangePhone")},g);E("view",{},(N,C)=>{if(C)L(N,"card-line")},m);E("button",{},(N,C)=>{if(C)L(N,"setting-item noborder");if(C)R.y(N,"border-radius: 0 0 24rpx 24rpx;");if(C)O(N,"bindtap","submitHandler");if(C)R.d(N,"id","goCommonInfo")},n)},s=(C,T)=>{C?T("隐私管理"):T()},t=(C)=>{},r=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"text-item")},s);E("image",{},(N,C)=>{if(C)L(N,"arrow-icon");if(C)O(N,"src","https://p0.meituan.net/travelcube/edd72bad97d39d4094de95e2c8816a06203.png");if(C)R.v(N,"tap","goInstruction",!1,!1,!1,!1)},t)},q=(C,T,E)=>{E("button",{},(N,C)=>{if(C)L(N,"setting-item noborder");if(C)R.y(N,"border-radius: 24rpx;");if(C)O(N,"bindtap","submitHandler");if(C)R.d(N,"id","gotoPrivacy")},r)},e=(C,T,E)=>{E("view",{},(N,C)=>{if(C)R.y(N,"position: relative")},f);E("view",{},(N,C)=>{if(C)R.y(N,"margin-top: 32rpx; box-sizing:border-box;border-radius: 24rpx;")},q)},v=(C)=>{},u=(C,T,E)=>{E("logout-button",{},(N,C)=>{if(C||K||U.renderer)L(N,D.renderer);A["renderer"][0]=(D,E,T)=>{L(N,D.renderer)};if(C)O(N,"custom-class","logout-button");if(C)O(N,"text","退出登录");if(C)O(N,"business-channel","");if(C)R.v(N,"logout","onLogout",!1,!1,!1,!1)},v)},d=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"form-view")},e);E("root-portal",{},(N,C)=>{},u)},c=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"setting-list")},d)},a=(C,T,E)=>{E("nav-bar",{},(N,C)=>{if(C)O(N,"title","账户设置");if(C)R.i(N,"navigation")},b);E("view",{},(N,C)=>{if(C)L(N,"setting-page")},c)};;return {C:a,B:A}};return Object.assign(function(R){return H[R]},{_:H})})(),}});;__wxRoute = "mt/pages/setting/setting";__wxRouteBegin = true;__wxAppCurrentFile__="mt/pages/setting/setting.js";define("mt/pages/setting/setting.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../npm/@mtfe/mt-weapp-event/lib/index.js")),t=require("../../../utils/pt-report.js"),n=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),o=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,i=getApp(),a=i.accountSDK,r={goChangePhone:"setting-mobile-number-click",goCommonInfo:"setting-common-click",gotoPrivacy:"setting-privacy-click"};o({data:{isJoined:!1,mobile:"",renderer:"webview"},onLoad:function(){var e=this;a.getAuthInfo(!0).then((function(t){t&&t.token?e.getUserMobile():a.login({forceLogin:!0}).then((function(t){t&&t.token&&(e.getUserMobile(),i&&i.event&&i.event.emit&&i.event.emit("login",t))}))})),this.setData({renderer:this.renderer})},onShow:function(){i.lx.pageView("c_group_1ebc0tyi"),i.lx.moduleView("b_group_g14mc5q1_mv",{button_name:"隐私管理"}),i.lx.moduleView("b_group_db9e1wan_mv"),i.lx.moduleView("b_group_h2577yq2_mv")},onHide:function(){i.lx.pageDisappear()},onUnload:function(){i.lx.pageDisappear()},getUserMobile:function(){var e=this;a.getMtInfo().then((function(t){var n=(t||{}).mobile;e.setData({mobile:n})}))},setUserSign:function(e){var t=e.userId,o=e.token,i=e.joinStatus;return n.request({method:"POST",url:"https://web.meituan.com/web/userShare/setUserSign",data:{userId:t,token:o,joinStatus:i}})},getUserJoinStatus:function(e){var t=e.userId,o=e.token;return n.request({method:"GET",url:"https://web.meituan.com/web/userShare/getUserJoinStatus",data:{userId:t,token:o}})},submitHandler:function(e){var n=e.target.dataset.id,o=r[n]||"";switch(o&&(0,t.recordAction)(o,{type:"navigate"}),n){case"goChangePhone":this.goChangePhone(o);break;case"goShareDetail":this.goShareDetail();break;case"gotoPrivacy":this.gotoPrivacy(o);break;case"goCommonInfo":this.goCommonInfo(o)}},onLogout:function(t){i.lx.moduleClick("b_group_288jhv0s_mc",{button_name:"退出登录",type:-999});var o=(t||{}).detail;o&&o.status?(i.event.emit("logout"),i.$user&&(i.$user.token=null,i.$user.userId=null),e.default.emit("jg-area-refresh"),n.navigateBack({delta:1})):console.error(o&&o.error)},goChangePhone:function(o){var r=this;(0,t.reduceAction)(o,{type:"navigate",val:1}),i.lx.moduleClick("b_group_db9e1wan_mc",{button_name:"修改手机号码"});var c={changeBindPageOnShow:function(){i.lx.pageView("c_2tfm9hxa",{open_id:i.globalData.openId})},changePhoneGetNewCode:function(){i.lx.moduleClick("b_ve39yscr",{open_id:i.globalData.openId})},changePhoneButtonClick:function(){i.lx.moduleClick("b_07encpis",{open_id:i.globalData.openId})}};a&&a.changeBindPhone({session:c}).then((function(t){t&&t.token&&(i.lx.moduleClick("b_lbiu9al8",{open_id:i.globalData.openId}),n.showToast({title:"换绑成功",mask:!0,icon:"success",duration:2e3}),r.getUserMobile(),i.$user&&(i.$user.token=t.token),e.default.emit("changeBindPhone",t.token))})).catch((function(e){"CanceledError"===e.name&&i.lx.moduleClick("b_zn9ic5sj",{open_id:i.globalData.openId},{cid:"c_2tfm9hxa"})}))},goCommonInfo:function(e){i.lx.moduleClick("b_group_h2577yq2_mc"),n.navigateTo({url:"/index/pages/h5/h5?weburl=".concat(encodeURIComponent("https://mp.weixin.qq.com/s/DkN7WBkEnsWffh9_pciPfQ")),success:function(){(0,t.reduceAction)(e,{type:"navigate",val:1})},fail:function(){(0,t.reduceAction)(e,{type:"navigate",val:0})}})},goShareDetail:function(){i.lx.moduleClick("b_group_288jhv0s_mc",{button_name:"分享得优惠计划详情"});var e=encodeURIComponent("https://i.meituan.com/awp/hfe/block/bcd336f80ed6fcbc5b42/74861/index.html");n.navigateTo({url:"/index/pages/h5/h5?".concat("weburl=",e)})},gotoPrivacy:function(e){i.lx.setTagWithCtx(this,"group",{c_group_1ebc0tyi:{bid:"b_group_g14mc5q1_mc"}}),i.lx.moduleClick("b_group_g14mc5q1_mc",{button_name:"隐私管理"}),n.navigateTo({url:"/mt/pages/privacy/privacy",success:function(){(0,t.reduceAction)(e,{type:"navigate",val:1})},fail:function(){(0,t.reduceAction)(e,{type:"navigate",val:0})}})}});
},{isPage:true,isComponent:true,currentFile:'mt/pages/setting/setting.js'});require("mt/pages/setting/setting.js");